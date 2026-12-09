import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { access, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { enrichRoadmapShards, parseDetailCardMetadata } from './enrich-roadmap.mjs';
import { promotePlanEvidence } from './promote-plan-evidence.mjs';
import { buildRoadmapManifest } from './reindex-roadmap.mjs';
import {
  resolveRoadmapLockPath,
  setRoadmapTaskStatus,
  withRoadmapWriteLock,
} from './set-task-status.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function runGit(cwd, args) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function createTempRoadmapRepo({ initGit = true } = {}) {
  const root = await mkdtemp(path.join(tmpdir(), 'mw-roadmap-w2-'));
  await mkdir(path.join(root, 'docs/roadmap/milestones'), { recursive: true });
  await mkdir(path.join(root, 'docs/roadmap/evidence'), { recursive: true });

  await writeFile(
    path.join(root, 'docs/roadmap/19-paas-control-plane.md'),
    [
      '# M18 — PaaS Control Plane',
      '',
      '## M18.01 — Core catalog',
      '',
      '- **Depends on:** none',
      '- **Priority:** p0',
      '- **Owned files / Output:** `packages/orm-paas/src/models.ts`, `docs/decisions/0008.md`',
      '',
      '### Acceptance Criteria',
      '',
      '- [x] Defines `paas.connector` model.',
      '- [x] Passes package tests.',
      '',
      '### Verification Commands',
      '',
      '```bash',
      'bun --filter @moonwitness/orm-paas build',
      'bun --filter @moonwitness/orm-paas test',
      '```',
      '',
      '## M18.02 — Driver registry',
      '',
      '- **Depends on:** M18.01',
      '- **Priority:** p0',
      '- **Owned files / Output:** `apps/api/src/paas/driver.ts`, `apps/api/src/paas/service.ts`',
      '',
      '### Acceptance Criteria',
      '',
      '- [ ] Registers drivers cleanly.',
      '- [ ] Enforces egress guard.',
      '',
      '### Verification Commands',
      '',
      '```bash',
      'bun --filter @moonwitness/api test -- tests/paas.routes.test.ts',
      '```',
      '',
      '## M18.03 — Missing evidence card',
      '',
      '- **Depends on:** M18.02',
      '- **Priority:** p1',
      '- **Owned files / Output:** `apps/api/src/paas/coolify-driver.ts`',
      '',
      '### Acceptance Criteria',
      '',
      '- [ ] Implements Coolify adapter.',
      '',
    ].join('\n'),
    'utf8'
  );

  await writeFile(
    path.join(root, 'docs/roadmap/evidence/M18.01.md'),
    '# Evidence M18.01\n\nComplete.\n',
    'utf8'
  );
  await writeFile(
    path.join(root, 'docs/roadmap/evidence/M18.02.md'),
    '# Evidence M18.02\n\nVerified.\n',
    'utf8'
  );

  await writeFile(
    path.join(root, 'ROADMAP.md'),
    [
      '# Roadmap',
      '',
      '## M18 — PaaS Control Plane',
      '',
      '- [x] M18.01 Core catalog. [Bukti](docs/roadmap/evidence/M18.01.md)',
      '- [ ] M18.02 Driver registry.',
      '- [ ] M18.03 Missing evidence card.',
      '',
    ].join('\n'),
    'utf8'
  );

  await writeFile(
    path.join(root, 'docs/roadmap/milestones/M18.json'),
    `${JSON.stringify(
      {
        milestone: 'M18',
        tasks: [
          {
            id: 'M18.01',
            title: 'Core catalog',
            milestone: 'M18',
            dependsOn: [],
            output: 'packages/orm-paas/src/models.ts',
            detailFile: 'docs/roadmap/19-paas-control-plane.md',
            evidence: 'docs/roadmap/evidence/M18.01.md',
            priority: 'p0',
            status: 'complete',
          },
          {
            id: 'M18.02',
            title: 'Driver registry',
            milestone: 'M18',
            dependsOn: ['M18.01'],
            output: 'apps/api/src/paas/driver.ts',
            detailFile: 'docs/roadmap/19-paas-control-plane.md',
            evidence: 'docs/roadmap/evidence/M18.02.md',
            labels: ['paas', 'manual-label'],
            priority: 'p0',
            assignee: 'alice',
            model_tier: 'deep',
            risk_tier: 'R2',
            owner_files: ['manual/override.ts'],
            status: 'todo',
          },
          {
            id: 'M18.03',
            title: 'Missing evidence card',
            milestone: 'M18',
            dependsOn: ['M18.02'],
            output: 'apps/api/src/paas/coolify-driver.ts',
            detailFile: 'docs/roadmap/19-paas-control-plane.md',
            priority: 'p1',
            status: 'todo',
          },
        ],
      },
      null,
      2
    )}\n`,
    'utf8'
  );

  const manifest = await buildRoadmapManifest(root);
  await writeFile(
    path.join(root, 'docs/roadmap/tasks.json'),
    `${JSON.stringify(manifest, null, 2)}\n`,
    'utf8'
  );

  if (initGit) {
    runGit(root, ['init']);
    runGit(root, ['config', 'user.name', 'Test Runner']);
    runGit(root, ['config', 'user.email', 'test@example.com']);
    runGit(root, ['add', '.']);
    runGit(root, ['commit', '-m', 'init roadmap fixture']);
  }

  return root;
}

test('setRoadmapTaskStatus enforces dirty-tree guard, status validation, lock, atomic write, and checkbox sync', async () => {
  const root = await createTempRoadmapRepo({ initGit: true });
  try {
    // 1. Rejects invalid "completed" and unknown statuses without mutating files.
    await assert.rejects(
      () => setRoadmapTaskStatus(root, { taskId: 'M18.02', status: 'completed' }),
      /Invalid roadmap task status.*"completed" is rejected/u
    );
    await assert.rejects(
      () => setRoadmapTaskStatus(root, { taskId: 'M18.02', status: 'finished' }),
      /Invalid roadmap task status/u
    );

    // 2. Dirty working tree guard refuses writes by default, succeeds with allowDirty.
    await writeFile(path.join(root, 'uncommitted.txt'), 'dirty\n', 'utf8');
    await assert.rejects(
      () => setRoadmapTaskStatus(root, { taskId: 'M18.02', status: 'in_progress' }),
      /Git working tree is dirty/u
    );

    const lockPath = await resolveRoadmapLockPath(root);
    assert.ok(lockPath.endsWith(path.join('.git', 'roadmap-write.lock')));

    // 3. Held lock blocks concurrent writers and is not deleted by rejected caller.
    await writeFile(lockPath, '{"pid":99999}', 'utf8');
    await assert.rejects(
      () =>
        setRoadmapTaskStatus(root, {
          taskId: 'M18.02',
          status: 'in_progress',
          allowDirty: true,
        }),
      /Roadmap write lock is already held/u
    );
    assert.equal(await exists(lockPath), true);
    await rm(lockPath);

    // 4. Clean transition to in_progress updates shard + manifest, keeps checkbox open, cleans lock & tmp files.
    const inProg = await setRoadmapTaskStatus(root, {
      taskId: 'M18.02',
      status: 'in_progress',
      allowDirty: true,
    });
    assert.equal(inProg.status, 'in_progress');
    assert.equal(inProg.checked, false);
    assert.equal(inProg.summary.in_progress, 1);
    assert.equal(await exists(lockPath), false);

    // 5. Completing M18.03 without evidence fails by default and leaves files unchanged.
    await assert.rejects(
      () =>
        setRoadmapTaskStatus(root, {
          taskId: 'M18.03',
          status: 'done',
          allowDirty: true,
        }),
      /missing evidence file/u
    );
    assert.equal(await exists(lockPath), false);
    const roadmapAfterReject = await readFile(path.join(root, 'ROADMAP.md'), 'utf8');
    assert.match(roadmapAfterReject, /^- \[ \] M18\.03/mu);

    // 6. Completing M18.02 with existing evidence updates shard, ROADMAP.md [x], and tasks.json.
    const doneRes = await setRoadmapTaskStatus(root, {
      taskId: 'M18.02',
      status: 'done',
      allowDirty: true,
    });
    assert.equal(doneRes.checked, true);
    assert.equal(doneRes.summary.done, 2);
    const roadmapAfterDone = await readFile(path.join(root, 'ROADMAP.md'), 'utf8');
    assert.match(
      roadmapAfterDone,
      /^- \[x\] M18\.02 Driver registry\. \[Bukti\]\(docs\/roadmap\/evidence\/M18\.02\.md\)$/mu
    );

    // 7. Moving M18.02 back to review unchecks ROADMAP.md [ ] and accepts legacy "complete" too.
    const reviewRes = await setRoadmapTaskStatus(root, {
      taskId: 'M18.02',
      status: 'review',
      allowDirty: true,
    });
    assert.equal(reviewRes.checked, false);
    assert.equal(reviewRes.summary.review, 1);
    const roadmapAfterReview = await readFile(path.join(root, 'ROADMAP.md'), 'utf8');
    assert.match(roadmapAfterReview, /^- \[ \] M18\.02/mu);

    // 8. --allow-missing-evidence allows marking M18.03 done with documented warning.
    const allowMissingRes = await setRoadmapTaskStatus(root, {
      taskId: 'M18.03',
      status: 'complete',
      allowDirty: true,
      allowMissingEvidence: true,
    });
    assert.equal(allowMissingRes.checked, true);
    assert.equal(allowMissingRes.warnings.length, 1);

    // Revert M18.03 back to todo so the repo returns to a valid evidence-backed state.
    const revertedM1803 = await setRoadmapTaskStatus(root, {
      taskId: 'M18.03',
      status: 'todo',
      allowDirty: true,
    });
    assert.equal(revertedM1803.checked, false);

    // Verify no leftover temp files in milestones/ or docs/roadmap/.
    const milestoneFiles = await readdir(path.join(root, 'docs/roadmap/milestones'));
    assert.deepEqual(milestoneFiles, ['M18.json']);

    // 9. CLI invocation works for roadmap:set and roadmap:complete modes.
    const cliSetOut = execFileSync(
      'bun',
      [
        path.join(repoRoot, 'scripts/roadmap/set-task-status.mjs'),
        '--task',
        'M18.02',
        '--status',
        'in_progress',
        '--allow-dirty',
        '--root',
        root,
        '--json',
      ],
      { cwd: repoRoot, encoding: 'utf8' }
    );
    const cliSetParsed = JSON.parse(cliSetOut);
    assert.equal(cliSetParsed.ok, true);
    assert.equal(cliSetParsed.status, 'in_progress');
    assert.equal(cliSetParsed.checked, false);

    const cliOut = execFileSync(
      'bun',
      [
        path.join(repoRoot, 'scripts/roadmap/set-task-status.mjs'),
        '--complete',
        'M18.02',
        '--allow-dirty',
        '--root',
        root,
        '--json',
      ],
      { cwd: repoRoot, encoding: 'utf8' }
    );
    const cliParsed = JSON.parse(cliOut);
    assert.equal(cliParsed.ok, true);
    assert.equal(cliParsed.status, 'done');
    assert.equal(cliParsed.checked, true);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 60_000);

test('enrichRoadmapShards hydrates URN/code/display_code, extracts card fields, and preserves manual fields', async () => {
  const root = await createTempRoadmapRepo({ initGit: false });
  try {
    // Also test legacy/Indonesian card format parsing.
    const parsedAlt = parseDetailCardMetadata(
      [
        '## M14.01 — Parser',
        '',
        '- **Depends on:** none.',
        '- **Output:** `packages/ai-routing/src/magpie-backup.ts`, `packages/ai-routing/tests/magpie-backup.test.ts` (unit)',
        '- **Acceptance:** parser opens v1/v2 backup; rejects wrong passphrase.',
        '',
        '### Verifikasi dan syarat selesai',
        '',
        '- `bun test packages/ai-routing/tests/magpie-backup.test.ts` hijau.',
        '- `bun run typecheck` lulus.',
      ].join('\n'),
      'M14.01'
    );
    assert.deepEqual(parsedAlt.owner_files, [
      'packages/ai-routing/src/magpie-backup.ts',
      'packages/ai-routing/tests/magpie-backup.test.ts',
    ]);
    assert.deepEqual(parsedAlt.verify_commands, [
      'bun test packages/ai-routing/tests/magpie-backup.test.ts',
      'bun run typecheck',
    ]);
    assert.deepEqual(parsedAlt.acceptance_criteria, [
      'parser opens v1/v2 backup; rejects wrong passphrase.',
    ]);

    const beforeSource = await readFile(
      path.join(root, 'docs/roadmap/milestones/M18.json'),
      'utf8'
    );
    const dryRunRes = await enrichRoadmapShards(root, { milestone: 'M18', dryRun: true });
    assert.equal(dryRunRes.dryRun, true);
    assert.equal(dryRunRes.shardsChanged, 1);
    assert.equal(dryRunRes.tasksUpdated, 3);
    assert.equal(
      await readFile(path.join(root, 'docs/roadmap/milestones/M18.json'), 'utf8'),
      beforeSource
    );

    const writeRes = await enrichRoadmapShards(root, { milestone: 'M18', dryRun: false });
    assert.equal(writeRes.shardsChanged, 1);
    assert.equal(writeRes.tasksUpdated, 3);
    assert.deepEqual(writeRes.mismatches, []);

    const enrichedShard = JSON.parse(
      await readFile(path.join(root, 'docs/roadmap/milestones/M18.json'), 'utf8')
    );
    const t1 = enrichedShard.tasks.find((t) => t.id === 'M18.01');
    const t2 = enrichedShard.tasks.find((t) => t.id === 'M18.02');

    assert.equal(t1.code, 'M18_01');
    assert.equal(t1.display_code, 'M18.01');
    assert.equal(t1.urn, 'urn:mw:work:moonwitness/mw-moonwitness:roadmap:M18/M18_01');
    assert.equal('work_status' in t1, false);
    assert.deepEqual(t1.owner_files, ['packages/orm-paas/src/models.ts', 'docs/decisions/0008.md']);
    assert.deepEqual(t1.verify_commands, [
      'bun --filter @moonwitness/orm-paas build',
      'bun --filter @moonwitness/orm-paas test',
    ]);
    assert.deepEqual(t1.acceptance_criteria, [
      'Defines `paas.connector` model.',
      'Passes package tests.',
    ]);

    // Manual fields on M18.02 must be preserved untouched.
    assert.deepEqual(t2.labels, ['paas', 'manual-label']);
    assert.equal(t2.assignee, 'alice');
    assert.equal(t2.model_tier, 'deep');
    assert.equal(t2.risk_tier, 'R2');
    assert.deepEqual(t2.owner_files, ['manual/override.ts']);
    assert.deepEqual(t2.verify_commands, [
      'bun --filter @moonwitness/api test -- tests/paas.routes.test.ts',
    ]);

    // Idempotent second run changes nothing.
    const secondRun = await enrichRoadmapShards(root, { all: true });
    assert.equal(secondRun.shardsChanged, 0);
    assert.equal(secondRun.tasksUpdated, 0);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('promotePlanEvidence generates TEMPLATE.md-compliant evidence and unblocks roadmap completion', async () => {
  const root = await createTempRoadmapRepo({ initGit: true });
  try {
    await mkdir(path.join(root, '.plan/paas-w2/waves'), { recursive: true });
    await writeFile(
      path.join(root, '.plan/paas-w2/manifest.json'),
      JSON.stringify(
        {
          schema_version: '2.0.0',
          plan_id: 'paas-w2',
          title: 'PaaS Wave 2',
          repo: { org: 'moonwitness', name: 'mw-moonwitness', target_branch: 'dev' },
          adr_file: 'docs/decisions/0008.md',
          waves: [
            {
              id: 'W0',
              title: 'Wave 0',
              wave_file: '.plan/paas-w2/waves/W0.json',
              depends_on: [],
            },
          ],
        },
        null,
        2
      ),
      'utf8'
    );
    await writeFile(
      path.join(root, '.plan/paas-w2/waves/W0.json'),
      JSON.stringify(
        {
          schema_version: '2.0.0',
          plan_id: 'paas-w2',
          wave_id: 'W0',
          title: 'Wave 0',
          tasks: [
            {
              urn: 'urn:mw:work:moonwitness/mw-moonwitness:paas-w2:W0/M18_03',
              code: 'M18_03',
              display_code: 'M18.03',
              title: 'Coolify v4 adapter',
              lifecycle: { status: 'in_progress', delivery_stage: 'local' },
              governance: {
                owner_files: ['apps/api/src/paas/coolify-driver.ts'],
              },
              graph: { depends_on: ['M18.02'] },
              verification: {
                commands: [{ cmd: 'bun --filter @moonwitness/api test', expected_exit_code: 0 }],
                acceptance_criteria: ['Implements Coolify adapter'],
              },
            },
          ],
        },
        null,
        2
      ),
      'utf8'
    );

    // 1. Without proof JSON: never fabricates pass.
    const noProofRes = await promotePlanEvidence(root, {
      plan: 'paas-w2',
      taskId: 'M18.03',
      dryRun: true,
    });
    assert.equal(noProofRes.status, 'in-progress');
    assert.match(noProofRes.markdown, /^# Evidence M18\.03/mu);
    assert.match(noProofRes.markdown, /^## Status/mu);
    assert.match(noProofRes.markdown, /^## Kontrak dan hasil/mu);
    assert.match(noProofRes.markdown, /^## Verifikasi aktual/mu);
    assert.match(noProofRes.markdown, /^## Prasyarat penutupan/mu);
    assert.match(noProofRes.markdown, /^## Handoff \/ recovery/mu);
    assert.match(
      noProofRes.markdown,
      /\| `bun --filter @moonwitness\/api test` \| N\/A \| N\/A \|/u
    );

    // 2. With proof JSON: writes docs/roadmap/evidence/M18.03.md with actual results.
    const proofPath = path.join(root, '.plan/paas-w2/proof.json');
    await writeFile(
      proofPath,
      JSON.stringify({
        status: 'done',
        date: '2026-12-06',
        executor: 'w2-mw-tooling',
        commit_sha: 'abc1234',
        remote_sha: 'abc1234',
        proof_sha256: 'deadbeef00',
        files_changed: ['apps/api/src/paas/coolify-driver.ts'],
        commands: [
          {
            cmd: 'bun --filter @moonwitness/api test -- tests/paas.routes.test.ts',
            exit_code: 0,
            evidence: '3 pass / 0 fail',
            notes: 'Mocked paasFetch',
          },
        ],
        positive_cases: 'Probe and deploy succeed',
        negative_cases: '409 on protected_self stop',
        security_review: 'Redacts Bearer tokens',
      }),
      'utf8'
    );

    const promoted = await promotePlanEvidence(root, {
      plan: 'paas-w2',
      taskId: 'M18.03',
      proof: '.plan/paas-w2/proof.json',
    });
    assert.equal(promoted.status, 'complete');
    assert.equal(promoted.evidenceFile, 'docs/roadmap/evidence/M18.03.md');
    assert.equal(await exists(path.join(root, 'docs/roadmap/evidence/M18.03.md')), true);
    assert.match(promoted.markdown, /- Status: complete/u);
    assert.match(
      promoted.markdown,
      /\| `bun --filter @moonwitness\/api test -- tests\/paas\.routes\.test\.ts` \| exit 0 \| 3 pass \/ 0 fail \| Mocked paasFetch \|/u
    );

    // 3. Promoted evidence now satisfies setRoadmapTaskStatus completion gate + validateRoadmapIndex!
    const completed = await setRoadmapTaskStatus(root, {
      taskId: 'M18.03',
      status: 'done',
      allowDirty: true,
    });
    assert.equal(completed.checked, true);
    assert.equal(completed.evidence, 'docs/roadmap/evidence/M18.03.md');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('W2.02 single Git writer: enrich and promote serialise on the roadmap write lock', async () => {
  const root = await createTempRoadmapRepo({ initGit: true });
  try {
    const lockPath = await resolveRoadmapLockPath(root);
    assert.equal(
      lockPath,
      path.join(root, '.git', 'roadmap-write.lock'),
      'fixture must resolve the in-repo lock path'
    );

    const shardPath = path.join(root, 'docs/roadmap/milestones/M18.json');
    const shardBefore = await readFile(shardPath, 'utf8');

    // A lock held by any other writer must block enrichment outright...
    await withRoadmapWriteLock(root, 'held-by-test', undefined, async () => {
      await assert.rejects(
        () => enrichRoadmapShards(root, { milestone: 'M18', dryRun: false }),
        /Roadmap write lock is already held/u,
        'enrichment must refuse to write while another writer holds the lock'
      );
      // ...and must also block evidence promotion, which writes under docs/roadmap/.
      await mkdir(path.join(root, '.plan/paas-w2/waves'), { recursive: true });
      await writeFile(
        path.join(root, '.plan/paas-w2/manifest.json'),
        `${JSON.stringify({ waves: ['wave-1.json'] }, null, 2)}\n`,
        'utf8'
      );
      await writeFile(
        path.join(root, '.plan/paas-w2/waves/wave-1.json'),
        `${JSON.stringify({ wave: 'wave-1', tasks: [{ id: 'M18.03' }] }, null, 2)}\n`,
        'utf8'
      );
      await assert.rejects(
        () =>
          promotePlanEvidence(root, {
            plan: 'paas-w2',
            taskId: 'M18.03',
            out: 'docs/roadmap/evidence/M18.03.md',
          }),
        /Roadmap write lock is already held/u,
        'evidence promotion must refuse to write while another writer holds the lock'
      );
    });

    // No partial write leaked out of a rejected attempt.
    assert.equal(await readFile(shardPath, 'utf8'), shardBefore);
    assert.equal(await exists(path.join(root, 'docs/roadmap/evidence/M18.03.md')), false);
    assert.equal(await exists(lockPath), false, 'acquired lock must be released');

    // A dry run never takes the lock, so it stays usable while a write is held.
    await withRoadmapWriteLock(root, 'held-by-test', undefined, async () => {
      const dry = await enrichRoadmapShards(root, { milestone: 'M18', dryRun: true });
      assert.equal(dry.dryRun, true);
      assert.equal(await readFile(shardPath, 'utf8'), shardBefore);
    });

    // Once released, the real write proceeds and drops the lock afterwards.
    const writeRes = await enrichRoadmapShards(root, { milestone: 'M18', dryRun: false });
    assert.equal(writeRes.shardsChanged, 1);
    assert.notEqual(await readFile(shardPath, 'utf8'), shardBefore);
    assert.equal(await exists(lockPath), false);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('W2.02 package scripts: every roadmap: entry point referenced by errors exists and runs', async () => {
  const manifest = JSON.parse(await readFile(path.join(repoRoot, 'package.json'), 'utf8'));
  const scripts = manifest.scripts ?? {};

  for (const name of [
    'roadmap:set',
    'roadmap:complete',
    'roadmap:enrich',
    'roadmap:promote-evidence',
  ]) {
    assert.equal(
      typeof scripts[name],
      'string',
      `${name} must exist in package.json (scripts reference it by name)`
    );
  }

  // The completion hint printed into evidence files must resolve to a real
  // script, or an operator following the file hits "Script not found".
  assert.match(scripts['roadmap:complete'], /set-task-status\.mjs --complete/u);
  assert.match(scripts['roadmap:set'], /set-task-status\.mjs/u);
  assert.match(scripts['roadmap:enrich'], /enrich-roadmap\.mjs/u);
  assert.match(scripts['roadmap:promote-evidence'], /promote-plan-evidence\.mjs/u);

  // `--help` must exit 0 for each new entry point; that proves the wiring and
  // the argument parser agree, without mutating the real roadmap.
  for (const name of [
    'roadmap:set',
    'roadmap:complete',
    'roadmap:enrich',
    'roadmap:promote-evidence',
  ]) {
    const scriptPath = scripts[name].replace(/^bun /u, '').split(' ')[0];
    const out = execFileSync('bun', [path.join(repoRoot, scriptPath), '--help'], {
      cwd: repoRoot,
      encoding: 'utf8',
      env: { ...process.env, NO_COLOR: '1' },
    });
    assert.match(out, /Usage:/u, `${name} --help must print usage`);
  }
});
