import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadRoadmapIndex } from './roadmap/load-roadmap-index.mjs';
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

function isReady(task, states) {
  if (task.status === 'complete') return false;
  const state = states.get(task.id);
  if (state?.status === 'blocked') return false;
  if (state?.status === 'in_progress') return true;
  return task.status === 'todo' || state?.status === 'todo';
}

export function selectNextTask(tasks, states) {
  const byId = new Map(tasks.map((task) => [task.id, task]));
  const ready = tasks.filter((task) => isReady(task, states));
  const candidates = ready.filter((task) =>
    (task.dependsOn ?? []).every((dependency) => {
      const dependencyTask = byId.get(dependency);
      return (
        dependencyTask?.status === 'complete' ||
        states.get(dependency)?.status === 'complete' ||
        states.get(dependency)?.acceptanceVerified === true
      );
    })
  );
  const pool = candidates.length > 0 ? candidates : ready;
  pool.sort((left, right) => {
    const stateRank = (task) => (states.get(task.id)?.status === 'in_progress' ? 0 : 1);
    return (
      stateRank(left) - stateRank(right) ||
      priorityRank(left) - priorityRank(right) ||
      String(left.id).localeCompare(String(right.id))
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

  const [index, roadmap] = await Promise.all([
    loadRoadmapIndex(repositoryRoot),
    readFile(path.join(repositoryRoot, 'ROADMAP.md'), 'utf8'),
  ]);
  const states = parseRoadmapTaskStates(roadmap, index.tasks);
  const task = options.taskId
    ? index.tasks.find((candidate) => candidate.id === options.taskId)
    : selectNextTask(index.tasks, states);
  if (options.taskId && !task) throw new Error(`Unknown roadmap task: ${options.taskId}`);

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
