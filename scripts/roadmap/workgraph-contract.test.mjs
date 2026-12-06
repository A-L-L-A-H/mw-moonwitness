import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  DELIVERY_STAGES,
  SYNC_ORIGINS,
  WORKGRAPH_SCHEMA_VERSION,
  WORK_STATUSES,
  buildWorkUrn,
  normalizeModelTier,
  normalizeWorkCode,
  normalizeWorkStatus,
  parseWorkUrn,
} from '../../packages/types/dist/index.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const fixturesDir = path.join(root, 'contracts/workgraph/v2/fixtures');

const requireKnowledgeDep = createRequire(path.join(root, 'packages/knowledge/package.json'));
const Ajv2020 = requireKnowledgeDep('ajv/dist/2020.js').default;
const addFormats = requireKnowledgeDep('ajv-formats').default;

async function readJson(filePath) {
  return JSON.parse(await readFile(filePath, 'utf8'));
}

async function createRoadmapAjv() {
  const [planSchema, milestoneSchema, taskSchema] = await Promise.all([
    readJson(path.join(root, 'docs/roadmap/plan.schema.json')),
    readJson(path.join(root, 'docs/roadmap/milestone.schema.json')),
    readJson(path.join(root, 'docs/roadmap/task.schema.json')),
  ]);

  const ajv = new Ajv2020({ allErrors: true, strict: false });
  addFormats(ajv, { mode: 'full' });
  ajv.addSchema(planSchema);
  ajv.addSchema(planSchema, 'https://moonwitness.dev/schemas/plan.schema.json');
  ajv.addSchema(taskSchema);
  ajv.addSchema(taskSchema, 'https://moonwitness.dev/schemas/workgraph/task.schema.json');
  ajv.addSchema(milestoneSchema);

  return {
    validatePlan: ajv.compile(planSchema),
    validateMilestone: ajv.compile(milestoneSchema),
    validateTask: ajv.compile(taskSchema),
  };
}

const deliveryStageSet = new Set(DELIVERY_STAGES);
const workStatusSet = new Set(WORK_STATUSES);
const syncOriginSet = new Set(SYNC_ORIGINS);

test('packages/types exports canonical DeliveryStage (with na), WorkStatus, and SyncOrigin', () => {
  assert.equal(WORKGRAPH_SCHEMA_VERSION, '2.0.0');
  assert.ok(deliveryStageSet.has('na'));
  assert.deepEqual(DELIVERY_STAGES, ['local', 'verified_dev', 'in_main', 'released', 'na']);
  assert.deepEqual(WORK_STATUSES, [
    'backlog',
    'todo',
    'in_progress',
    'review',
    'blocked',
    'done',
    'skipped',
    'cancelled',
  ]);
  assert.deepEqual(SYNC_ORIGINS, ['git', 'brain', 'board']);
});

test('plan-manifest.golden.json and wave-shard.golden.json conform to @moonwitness/types WorkGraph v2', async () => {
  const manifest = await readJson(path.join(fixturesDir, 'plan-manifest.golden.json'));
  const wave = await readJson(path.join(fixturesDir, 'wave-shard.golden.json'));

  assert.equal(manifest.plan_id, wave.plan_id);
  assert.equal(manifest.repo.org, 'moonwitness');
  assert.equal(manifest.repo.name, 'mw-moonwitness');
  assert.ok(Array.isArray(manifest.waves) && manifest.waves.length >= 1);
  assert.ok(manifest.waves.some((w) => w.id === wave.wave_id));

  for (const doc of manifest.documents ?? []) {
    assert.match(doc.urn, /^urn:mw:doc:/u);
  }

  const taskCodes = new Set();
  const stagesSeen = new Set();
  for (const task of wave.tasks) {
    const parsed = parseWorkUrn(task.urn);
    assert.ok(parsed, `Invalid URN: ${task.urn}`);
    assert.equal(parsed.planId, wave.plan_id);
    assert.equal(parsed.waveId, wave.wave_id);
    assert.equal(parsed.taskCode, task.code);
    assert.equal(
      buildWorkUrn({
        org: manifest.repo.org,
        repo: manifest.repo.name,
        planId: wave.plan_id,
        waveId: wave.wave_id,
        taskCode: task.display_code ?? task.code,
      }),
      task.urn
    );
    assert.equal(normalizeWorkCode(task.display_code ?? task.code), task.code);
    assert.ok(workStatusSet.has(task.lifecycle.status));
    assert.ok(deliveryStageSet.has(task.lifecycle.delivery_stage));
    stagesSeen.add(task.lifecycle.delivery_stage);
    assert.ok(normalizeModelTier(task.lifecycle.model_tier));
    taskCodes.add(task.code);
  }

  assert.ok(stagesSeen.has('na'), 'wave-shard.golden.json must exercise delivery_stage="na"');
  for (const task of wave.tasks) {
    for (const dep of task.graph.depends_on) {
      assert.ok(taskCodes.has(dep), `Missing dependency ${dep}`);
    }
  }
});

test('roadmap golden fixtures and live docs/roadmap/tasks.json validate against docs/roadmap schemas', async () => {
  const { validatePlan, validateMilestone } = await createRoadmapAjv();

  const roadmapPlan = await readJson(path.join(fixturesDir, 'roadmap-plan.golden.json'));
  const roadmapMilestone = await readJson(path.join(fixturesDir, 'roadmap-milestone.golden.json'));

  assert.equal(validatePlan(roadmapPlan), true, JSON.stringify(validatePlan.errors));
  assert.equal(validateMilestone(roadmapMilestone), true, JSON.stringify(validateMilestone.errors));

  for (const task of roadmapMilestone.tasks) {
    assert.equal(normalizeWorkCode(task.id), task.code);
    const parsed = parseWorkUrn(task.urn);
    assert.ok(parsed, `Invalid roadmap URN: ${task.urn}`);
    assert.equal(parsed.waveId, roadmapMilestone.milestone);
    assert.equal(parsed.taskCode, task.code);
    assert.ok(deliveryStageSet.has(task.delivery_stage));
    assert.ok(workStatusSet.has(normalizeWorkStatus(task.status)));
  }

  const liveIndex = await readJson(path.join(root, 'docs/roadmap/tasks.json'));
  assert.equal(validatePlan(liveIndex), true, JSON.stringify(validatePlan.errors));
  const m0 = await readJson(path.join(root, 'docs/roadmap/milestones/M0.json'));
  assert.equal(validateMilestone(m0), true, JSON.stringify(validateMilestone.errors));
});

test('orm-plan-sync.golden.json and work-contract.golden.json satisfy sync & WorkContract contracts', async () => {
  const planSync = await readJson(path.join(fixturesDir, 'orm-plan-sync.golden.json'));
  const workContract = await readJson(path.join(fixturesDir, 'work-contract.golden.json'));

  assert.equal(planSync.schema_version, WORKGRAPH_SCHEMA_VERSION);
  assert.ok(syncOriginSet.has(planSync.origin));
  assert.ok(parseWorkUrn(planSync.project.external_ref));

  for (const ms of planSync.milestones) {
    const parsed = parseWorkUrn(ms.external_ref);
    assert.ok(parsed);
    assert.equal(parsed.planId, planSync.project.code);
    if (ms.origin !== undefined) assert.ok(syncOriginSet.has(ms.origin));
  }

  const codes = new Set(planSync.tasks.map((t) => t.code));
  for (const task of planSync.tasks) {
    const parsed = parseWorkUrn(task.external_ref);
    assert.ok(parsed, `Invalid task external_ref: ${task.external_ref}`);
    assert.ok(workStatusSet.has(task.work_status));
    assert.ok(deliveryStageSet.has(task.delivery_stage));
    if (task.origin !== undefined) assert.ok(syncOriginSet.has(task.origin));
    for (const dep of task.depends_on) {
      assert.ok(codes.has(dep), `Unknown depends_on: ${dep}`);
    }
  }

  const wcParsed = parseWorkUrn(workContract.task_urn);
  assert.ok(wcParsed, `Invalid work-contract task_urn: ${workContract.task_urn}`);
  assert.ok(workStatusSet.has(workContract.work_status));
  assert.ok(deliveryStageSet.has(workContract.delivery_stage));
  assert.ok(syncOriginSet.has(workContract.origin));
  assert.equal(typeof workContract.rev, 'string');
  assert.equal(typeof workContract.base_rev, 'string');
});

test('urn-vectors.json round-trips canonical URNs and rejects invalid URNs and codes', async () => {
  const vectors = await readJson(path.join(fixturesDir, 'urn-vectors.json'));
  assert.ok(Array.isArray(vectors.valid) && vectors.valid.length >= 4);

  for (const vec of vectors.valid) {
    const built = buildWorkUrn({
      org: vec.org,
      repo: vec.repo,
      planId: vec.plan_id,
      ...(vec.wave_id ? { waveId: vec.wave_id } : {}),
      ...((vec.display_code ?? vec.code) ? { taskCode: vec.display_code ?? vec.code } : {}),
      ...(vec.ac_id ? { acId: vec.ac_id } : {}),
    });
    assert.equal(built, vec.urn, `Mismatch building ${vec.label}`);

    const parsed = parseWorkUrn(vec.urn);
    assert.ok(parsed, `Failed parsing ${vec.urn}`);
    assert.equal(parsed.org, vec.org);
    assert.equal(parsed.repo, vec.repo);
    assert.equal(parsed.planId, vec.plan_id);
    assert.equal(parsed.waveId, vec.wave_id);
    assert.equal(parsed.taskCode, vec.code);
    assert.equal(parsed.acId, vec.ac_id);

    if (vec.display_code && vec.code) {
      assert.equal(normalizeWorkCode(vec.display_code), vec.code);
    }
  }

  for (const badUrn of vectors.invalid_urns) {
    assert.equal(parseWorkUrn(badUrn), null, `Expected null for invalid URN: ${badUrn}`);
  }

  for (const badCode of vectors.invalid_codes) {
    assert.throws(() => normalizeWorkCode(badCode));
  }
});

test('sync-roundtrip.golden.json models Invariants I1-I6 with disjoint field ownership', async () => {
  const roundtrip = await readJson(path.join(fixturesDir, 'sync-roundtrip.golden.json'));
  const { invariants } = roundtrip;

  // I1: disjoint field ownership across git, brain, board
  const owners = invariants.I1_field_owners;
  const allFields = [...owners.git, ...owners.brain, ...owners.board];
  assert.equal(new Set(allFields).size, allFields.length, 'I1 field owners must be disjoint');

  // I2-I6 invariants
  assert.equal(invariants.I2_cas_concurrency.stale_request.expected_status, 409);
  assert.equal(invariants.I2_cas_concurrency.stale_request.expected_error, 'SYNC_CONFLICT');
  assert.equal(invariants.I3_echo_suppression.expected_ignored_echo, true);
  assert.ok(invariants.I4_pull_safety.forbidden_targets.includes('docs/roadmap/*.json'));
  assert.equal(invariants.I5_tombstones.prune_missing, true);
  assert.deepEqual(invariants.I6_fixed_point.expected_diff, {
    added: [],
    changed: [],
    removed: [],
  });

  // Validate embedded payloads
  for (const payload of [
    roundtrip.initial_git_push,
    roundtrip.tombstone_prune_push,
    roundtrip.expected_exported_snapshot,
  ]) {
    assert.ok(parseWorkUrn(payload.project.external_ref));
    for (const task of payload.tasks) {
      assert.ok(parseWorkUrn(task.external_ref));
      assert.ok(workStatusSet.has(task.work_status));
      assert.ok(deliveryStageSet.has(task.delivery_stage));
      if (task.origin !== undefined) assert.ok(syncOriginSet.has(task.origin));
    }
  }

  assert.ok(parseWorkUrn(roundtrip.brain_work_contract.task_urn));
  assert.ok(deliveryStageSet.has(roundtrip.brain_work_contract.delivery_stage));
  assert.equal(roundtrip.expected_exported_snapshot.tombstones.length, 1);
  assert.equal(
    roundtrip.expected_exported_snapshot.tombstones[0].code,
    invariants.I5_tombstones.removed_code
  );
});
