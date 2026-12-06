import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const workflow = readFileSync('.github/workflows/ci.yml', 'utf8').replace(/\r\n/gu, '\n');

test('CI concurrency isolates target branch and event and cancels stale runs', () => {
  assert.match(
    workflow,
    /group: ci-\$\{\{ github\.event\.pull_request\.base\.ref \|\| github\.ref_name \}\}-\$\{\{ github\.event_name \}\}/u
  );
  assert.match(workflow, /cancel-in-progress: true/u);
});

test('the authoritative CI gate uses pinned Bun and a frozen install', () => {
  assert.match(workflow, /^name: CI$/mu);
  assert.match(workflow, /^ {2}ci-gate:\n {4}name: ci-gate$/mu);
  assert.match(workflow, /branches: \[dev, main\]/u);
  assert.match(workflow, /uses: \.\/\.github\/actions\/setup-bun/u);
  assert.match(workflow, /bun-version: '1\.4\.5'/u);
  assert.match(workflow, /bun install --frozen-lockfile/u);
  assert.doesNotMatch(workflow, /setup-node|node-version|pnpm/u);
  for (const command of [
    'bun run lint',
    'bun run format:check',
    'bun run typecheck',
    'bun run test:unit:ci',
  ]) {
    assert.ok(workflow.includes(command), `CI must run ${command}`);
  }
});
