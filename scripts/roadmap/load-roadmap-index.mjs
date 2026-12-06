import { readFile } from 'node:fs/promises';
import path from 'node:path';

/**
 * Load the modular roadmap task index.
 *
 * The canonical `docs/roadmap/tasks.json` is a lightweight manifest
 * (`schemaVersion: 2`) that lists one file per milestone under
 * `docs/roadmap/milestones/<id>.json`. Each milestone file holds
 * `{ "milestone": <id>, "tasks": [...] }`. This loader merges them into the
 * `{ schemaVersion, description, tasks }` shape the validators and consumers
 * expect, so callers keep reading `index.tasks` unchanged.
 *
 * @param {string} repositoryRoot absolute repository root
 * @returns {Promise<{ schemaVersion: number, description: string, tasks: object[] }>}
 */
export async function loadRoadmapIndex(repositoryRoot) {
  const manifestPath = path.join(repositoryRoot, 'docs/roadmap/tasks.json');
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));

  // Already-flat legacy index (schemaVersion 1) — return as-is.
  if (Array.isArray(manifest.tasks)) return manifest;

  if (!Array.isArray(manifest.milestones)) throw new Error('Roadmap task index is invalid.');

  /** @type {object[]} */
  const tasks = [];
  for (const entry of manifest.milestones) {
    const relativePath = entry.file;
    if (typeof relativePath !== 'string')
      throw new Error(`Roadmap milestone entry is missing a "file": ${JSON.stringify(entry)}`);
    const milestonePath = path.join(repositoryRoot, relativePath);
    const milestone = JSON.parse(await readFile(milestonePath, 'utf8'));
    if (!Array.isArray(milestone.tasks))
      throw new Error(`Roadmap milestone file ${relativePath} must contain a "tasks" array.`);
    tasks.push(...milestone.tasks);
  }

  return {
    schemaVersion: manifest.schemaVersion,
    description: manifest.description,
    tasks,
  };
}

/**
 * Synchronous variant that reads the manifest and every milestone file through
 * the supplied `readAtRevision(file)` accessor (used by Git-revision callers).
 *
 * @param {(file: string) => string} readAtRevision
 * @returns {{ schemaVersion: number, description: string, tasks: object[] }}
 */
export function loadRoadmapIndexAtRevision(readAtRevision) {
  const manifest = JSON.parse(readAtRevision('docs/roadmap/tasks.json'));
  if (Array.isArray(manifest.tasks)) return manifest;
  if (!Array.isArray(manifest.milestones)) throw new Error('Roadmap task index is invalid.');

  /** @type {object[]} */
  const tasks = [];
  for (const entry of manifest.milestones) {
    const relativePath = entry.file;
    if (typeof relativePath !== 'string')
      throw new Error(`Roadmap milestone entry is missing a "file": ${JSON.stringify(entry)}`);
    const milestone = JSON.parse(readAtRevision(relativePath));
    if (!Array.isArray(milestone.tasks))
      throw new Error(`Roadmap milestone file ${relativePath} must contain a "tasks" array.`);
    tasks.push(...milestone.tasks);
  }

  return {
    schemaVersion: manifest.schemaVersion,
    description: manifest.description,
    tasks,
  };
}
