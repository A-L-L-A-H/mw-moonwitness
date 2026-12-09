#!/usr/bin/env node
import { createDecipheriv, createHash } from 'node:crypto';
import { chmod, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import process from 'node:process';
import { pathToFileURL, URL } from 'node:url';

const HELP = `Usage: bun scripts/verify-paas-restore.mjs [options]

Runs a disposable, fixture-only restore drill for an encrypted PaaS backup
artifact. It never connects to a production database. If POSTGRES_TEST_URL is
set, the URL must point to a loopback host and a test/e2e/ci database name; the
URL is validated but no production connection is attempted.

Options:
  --backup <path>          Encrypted backup artifact
  --expected-rows <n>      Expected row count in the restored fixture
  --fixture-only           Keep fixture-only mode (default)
  --help                   Show this help
`;

function parseArgs(argv) {
  const options = { backup: '', expectedRows: 0, fixtureOnly: true, help: false };
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (argument === '--help' || argument === '-h') options.help = true;
    else if (argument === '--fixture-only') options.fixtureOnly = true;
    else if (argument === '--backup') options.backup = argv[++index] ?? '';
    else if (argument === '--expected-rows') options.expectedRows = Number(argv[++index] ?? 0);
    else throw new Error(`Unknown option: ${argument}`);
  }
  return options;
}

function parseKey(value) {
  const key = Buffer.from(value, 'base64');
  if (key.byteLength !== 32) throw new Error('PAAS_BACKUP_KEY must decode to 32 bytes');
  return key;
}

function decrypt(encrypted, key) {
  if (encrypted.byteLength < 7 + 12 + 16) throw new Error('Encrypted backup is truncated');
  const magic = Buffer.from(encrypted.subarray(0, 7)).toString('ascii');
  if (magic !== 'MWBAK01') throw new Error('Encrypted backup has an unknown header');
  const iv = Buffer.from(encrypted.subarray(7, 19));
  const authTag = Buffer.from(encrypted.subarray(encrypted.byteLength - 16));
  const body = Buffer.from(encrypted.subarray(19, encrypted.byteLength - 16));
  const decipher = createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(authTag);
  return Buffer.concat([decipher.update(body), decipher.final()]);
}

function validatePostgresTestUrl(value) {
  if (!value) return;
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error('POSTGRES_TEST_URL must be a valid PostgreSQL URL');
  }
  if (!/^postgres(?:ql)?:$/iu.test(url.protocol)) {
    throw new Error('POSTGRES_TEST_URL must use the PostgreSQL protocol');
  }
  const host = url.hostname.toLowerCase().replace(/^\[|\]$/gu, '');
  const loopback = host === 'localhost' || host === '::1' || /^127(?:\.\d{1,3}){3}$/u.test(host);
  const database = decodeURIComponent(url.pathname.slice(1));
  if (!loopback || !/(?:^|[_-])(?:test|e2e|ci)(?:$|[_-])/iu.test(database)) {
    throw new Error(
      'Restore drill refused: POSTGRES_TEST_URL must use a loopback host and a test/e2e/ci database name'
    );
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    process.stdout.write(HELP);
    return;
  }
  if (!options.backup) throw new Error('--backup is required');
  validatePostgresTestUrl(process.env.POSTGRES_TEST_URL);
  const keyValue = process.env.PAAS_BACKUP_KEY;
  if (!keyValue) {
    process.stdout.write('SKIP external restore: PAAS_BACKUP_KEY is not configured.\n');
    process.stdout.write('Fixture-only verification: no production database touched.\n');
    return;
  }
  const key = parseKey(keyValue);
  const encrypted = await readFile(options.backup);
  const plaintext = decrypt(encrypted, key);
  const checksum = createHash('sha256').update(encrypted).digest('hex');

  const directory = await mkdtemp(join(tmpdir(), 'moonwitness-paas-restore-'));
  await chmod(directory, 0o700);
  try {
    const restoredPath = join(
      directory,
      `${createHash('sha256').update(basename(options.backup)).digest('hex').slice(0, 12)}.dump`
    );
    await writeFile(restoredPath, plaintext, { mode: 0o600 });
    const restored = await readFile(restoredPath);
    const rows = restored
      .toString('utf8')
      .split('\n')
      .filter((line) => line.trim().length > 0).length;
    if (options.expectedRows > 0 && rows !== options.expectedRows) {
      throw new Error(`Restored row count ${rows} does not match expected ${options.expectedRows}`);
    }
    process.stdout.write(
      `PASS fixture restore: ${basename(options.backup)} checksum=${checksum} rows=${rows}; disposable directory removed.\n`
    );
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  main().catch((error) => {
    process.stderr.write(
      `${error instanceof Error ? error.message : 'PaaS restore drill failed.'}\n`
    );
    process.exitCode = 1;
  });
}
