import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  compareMilestoneIds,
  isTaskDoneStatus,
  loadMilestoneShard,
  loadRoadmapIndex,
  loadRoadmapManifest,
  normalizeWorkStatus,
  parseRoadmapCheckboxes,
  resolveEffectiveTaskStatus,
} from './roadmap/load-roadmap-index.mjs';
import { parseTaskId } from './roadmap/task-ids.mjs';
import { parseRoadmapTaskStates } from './roadmap/collect-lifecycle-snapshot.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const taskIdPattern = /^[MK]\d+(?:[-.]\d+)?$/u;

function git(args) {
  return execFileSync('git', args, { cwd: repositoryRoot, encoding: 'utf8' }).trim();
}

function badUsage(message) {
  throw new Error(`${message}\nUsage: automate [--next] [--task <ID>] [--dry-run] [--json]`);
}

export function parseAutomateArgs(argv) {
  let next = false;
  let taskId;
  let dryRun = false;
  let json = false;
  let inspect = false;
  let dirty = false;

  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (argument === '--next') next = true;
    else if (argument === '--dry-run') dryRun = true;
    else if (argument === '--json') json = true;
    else if (argument === '--inspect') inspect = true;
    else if (argument === '--task') {
      taskId = argv[index + 1];
      if (!taskId || taskId.startsWith('--')) badUsage('--task requires an ID.');
      index += 1;
    } else if (argument === '--dirty') dirty = true;
    else if (argument === '--help') return { help: true };
    else badUsage(`Unknown option: ${argument}`);
  }

  if (next === Boolean(taskId) && !argv.includes('--help'))
    badUsage('Choose exactly one of --next or --task <ID>.');
  if (taskId && !taskIdPattern.test(taskId)) badUsage(`Invalid task ID: ${taskId}`);

  return { next, taskId, dirty, dryRun, json, inspect };
}

function priorityRank(task) {
  const value = typeof task.priority === 'string' ? task.priority.toLowerCase() : '';
  return { p0: 0, p1: 1, p2: 2, p3: 3 }[value] ?? 4;
}

function milestoneOfTask(task) {
  if (typeof task.milestone === 'string' && task.milestone.length > 0) return task.milestone;
  return parseTaskId(task.id)?.milestone ?? String(task.id);
}

function compareTaskIds(left, right) {
  const milestoneOrder = compareMilestoneIds(milestoneOfTask(left), milestoneOfTask(right));
  if (milestoneOrder !== 0) return milestoneOrder;
  const leftOrdinal = parseTaskId(left.id)?.ordinal;
  const rightOrdinal = parseTaskId(right.id)?.ordinal;
  if (leftOrdinal !== undefined && rightOrdinal !== undefined) {
    return leftOrdinal - rightOrdinal;
  }
  return String(left.id).localeCompare(String(right.id), 'en');
}

function isReady(task, states) {
  const state = states.get(task.id);
  const taskStatus = normalizeWorkStatus(task.status);
  const stateStatus = state ? normalizeWorkStatus(state.status) : undefined;
  if (isTaskDoneStatus(task.status) || (state && isTaskDoneStatus(state.status))) return false;
  if (taskStatus === 'cancelled' || stateStatus === 'cancelled') return false;
  if (taskStatus === 'blocked' || stateStatus === 'blocked') return false;
  if (stateStatus === 'in_progress' || taskStatus === 'in_progress') return true;
  if (stateStatus === 'review' || taskStatus === 'review') return true;
  return taskStatus === 'todo' || stateStatus === 'todo';
}

export function selectNextTask(tasks, states) {
  const byId = new Map(tasks.map((task) => [task.id, task]));
  const ready = tasks.filter((task) => isReady(task, states));
  const candidates = ready.filter((task) =>
    (task.dependsOn ?? []).every((dependency) => {
      const dependencyTask = byId.get(dependency);
      return (
        isTaskDoneStatus(dependencyTask?.status) ||
        isTaskDoneStatus(states.get(dependency)?.status) ||
        states.get(dependency)?.acceptanceVerified === true
      );
    })
  );
  const pool = candidates.length > 0 ? candidates : ready;
  pool.sort((left, right) => {
    const stateRank = (task) => {
      const status = normalizeWorkStatus(states.get(task.id)?.status ?? task.status);
      return status === 'in_progress' || status === 'review' ? 0 : 1;
    };
    return (
      stateRank(left) - stateRank(right) ||
      priorityRank(left) - priorityRank(right) ||
      compareTaskIds(left, right)
    );
  });
  return pool[0];
}

export function buildAutomationPlan({ task, branch, sha, dirty, generatedAt }) {
  if (!task) {
    return {
      schemaVersion: 1,
      mode: dirty ? 'dirty-idle' : 'idle',
      branch,
      sha,
      dirty,
      generatedAt,
      reason: dirty
        ? 'No ready roadmap task is available, but dirty mode is active — will commit any new changes.'
        : 'No ready roadmap task is available.',
      steps: [],
    };
  }
  return {
    schemaVersion: 1,
    mode: dirty ? 'dirty-task' : 'task',
    branch,
    sha,
    dirty,
    generatedAt,
    task: {
      id: task.id,
      title: task.title,
      milestone: task.milestone,
      priority: task.priority ?? null,
      status: task.status ?? null,
      dependsOn: task.dependsOn ?? [],
      output: task.output ?? null,
      detailFile: task.detailFile ?? null,
      evidence: task.evidence ?? null,
    },
    steps: [
      'Read the task card, owner files, and newest evidence before editing.',
      'Implement one atomic batch without touching unrelated dirty files.',
      'Run the focused verification ladder with real commands and exit codes.',
      `Record evidence in ${task.evidence ?? `docs/roadmap/evidence/${task.id.replace(/[-.]/gu, '.')}.md`}.`,
      dirty
        ? 'Commit new changes only (pre-existing dirty files preserved).'
        : 'Commit with a Conventional Commit including the task ID.',
      dirty
        ? 'Push once to dev and verify the exact pushed SHA.'
        : 'Push once to dev and verify the exact pushed SHA.',
      'At a milestone boundary, run the release planner and promotion contract.',
    ],
  };
}

async function loadSelectedTask(options, roadmap) {
  const manifest = await loadRoadmapManifest(repositoryRoot);
  if (Array.isArray(manifest.tasks)) {
    const states = parseRoadmapTaskStates(roadmap, manifest.tasks);
    const task = options.taskId
      ? manifest.tasks.find((candidate) => candidate.id === options.taskId)
      : selectNextTask(manifest.tasks, states);
    if (options.taskId && !task) throw new Error(`Unknown roadmap task: ${options.taskId}`);
    return task;
  }

  const checkboxMap = parseRoadmapCheckboxes(roadmap);
  if (options.taskId) {
    const guessedMilestone = parseTaskId(options.taskId)?.milestone;
    let task;
    if (guessedMilestone) {
      try {
        const shard = await loadMilestoneShard(repositoryRoot, guessedMilestone);
        task = shard.tasks?.find((candidate) => candidate.id === options.taskId);
      } catch {
        task = undefined;
      }
    }
    if (!task) {
      const index = await loadRoadmapIndex(repositoryRoot);
      task = index.tasks.find((candidate) => candidate.id === options.taskId);
    }
    if (!task) throw new Error(`Unknown roadmap task: ${options.taskId}`);
    return task;
  }

  const entries = manifest.milestones ?? [];
  const candidateEntries = entries.filter(
    (entry) =>
      (entry.ready_ids?.length ?? 0) > 0 ||
      (entry.summary?.in_progress ?? 0) > 0 ||
      (entry.summary?.review ?? 0) > 0
  );
  if (candidateEntries.length > 0) {
    const shards = await Promise.all(
      candidateEntries.map((entry) => loadMilestoneShard(repositoryRoot, entry.id))
    );
    const candidateTasks = shards.flatMap((shard) => shard.tasks ?? []);
    const states = new Map();
    for (const [id, checked] of checkboxMap.entries()) {
      if (checked) states.set(id, { status: 'done', acceptanceVerified: true });
    }
    for (const candidate of candidateTasks) {
      states.set(candidate.id, {
        status: resolveEffectiveTaskStatus(candidate, checkboxMap),
        acceptanceVerified: checkboxMap.get(candidate.id) === true,
      });
    }
    const selected = selectNextTask(candidateTasks, states);
    if (selected) return selected;
  }

  const index = await loadRoadmapIndex(repositoryRoot);
  const states = parseRoadmapTaskStates(roadmap, index.tasks);
  return selectNextTask(index.tasks, states);
}

async function main() {
  const options = parseAutomateArgs(process.argv.slice(2));
  if (options.help) {
    process.stdout.write(
      'Usage: automate (--next | --task <ID>) [--dry-run] [--inspect] [--json]\n' +
        'Default is dry-run; --dry-run or --inspect only print the selected plan.\n' +
        '--inspect allows planning on a dirty working tree without executing.\n'
    );
    return;
  }

  const branch = git(['branch', '--show-current']);
  if (branch !== 'dev')
    throw new Error(`automate requires branch dev, got ${branch || '(detached)'}.`);
  const sha = git(['rev-parse', 'HEAD']);
  const isDirty = git(['status', '--porcelain']).length > 0;
  if (isDirty && !options.inspect && !options.dirty)
    throw new Error(
      'automate requires a clean working tree unless --dirty or --inspect is passed.'
    );

  const roadmap = await readFile(path.join(repositoryRoot, 'ROADMAP.md'), 'utf8');
  const task = await loadSelectedTask(options, roadmap);

  const plan = buildAutomationPlan({
    task,
    branch,
    sha,
    dirty: isDirty,
    generatedAt: new Date().toISOString(),
  });
  const output = options.json
    ? `${JSON.stringify(plan, null, 2)}\n`
    : plan.mode === 'idle'
      ? `${plan.reason}\n`
      : [
          `Next task: ${task.id}`,
          `Title: ${task.title}`,
          '',
          ...plan.steps.map((step) => `- ${step}`),
          '',
        ].join('\n');

  if (options.dryRun || options.inspect) {
    process.stdout.write(output);
    return;
  }
  throw new Error(
    'Live automation is deliberately disabled. Use --dry-run for planning and the autonomous-worker agent for execution.'
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  });
}
