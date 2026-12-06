import { execFileSync } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { projectLifecycleSnapshot } from './lifecycle-snapshot.mjs';
import { parseRoadmapTaskStates } from './collect-lifecycle-snapshot.mjs';
import {
  DEFAULT_ROADMAP_REPO,
  compareMilestoneIds,
  hydrateTaskContractFields,
  loadRoadmapIndex,
  normalizeWorkCode,
  normalizeWorkStatus,
} from './load-roadmap-index.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const workKeys = ['todo', 'running', 'blocked', 'complete'];
const deliveryKeys = ['verified', 'main', 'released', 'planned', 'unknown'];

function emptyCounts(keys) {
  return Object.fromEntries(keys.map((key) => [key, 0]));
}

function canonicalWorkStatus(status) {
  if (status === 'in_progress' || status === 'review') return 'running';
  if (status === 'blocked') return 'blocked';
  if (status === 'complete' || status === 'done' || status === 'skipped') return 'complete';
  return 'todo';
}

function canonicalDeliveryStage(stage) {
  if (stage === 'verified-dev' || stage === 'verified_dev') return 'verified_dev';
  if (stage === 'in-main' || stage === 'in_main') return 'in_main';
  if (stage === 'released') return 'released';
  if (stage === 'planned') return 'planned';
  if (stage === 'local') return 'local';
  return 'unknown';
}

function deliveryBucketKey(stage) {
  if (stage === 'verified_dev') return 'verified';
  if (stage === 'in_main') return 'main';
  if (stage === 'released') return 'released';
  if (stage === 'planned' || stage === 'local') return 'planned';
  return 'unknown';
}

function toOrmDeliveryStage(stage, workStatus) {
  if (stage === 'verified_dev' || stage === 'in_main' || stage === 'released') return stage;
  if (workStatus === 'cancelled' || workStatus === 'skipped') return 'na';
  return 'local';
}

/** Build a source-SHA-bound report. Delivery stays unknown without trusted lifecycle evidence. */
export function buildRoadmapProgress({
  tasks,
  roadmap,
  sourceSha,
  generatedAt,
  lifecycleByTask,
  sourceDirty = false,
}) {
  if (!/^[a-f0-9]{40}$/u.test(sourceSha))
    throw new Error('Progress source SHA must be a full Git SHA.');
  const states = parseRoadmapTaskStates(roadmap, tasks);
  const milestones = new Map();
  const items = tasks.map((task) => {
    const lifecycle = lifecycleByTask?.get(task.id);
    const workStatus = canonicalWorkStatus(lifecycle?.workStatus ?? states.get(task.id).status);
    const deliveryStage = canonicalDeliveryStage(lifecycle?.deliveryStage);
    const milestone = milestones.get(task.milestone) ?? {
      taskCount: 0,
      work: emptyCounts(workKeys),
      delivery: emptyCounts(deliveryKeys),
    };
    milestone.taskCount += 1;
    milestone.work[workStatus] += 1;
    milestone.delivery[deliveryBucketKey(deliveryStage)] += 1;
    milestones.set(task.milestone, milestone);
    return {
      taskId: task.id,
      milestone: task.milestone,
      priority: task.priority ?? null,
      labels: [...(task.labels ?? [])].sort(),
      lane: (task.labels ?? []).find((label) => label.startsWith('lane:'))?.slice(5) ?? null,
      workStatus,
      deliveryStage,
      blockers: lifecycle?.blockers ?? [],
    };
  });
  const totals = {
    taskCount: items.length,
    work: emptyCounts(workKeys),
    delivery: emptyCounts(deliveryKeys),
  };
  for (const milestone of milestones.values()) {
    for (const key of workKeys) totals.work[key] += milestone.work[key];
    for (const key of deliveryKeys) totals.delivery[key] += milestone.delivery[key];
  }
  return {
    schemaVersion: 1,
    sourceSha,
    sourceDirty,
    generatedAt,
    deliveryEvidence: lifecycleByTask ? 'validated-lifecycle-snapshot' : 'not-provided',
    totals,
    milestones: Object.fromEntries(milestones),
    items,
  };
}

const projectsFieldKeys = ['taskId', 'status', 'priority', 'lane', 'deliveryStage'];

/**
 * Build a Projects-ready projection from a progress report. Pure and offline:
 * it performs no network calls and mutates nothing. Tasks with a known issue
 * node ID become `updates` keyed by that ID; the rest become `creates`. The
 * same report and map always produce the same projection, so a rerun emits an
 * identical plan and cannot duplicate items.
 */
export function buildProjectsProjection({ report, issueNodeIds }) {
  if (!issueNodeIds || typeof issueNodeIds.get !== 'function')
    throw new Error('Projects projection requires an issue node ID map.');
  const updates = [];
  const creates = [];
  for (const item of report.items) {
    const nodeId = issueNodeIds.get(item.taskId);
    const projection = {
      ...Object.fromEntries(
        projectsFieldKeys.map((key) => [
          key,
          key === 'status' ? item.workStatus : (item[key] ?? null),
        ])
      ),
    };
    if (nodeId) updates.push({ issueNodeId: nodeId, fields: projection });
    else creates.push({ fields: projection });
  }
  return {
    schemaVersion: 1,
    sourceSha: report.sourceSha,
    generatedAt: report.generatedAt,
    deliveryEvidence: report.deliveryEvidence,
    updates,
    creates,
  };
}

export function renderRoadmapProgressMarkdown(report) {
  const rows = Object.entries(report.milestones).map(([milestone, counts]) => {
    const work = counts.work;
    const delivery = counts.delivery;
    return `| ${milestone} | ${counts.taskCount} | ${work.todo} | ${work.running} | ${work.blocked} | ${work.complete} | ${delivery.verified} | ${delivery.main} | ${delivery.released} | ${delivery.planned} | ${delivery.unknown} |`;
  });
  const { work, delivery } = report.totals;
  return [
    '# Roadmap progress',
    '',
    `- Source SHA: \`${report.sourceSha}\``,
    `- Source tree: ${report.sourceDirty ? 'dirty' : 'clean'}`,
    `- Generated at: ${report.generatedAt}`,
    `- Delivery evidence: ${report.deliveryEvidence}`,
    `- Total tasks: ${report.totals.taskCount} (todo ${work.todo}, running ${work.running}, blocked ${work.blocked}, complete ${work.complete})`,
    `- Delivery totals: verified ${delivery.verified}, main ${delivery.main}, released ${delivery.released}, planned ${delivery.planned}, unknown ${delivery.unknown}`,
    '',
    '| Milestone | Tasks | Todo | Running | Blocked | Complete | Verified | In main | Released | Planned | Unknown |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...rows,
    '',
    'Completion and delivery are separate. A checked roadmap task is counted as complete work; it is not counted as verified, merged, or released without a validated lifecycle snapshot.',
    '',
  ].join('\n');
}

/**
 * Build a WorkGraph v2 `OrmPlanSyncPayload` matching `@moonwitness/types` and
 * `POST /api/projects/:code/plan-sync`.
 */
export function buildOrmPlanSyncPayload({ tasks, roadmap, manifest, lifecycleByTask }) {
  const states = parseRoadmapTaskStates(roadmap, tasks);
  const repoOrg = manifest?.repo?.org ?? DEFAULT_ROADMAP_REPO.org;
  const repoName = manifest?.repo?.name ?? DEFAULT_ROADMAP_REPO.name;
  const targetBranch = manifest?.repo?.target_branch ?? DEFAULT_ROADMAP_REPO.target_branch;
  const planId = manifest?.plan_id ?? 'roadmap';
  const projectCode = manifest?.projections?.orm_project_code ?? planId;

  const manifestMilestones = Array.isArray(manifest?.milestones) ? manifest.milestones : [];
  const milestoneMap = new Map(manifestMilestones.map((entry) => [entry.id, entry]));
  for (const task of tasks) {
    if (task.milestone && !milestoneMap.has(task.milestone)) {
      milestoneMap.set(task.milestone, { id: task.milestone, title: task.milestone });
    }
  }
  const orderedMilestones = [...milestoneMap.values()].sort((left, right) =>
    compareMilestoneIds(left.id, right.id)
  );

  const milestones = orderedMilestones.map((entry, index) => ({
    code: `${projectCode}:${entry.id}`,
    name: entry.title ?? entry.id,
    external_ref: `urn:mw:work:${repoOrg}/${repoName}:${planId}:${normalizeWorkCode(entry.id)}`,
    spec_file: entry.spec_file ?? null,
    depends_on: (entry.depends_on ?? []).map((dep) => `${projectCode}:${dep}`),
    sort_order: index + 1,
  }));

  const ormTasks = tasks.map((task) => {
    const hydrated = hydrateTaskContractFields(task, { org: repoOrg, repo: repoName, planId });
    const state = states.get(task.id);
    const lifecycle = lifecycleByTask?.get(task.id);
    const workStatus = normalizeWorkStatus(lifecycle?.workStatus ?? state?.status ?? task.status);
    const deliveryStage = toOrmDeliveryStage(
      canonicalDeliveryStage(lifecycle?.deliveryStage ?? task.delivery_stage),
      workStatus
    );
    const taskCode = `${projectCode}.${hydrated.code}`;
    const rawAc = Array.isArray(task.acceptance_criteria) ? task.acceptance_criteria : [];
    const acceptanceCriteria = rawAc.map((criterion) =>
      typeof criterion === 'string'
        ? { text: criterion, done: workStatus === 'done' || workStatus === 'skipped' }
        : { text: String(criterion?.text ?? ''), done: Boolean(criterion?.done) }
    );
    return {
      code: taskCode,
      display_code: hydrated.display_code ?? task.id,
      title: task.title,
      parent_code: null,
      milestone_code: task.milestone ? `${projectCode}:${task.milestone}` : null,
      external_ref:
        hydrated.urn ??
        `urn:mw:work:${repoOrg}/${repoName}:${planId}:${normalizeWorkCode(task.milestone ?? 'M0')}/${hydrated.code}`,
      status: workStatus,
      work_status: workStatus,
      delivery_stage: deliveryStage,
      ...(task.priority ? { priority: task.priority } : {}),
      ...(task.model_tier ? { model_tier: task.model_tier } : {}),
      ...(task.risk_tier ? { risk_tier: task.risk_tier } : {}),
      attempts: Number.isInteger(task.attempts) ? task.attempts : 0,
      evidence_ref: task.evidence ?? state?.evidencePath ?? null,
      ...(lifecycle?.verifiedOnDevSha ? { commit_sha: lifecycle.verifiedOnDevSha } : {}),
      labels: [...(task.labels ?? [])].sort(),
      scope_json: {
        owner_files: Array.isArray(task.owner_files) ? task.owner_files : [],
        owner_globs: Array.isArray(task.owner_globs) ? task.owner_globs : [],
        verify_commands: Array.isArray(task.verify_commands) ? task.verify_commands : [],
        spec_ref: task.detailFile ?? null,
      },
      acceptance_criteria: acceptanceCriteria,
      depends_on: (task.dependsOn ?? []).map((dep) => `${projectCode}.${normalizeWorkCode(dep)}`),
    };
  });

  return {
    schema_version: manifest?.schema_version ?? '2.0.0',
    project: {
      code: projectCode,
      name: manifest?.title ?? 'MoonWitness Master Delivery Roadmap',
      external_ref: `urn:mw:work:${repoOrg}/${repoName}:${planId}`,
      source_kind: 'roadmap',
      schema_version: manifest?.schema_version ?? '2.0.0',
      target_branch: targetBranch,
      adr_file: manifest?.adr_file ?? null,
      execution_policy: manifest?.execution_policy ?? null,
    },
    milestones,
    tasks: ormTasks,
  };
}

function git(args) {
  return execFileSync('git', args, { cwd: repositoryRoot, encoding: 'utf8' }).trim();
}

async function main() {
  const args = process.argv.slice(2);
  const snapshotIndex = args.indexOf('--lifecycle-snapshot');
  const outputIndex = args.indexOf('--output');
  const formatIndex = args.indexOf('--format');
  const snapshotPath = snapshotIndex >= 0 ? args[snapshotIndex + 1] : undefined;
  const outputPath = outputIndex >= 0 ? args[outputIndex + 1] : undefined;
  const format = formatIndex >= 0 ? args[formatIndex + 1] : 'markdown';
  if (args.includes('--help')) {
    process.stdout.write(
      'Usage: bun run roadmap:progress [--lifecycle-snapshot <file>] [--format markdown|json|orm-plan-sync] [--output <file>]\n'
    );
    return;
  }
  if (
    args.some(
      (arg) =>
        arg.startsWith('--') && !['--lifecycle-snapshot', '--output', '--format'].includes(arg)
    )
  )
    throw new Error('Unknown roadmap progress option.');
  if (snapshotIndex >= 0 && (!snapshotPath || snapshotPath.startsWith('--')))
    throw new Error('--lifecycle-snapshot requires a file path.');
  if (outputIndex >= 0 && (!outputPath || outputPath.startsWith('--')))
    throw new Error('--output requires a repository-relative path.');
  if (formatIndex >= 0 && (!format || format.startsWith('--')))
    throw new Error('--format must be markdown, json, or orm-plan-sync.');
  if (!['markdown', 'json', 'orm-plan-sync'].includes(format))
    throw new Error('--format must be markdown, json, or orm-plan-sync.');
  const resolveInsideRepository = (relativePath, flag) => {
    const absolutePath = path.resolve(repositoryRoot, relativePath);
    if (absolutePath === repositoryRoot || !absolutePath.startsWith(`${repositoryRoot}${path.sep}`))
      throw new Error(`${flag} must stay inside the repository.`);
    return absolutePath;
  };
  const sha = git(['rev-parse', 'HEAD']);
  const sourceDirty = git(['status', '--porcelain']).length > 0;
  const generatedAt = new Date().toISOString();
  const [index, roadmap] = await Promise.all([
    loadRoadmapIndex(repositoryRoot),
    readFile(path.join(repositoryRoot, 'ROADMAP.md'), 'utf8'),
  ]);
  let lifecycleByTask;
  if (snapshotPath) {
    const snapshot = JSON.parse(
      await readFile(resolveInsideRepository(snapshotPath, '--lifecycle-snapshot'), 'utf8')
    );
    lifecycleByTask = projectLifecycleSnapshot({
      snapshot,
      tasks: index.tasks,
      issues: [],
      repositoryId: snapshot.repositoryId,
      sourceSha: sha,
      now: Date.parse(generatedAt),
    });
  }
  execFileSync('bun', [path.join(repositoryRoot, 'scripts/roadmap/validate-roadmap.mjs')], {
    cwd: repositoryRoot,
    stdio: 'ignore',
  });
  let output;
  if (format === 'orm-plan-sync') {
    const payload = buildOrmPlanSyncPayload({
      tasks: index.tasks,
      roadmap,
      manifest: index.manifest,
      lifecycleByTask,
    });
    output = `${JSON.stringify(payload, null, 2)}\n`;
  } else {
    const report = buildRoadmapProgress({
      tasks: index.tasks,
      roadmap,
      sourceSha: sha,
      sourceDirty,
      generatedAt,
      lifecycleByTask,
    });
    output =
      format === 'json'
        ? `${JSON.stringify(report, null, 2)}\n`
        : renderRoadmapProgressMarkdown(report);
  }
  if (outputPath) {
    await writeFile(resolveInsideRepository(outputPath, '--output'), output, 'utf8');
    process.stdout.write(`Wrote roadmap progress report for ${sha}.\n`);
  } else process.stdout.write(output);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  });
}
