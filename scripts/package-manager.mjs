import { spawnSync } from 'node:child_process';
import { platform } from 'node:process';

/** Resolve the Bun executable used by workspace scripts and CI. */
export function resolvePackageManager(operatingSystem = platform) {
  const command = 'bun';
  const probe = spawnSync(command, ['--version'], {
    encoding: 'utf8',
    windowsHide: operatingSystem === 'win32',
  });
  if (probe.status !== 0 || probe.error) return undefined;
  return { command, prefixArgs: [], shell: false };
}
