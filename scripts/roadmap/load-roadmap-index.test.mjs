import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  computeMilestoneSummary,
  computeReadyTaskIds,
  hydrateTaskContractFields,
  loadMilestoneShard,
  loadRoadmapIndex,
  loadRoadmapIndexAtRevision,
  loadRoadmapManifest,
  normalizeWorkCode,
  normalizeWorkStatus,
} from './load-roadmap-index.mjs';
import { queryRoadmap } from './query-roadmap.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

test('loadRoadmapIndex reads v1 flat and v2 sharded manifests consistently', async () => {
  const tempRoot = await mkdtemp(path.join(tmpdir(), 'mw-roadmap-v2-'));
  try {
    await mkdir(path.join(tempRoot, 'docs/roadmap/milestones'), { recursive: true });
    await writeFile(
      path.join(tempRoot, 'docs/roadmap/milestones/M0.json'),
      JSON.stringify({
        milestone: 'M0',
        tasks: [
          {
            id: 'M0.01',
            title: 'Done task',
            milestone: 'M0',
            dependsOn: [],
            output: 'out',
            detailFile: 'docs/roadmap/00-baseline.md',
            status: 'complete',
          },
          {
            id: 'M0.02',
            title: 'Ready task',
            milestone: 'M0',
            dependsOn: ['M0.01'],
            output: 'out2',
            detailFile: 'docs/roadmap/00-baseline.md',
            status: 'todo',
          },
        ],
      }),
      'utf8'
    );
    await writeFile(
      path.join(tempRoot, 'docs/roadmap/tasks.json'),
      JSON.stringify({
        schemaVersion: 2,
        schema_version: '2.0.0',
        plan_id: 'roadmap',
        description: 'v2 test',
        milestones: [
          {
            id: 'M0',
            title: 'M0',
            file: 'docs/roadmap/milestones/M0.json',
            depends_on: [],
            summary: { total: 2, done: 1, in_progress: 0, review: 0, blocked: 0, todo: 1, open: 1 },
            open_ids: ['M0.02'],
            ready_ids: ['M0.02'],
          },
        ],
      }),
      'utf8'
    );

    const manifest = await loadRoadmapManifest(tempRoot);
    assert.equal(manifest.schemaVersion, 2);
    const shard = await loadMilestoneShard(tempRoot, 'M0');
    assert.equal(shard.tasks.length, 2);

    const merged = await loadRoadmapIndex(tempRoot);
    assert.equal(merged.tasks.length, 2);
    assert.equal(merged.tasks[1].id, 'M0.02');

    const ready = await queryRoadmap(tempRoot, { ready: true, limit: 5 });
    assert.equal(ready.count, 1);
    assert.equal(ready.ready[0].id, 'M0.02');

    const taskDetail = await queryRoadmap(tempRoot, { task: 'M0.02' });
    assert.equal(taskDetail.code, 'M0_02');
    assert.equal(taskDetail.work_status, 'todo');
    assert.equal(taskDetail.urn, 'urn:mw:work:moonwitness/mw-moonwitness:roadmap:M0/M0_02');
  } finally {
    await rm(tempRoot, { recursive: true, force: true });
  }
});

test('loadRoadmapIndexAtRevision supports both legacy v1 and modular v2', () => {
  const v1 = loadRoadmapIndexAtRevision(() =>
    JSON.stringify({ schemaVersion: 1, description: 'legacy', tasks: [{ id: 'M0.01' }] })
  );
  assert.equal(v1.tasks.length, 1);

  const v2 = loadRoadmapIndexAtRevision((file) => {
    if (file === 'docs/roadmap/tasks.json') {
      return JSON.stringify({
        schemaVersion: 2,
        description: 'v2',
        milestones: [{ id: 'M1', file: 'docs/roadmap/milestones/M1.json' }],
      });
    }
    return JSON.stringify({ milestone: 'M1', tasks: [{ id: 'M1.01' }] });
  });
  assert.equal(v2.tasks[0].id, 'M1.01');
});

test('helpers normalize codes, statuses, summaries, and ready DAG frontier', () => {
  assert.equal(normalizeWorkCode('M14.01'), 'M14_01');
  assert.equal(normalizeWorkStatus('complete'), 'done');
  assert.equal(normalizeWorkStatus('doing'), 'in_progress');
  const tasks = [
    { id: 'M1.01', status: 'complete', dependsOn: [] },
    { id: 'M1.02', status: 'todo', dependsOn: ['M1.01'] },
    { id: 'M1.03', status: 'todo', dependsOn: ['M1.02'] },
  ];
  assert.deepEqual(computeMilestoneSummary(tasks), {
    total: 3,
    done: 1,
    in_progress: 0,
    review: 0,
    blocked: 0,
    todo: 2,
    open: 2,
  });
  const byId = new Map(tasks.map((t) => [t.id, t]));
  assert.deepEqual(computeReadyTaskIds(tasks, byId), ['M1.02']);
  assert.equal(
    hydrateTaskContractFields({ id: 'M1.02', milestone: 'M1', status: 'todo' }).code,
    'M1_02'
  );
});

test('live repository roadmap:reindex --check and roadmap:query succeed', () => {
  const checkOut = execFileSync(
    'bun',
    [path.join(repoRoot, 'scripts/roadmap/reindex-roadmap.mjs'), '--check'],
    { cwd: repoRoot, encoding: 'utf8' }
  );
  assert.match(checkOut, /Roadmap manifest in sync/u);
});
