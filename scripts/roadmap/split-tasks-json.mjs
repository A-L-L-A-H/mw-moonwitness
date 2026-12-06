import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compareMilestoneIds } from './load-roadmap-index.mjs';
import { runReindex } from './reindex-roadmap.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const indexPath = path.join(root, 'docs/roadmap/tasks.json');
const milestonesDir = path.join(root, 'docs/roadmap/milestones');

const existing = JSON.parse(await readFile(indexPath, 'utf8'));
if (!Array.isArray(existing.tasks)) {
  await runReindex(root, { check: false, json: false });
  process.exit(0);
}

const groups = new Map();
for (const task of existing.tasks) {
  const m = task.milestone;
  if (!groups.has(m)) groups.set(m, []);
  groups.get(m).push(task);
}

await mkdir(milestonesDir, { recursive: true });

for (const [milestone, tasks] of [...groups.entries()].sort(([a], [b]) =>
  compareMilestoneIds(a, b)
)) {
  const file = `docs/roadmap/milestones/${milestone}.json`;
  const body = { milestone, tasks };
  await writeFile(path.join(root, file), JSON.stringify(body, null, 2) + '\n', 'utf8');
  console.log(`wrote ${file} (${tasks.length} tasks)`);
}

await runReindex(root, { check: false, json: false });
