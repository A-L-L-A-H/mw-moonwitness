import assert from 'node:assert/strict';
import test from 'node:test';
import {
  collectUnknownScriptReferences,
  evaluateScriptReferences,
  extractBunRunTargets,
  referenceKey,
} from './check-doc-scripts.mjs';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

test('only code-formatted bun run commands are inspected', () => {
  const source = [
    'Run `bun run lint` before pushing.',
    '',
    '```sh',
    'bun run test:unit',
    'bun run scripts/check-docs.mjs',
    '```',
    '',
    'The bun run workspace is described in prose and ignores missing-script.',
  ].join('\n');
  const targets = extractBunRunTargets(source).sort();
  assert.deepEqual(targets, ['lint', 'test:unit']);
});

test('a documented command that no longer exists is reported', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'moonwitness-scripts-'));
  try {
    const doc = path.join(root, 'docs', 'guide.md');
    await mkdir(path.dirname(doc), { recursive: true });
    await writeFile(doc, 'Run `bun run lint` and `bun run removed-script`.\n');
    const findings = await collectUnknownScriptReferences([doc], root, ['lint']);
    assert.deepEqual(findings, [{ file: 'docs/guide.md', script: 'removed-script' }]);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('the allowlist fails on a new reference and on a stale entry', () => {
  const findings = [
    { file: 'docs/a.md', script: 'missing' },
    { file: 'docs/b.md', script: 'planned' },
  ];
  const evaluated = evaluateScriptReferences(findings, [
    referenceKey({ file: 'docs/b.md', script: 'planned' }),
    'docs/c.md#fixed',
  ]);
  assert.deepEqual(evaluated.unexpected, [{ file: 'docs/a.md', script: 'missing' }]);
  assert.deepEqual(evaluated.stale, ['docs/c.md#fixed']);
});
