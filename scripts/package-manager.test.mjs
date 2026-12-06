import assert from 'node:assert/strict';
import test from 'node:test';
import { resolvePackageManager } from './package-manager.mjs';

test('workspace scripts invoke the Bun executable directly on every platform', () => {
  assert.deepEqual(resolvePackageManager('linux'), {
    command: 'bun',
    prefixArgs: [],
    shell: false,
  });
  assert.deepEqual(resolvePackageManager('win32'), {
    command: 'bun',
    prefixArgs: [],
    shell: false,
  });
});
