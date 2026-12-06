import assert from 'node:assert/strict';
import test from 'node:test';
import {
  bunSetupActionValid,
  findBunVersionDrift,
  findUnpinnedActions,
  workflowInstallsFrozenWorkspaceAfterSetup,
} from './check-action-pins.mjs';

test('external GitHub Actions use immutable commit references with version comments', () => {
  assert.deepEqual(
    findUnpinnedActions([
      { path: '.github/workflows/ci.yml', content: '- uses: actions/checkout@abc # v7.0.1' },
    ]).map(({ reason }) => reason),
    ['must pin a full 40-character commit SHA']
  );
  assert.deepEqual(
    findUnpinnedActions([
      { path: '.github/workflows/ci.yml', content: `- uses: oven-sh/setup-bun@${'a'.repeat(40)}` },
    ]).map(({ reason }) => reason),
    ['must include the human-readable action version after the SHA']
  );
});

test('the Bun setup action and Docker images match the exact root packageManager version', () => {
  assert.equal(
    bunSetupActionValid(
      "default: '1.4.5'\nuses: oven-sh/setup-bun@abc\nbun-version: ${{ inputs.bun-version }}",
      '1.4.5'
    ),
    true
  );
  assert.equal(
    findBunVersionDrift(
      [
        { path: 'Dockerfile', content: 'FROM oven/bun:1.4.4 AS build' },
        { path: '.github/workflows/ci.yml', content: "bun-version: '1.4.5'" },
      ],
      'bun@1.4.5'
    ).length,
    1
  );
});

test('workflows install their frozen Bun workspace after selecting Bun', () => {
  assert.equal(
    workflowInstallsFrozenWorkspaceAfterSetup(
      [
        '      - uses: ./.github/actions/setup-bun',
        '      - name: Install frozen workspace dependencies',
        '        run: bun install --frozen-lockfile',
      ].join('\n')
    ),
    true
  );
  assert.equal(
    workflowInstallsFrozenWorkspaceAfterSetup(
      [
        '      - uses: ./.github/actions/setup-bun',
        '      - name: Install frozen workspace dependencies',
        '        run: bun install',
      ].join('\n')
    ),
    false
  );
});
