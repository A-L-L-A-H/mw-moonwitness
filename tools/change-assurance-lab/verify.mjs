import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { constants } from 'node:fs';
import { lstat, open } from 'node:fs/promises';
import { devNull } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';
import { promisify, TextDecoder } from 'node:util';

const execFileAsync = promisify(execFile);
const digestPattern = /^[a-f0-9]{64}$/u;
const objectIdPattern = /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/u;
const idPattern = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/u;
const bindings = ['requirement_sha256', 'oracle_sha256', 'policy_sha256', 'environment_sha256'];
const maxJsonBytes = 512 * 1024;
const maxEvidenceBytes = 4 * 1024 * 1024;
const maxClaims = 32;
const maxEvidence = 64;

export class InputError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'InputError';
    this.code = code;
  }
}

function invalid(location, message) {
  throw new InputError('INVALID_INPUT', `${location}: ${message}`);
}

function record(value, location, keys) {
  if (
    value === null ||
    typeof value !== 'object' ||
    Array.isArray(value) ||
    ![Object.prototype, null].includes(Object.getPrototypeOf(value))
  ) {
    invalid(location, 'expected an object');
  }
  for (const key of Object.keys(value)) {
    if (!keys.includes(key)) invalid(location, `unsupported field ${key}`);
  }
  for (const key of keys) {
    if (!Object.hasOwn(value, key)) invalid(location, `missing field ${key}`);
  }
}

function text(value, location, maxBytes) {
  if (
    typeof value !== 'string' ||
    value.trim().length === 0 ||
    value.includes('\0') ||
    Buffer.byteLength(value, 'utf8') > maxBytes
  ) {
    invalid(location, `expected a nonempty string of at most ${maxBytes} UTF-8 bytes`);
  }
}

function identifier(value, location) {
  if (typeof value !== 'string' || !idPattern.test(value)) {
    invalid(location, 'expected an identifier of at most 64 ASCII characters');
  }
}

function digest(value, location) {
  if (typeof value !== 'string' || !digestPattern.test(value)) {
    invalid(location, 'expected a lowercase SHA-256 digest');
  }
}

function timestamp(value, location) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/u.test(value)) {
    invalid(location, 'expected a UTC timestamp with milliseconds');
  }
  const parsed = Date.parse(value);
  if (!Number.isFinite(parsed) || new Date(parsed).toISOString() !== value) {
    invalid(location, 'invalid timestamp');
  }
  return parsed;
}

function validateSubject(subject, location) {
  record(subject, location, ['commit', 'tree']);
  for (const field of ['commit', 'tree']) {
    if (typeof subject[field] !== 'string' || !objectIdPattern.test(subject[field])) {
      invalid(`${location}.${field}`, 'expected a full lowercase Git object ID');
    }
  }
  if (subject.commit.length !== subject.tree.length) {
    invalid(location, 'commit and tree use different Git object ID lengths');
  }
}

function validateBindings(value, location) {
  record(value, location, bindings);
  for (const field of bindings) digest(value[field], `${location}.${field}`);
}

function validateEvidence(value, location, seen) {
  record(value, location, ['id', 'sha256', 'issued_at', 'expires_at']);
  identifier(value.id, `${location}.id`);
  if (seen.has(value.id)) invalid(`${location}.id`, 'duplicate evidence ID');
  seen.add(value.id);
  if (seen.size > maxEvidence)
    invalid(location, `at most ${maxEvidence} evidence records are allowed`);
  digest(value.sha256, `${location}.sha256`);
  const issued = timestamp(value.issued_at, `${location}.issued_at`);
  const expires = timestamp(value.expires_at, `${location}.expires_at`);
  if (issued >= expires) invalid(location, 'expiry must be later than issuance');
}

function validateDocument(document, isReference) {
  const location = isReference ? 'reference' : 'packet';
  record(document, location, ['format', 'subject', 'claims']);
  const expectedFormat = isReference ? 'mw-assurance-reference/v1' : 'mw-assurance-packet/v1';
  if (document.format !== expectedFormat) invalid(`${location}.format`, 'unsupported format');
  validateSubject(document.subject, `${location}.subject`);
  if (
    !Array.isArray(document.claims) ||
    document.claims.length > maxClaims ||
    (isReference && document.claims.length === 0)
  ) {
    invalid(`${location}.claims`, `expected ${isReference ? '1' : '0'} to ${maxClaims} claims`);
  }
  const claimIds = new Set();
  const evidenceIds = new Set();
  for (const [index, claim] of document.claims.entries()) {
    const entry = `${location}.claims[${index}]`;
    const statementKey = isReference ? 'statement_sha256' : 'statement';
    record(claim, entry, ['id', statementKey, 'bindings', 'evidence']);
    identifier(claim.id, `${entry}.id`);
    if (claimIds.has(claim.id)) invalid(`${entry}.id`, 'duplicate claim ID');
    claimIds.add(claim.id);
    if (isReference) digest(claim.statement_sha256, `${entry}.statement_sha256`);
    else text(claim.statement, `${entry}.statement`, 4096);
    validateBindings(claim.bindings, `${entry}.bindings`);
    if (!Array.isArray(claim.evidence) || claim.evidence.length > 8) {
      invalid(`${entry}.evidence`, 'expected at most eight evidence records');
    }
    for (const [evidenceIndex, evidence] of claim.evidence.entries()) {
      validateEvidence(evidence, `${entry}.evidence[${evidenceIndex}]`, evidenceIds);
    }
  }
  return evidenceIds;
}

function validateFiles(files, knownIds, fileBase) {
  if (
    files === null ||
    typeof files !== 'object' ||
    Array.isArray(files) ||
    ![Object.prototype, null].includes(Object.getPrototypeOf(files))
  ) {
    invalid('files', 'expected an object mapping evidence IDs to explicit file paths');
  }
  const entries = Object.entries(files);
  if (entries.length > maxEvidence) invalid('files', `at most ${maxEvidence} paths are allowed`);
  return new Map(
    entries.map(([id, filename]) => {
      identifier(id, `files.${id}`);
      if (!knownIds.has(id))
        invalid(`files.${id}`, 'evidence ID is not in the packet or reference');
      text(filename, `files.${id}`, 4096);
      return [id, path.resolve(fileBase, filename)];
    })
  );
}

async function readBoundedFile(filename, limit) {
  const before = await lstat(filename);
  if (!before.isFile()) throw new InputError('FILE_NOT_REGULAR', 'input is not a regular file');
  if (before.size > limit) throw new InputError('FILE_TOO_LARGE', `input exceeds ${limit} bytes`);

  const flags = constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0);
  const handle = await open(filename, flags);
  try {
    const opened = await handle.stat();
    if (!opened.isFile() || opened.dev !== before.dev || opened.ino !== before.ino) {
      throw new InputError('FILE_CHANGED', 'input changed before it could be read');
    }
    if (opened.size > limit) throw new InputError('FILE_TOO_LARGE', `input exceeds ${limit} bytes`);
    const buffer = Buffer.alloc(opened.size + 1);
    let length = 0;
    while (length < buffer.length) {
      const { bytesRead } = await handle.read(buffer, length, buffer.length - length, null);
      if (bytesRead === 0) break;
      length += bytesRead;
    }
    const after = await handle.stat();
    if (
      length !== opened.size ||
      after.size !== opened.size ||
      after.mtimeMs !== opened.mtimeMs ||
      after.ctimeMs !== opened.ctimeMs
    ) {
      throw new InputError('FILE_CHANGED', 'input changed while it was being read');
    }
    return buffer.subarray(0, length);
  } finally {
    await handle.close();
  }
}

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function issue(code, status, extra = {}) {
  return { code, status, ...extra };
}

function combine(statuses) {
  if (statuses.includes('mismatch')) return 'mismatch';
  if (statuses.includes('unknown')) return 'unknown';
  return 'consistent';
}

function gitEnvironment() {
  const environment = Object.fromEntries(
    Object.entries(process.env).filter(([key]) => !key.toUpperCase().startsWith('GIT_'))
  );
  return {
    ...environment,
    GIT_ALLOW_PROTOCOL: '',
    GIT_CONFIG_GLOBAL: process.platform === 'win32' ? 'NUL' : devNull,
    GIT_CONFIG_NOSYSTEM: '1',
    GIT_NO_LAZY_FETCH: '1',
    GIT_NO_REPLACE_OBJECTS: '1',
    GIT_OPTIONAL_LOCKS: '0',
    GIT_TERMINAL_PROMPT: '0',
  };
}

async function runGit(repository, args, encoding = 'utf8') {
  const { stdout } = await execFileAsync(
    'git',
    ['--no-optional-locks', '-C', repository, ...args],
    { encoding, env: gitEnvironment(), timeout: 10000, maxBuffer: maxJsonBytes, windowsHide: true }
  );
  return stdout;
}

async function gitObject(repository, expression) {
  const stdout = await runGit(repository, [
    'rev-parse',
    '--verify',
    '--end-of-options',
    expression,
  ]);
  const object = stdout.trim();
  if (!objectIdPattern.test(object)) {
    throw new InputError('GIT_OUTPUT_INVALID', 'Git did not return one full object ID');
  }
  return object;
}

export async function inspectHead(repository) {
  text(repository, 'repository', 4096);
  const directory = path.resolve(repository);
  const commit = await gitObject(directory, 'HEAD^{commit}');
  const tree = await gitObject(directory, `${commit}^{tree}`);
  const output = await runGit(
    directory,
    [
      'diff-tree',
      '--root',
      '--first-parent',
      '-r',
      '--no-commit-id',
      '--name-only',
      '-z',
      '--no-ext-diff',
      '--no-textconv',
      '--no-renames',
      '--no-relative',
      '--no-color',
      commit,
    ],
    'buffer'
  );
  if (output.length > 0 && output.at(-1) !== 0) {
    throw new InputError('GIT_OUTPUT_INVALID', 'Git returned an incomplete path list');
  }
  const decoder = new TextDecoder('utf-8', { fatal: true });
  const changedPaths = [];
  let start = 0;
  for (let index = 0; index < output.length; index += 1) {
    if (output[index] !== 0) continue;
    try {
      changedPaths.push(decoder.decode(output.subarray(start, index)));
    } catch (error) {
      if (!(error instanceof TypeError)) throw error;
      throw new InputError('GIT_OUTPUT_INVALID', 'Git returned a non-UTF-8 path');
    }
    if (changedPaths.length > 10000) {
      throw new InputError('GIT_OUTPUT_TOO_LARGE', 'Git returned more than 10000 paths');
    }
    start = index + 1;
  }
  return {
    format: 'mw-assurance-snapshot/v1',
    mode: 'advisory_only',
    status: 'unknown',
    reason: 'CLAIMS_AND_REFERENCE_NOT_SUPPLIED',
    release_allowed: false,
    origin_authentication: 'not_checked',
    behavioral_correctness: 'not_checked',
    subject: { commit, tree },
    change_scope: 'first_parent_commit_only',
    changed_paths: changedPaths,
    working_tree: 'not_checked',
  };
}

async function inspectSubject(repository, packetSubject, referenceSubject) {
  const issues = [];
  if (packetSubject.commit !== referenceSubject.commit) {
    issues.push(issue('SUBJECT_COMMIT_MISMATCH', 'mismatch'));
  }
  if (packetSubject.tree !== referenceSubject.tree) {
    issues.push(issue('SUBJECT_TREE_MISMATCH', 'mismatch'));
  }
  let observedCommit = null;
  let observedTree = null;
  try {
    observedCommit = await gitObject(repository, `${referenceSubject.commit}^{commit}`);
    observedTree = await gitObject(repository, `${observedCommit}^{tree}`);
    if (observedCommit !== referenceSubject.commit) {
      issues.push(issue('GIT_COMMIT_MISMATCH', 'mismatch'));
    }
    if (observedTree !== referenceSubject.tree) {
      issues.push(issue('GIT_TREE_MISMATCH', 'mismatch'));
    }
  } catch (error) {
    if (
      !(error instanceof Error) ||
      (!Object.hasOwn(error, 'code') && !Object.hasOwn(error, 'signal'))
    ) {
      throw error;
    }
    const detail =
      typeof error.stderr === 'string' && error.stderr.trim()
        ? error.stderr.trim().slice(0, 300)
        : error.message.slice(0, 300);
    issues.push(issue('GIT_INSPECTION_FAILED', 'unknown', { detail }));
  }
  return {
    status: combine(issues.map((item) => item.status)),
    observed_commit: observedCommit,
    observed_tree: observedTree,
    issues,
  };
}

async function inspectEvidence(packet, reference, files, now) {
  const issues = [];
  if (!packet) {
    return {
      id: reference.id,
      status: 'unknown',
      issues: [issue('EVIDENCE_MISSING_FROM_PACKET', 'unknown')],
    };
  }
  if (!reference) {
    return {
      id: packet.id,
      status: 'unknown',
      issues: [issue('EVIDENCE_NOT_IN_REFERENCE', 'unknown')],
    };
  }
  for (const field of ['sha256', 'issued_at', 'expires_at']) {
    if (packet[field] !== reference[field]) {
      issues.push(issue('EVIDENCE_DECLARATION_MISMATCH', 'mismatch', { field }));
    }
  }
  if (now < Date.parse(reference.issued_at)) {
    issues.push(issue('EVIDENCE_NOT_YET_VALID', 'unknown'));
  }
  if (now >= Date.parse(reference.expires_at)) {
    issues.push(issue('EVIDENCE_EXPIRED', 'unknown'));
  }

  const filename = files.get(reference.id);
  if (filename === undefined) {
    issues.push(issue('EVIDENCE_FILE_NOT_SUPPLIED', 'unknown'));
  } else {
    try {
      const bytes = await readBoundedFile(filename, maxEvidenceBytes);
      if (sha256(bytes) !== reference.sha256) {
        issues.push(issue('EVIDENCE_DIGEST_MISMATCH', 'mismatch'));
      }
    } catch (error) {
      const isIoError =
        error instanceof Error &&
        typeof error.code === 'string' &&
        /^E[A-Z0-9]+$/u.test(error.code);
      if (!(error instanceof InputError) && !isIoError) throw error;
      issues.push(
        issue('EVIDENCE_READ_FAILED', 'unknown', {
          reason: error.code,
          detail: error.message.slice(0, 300),
        })
      );
    }
  }
  return {
    id: reference.id,
    status: combine(issues.map((item) => item.status)),
    issues,
  };
}

async function inspectClaim(packet, reference, subjectStatus, files, now) {
  const id = reference?.id ?? packet.id;
  if (!packet || !reference) {
    const code = packet ? 'CLAIM_NOT_IN_REFERENCE' : 'CLAIM_MISSING_FROM_PACKET';
    return {
      id,
      status: combine([subjectStatus, 'unknown']),
      issues: [issue(code, 'unknown')],
      evidence: [],
    };
  }
  const issues = [];
  if (sha256(Buffer.from(packet.statement, 'utf8')) !== reference.statement_sha256) {
    issues.push(issue('CLAIM_STATEMENT_MISMATCH', 'mismatch'));
  }
  for (const field of bindings) {
    if (packet.bindings[field] !== reference.bindings[field]) {
      issues.push(issue('CLAIM_BINDING_MISMATCH', 'mismatch', { field }));
    }
  }
  const packetEvidence = new Map(packet.evidence.map((entry) => [entry.id, entry]));
  const referenceEvidence = new Map(reference.evidence.map((entry) => [entry.id, entry]));
  const ids = [...new Set([...referenceEvidence.keys(), ...packetEvidence.keys()])];
  if (ids.length === 0) issues.push(issue('CLAIM_HAS_NO_EVIDENCE', 'unknown'));
  const evidence = [];
  for (const evidenceId of ids) {
    evidence.push(
      await inspectEvidence(
        packetEvidence.get(evidenceId),
        referenceEvidence.get(evidenceId),
        files,
        now
      )
    );
  }
  return {
    id,
    status: combine([
      subjectStatus,
      ...issues.map((item) => item.status),
      ...evidence.map((item) => item.status),
    ]),
    issues,
    evidence,
  };
}

export async function inspectAssurance({
  repository,
  packet,
  reference,
  files,
  fileBase = process.cwd(),
  now = new Date(),
}) {
  text(repository, 'repository', 4096);
  text(fileBase, 'fileBase', 4096);
  if (!(now instanceof Date) || !Number.isFinite(now.getTime()))
    invalid('now', 'expected a valid Date');
  const packetIds = validateDocument(packet, false);
  const referenceIds = validateDocument(reference, true);
  const filePaths = validateFiles(files, new Set([...packetIds, ...referenceIds]), fileBase);
  const subject = await inspectSubject(path.resolve(repository), packet.subject, reference.subject);
  const packetClaims = new Map(packet.claims.map((claim) => [claim.id, claim]));
  const referenceClaims = new Map(reference.claims.map((claim) => [claim.id, claim]));
  const ids = [...new Set([...referenceClaims.keys(), ...packetClaims.keys()])];
  const claims = [];
  for (const id of ids) {
    claims.push(
      await inspectClaim(
        packetClaims.get(id),
        referenceClaims.get(id),
        subject.status,
        filePaths,
        now.getTime()
      )
    );
  }
  return {
    format: 'mw-assurance-report/v1',
    mode: 'advisory_only',
    status: combine([subject.status, ...claims.map((claim) => claim.status)]),
    release_allowed: false,
    origin_authentication: 'not_checked',
    behavioral_correctness: 'not_checked',
    checked_at: now.toISOString(),
    subject,
    claims,
  };
}

async function readJson(filename) {
  const bytes = await readBoundedFile(filename, maxJsonBytes);
  try {
    return JSON.parse(bytes.toString('utf8'));
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    throw new InputError('INVALID_JSON', `${filename}: ${error.message}`);
  }
}

const usage = [
  'Usage: node tools/change-assurance-lab/verify.mjs --snapshot --repo <directory>',
  '   or: node tools/change-assurance-lab/verify.mjs --repo <directory> --packet <packet.json> --reference <reference.json> --files <evidence-files.json>',
].join('\n');

function parseArguments(args) {
  const required = ['--repo', '--packet', '--reference', '--files'];
  const values = {};
  if (args.length !== required.length * 2) throw new InputError('USAGE', usage);
  for (let index = 0; index < args.length; index += 2) {
    const [flag, value] = args.slice(index, index + 2);
    if (
      !required.includes(flag) ||
      Object.hasOwn(values, flag) ||
      !value ||
      value.startsWith('--')
    ) {
      throw new InputError('USAGE', usage);
    }
    values[flag] = value;
  }
  if (required.some((flag) => !Object.hasOwn(values, flag))) throw new InputError('USAGE', usage);
  return values;
}

async function main(args) {
  if (args.length === 1 && args[0] === '--help') {
    process.stdout.write(`${usage}\n`);
    return;
  }
  if (args.length === 3 && args[0] === '--snapshot' && args[1] === '--repo' && args[2]) {
    const snapshot = await inspectHead(args[2]);
    process.stdout.write(`${JSON.stringify(snapshot, null, 2)}\n`);
    process.exitCode = 1;
    return;
  }
  const options = parseArguments(args);
  const fileIndex = path.resolve(options['--files']);
  const [packet, reference, files] = await Promise.all([
    readJson(path.resolve(options['--packet'])),
    readJson(path.resolve(options['--reference'])),
    readJson(fileIndex),
  ]);
  const report = await inspectAssurance({
    repository: options['--repo'],
    packet,
    reference,
    files,
    fileBase: path.dirname(fileIndex),
  });
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  if (report.status !== 'consistent') process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main(process.argv.slice(2)).catch((error) => {
    const code = error instanceof InputError ? error.code : 'EXECUTION_ERROR';
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`${JSON.stringify({ error: { code, message } })}\n`);
    process.exitCode = 2;
  });
}
