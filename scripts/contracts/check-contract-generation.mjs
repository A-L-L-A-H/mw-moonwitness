import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const contractsRoot = path.join(repoRoot, 'contracts');
const generatedRoot = path.join(contractsRoot, 'generated');
const conformanceRoot = path.join(contractsRoot, 'conformance');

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
  const result = spawnSync(command, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' });
  if (result.error) throw result.error;
  if (result.status !== 0 && !allowFailure) {
    throw new Error(`${command} ${args.join(' ')} failed with exit code ${result.status ?? 'unknown'}`);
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
  const fixtures = allJson.filter((file) => !file.endsWith('.schema.json') && !file.includes(`${path.sep}schemas${path.sep}`));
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
      path.join(conformanceRoot, 'schemas', `${path.basename(parsed.dir) || parsed.name}.schema.json`),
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
    const ajvSpec = schemaVersion.includes('2020-12') ? 'draft2020' : schemaVersion.includes('2019-09') ? 'draft2019' : 'draft7';
    console.log(`Validating ${relative} against ${path.relative(conformanceRoot, schema)} (${ajvSpec}).`);
    run('npm', [
      'exec', '--yes', '--package=ajv-cli@5', '--', 'ajv', 'validate',
      `--spec=${ajvSpec}`, '--validate-formats=false', '-s', schema, '-d', fixture,
    ]);
    validated += 1;
  }
  console.log(`JSON schema validation complete: ${validated} fixture(s) validated, ${skipped} skipped.`);
}

async function main() {
  console.log('Linting protobuf contracts.');
  run('bun', ['run', 'buf:lint'], { cwd: contractsRoot });

  console.log('Checking protobuf compatibility against the dev branch baseline.');
  if (!gitRefExists('refs/heads/dev')) {
    console.warn('Skipping buf breaking: local refs/heads/dev baseline is unavailable.');
  } else {
    const breakingStatus = run('bun', ['run', 'buf:breaking'], { cwd: contractsRoot, allowFailure: true });
    if (breakingStatus !== 0) {
      throw new Error(`buf breaking failed with exit code ${breakingStatus}; dev baseline exists, so this is a contract check failure.`);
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
    console.error('buf generate changed contracts/generated; commit the generated output or fix the source/config drift:');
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
