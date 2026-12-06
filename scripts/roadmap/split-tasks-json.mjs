import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const indexPath = path.join(root, 'docs/roadmap/tasks.json');
const milestonesDir = path.join(root, 'docs/roadmap/milestones');

const legacy = JSON.parse(await readFile(indexPath, 'utf8'));
if (!Array.isArray(legacy.tasks)) {
  console.error('tasks.json is already modular (no top-level "tasks" array). Nothing to do.');
  process.exit(0);
}

const groups = new Map();
for (const task of legacy.tasks) {
  const m = task.milestone;
  if (!groups.has(m)) groups.set(m, []);
  groups.get(m).push(task);
}

await mkdir(milestonesDir, { recursive: true });

const manifestEntries = [];
for (const [milestone, tasks] of [...groups.entries()].sort(([a], [b]) => {
  const na = Number(a.slice(1));
  const nb = Number(b.slice(1));
  if (a[0] !== b[0]) return a[0] === 'M' ? -1 : 1;
  return na - nb;
})) {
  const file = `docs/roadmap/milestones/${milestone}.json`;
  const body = { milestone, tasks };
  await writeFile(path.join(root, file), JSON.stringify(body, null, 2) + '\n', 'utf8');
  manifestEntries.push({ id: milestone, file });
  console.log(`wrote ${file} (${tasks.length} tasks)`);
}

const manifest = {
  schemaVersion: 2,
  description: legacy.description,
  milestones: manifestEntries,
};
await writeFile(indexPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
console.log(
  `\nwrote ${path.relative(root, indexPath)} with ${manifestEntries.length} milestone entries`
);
console.log(`Total tasks: ${legacy.tasks.length}`);
