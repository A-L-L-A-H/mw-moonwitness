import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const DEFAULT_ROADMAP_REPO = {
  org: 'moonwitness',
  name: 'mw-moonwitness',
  target_branch: 'dev',
};

/**
 * Normalize a dotted roadmap ID (e.g. `M14.01`) into a URN/ORM-safe code (`M14_01`).
 * @param {string} rawCode
 * @returns {string}
 */
export function normalizeWorkCode(rawCode) {
  return String(rawCode)
    .trim()
    .replace(/[^A-Za-z0-9_-]/gu, '_');
}

/**
 * Normalize legacy roadmap or WorkGraph status into canonical WorkStatus.
 * @param {string | undefined} status
 * @returns {'backlog' | 'todo' | 'in_progress' | 'review' | 'blocked' | 'done' | 'skipped' | 'cancelled'}
 */
export function normalizeWorkStatus(status) {
  switch ((status ?? 'todo').trim().toLowerCase()) {
    case 'backlog':
    case 'draft':
    case 'planned':
      return 'backlog';
    case 'todo':
    case 'open':
    case 'pending':
    case 'ready':
      return 'todo';
    case 'in_progress':
    case 'in-progress':
    case 'doing':
    case 'running':
      return 'in_progress';
    case 'review':
    case 'in_review':
    case 'code_review':
      return 'review';
    case 'blocked':
      return 'blocked';
    case 'done':
    case 'complete':
    case 'completed':
    case 'closed':
      return 'done';
    case 'skipped':
      return 'skipped';
    case 'cancelled':
    case 'canceled':
    case 'archived':
      return 'cancelled';
    default:
      return 'todo';
  }
}

/**
 * Return true when a task status represents completed work.
 * @param {string | undefined} status
 * @returns {boolean}
 */
export function isTaskDoneStatus(status) {
  const normalized = normalizeWorkStatus(status);
  return normalized === 'done' || normalized === 'skipped';
}

/**
 * Map a canonical WorkStatus back to legacy roadmap index status (`todo|in_progress|blocked|complete`).
 * @param {string | undefined} status
 * @returns {'todo' | 'in_progress' | 'blocked' | 'complete'}
 */
export function toLegacyRoadmapStatus(status) {
  const normalized = normalizeWorkStatus(status);
  if (normalized === 'done' || normalized === 'skipped') return 'complete';
  if (normalized === 'in_progress' || normalized === 'review') return 'in_progress';
  if (normalized === 'blocked') return 'blocked';
  return 'todo';
}

/**
 * Sort milestone IDs deterministically: M0..Mn, then K0..Kn.
 * @param {string} left
 * @param {string} right
 * @returns {number}
 */
export function compareMilestoneIds(left, right) {
  const leftPrefix = left[0] ?? '';
  const rightPrefix = right[0] ?? '';
  if (leftPrefix !== rightPrefix) {
    if (leftPrefix === 'M') return -1;
    if (rightPrefix === 'M') return 1;
    return leftPrefix.localeCompare(rightPrefix);
  }
  const leftNum = Number(left.slice(1));
  const rightNum = Number(right.slice(1));
  if (Number.isFinite(leftNum) && Number.isFinite(rightNum)) {
    return leftNum - rightNum;
  }
  return left.localeCompare(right);
}

/**
 * Parse `- [x] ID` / `- [ ] ID` checkboxes from ROADMAP.md.
 * @param {string} roadmapMarkdown
 * @returns {Map<string, boolean>}
 */
export function parseRoadmapCheckboxes(roadmapMarkdown) {
  const checkedById = new Map();
  for (const line of String(roadmapMarkdown ?? '').split(/\r?\n/u)) {
    const match = /^\s*-\s*\[([ xX])\]\s+(M\d+\.\d+|K\d+-\d+)\b/u.exec(line);
    if (match) {
      checkedById.set(match[2], match[1].toLowerCase() === 'x');
    }
  }
  return checkedById;
}

/**
 * Resolve effective task status using ROADMAP.md checkbox authority when status is omitted.
 * @param {Record<string, unknown>} task
 * @param {ReadonlyMap<string, boolean>=} checkboxMap
 */
export function resolveEffectiveTaskStatus(task, checkboxMap) {
  const id = typeof task?.id === 'string' ? task.id : '';
  const explicit = typeof task?.status === 'string' ? task.status : undefined;
  if (checkboxMap?.get(id) === true) {
    return explicit && isTaskDoneStatus(explicit) ? normalizeWorkStatus(explicit) : 'done';
  }
  return normalizeWorkStatus(explicit ?? 'todo');
}

/**
 * Compute status counts for a list of tasks.
 * @param {readonly object[]} tasks
 * @param {ReadonlyMap<string, boolean>=} checkboxMap
 */
export function computeMilestoneSummary(tasks, checkboxMap) {
  let done = 0;
  let in_progress = 0;
  let review = 0;
  let blocked = 0;
  let todo = 0;
  for (const task of tasks) {
    const status = resolveEffectiveTaskStatus(task, checkboxMap);
    if (status === 'done' || status === 'skipped') done += 1;
    else if (status === 'in_progress') in_progress += 1;
    else if (status === 'review') review += 1;
    else if (status === 'blocked') blocked += 1;
    else todo += 1;
  }
  const total = tasks.length;
  const open = total - done;
  return { total, done, in_progress, review, blocked, todo, open };
}

/**
 * Compute unblocked ready task IDs for a milestone given all tasks in the WorkGraph.
 * @param {readonly object[]} milestoneTasks
 * @param {ReadonlyMap<string, object>} allById
 * @param {ReadonlyMap<string, boolean>=} checkboxMap
 * @returns {string[]}
 */
export function computeReadyTaskIds(milestoneTasks, allById, checkboxMap) {
  const ready = [];
  for (const task of milestoneTasks) {
    const status = resolveEffectiveTaskStatus(task, checkboxMap);
    if (
      status === 'done' ||
      status === 'skipped' ||
      status === 'cancelled' ||
      status === 'blocked'
    ) {
      continue;
    }
    const deps = Array.isArray(task?.dependsOn) ? task.dependsOn : [];
    const allDepsDone = deps.every((depId) => {
      const depTask = allById.get(depId);
      const depStatus = resolveEffectiveTaskStatus(depTask, checkboxMap);
      return depStatus === 'done' || depStatus === 'skipped';
    });
    if (allDepsDone) ready.push(task.id);
  }
  return ready;
}

/**
 * Resolve shard entries from either `manifest.milestones` or `manifest.waves`.
 * @param {Record<string, unknown>} manifest
 * @returns {Array<{ id: string, file: string, spec_file?: string, title?: string }>}
 */
export function getManifestShardEntries(manifest) {
  if (Array.isArray(manifest?.milestones)) {
    return manifest.milestones.map((entry) => ({
      ...entry,
      file: entry.file ?? entry.wave_file,
    }));
  }
  if (Array.isArray(manifest?.waves)) {
    return manifest.waves.map((entry) => ({
      ...entry,
      file: entry.file ?? entry.wave_file,
    }));
  }
  return [];
}

/**
 * Read only the lightweight `docs/roadmap/tasks.json` manifest (Tier 0, ~150 lines)
 * without opening all 25 milestone shards.
 *
 * @param {string} repositoryRoot
 */
export async function loadRoadmapManifest(repositoryRoot) {
  const manifestPath = path.join(repositoryRoot, 'docs/roadmap/tasks.json');
  return JSON.parse(await readFile(manifestPath, 'utf8'));
}

/**
 * Read a single milestone shard file (`docs/roadmap/milestones/<id>.json`).
 *
 * @param {string} repositoryRoot
 * @param {string} milestoneId
 */
export async function loadMilestoneShard(repositoryRoot, milestoneId) {
  const shardPath = path.join(repositoryRoot, `docs/roadmap/milestones/${milestoneId}.json`);
  return JSON.parse(await readFile(shardPath, 'utf8'));
}

/**
 * Hydrate canonical WorkGraph metadata onto a task record without mutating legacy keys.
 * @param {Record<string, unknown>} task
 * @param {{ org: string, repo: string, planId: string }} repoMeta
 */
export function hydrateTaskContractFields(
  task,
  repoMeta = { ...DEFAULT_ROADMAP_REPO, planId: 'roadmap' }
) {
  if (!task || typeof task !== 'object') return task;
  const id = typeof task.id === 'string' ? task.id : '';
  const milestone = typeof task.milestone === 'string' ? task.milestone : '';
  const code = typeof task.code === 'string' ? task.code : id ? normalizeWorkCode(id) : '';
  const repoName = repoMeta.name ?? repoMeta.repo ?? DEFAULT_ROADMAP_REPO.name;
  const urn =
    typeof task.urn === 'string'
      ? task.urn
      : id && milestone
        ? `urn:mw:work:${repoMeta.org}/${repoName}:${repoMeta.planId}:${milestone}/${code}`
        : undefined;
  return {
    ...task,
    ...(urn ? { urn } : {}),
    ...(code ? { code } : {}),
    ...(id ? { display_code: task.display_code ?? id } : {}),
    work_status: normalizeWorkStatus(typeof task.status === 'string' ? task.status : 'todo'),
  };
}

/**
 * Load the modular roadmap task index.
 *
 * Supports both:
 * - `schemaVersion: 2` modular manifest (`milestones[]` / `waves[]`)
 * - `schemaVersion: 1` flat legacy index (`tasks[]`)
 *
 * Returns `{ schemaVersion, schema_version, description, milestones, manifest, tasks }`
 * so legacy callers reading `index.tasks` continue working unchanged while new callers
 * can inspect `index.manifest` and `index.milestones`.
 *
 * @param {string} repositoryRoot absolute repository root
 */
export async function loadRoadmapIndex(repositoryRoot) {
  const manifest = await loadRoadmapManifest(repositoryRoot);

  // Already-flat legacy index (schemaVersion 1) — return as-is.
  if (Array.isArray(manifest.tasks)) return manifest;

  const entries = getManifestShardEntries(manifest);
  if (entries.length === 0) throw new Error('Roadmap task index is invalid.');

  /** @type {object[]} */
  const tasks = [];
  for (const entry of entries) {
    const relativePath = entry.file;
    if (typeof relativePath !== 'string') {
      throw new Error(`Roadmap milestone entry is missing a "file": ${JSON.stringify(entry)}`);
    }
    const milestonePath = path.join(repositoryRoot, relativePath);
    const milestone = JSON.parse(await readFile(milestonePath, 'utf8'));
    if (!Array.isArray(milestone.tasks)) {
      throw new Error(`Roadmap milestone file ${relativePath} must contain a "tasks" array.`);
    }
    tasks.push(...milestone.tasks);
  }

  const result = {
    schemaVersion: manifest.schemaVersion ?? 2,
    ...(manifest.schema_version ? { schema_version: manifest.schema_version } : {}),
    ...(manifest.plan_id ? { plan_id: manifest.plan_id } : {}),
    description: manifest.description ?? '',
    milestones: entries,
    tasks,
  };
  Object.defineProperty(result, 'manifest', { value: manifest, enumerable: false });
  return result;
}

/**
 * Synchronous variant that reads the manifest and every milestone file through
 * the supplied `readAtRevision(file)` accessor (used by Git-revision callers).
 *
 * @param {(file: string) => string} readAtRevision
 */
export function loadRoadmapIndexAtRevision(readAtRevision) {
  const manifest = JSON.parse(readAtRevision('docs/roadmap/tasks.json'));
  if (Array.isArray(manifest.tasks)) return manifest;

  const entries = getManifestShardEntries(manifest);
  if (entries.length === 0) throw new Error('Roadmap task index is invalid.');

  /** @type {object[]} */
  const tasks = [];
  for (const entry of entries) {
    const relativePath = entry.file;
    if (typeof relativePath !== 'string') {
      throw new Error(`Roadmap milestone entry is missing a "file": ${JSON.stringify(entry)}`);
    }
    const milestone = JSON.parse(readAtRevision(relativePath));
    if (!Array.isArray(milestone.tasks)) {
      throw new Error(`Roadmap milestone file ${relativePath} must contain a "tasks" array.`);
    }
    tasks.push(...milestone.tasks);
  }

  const result = {
    schemaVersion: manifest.schemaVersion ?? 2,
    ...(manifest.schema_version ? { schema_version: manifest.schema_version } : {}),
    ...(manifest.plan_id ? { plan_id: manifest.plan_id } : {}),
    description: manifest.description ?? '',
    milestones: entries,
    tasks,
  };
  Object.defineProperty(result, 'manifest', { value: manifest, enumerable: false });
  return result;
}
