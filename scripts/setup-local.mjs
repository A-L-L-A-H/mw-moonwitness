import { spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { constants } from 'node:fs';
import { chmod, copyFile, readFile, writeFile } from 'node:fs/promises';
import process from 'node:process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const rootDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const secretKeys = ['JWT_SECRET', 'SUPERADMIN_PASSWORD'];

export async function ensureLocalEnvironment(
  root,
  generateSecret = () => randomBytes(48).toString('base64url')
) {
  const envPath = resolve(root, '.env');
  let created = false;
  try {
    await copyFile(resolve(root, '.env.example'), envPath, constants.COPYFILE_EXCL);
    created = true;
  } catch (error) {
    if (error?.code !== 'EEXIST') throw error;
  }

  let content = await readFile(envPath, 'utf8');
  const generated = [];
  for (const key of secretKeys) {
    const line = new RegExp(`^${key}=(.*)$`, 'mu');
    const match = content.match(line);
    if (match?.[1]?.trim()) continue;
    const value = generateSecret();
    content = match
      ? content.replace(line, `${key}=${value}`)
      : `${content.replace(/\s*$/u, '')}\n${key}=${value}\n`;
    generated.push(key);
  }

  if (created || generated.length > 0) {
    await chmod(envPath, 0o600);
    await writeFile(envPath, content, { mode: 0o600 });
  }
  return { created, generated };
}

function runChecked(run, command, args, cwd) {
  const result = run(command, args, { cwd, stdio: 'inherit', shell: false });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(' ')} exited with code ${result.status ?? 'unknown'}`);
  }
}

export async function setupLocal(root = rootDirectory, { run = spawnSync, generateSecret } = {}) {
  if (!process.versions.bun) throw new Error('Run local setup with Bun 1.4.5 or newer.');
  runChecked(run, 'docker', ['compose', 'version'], root);
  const environment = await ensureLocalEnvironment(root, generateSecret);
  runChecked(run, process.execPath, ['install', '--frozen-lockfile'], root);
  runChecked(run, 'docker', ['compose', 'up', '-d', 'postgres'], root);
  runChecked(run, process.execPath, ['run', 'build'], root);
  return environment;
}

async function main() {
  const environment = await setupLocal();
  const environmentAction = environment.created
    ? 'Created'
    : environment.generated.length > 0
      ? 'Updated'
      : 'Kept existing';
  process.stdout.write(
    `${environmentAction} .env; generated ${environment.generated.length ? environment.generated.join(' and ') : 'no missing secrets'}.\n`
  );
  process.stdout.write(
    'Local setup is ready. The generated superadmin password is stored in .env. Start the app with `bun run dev`.\n'
  );
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  main().catch((error) => {
    process.stderr.write(`${error instanceof Error ? error.message : 'Local setup failed.'}\n`);
    process.exitCode = 1;
  });
}
