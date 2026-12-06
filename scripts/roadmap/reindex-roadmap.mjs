import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  DEFAULT_ROADMAP_REPO,
  compareMilestoneIds,
  computeMilestoneSummary,
  computeReadyTaskIds,
  parseRoadmapCheckboxes,
  resolveEffectiveTaskStatus,
} from './load-roadmap-index.mjs';

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const DEFAULT_DESCRIPTION =
  'Sharded WorkGraph v2 roadmap manifest (Tier 0 index). Milestone shards live in docs/roadmap/milestones/*.json; ROADMAP.md owns accepted completion checkboxes; evidence proves completion. See ISSUE-SYNC-CONTRACT.md.';

const K_SERIES_TITLES = {
  K0: 'K0 — Centralization, Rights & Privacy Foundation',
  K1: 'K1 — Knowledge Schemas, Identity & Provenance',
  K2: 'K2 — Offline Ingestion, Corpus & Source Lookup',
  K3: 'K3 — Assertions, Evidence Links & Review Graph',
  K4: 'K4 — Lexical, Semantic & Alignment Engine',
  K5: 'K5 — Local Memory, Witness & Story Canon',
  K6: 'K6 — Mizan Evaluation & Case Workflow',
  K7: 'K7 — Local AI Runtime & Safety Isolation',
  K8: 'K8 — Knowledge Explorer, Workbench & Public Shell',
  K9: 'K9 — Knowledge CI, Security & Release Readiness',
};

function parseRoadmapSectionTitles(roadmapMarkdown) {
  const titles = new Map();
  for (const line of roadmapMarkdown.split(/\r?\n/u)) {
    const match = /^##\s+(M\d+)\s+[—-]\s+(.+)$/u.exec(line.trim());
    if (match) {
      titles.set(match[1], `${match[1]} — ${match[2].trim()}`);
    }
  }
  return titles;
}

/**
 * Build the deterministic v2 sharded manifest from `docs/roadmap/milestones/*.json`.
 *
 * @param {string} root
 */
export async function buildRoadmapManifest(root = repositoryRoot) {
  const milestonesDir = path.join(root, 'docs/roadmap/milestones');
  const roadmapPath = path.join(root, 'ROADMAP.md');

  const [files, roadmapMarkdown] = await Promise.all([
    readdir(milestonesDir),
    readFile(roadmapPath, 'utf8').catch(() => ''),
  ]);
  const sectionTitles = parseRoadmapSectionTitles(roadmapMarkdown);
  const checkboxMap = parseRoadmapCheckboxes(roadmapMarkdown);

  const milestoneFiles = files
    .filter((file) => /^(?:M|K)\d+\.json$/u.test(file))
    .sort((left, right) =>
      compareMilestoneIds(left.replace(/\.json$/u, ''), right.replace(/\.json$/u, ''))
    );

  /** @type {Array<{ id: string, file: string, data: { milestone: string, title?: string, spec_file?: string, tasks: object[] } }>} */
  const shards = [];
  const allById = new Map();

  for (const file of milestoneFiles) {
    const relativeFile = `docs/roadmap/milestones/${file}`;
    const shard = JSON.parse(await readFile(path.join(root, relativeFile), 'utf8'));
    const id = shard.milestone ?? file.replace(/\.json$/u, '');
    shards.push({ id, file: relativeFile, data: shard });
    for (const task of shard.tasks ?? []) {
      if (task?.id) allById.set(task.id, task);
    }
  }

  const allTasks = shards.flatMap((shard) => shard.data.tasks ?? []);
  const milestoneEntries = shards.map(({ id, file, data }) => {
    const tasks = data.tasks ?? [];
    const detailFiles = [...new Set(tasks.map((task) => task.detailFile).filter(Boolean))];
    const specFile = data.spec_file ?? detailFiles[0];
    const dependsOnMilestones = [
      ...new Set(
        tasks
          .flatMap((task) => (Array.isArray(task.dependsOn) ? task.dependsOn : []))
          .map((depId) => allById.get(depId)?.milestone)
          .filter((depMilestone) => typeof depMilestone === 'string' && depMilestone !== id)
      ),
    ].sort(compareMilestoneIds);

    const openIds = tasks
      .filter((task) => {
        const effective = resolveEffectiveTaskStatus(task, checkboxMap);
        return effective !== 'done' && effective !== 'skipped';
      })
      .map((task) => task.id);
    const readyIds = computeReadyTaskIds(tasks, allById, checkboxMap);
    const title = data.title ?? sectionTitles.get(id) ?? K_SERIES_TITLES[id] ?? id;

    return {
      id,
      title,
      file,
      ...(specFile ? { spec_file: specFile } : {}),
      depends_on: dependsOnMilestones,
      summary: computeMilestoneSummary(tasks, checkboxMap),
      open_ids: openIds,
      ready_ids: readyIds,
    };
  });

  return {
    $schema: './plan.schema.json',
    schemaVersion: 2,
    schema_version: '2.0.0',
    plan_id: 'roadmap',
    title: 'MoonWitness Master Delivery Roadmap',
    description: DEFAULT_DESCRIPTION,
    repo: { ...DEFAULT_ROADMAP_REPO },
    adr_file: 'docs/decisions/0001-platform-contracts.md',
    execution_policy: {
      max_attempts_per_task: 3,
      default_model_tier: 'standard',
      escalation_chain: ['fast', 'standard', 'deep', 'human'],
      require_clean_scope: true,
      auto_commit: false,
    },
    projections: {
      github_fold_mode: 'task',
      taskos_project: 'mw-moonwitness-roadmap',
      orm_project_code: 'roadmap',
      roadmap_checklist: 'ROADMAP.md',
    },
    summary: computeMilestoneSummary(allTasks, checkboxMap),
    milestones: milestoneEntries,
  };
}

export async function runReindex(root = repositoryRoot, { check = false, json = false } = {}) {
  const manifestPath = path.join(root, 'docs/roadmap/tasks.json');
  const manifest = await buildRoadmapManifest(root);
  const rendered = `${JSON.stringify(manifest, null, 2)}\n`;

  if (check) {
    let inSync = false;
    try {
      const existing = await readFile(manifestPath, 'utf8');
      inSync = JSON.stringify(JSON.parse(existing)) === JSON.stringify(manifest);
    } catch {
      // intentionally left empty
    }
    if (!inSync) {
      const message =
        'docs/roadmap/tasks.json is out of sync with docs/roadmap/milestones/*.json. Run `bun run roadmap:reindex`.';
      if (json) {
        process.stdout.write(`${JSON.stringify({ ok: false, error: message }, null, 2)}\n`);
      } else {
        process.stderr.write(`${message}\n`);
      }
      process.exitCode = 1;
      return { ok: false, manifest };
    }
    if (json) {
      process.stdout.write(
        `${JSON.stringify({ ok: true, milestones: manifest.milestones.length, summary: manifest.summary }, null, 2)}\n`
      );
    } else {
      process.stdout.write(
        `Roadmap manifest in sync (${manifest.milestones.length} milestones, ${manifest.summary.total} tasks, ${manifest.summary.open} open).\n`
      );
    }
    return { ok: true, manifest };
  }

  await writeFile(manifestPath, rendered, 'utf8');
  if (json) {
    process.stdout.write(
      `${JSON.stringify({ ok: true, milestones: manifest.milestones.length, summary: manifest.summary }, null, 2)}\n`
    );
  } else {
    process.stdout.write(
      `Wrote docs/roadmap/tasks.json (${manifest.milestones.length} milestones, ${manifest.summary.total} tasks, ${manifest.summary.open} open, ${rendered.split('\n').length - 1} lines).\n`
    );
  }
  return { ok: true, manifest };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = new Set(process.argv.slice(2));
  runReindex(repositoryRoot, { check: args.has('--check'), json: args.has('--json') }).catch(
    (error) => {
      process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
      process.exitCode = 1;
    }
  );
}
