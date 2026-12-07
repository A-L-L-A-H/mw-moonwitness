import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { setupLocal } from './setup-local.mjs';

async function temporaryRoot() {
  return mkdtemp(path.join(os.tmpdir(), 'moonwitness-local-setup-'));
}

test('local setup generates only missing secrets and preserves existing values', async () => {
  const root = await temporaryRoot();
  try {
    await writeFile(
      path.join(root, '.env.example'),
      'JWT_SECRET=\nSUPERADMIN_PASSWORD=\nDATABASE_URL=postgresql://localhost/moonwitness_db\n'
    );
    const commands = [];
    let secretIndex = 0;
    const first = await setupLocal(root, {
      run: (command, args, options) => {
        commands.push([command, args, options.cwd]);
        return { status: 0 };
      },
      generateSecret: () => `synthetic-secret-${++secretIndex}`,
    });
    const initialEnvironment = await readFile(path.join(root, '.env'), 'utf8');
    assert.deepEqual(first, { created: true, generated: ['JWT_SECRET', 'SUPERADMIN_PASSWORD'] });
    assert.match(initialEnvironment, /JWT_SECRET=synthetic-secret-1/u);
    assert.match(initialEnvironment, /SUPERADMIN_PASSWORD=synthetic-secret-2/u);
    assert.match(initialEnvironment, /DATABASE_URL=postgresql:\/\/localhost\/moonwitness_db/u);
    assert.deepEqual(
      commands.map(([, args]) => args),
      [
        ['compose', 'version'],
        ['install', '--frozen-lockfile'],
        ['compose', 'up', '-d', 'postgres'],
        ['run', 'build'],
      ]
    );

    const second = await setupLocal(root, {
      run: () => ({ status: 0 }),
      generateSecret: () => 'must-not-replace-existing-secrets',
    });
    assert.deepEqual(second, { created: false, generated: [] });
    assert.equal(await readFile(path.join(root, '.env'), 'utf8'), initialEnvironment);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('local setup stops when Docker Compose is unavailable', async () => {
  const root = await temporaryRoot();
  try {
    await writeFile(path.join(root, '.env.example'), 'JWT_SECRET=\nSUPERADMIN_PASSWORD=\n');
    await assert.rejects(
      setupLocal(root, { run: () => ({ status: 1 }) }),
      /docker compose version exited with code 1/u
    );
    await assert.rejects(readFile(path.join(root, '.env')), { code: 'ENOENT' });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
