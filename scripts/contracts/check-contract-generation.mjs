import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const contractsRoot = path.join(repoRoot, 'contracts');
const generatedRoot = path.join(contractsRoot, 'generated');
const conformanceRoot = path.join(contractsRoot, 'conformance');

/**
 * Guard: ensure contracts/buf.lock is a valid, non-empty, UTF-8 YAML with pinned BSR deps.
 * This prevents the class of bug where an empty or mis-encoded buf.lock causes buf
 * to resolve BSR deps to LATEST at build time, producing non-deterministic output.
 */
function validateBufLock() {
  const bufLockPath = path.join(contractsRoot, 'buf.lock');
  let content;
  try {
    content = readFileSync(bufLockPath, 'utf8');
  } catch (cause) {
    throw new Error('contracts/buf.lock is missing; run `buf dep update` to regenerate', { cause });
  }

  // Reject UTF-16/BOM files (PowerShell redirection artifact)
  const raw = readFileSync(bufLockPath);
  if (
    raw.length >= 2 &&
    ((raw[0] === 0xff && raw[1] === 0xfe) || (raw[0] === 0xfe && raw[1] === 0xff))
  ) {
    throw new Error(
      'contracts/buf.lock is UTF-16 (BOM detected); must be UTF-8 LF. Restore from a clean commit (e.g., git show 0a492f08:contracts/buf.lock > contracts/buf.lock)'
    );
  }

  // Reject CRLF line endings. YAML tolerates CRLF, but buf's lockfile writer emits LF and a
  // CRLF checkout makes the working copy diverge from the committed blob for no functional reason.
  // contracts/buf.lock is pinned to LF in .gitattributes; this check catches a missing entry.
  if (raw.includes('\r\n')) {
    throw new Error(
      'contracts/buf.lock contains CRLF line endings; it must be LF. ' +
        'Add "contracts/buf.lock text eol=lf" to .gitattributes, then run: git add --renormalize contracts/buf.lock'
    );
  }

  // Parse YAML and verify structure
  let parsed;
  try {
    parsed = yamlParse(content);
  } catch (cause) {
    throw new Error('contracts/buf.lock is not valid YAML: ' + cause.message, { cause });
  }

  if (
    !parsed ||
    parsed.version !== 'v2' ||
    !Array.isArray(parsed.deps) ||
    parsed.deps.length === 0
  ) {
    throw new Error(
      'contracts/buf.lock is empty or malformed (missing version:v2 or deps array); must pin BSR deps'
    );
  }

  // Verify each dep has commit + digest (pinned)
  for (const dep of parsed.deps) {
    if (!dep.name || !dep.commit || !dep.digest) {
      throw new Error(
        'contracts/buf.lock dep missing commit/digest: ' +
          JSON.stringify(dep) +
          '; run `buf dep update` to regenerate'
      );
    }
  }
}

/**
 * Guard: ensure every protobuf source under contracts/proto is checked out with LF line endings.
 *
 * protoc-gen-go and protoc-gen-es embed the source comment bytes (including line endings)
 * into the generated output. A CRLF checkout of the proto sources therefore produces a
 * different contracts/generated tree than the LF checkout used by CI, which makes
 * `buf generate` report drift even though nothing semantic changed.
 *
 * contracts/proto/** is pinned to LF in .gitattributes; this check catches a missing entry
 * or a source that was committed with CRLF.
 */
function validateProtoLineEndings() {
  const protoRoot = path.join(contractsRoot, 'proto');
  const offenders = [];

  const walk = (directory) => {
    let entries;
    try {
      entries = readdirSync(directory, { withFileTypes: true });
    } catch (cause) {
      if (cause && cause.code === 'ENOENT') return;
      throw cause;
    }
    for (const entry of entries) {
      const absolutePath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        walk(absolutePath);
        continue;
      }
      if (!entry.isFile() || !entry.name.endsWith('.proto')) continue;
      const raw = readFileSync(absolutePath);
      if (raw.includes('\r\n')) {
        offenders.push(path.relative(repoRoot, absolutePath).split(path.sep).join('/'));
      }
    }
  };

  walk(protoRoot);

  if (offenders.length > 0) {
    throw new Error(
      'contracts/proto contains CRLF line endings; protobuf sources must be LF. ' +
        'Add "contracts/proto/** text eol=lf" to .gitattributes, then run: ' +
        'git add --renormalize contracts/proto && regenerate contracts/generated. Offending files: ' +
        offenders.sort().join(', ')
    );
  }
}

// Minimal YAML parser for the buf.lock format (subset needed)
const yamlParse = (src) => {
  const lines = src.split('\n');
  const obj = { deps: [] };
  let current = null;
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    if (trimmed.startsWith('version:')) obj.version = trimmed.split(':')[1].trim();
    else if (trimmed === 'deps:') continue;
    else if (trimmed.startsWith('- name:')) {
      current = { name: trimmed.slice(7).trim() };
      obj.deps.push(current);
    } else if (current && trimmed.startsWith('commit:')) current.commit = trimmed.slice(7).trim();
    else if (current && trimmed.startsWith('digest:')) current.digest = trimmed.slice(7).trim();
  }
  return obj;
};

// Run validation immediately
validateBufLock();
validateProtoLineEndings();

function gitRefExists(ref) {
  const result = spawnSync('git', ['show-ref', '--verify', '--quiet', ref], {
    cwd: repoRoot,
    stdio: 'ignore',
    shell: false,
  });
  if (result.error) throw result.error;
  return result.status === 0;
}

function run(command, args, { cwd = repoRoot, allowFailure = false } = {}) {
  const result = spawnSync(command, args, {
    cwd,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  if (result.error) throw result.error;
  if (result.status !== 0 && !allowFailure) {
    throw new Error(
      `${command} ${args.join(' ')} failed with exit code ${result.status ?? 'unknown'}`
    );
  }
  return result.status ?? 1;
}

async function snapshotTree(root) {
  const files = new Map();
  async function walk(directory) {
    let entries;
    try {
      entries = await readdir(directory, { withFileTypes: true });
    } catch (error) {
      if (error.code === 'ENOENT') return;
      throw error;
    }
    for (const entry of entries) {
      const absolutePath = path.join(directory, entry.name);
      if (entry.isDirectory()) await walk(absolutePath);
      else if (entry.isFile()) {
        const relativePath = path.relative(root, absolutePath).split(path.sep).join('/');
        const content = await readFile(absolutePath, 'utf8');
        const normalized = content.replaceAll('\r\n', '\n');
        files.set(relativePath, createHash('sha256').update(normalized).digest('hex'));
      }
    }
  }
  await walk(root);
  return files;
}

async function jsonFiles(directory) {
  const files = [];
  async function walk(current) {
    let entries;
    try {
      entries = await readdir(current, { withFileTypes: true });
    } catch (error) {
      if (error.code === 'ENOENT') return;
      throw error;
    }
    for (const entry of entries) {
      const absolutePath = path.join(current, entry.name);
      if (entry.isDirectory()) await walk(absolutePath);
      else if (entry.isFile() && entry.name.endsWith('.json')) files.push(absolutePath);
    }
  }
  await walk(directory);
  return files.sort();
}

async function validateConformanceFixtures() {
  const allJson = await jsonFiles(conformanceRoot);
  const fixtures = allJson.filter(
    (file) => !file.endsWith('.schema.json') && !file.includes(`${path.sep}schemas${path.sep}`)
  );
  if (fixtures.length === 0) {
    console.log('No conformance fixtures found; schema validation skipped.');
    return;
  }

  let validated = 0;
  let skipped = 0;
  for (const fixture of fixtures) {
    const relative = path.relative(conformanceRoot, fixture);
    const parsed = path.parse(relative);
    const candidates = [
      `${fixture}.schema.json`,
      path.join(conformanceRoot, 'schemas', `${parsed.name}.schema.json`),
      path.join(conformanceRoot, 'schemas', parsed.dir, `${parsed.name}.schema.json`),
      path.join(
        conformanceRoot,
        'schemas',
        `${path.basename(parsed.dir) || parsed.name}.schema.json`
      ),
      path.join(conformanceRoot, 'schemas', `${path.basename(parsed.dir)}-fixture.schema.json`),
    ];
    const schema = candidates.find((candidate) => allJson.includes(candidate));
    if (!schema) {
      console.warn(`Skipping ${relative}: no matching JSON schema found yet.`);
      skipped += 1;
      continue;
    }

    const spec = await readFile(schema, 'utf8');
    const schemaVersion = JSON.parse(spec).$schema ?? '';
    const ajvSpec = schemaVersion.includes('2020-12')
      ? 'draft2020'
      : schemaVersion.includes('2019-09')
        ? 'draft2019'
        : 'draft7';
    console.log(
      `Validating ${relative} against ${path.relative(conformanceRoot, schema)} (${ajvSpec}).`
    );
    run('npm', [
      'exec',
      '--yes',
      '--package=ajv-cli@5',
      '--',
      'ajv',
      'validate',
      `--spec=${ajvSpec}`,
      '--validate-formats=false',
      '-s',
      schema,
      '-d',
      fixture,
    ]);
    validated += 1;
  }
  console.log(
    `JSON schema validation complete: ${validated} fixture(s) validated, ${skipped} skipped.`
  );
}

async function main() {
  console.log('Linting protobuf contracts.');
  run('bun', ['run', 'buf:lint'], { cwd: contractsRoot });

  console.log('Checking protobuf compatibility against the dev branch baseline.');
  if (!gitRefExists('refs/heads/dev')) {
    console.warn('Skipping buf breaking: local refs/heads/dev baseline is unavailable.');
  } else {
    const breakingStatus = run('bun', ['run', 'buf:breaking'], {
      cwd: contractsRoot,
      allowFailure: true,
    });
    if (breakingStatus !== 0) {
      throw new Error(
        `buf breaking failed with exit code ${breakingStatus}; dev baseline exists, so this is a contract check failure.`
      );
    }
  }

  await validateConformanceFixtures();

  const before = await snapshotTree(generatedRoot);
  console.log('Generating protobuf contracts.');
  run('bun', ['run', 'buf:generate'], { cwd: contractsRoot });
  const after = await snapshotTree(generatedRoot);
  const changed = new Set([...before.keys(), ...after.keys()]);
  const unexpected = [...changed].filter((file) => before.get(file) !== after.get(file)).sort();
  if (unexpected.length > 0) {
    console.error(
      'buf generate changed contracts/generated; commit the generated output or fix the source/config drift:'
    );
    for (const file of unexpected) console.error(`  ${file}`);
    process.exitCode = 1;
    return;
  }
  console.log('Generated contract output is clean.');
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
