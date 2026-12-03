import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SCRIPT = path.join(ROOT, 'scripts', 'magpie', 'export-ai-providers.mjs');

const SECRET_A = 'sk-fixture-alpha-0123456789';
const SECRET_B = 'sk-fixture-beta-9876543210';
const SECRET_C = 'sk-fixture-gamma-5555555555';

function fixture() {
  return [
    {
      id: 'alpha-host',
      name: 'Alpha',
      chat: 'https://api.alpha.test/v1',
      models: [{ id: 'alpha-1' }],
      keys: [{ key: SECRET_A, name: 'primary' }],
      off: false,
    },
    {
      id: 'beta-host',
      name: 'Beta',
      chat: 'https://api.beta.test/openai/v1',
      models: ['beta-1'],
      keys: [
        { key: SECRET_A, name: 'primary' },
        { key: SECRET_B, name: 'secondary' },
        { key: SECRET_C, name: 'third' },
      ],
      off: false,
    },
    {
      id: 'disabled-host',
      name: 'Off',
      chat: 'https://off.test/v1',
      keys: [{ key: 'sk-fixture-off-0000000000' }],
      off: true,
    },
  ];
}

async function run(source, dir) {
  await writeFile(path.join(dir, 'providers.json'), JSON.stringify(source), 'utf8');
  return execFileSync(process.execPath, [SCRIPT], {
    encoding: 'utf8',
    env: {
      ...process.env,
      MAGPIE_PROVIDERS_PATH: path.join(dir, 'providers.json'),
      MAGPIE_EXPORT_DIR: dir,
    },
  });
}

describe('Magpie provider export', () => {
  it('emits one disabled slot per unique key without writing any key value', async () => {
    const dir = await mkdtemp(path.join(tmpdir(), 'mw-magpie-'));
    try {
      const out = await run(fixture(), dir);
      const rows = JSON.parse(
        await readFile(path.join(dir, 'config', 'ai-providers.local.json'), 'utf8')
      );
      const env = await readFile(path.join(dir, '.env.ai.local'), 'utf8');

      // 1 alpha key + 2 beta keys; the disabled provider and the duplicate key are skipped.
      assert.equal(rows.length, 3);
      assert.equal(new Set(rows.map((row) => row.code)).size, 3);
      assert.ok(rows.every((row) => row.enabled === false));
      assert.ok(rows.every((row) => /^MW_AI_SECRET_[A-Z0-9_]+$/u.test(row.secret_ref)));
      assert.ok(rows.every((row) => /^[a-z][a-z0-9_]{1,39}$/u.test(row.code)));
      assert.ok(rows.every((row) => row.endpoint_path === '/'));

      for (const content of [JSON.stringify(rows), env, out]) {
        assert.ok(!content.includes(SECRET_A), 'primary key leaked');
        assert.ok(!content.includes(SECRET_B), 'secondary key leaked');
        assert.ok(!content.includes(SECRET_C), 'third key leaked');
      }
      assert.match(out, /No key value was written/u);
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });

  it('flags a non-root base path that the dialect cannot reconstruct', async () => {
    const dir = await mkdtemp(path.join(tmpdir(), 'mw-magpie-'));
    try {
      await run(fixture(), dir);
      const rows = JSON.parse(
        await readFile(path.join(dir, 'config', 'ai-providers.local.json'), 'utf8')
      );
      const beta = rows.filter((row) => row.code.startsWith('beta_host'));
      // `/v1` needs no note; `/openai/v1` does.
      assert.equal(beta.length, 2);
      assert.ok(beta.every((row) => row.review_notes.includes('cannot be represented')));
      assert.ok(
        rows
          .find((row) => row.code === 'alpha_host')
          .review_notes.includes('Imported from local Magpie')
      );
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });

  it('fails closed when any exported field would contain a key value', async () => {
    const dir = await mkdtemp(path.join(tmpdir(), 'mw-magpie-'));
    try {
      const source = fixture();
      // Model ids are copied into the row, so a key-shaped model id is a realistic leak path.
      source[0].models = [{ id: SECRET_A }];
      await assert.rejects(run(source, dir), (error) =>
        /contains a Magpie key value/u.test(String(error.stderr ?? error.stdout ?? error.message))
      );
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });
});
