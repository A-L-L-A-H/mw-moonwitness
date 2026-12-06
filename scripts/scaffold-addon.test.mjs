import { describe, expect, it } from 'bun:test';
import { mkdtemp, readFile, rm, mkdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const script = join(import.meta.dirname, 'scaffold-addon.mjs');

describe('scaffold-addon contract', () => {
  it('prints usage when no name is given', () => {
    const result = spawnSync('bun', [script], { encoding: 'utf8' });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('Usage: bun run addon:new --name');
  });

  it('dry-run does not write files', async () => {
    const result = spawnSync('bun', [script, '--name', 'demo', '--dry-run'], { encoding: 'utf8' });
    expect(result.status).toBe(0);
    expect(result.stdout).toContain('[dry-run]');
    expect(result.stdout).toContain('@moonwitness/orm-demo');
  });

  it('generates a compliant addon manifest with root version', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'mw-addon-'));
    try {
      const scriptContent = await readFile(script, 'utf8');
      const packageJson = JSON.stringify({ name: 'moonwitness-monorepo', version: '1.2.3' });
      const root = join(dir, 'root');
      const scriptsDir = join(root, 'scripts');
      await mkdir(scriptsDir, { recursive: true });
      await writeFile(join(root, 'package.json'), packageJson);
      const localScript = join(scriptsDir, 'scaffold-addon.mjs');
      await writeFile(localScript, scriptContent);
      const result = spawnSync('bun', [localScript, '--name', 'Test_Addon'], {
        encoding: 'utf8',
        cwd: root,
      });
      expect(result.status).toBe(0);
      const generated = JSON.parse(
        await readFile(join(root, 'packages/orm-test-addon/package.json'), 'utf8')
      );
      expect(generated.name).toBe('@moonwitness/orm-test-addon');
      expect(generated.version).toBe('1.2.3');
      expect(Object.keys(generated.exports ?? {})).toContain('.');
    } finally {
      await rm(dir, { recursive: true, force: true });
    }
  });
});
