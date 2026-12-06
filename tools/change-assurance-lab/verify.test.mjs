import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { lstat, mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import test, { after, before } from 'node:test';
import { fileURLToPath } from 'node:url';
import { InputError, inspectAssurance } from './verify.mjs';

const hash = (value) => createHash('sha256').update(value).digest('hex');
const now = new Date('2026-12-03T00:00:00.000Z');
const cli = fileURLToPath(new URL('./verify.mjs', import.meta.url));
let root;
let repository;
let commit;
let tree;
let evidencePath;

function git(args, input) {
  return execFileSync('git', args, {
    input,
    encoding: 'utf8',
    env: {
      ...process.env,
      GIT_AUTHOR_NAME: 'Synthetic Test',
      GIT_AUTHOR_EMAIL: 'synthetic@example.invalid',
      GIT_COMMITTER_NAME: 'Synthetic Test',
      GIT_COMMITTER_EMAIL: 'synthetic@example.invalid',
    },
  }).trim();
}

before(async () => {
  root = await mkdtemp(path.join(tmpdir(), 'change-assurance-lab-'));
  repository = path.join(root, 'fixture');
  const template = path.join(root, 'empty-template');
  await mkdir(template);
  git(['init', '--quiet', `--template=${template}`, repository]);
  const blob = git(['-C', repository, 'hash-object', '-w', '--stdin'], 'synthetic candidate');
  tree = git(['-C', repository, 'mktree'], `100644 blob ${blob}\tfixture.txt\n`);
  commit = git(
    ['-C', repository, '-c', 'commit.gpgSign=false', 'commit-tree', tree],
    'synthetic\n'
  );
  evidencePath = path.join(root, 'evidence.txt');
  await writeFile(evidencePath, 'synthetic evidence');
});

after(async () => {
  if (root) await rm(root, { recursive: true, force: true });
});

function input() {
  const statement = 'A bounded synthetic requirement is met.';
  const bindings = {
    requirement_sha256: hash('requirement'),
    oracle_sha256: hash('oracle'),
    policy_sha256: hash('policy'),
    environment_sha256: hash('environment'),
  };
  const evidence = {
    id: 'E-1',
    sha256: hash('synthetic evidence'),
    issued_at: '2000-01-01T00:00:00.000Z',
    expires_at: '9999-12-31T23:59:59.999Z',
  };
  return {
    repository,
    now,
    packet: {
      format: 'mw-assurance-packet/v1',
      subject: { commit, tree },
      claims: [{ id: 'C-1', statement, bindings: { ...bindings }, evidence: [{ ...evidence }] }],
    },
    reference: {
      format: 'mw-assurance-reference/v1',
      subject: { commit, tree },
      claims: [
        {
          id: 'C-1',
          statement_sha256: hash(statement),
          bindings: { ...bindings },
          evidence: [{ ...evidence }],
        },
      ],
    },
    files: { 'E-1': evidencePath },
  };
}

function codes(result) {
  return [
    ...result.subject.issues,
    ...result.claims.flatMap((claim) => [
      ...claim.issues,
      ...claim.evidence.flatMap((evidence) => evidence.issues),
    ]),
  ].map((item) => item.code);
}

test('reports matching bytes and bindings as advisory, not a release authorization', async () => {
  const result = await inspectAssurance(input());
  assert.equal(result.status, 'consistent', JSON.stringify(result));
  assert.equal(result.subject.observed_commit, commit);
  assert.equal(result.subject.observed_tree, tree);
  assert.equal(result.claims[0].status, 'consistent');
  assert.equal(result.claims[0].evidence[0].status, 'consistent');
  assert.equal(result.release_allowed, false);
  assert.equal(result.origin_authentication, 'not_checked');
  assert.equal(result.behavioral_correctness, 'not_checked');
});

test(
  'detects changed subject, actual Git tree, statement and all claim bindings',
  { timeout: 15000 },
  async () => {
    const changedSubject = input();
    changedSubject.packet.subject.commit = '1'.repeat(40);
    assert.equal((await inspectAssurance(changedSubject)).status, 'mismatch');

    const changedTree = input();
    changedTree.packet.subject.tree = '2'.repeat(40);
    changedTree.reference.subject.tree = '2'.repeat(40);
    assert.ok(codes(await inspectAssurance(changedTree)).includes('GIT_TREE_MISMATCH'));

    const changedStatement = input();
    changedStatement.packet.claims[0].statement = 'A different claim.';
    assert.ok(codes(await inspectAssurance(changedStatement)).includes('CLAIM_STATEMENT_MISMATCH'));

    for (const field of Object.keys(input().packet.claims[0].bindings)) {
      const changed = input();
      changed.packet.claims[0].bindings[field] = 'a'.repeat(64);
      const result = await inspectAssurance(changed);
      assert.equal(result.status, 'mismatch', field);
      assert.ok(
        result.claims[0].issues.some(
          (item) => item.code === 'CLAIM_BINDING_MISMATCH' && item.field === field
        )
      );
    }
  }
);

test('detects altered evidence bytes and a self-reported digest that differs from the reference', async () => {
  const other = path.join(root, 'other-evidence.txt');
  await writeFile(other, 'different evidence');
  const changed = input();
  changed.files['E-1'] = other;
  let result = await inspectAssurance(changed);
  assert.equal(result.status, 'mismatch');
  assert.ok(codes(result).includes('EVIDENCE_DIGEST_MISMATCH'));

  changed.packet.claims[0].evidence[0].sha256 = hash('different evidence');
  result = await inspectAssurance(changed);
  assert.ok(codes(result).includes('EVIDENCE_DECLARATION_MISMATCH'));
  assert.ok(codes(result).includes('EVIDENCE_DIGEST_MISMATCH'));
});

test('makes missing claims, missing files and unavailable Git objects unknown', async () => {
  const noClaim = input();
  noClaim.packet.claims = [];
  assert.ok(codes(await inspectAssurance(noClaim)).includes('CLAIM_MISSING_FROM_PACKET'));
  assert.equal((await inspectAssurance(noClaim)).status, 'unknown');

  const noFile = input();
  noFile.files = {};
  assert.ok(codes(await inspectAssurance(noFile)).includes('EVIDENCE_FILE_NOT_SUPPLIED'));
  assert.equal((await inspectAssurance(noFile)).status, 'unknown');

  const noObject = input();
  noObject.packet.subject.commit = 'f'.repeat(40);
  noObject.reference.subject.commit = 'f'.repeat(40);
  const result = await inspectAssurance(noObject);
  assert.equal(result.status, 'unknown');
  assert.ok(codes(result).includes('GIT_INSPECTION_FAILED'));
  assert.ok(result.subject.issues[0].detail);
});

test('evaluates multiple claims separately and retains missing or unreferenced evidence', async () => {
  const value = input();
  const secondPacket = {
    ...value.packet.claims[0],
    id: 'C-2',
    statement: 'Another bounded claim.',
    evidence: [{ ...value.packet.claims[0].evidence[0], id: 'E-2' }],
  };
  const secondReference = {
    ...value.reference.claims[0],
    id: 'C-2',
    statement_sha256: hash(secondPacket.statement),
    evidence: [{ ...value.reference.claims[0].evidence[0], id: 'E-2' }],
  };
  value.packet.claims.push(secondPacket);
  value.reference.claims.push(secondReference);
  let result = await inspectAssurance(value);
  assert.equal(result.status, 'unknown');
  assert.equal(result.claims[0].status, 'consistent');
  assert.equal(result.claims[1].status, 'unknown');
  assert.ok(codes(result).includes('EVIDENCE_FILE_NOT_SUPPLIED'));

  value.files['E-2'] = evidencePath;
  assert.equal((await inspectAssurance(value)).status, 'consistent');

  const secondEvidence = value.packet.claims[1].evidence;
  value.packet.claims[1].evidence = [];
  result = await inspectAssurance(value);
  assert.ok(codes(result).includes('EVIDENCE_MISSING_FROM_PACKET'));

  value.packet.claims[1].evidence = secondEvidence;
  value.reference.claims[1].evidence = [];
  result = await inspectAssurance(value);
  assert.ok(codes(result).includes('EVIDENCE_NOT_IN_REFERENCE'));
});

test('does not silently accept unreferenced claims, absent evidence, expired or future evidence', async () => {
  const extraClaim = input();
  extraClaim.packet.claims.push({
    ...extraClaim.packet.claims[0],
    id: 'C-2',
    evidence: [],
  });
  assert.ok(codes(await inspectAssurance(extraClaim)).includes('CLAIM_NOT_IN_REFERENCE'));

  const noEvidence = input();
  noEvidence.packet.claims[0].evidence = [];
  noEvidence.reference.claims[0].evidence = [];
  noEvidence.files = {};
  assert.ok(codes(await inspectAssurance(noEvidence)).includes('CLAIM_HAS_NO_EVIDENCE'));

  for (const [issuedAt, expiresAt, expected] of [
    ['2025-01-01T00:00:00.000Z', '2026-12-03T00:00:00.000Z', 'EVIDENCE_EXPIRED'],
    ['2027-01-01T00:00:00.000Z', '2028-01-01T00:00:00.000Z', 'EVIDENCE_NOT_YET_VALID'],
  ]) {
    const dated = input();
    for (const document of [dated.packet, dated.reference]) {
      document.claims[0].evidence[0].issued_at = issuedAt;
      document.claims[0].evidence[0].expires_at = expiresAt;
    }
    const result = await inspectAssurance(dated);
    assert.equal(result.status, 'unknown');
    assert.ok(codes(result).includes(expected));
  }
});

test('reports unreadable, nonregular and oversized evidence as unknown', async () => {
  const missing = input();
  missing.files['E-1'] = path.join(root, 'not-present.txt');
  const missingResult = await inspectAssurance(missing);
  assert.equal(missingResult.status, 'unknown');
  assert.equal(missingResult.claims[0].evidence[0].issues[0].reason, 'ENOENT');

  const directory = input();
  directory.files['E-1'] = root;
  assert.equal(
    (await inspectAssurance(directory)).claims[0].evidence[0].issues[0].reason,
    'FILE_NOT_REGULAR'
  );

  const large = path.join(root, 'large-evidence.bin');
  await writeFile(large, Buffer.alloc(4 * 1024 * 1024 + 1));
  const oversized = input();
  oversized.files['E-1'] = large;
  assert.equal(
    (await inspectAssurance(oversized)).claims[0].evidence[0].issues[0].reason,
    'FILE_TOO_LARGE'
  );
});

test('rejects a link as the final evidence path', async (context) => {
  const link = path.join(root, 'evidence-link');
  try {
    await symlink(evidencePath, link, 'file');
  } catch (error) {
    if (error instanceof Error && ['EPERM', 'EACCES', 'ENOSYS'].includes(error.code)) {
      await symlink(root, link, 'junction');
      context.diagnostic('File symlinks are unavailable; exercised a directory junction instead.');
    } else {
      throw error;
    }
  }
  assert.equal((await lstat(link)).isSymbolicLink(), true);
  const value = input();
  value.files['E-1'] = link;
  const result = await inspectAssurance(value);
  assert.equal(result.status, 'unknown');
  assert.equal(result.claims[0].evidence[0].issues[0].reason, 'FILE_NOT_REGULAR');
});

test('rejects malformed schemas, duplicate IDs, bad digests and unsupported fields', async () => {
  const mutations = [
    (value) => (value.packet.format = 'unsupported'),
    (value) => (value.packet.subject.commit = 'short'),
    (value) => (value.packet.claims[0].bindings.oracle_sha256 = 'f'.repeat(63)),
    (value) => value.packet.claims.push({ ...value.packet.claims[0], evidence: [] }),
    (value) => value.packet.claims[0].evidence.push({ ...value.packet.claims[0].evidence[0] }),
    (value) => (value.packet.claims[0].extra = true),
    (value) => (value.packet.claims[0].evidence[0].expires_at = 'not-a-date'),
    (value) => (value.files.unknown = evidencePath),
    (value) => (value.reference.claims = []),
  ];
  for (const mutate of mutations) {
    const value = input();
    mutate(value);
    await assert.rejects(inspectAssurance(value), InputError);
  }
});

test('CLI reports consistency, returns nonzero for unknown, and rejects invalid input', async () => {
  const value = input();
  const packetFile = path.join(root, 'packet.json');
  const referenceFile = path.join(root, 'reference.json');
  const filesFile = path.join(root, 'files.json');
  await writeFile(packetFile, JSON.stringify(value.packet));
  await writeFile(referenceFile, JSON.stringify(value.reference));
  await writeFile(filesFile, JSON.stringify({ 'E-1': path.basename(evidencePath) }));
  const args = [
    cli,
    '--repo',
    repository,
    '--packet',
    packetFile,
    '--reference',
    referenceFile,
    '--files',
    filesFile,
  ];
  let result = spawnSync(process.execPath, args, { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.equal(JSON.parse(result.stdout).release_allowed, false);

  await writeFile(filesFile, '{}');
  result = spawnSync(process.execPath, args, { encoding: 'utf8' });
  assert.equal(result.status, 1, result.stderr);
  assert.equal(JSON.parse(result.stdout).status, 'unknown');

  await writeFile(packetFile, '{}');
  result = spawnSync(process.execPath, args, { encoding: 'utf8' });
  assert.equal(result.status, 2);
  assert.equal(JSON.parse(result.stderr).error.code, 'INVALID_INPUT');

  await writeFile(packetFile, '{not-json');
  result = spawnSync(process.execPath, args, { encoding: 'utf8' });
  assert.equal(result.status, 2);
  assert.equal(JSON.parse(result.stderr).error.code, 'INVALID_JSON');

  await writeFile(packetFile, Buffer.alloc(512 * 1024 + 1, ' '));
  result = spawnSync(process.execPath, args, { encoding: 'utf8' });
  assert.equal(result.status, 2);
  assert.equal(JSON.parse(result.stderr).error.code, 'FILE_TOO_LARGE');

  result = spawnSync(process.execPath, [cli, '--help'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.match(result.stdout, /--packet.*--reference.*--files/u);
});
