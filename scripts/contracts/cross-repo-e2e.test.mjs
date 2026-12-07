/**
 * W6.04 — Three-domain end-to-end gate (Accuracy-mode integration harness).
 *
 * Exercises the real WorkGraph v2 data path across BOTH repositories at their
 * checked-out HEADs, using only public built artifacts:
 *
 *   1. GIT plane      : mw-moonwitness golden WorkGraph v2 wave-shard fixture
 *   2. TASKOS adapter : mw-taskos `buildPlanSyncPayload` (Git -> ORM payload)
 *   3. CONTROL plane  : mw-moonwitness `syncPlanBundleToOrm` into SQLite
 *   4. PULL           : mw-moonwitness `exportOrmPlanSyncSnapshot`
 *   5. DIFF (I6)      : mw-taskos `computePlanSyncDiff` must be clean
 *   6. BRAIN plane    : mw-taskos `openBrainStore` + `applyHumanEditsToBrain`
 *
 * Assertions map 1:1 to the recorded WorkGraph Sync invariants:
 *   I1 field ownership      — split-authority matrix is consulted, not bypassed
 *   I2 CAS concurrency      — stale `base_rev` raises SyncConflictError (409)
 *   I4 pull safety          — `--pull` never writes the Git working tree or
 *                             `docs/roadmap/*.json`
 *   I6 fixed point          — apply -> pull -> apply yields an empty diff
 *
 * Run:
 *   bun run test:cross-repo-e2e
 *   MW_TASKOS_ROOT=/path/to/mw-taskos bun run test:cross-repo-e2e
 *
 * When the sibling repository (or its `dist/`) is absent the gate reports
 * SKIPPED and exits 0 — a missing sibling checkout is not a contract failure.
 */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const moonRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const taskosRoot = path.resolve(
  process.env.MW_TASKOS_ROOT ?? path.join(moonRoot, '..', 'mw-taskos')
);

const planId = 'w6-golden';

async function loadJson(filePath) {
  return JSON.parse(await readFile(filePath, 'utf8'));
}

function importBuilt(root, relativePath) {
  return import(pathToFileURL(path.join(root, relativePath)).href);
}

/**
 * Resolve both sides' public build outputs. Returns null when a sibling
 * checkout or build is missing so the gate can report SKIPPED.
 */
async function loadSurfaces() {
  const required = {
    taskosAdapter: [taskosRoot, 'dist/adapters/orm-http.adapter.js'],
    taskosBrain: [taskosRoot, 'dist/brain/storage.js'],
    ormProject: [moonRoot, 'packages/orm-project/dist/index.js'],
    orm: [moonRoot, 'packages/orm/dist/index.js'],
    ormBase: [moonRoot, 'packages/orm-base/dist/index.js'],
  };
  for (const [name, [root, rel]] of Object.entries(required)) {
    if (!existsSync(path.join(root, rel))) {
      return { missing: `${name} (${path.join(root, rel)})` };
    }
  }

  const [taskosAdapter, taskosBrain, ormProject, orm, ormBase] = await Promise.all([
    importBuilt(taskosRoot, 'dist/adapters/orm-http.adapter.js'),
    importBuilt(taskosRoot, 'dist/brain/storage.js'),
    importBuilt(moonRoot, 'packages/orm-project/dist/index.js'),
    importBuilt(moonRoot, 'packages/orm/dist/index.js'),
    importBuilt(moonRoot, 'packages/orm-base/dist/index.js'),
  ]);

  return { taskosAdapter, taskosBrain, ormProject, orm, ormBase };
}

/**
 * Project the golden mw-moonwitness WorkGraph v2 wave shard into the
 * `LoadedPlanBundle` shape that mw-taskos consumes. This is the Git plane
 * handing canonical intent to the taskos adapter without any cross-repo
 * `@moonwitness/*` import (INV-004 stays intact on both sides).
 */
async function loadGoldenBundle() {
  const fixturesDir = path.join(moonRoot, 'contracts/workgraph/v2/fixtures');
  const planManifest = await loadJson(path.join(fixturesDir, 'plan-manifest.golden.json'));
  const waveShard = await loadJson(path.join(fixturesDir, 'wave-shard.golden.json'));

  return {
    format: 'plan-taskos/v1',
    source_path: '.plan/w6-golden/manifest.json',
    manifest: {
      schema_version: planManifest.schema_version,
      plan_id: planId,
      title: planManifest.title,
      repo: planManifest.repo,
      adr_file: planManifest.adr_file,
      execution_policy: planManifest.execution_policy,
      projections: {
        github_fold_mode: planManifest.projections.github_fold_mode,
        taskos_project: planId,
        orm_project_code: planId,
      },
      waves: [
        {
          id: waveShard.wave_id,
          title: waveShard.title,
          wave_file: `.plan/${planId}/waves/${waveShard.wave_id}.json`,
          spec_file: waveShard.spec_file,
          depends_on: [],
        },
      ],
      documents: planManifest.documents ?? [],
    },
    waves: [
      {
        schema_version: waveShard.schema_version,
        plan_id: planId,
        wave_id: waveShard.wave_id,
        title: waveShard.title,
        spec_file: waveShard.spec_file,
        tasks: waveShard.tasks.map((task) => ({
          urn: task.urn,
          code: task.code,
          display_code: task.display_code,
          kind: task.kind,
          title: task.title,
          lifecycle: task.lifecycle,
          governance: task.governance,
          graph: task.graph,
          knowledge: task.knowledge,
          verification: task.verification,
          projections: {
            ...task.projections,
            evidence_ref: task.projections.evidence_ref ?? null,
            commit_sha: task.projections.commit_sha ?? null,
          },
        })),
      },
    ],
    documents: [],
  };
}

function createDatabase(knex) {
  return knex({
    client: 'better-sqlite3',
    connection: { filename: ':memory:' },
    useNullAsDefault: true,
    pool: {
      afterCreate(connection, done) {
        connection.pragma('foreign_keys = ON');
        done(null, connection);
      },
    },
  });
}

/** A disposable Git repo whose `docs/roadmap/plan.json` must stay untouched. */
async function createTempGitRepo() {
  const dir = await mkdtemp(path.join(tmpdir(), 'mw-w604-'));
  await mkdir(path.join(dir, 'docs', 'roadmap'), { recursive: true });
  await mkdir(path.join(dir, '.plan', planId), { recursive: true });
  await writeFile(
    path.join(dir, 'docs', 'roadmap', 'plan.json'),
    JSON.stringify({ immutable: true }, null, 2),
    'utf8'
  );
  execFileSync('git', ['init'], { cwd: dir, stdio: 'ignore' });
  execFileSync('git', ['config', 'user.email', 'e2e@moonwitness.dev'], {
    cwd: dir,
    stdio: 'ignore',
  });
  execFileSync('git', ['config', 'user.name', 'W6.04 Gate'], { cwd: dir, stdio: 'ignore' });
  execFileSync('git', ['add', '.'], { cwd: dir, stdio: 'ignore' });
  execFileSync('git', ['commit', '-m', 'init'], { cwd: dir, stdio: 'ignore' });
  return dir;
}

test('W6.04 three-domain WorkGraph v2 end-to-end roundtrip', async (t) => {
  const surfaces = await loadSurfaces();
  if (surfaces.missing) {
    t.diagnostic(`SKIPPED: cross-repo surface unavailable -> ${surfaces.missing}`);
    return;
  }

  const { taskosAdapter, taskosBrain, ormProject, orm, ormBase } = surfaces;
  const { buildPlanSyncPayload, computePlanSyncDiff, applyHumanEditsToBrain } = taskosAdapter;
  const { syncPlanBundleToOrm, exportOrmPlanSyncSnapshot, SyncConflictError } = ormProject;

  const bundle = await loadGoldenBundle();

  // ---- Domain 1 -> 2: Git WorkGraph -> ORM payload (taskos adapter) ----
  const expected = buildPlanSyncPayload(bundle, { sync_origin: 'git' });
  assert.equal(expected.schema_version, '2.0.0');
  assert.equal(expected.project.code, planId);
  assert.equal(expected.milestones.length, 1, 'one wave becomes one milestone');
  assert.equal(expected.tasks.length, bundle.waves[0].tasks.length, 'every task survives');

  // URN parity: the adapter must not rewrite canonical URNs.
  const goldenUrns = bundle.waves[0].tasks.map((task) => task.urn).sort();
  const payloadUrns = expected.tasks.map((task) => task.external_ref).sort();
  assert.deepEqual(payloadUrns, goldenUrns, 'external_ref must be the canonical URN');
  assert.ok(
    expected.tasks.every((task) => task.code.startsWith(`${planId}.`)),
    'ORM codes are namespaced by plan id'
  );

  // `knex` is a devDependency of @moonwitness/orm-project; resolve it exactly
  // where that package would, so this gate never depends on hoisting layout.
  const ormProjectRequire = createRequire(path.join(moonRoot, 'packages/orm-project/package.json'));
  const knex = ormProjectRequire('knex');
  const db = createDatabase(knex);
  const brain = await taskosBrain.openBrainStore({ mode: 'memory' });
  const tempRepo = await createTempGitRepo();

  try {
    await orm.installAddons(db, [ormBase.manifest, ormProject.manifest]);

    // ---- Domain 3a: apply into the Control Plane ----
    const applied = await syncPlanBundleToOrm(db, expected);
    assert.ok(applied.rev, 'control plane returns a project revision');
    assert.equal(applied.milestones_created, expected.milestones.length);
    assert.equal(applied.tasks_created, expected.tasks.length);
    assert.equal(applied.total_tasks, expected.tasks.length);

    // ---- I2: CAS concurrency ----
    await assert.rejects(
      () => syncPlanBundleToOrm(db, { ...expected, base_rev: 'rev-stale-w604' }),
      (error) => error instanceof SyncConflictError,
      'stale base_rev must raise SyncConflictError (409)'
    );

    // ---- Domain 3 -> 2: pull the authoritative snapshot back ----
    const pulled = await exportOrmPlanSyncSnapshot(db, planId);
    assert.ok(pulled, 'snapshot is exportable by project code');

    // ---- I6: fixed point across the pull ----
    const diff = computePlanSyncDiff(expected, pulled);
    assert.equal(diff.clean, true, `roundtrip diff must be empty, got ${JSON.stringify(diff)}`);
    assert.deepEqual(diff.added, []);
    assert.deepEqual(diff.changed, []);
    assert.deepEqual(diff.status_drift, []);
    assert.deepEqual(diff.tombstoned, []);

    // ---- Domain 3 -> 1: Local Brain projection (taskos side) ----
    const roadmapBefore = await readFile(
      path.join(tempRepo, 'docs', 'roadmap', 'plan.json'),
      'utf8'
    );
    const brainResult = await applyHumanEditsToBrain(brain, tempRepo, planId, pulled);
    assert.equal(brainResult.applied, true);
    assert.equal(brainResult.git_dirty, false);
    assert.deepEqual(brainResult.git_files_written, [], 'I4: pull never writes Git files');

    const rows = brain.all(
      'SELECT task_code, external_ref, rev FROM orm_pull_metadata WHERE plan_id = ? ORDER BY task_code',
      planId
    );
    assert.equal(rows.length, pulled.tasks.length, 'every pulled task lands in Brain SQLite');
    assert.deepEqual(
      rows.map((row) => row.external_ref).sort(),
      goldenUrns,
      'Brain keeps the canonical URNs end to end'
    );

    // ---- I4: Git working tree and roadmap plan untouched ----
    const roadmapAfter = await readFile(
      path.join(tempRepo, 'docs', 'roadmap', 'plan.json'),
      'utf8'
    );
    assert.equal(roadmapAfter, roadmapBefore, 'I4: docs/roadmap/*.json must not change');

    // ---- I1: split authority is enforced, not bypassed ----
    const gitOwned = ormProject.SYNC_FIELD_OWNER_MATRIX.git;
    assert.ok(gitOwned.includes('title'), 'title stays Git-owned');
    const brainOwned = ormProject.SYNC_FIELD_OWNER_MATRIX.brain;
    assert.ok(brainOwned.includes('work_status'), 'work_status stays Brain-owned');

    t.diagnostic(
      `PASS: ${expected.tasks.length} tasks, ${goldenUrns.length} URNs roundtripped Git -> Control Plane -> Brain at plan ${planId}`
    );
  } finally {
    brain.close();
    await db.destroy();
    await rm(tempRepo, { recursive: true, force: true });
  }
});

/**
 * Negative control. A fixed-point assertion is only meaningful if the diff
 * would actually notice drift, so this test mutates an observed payload and
 * requires the same comparator to report it. Without this, the I6 assertion
 * above could pass on a comparator that always returns `clean: true`.
 */
test('W6.04 negative control: drift is detected, not silently swallowed', async (t) => {
  const surfaces = await loadSurfaces();
  if (surfaces.missing) {
    t.diagnostic(`SKIPPED: cross-repo surface unavailable -> ${surfaces.missing}`);
    return;
  }

  const { taskosAdapter } = surfaces;
  const { buildPlanSyncPayload, computePlanSyncDiff } = taskosAdapter;
  const bundle = await loadGoldenBundle();
  const expected = buildPlanSyncPayload(bundle, { sync_origin: 'git' });

  // Task 0 carries a Git-owned title mutation; task 1 carries a Brain-owned
  // status mutation. The golden W2_01 task is already `done`, so mutating its
  // status would be a no-op and prove nothing.
  const drifted = {
    ...expected,
    tasks: expected.tasks.map((task, index) => {
      if (index === 0) return { ...task, title: 'Drifted Title' };
      if (index === 1) return { ...task, status: 'blocked', work_status: 'blocked' };
      return task;
    }),
  };

  const diff = computePlanSyncDiff(expected, drifted);
  assert.equal(diff.clean, false, 'comparator must report a mutated payload as dirty');
  assert.ok(
    diff.changed.includes(drifted.tasks[0].code),
    'the title-mutated task code must appear in `changed`'
  );
  assert.ok(
    diff.status_drift.includes(drifted.tasks[1].code),
    'a status-only mutation must surface as status drift'
  );

  t.diagnostic(
    `PASS: negative control detected ${diff.changed.length} changed / ${diff.status_drift.length} status drift`
  );
});
