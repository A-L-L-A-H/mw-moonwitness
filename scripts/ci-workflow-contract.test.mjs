import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const ci = readFileSync('.github/workflows/ci.yml', 'utf8').replace(/\r\n/gu, '\n');
const pages = readFileSync('.github/workflows/pages.yml', 'utf8');
const orchestrator = readFileSync('.github/workflows/release-orchestrate.yml', 'utf8').replace(
  /\r\n/gu,
  '\n'
);
const release = readFileSync('.github/workflows/release.yml', 'utf8');

test('CI publishes the exact name and gate required by Pages and release automation', () => {
  assert.match(ci, /^name: CI$/mu);
  assert.match(ci, /^ {2}ci-gate:\n {4}name: ci-gate$/mu);
  assert.match(ci, /branches: \[dev, main\]/u);
  assert.match(orchestrator, /workflow_run:\n {4}workflows:\n {6}- CI/u);
  assert.match(pages, /repos\/\$GH_REPO\/actions\/workflows\/ci\.yml\/runs/u);
  assert.match(orchestrator, /repos\/\$GH_REPO\/actions\/workflows\/ci\.yml\/runs/u);
  assert.match(release, /repos\/\$GH_REPO\/actions\/workflows\/ci\.yml\/runs/u);
  assert.match(pages, /\.name == "ci-gate"/u);
  assert.match(orchestrator, /\.name == "ci-gate" and \.conclusion == "success"/u);
  assert.match(release, /\.name == "ci-gate" and \.conclusion == "success"/u);
});

test('CI runs the repository verification lanes with the pinned Bun toolchain', () => {
  assert.match(ci, /contents: read/u);
  assert.match(ci, /bun-version: '1\.4\.5'/u);
  assert.match(ci, /bun install --frozen-lockfile/u);
  for (const command of [
    'bun run lint',
    'bun run format:check',
    'bun run typecheck',
    'bun run arch:check',
    'bun run roadmap:reindex -- --check',
    'bun run test:unit:ci',
    'bun run docs:links',
    'bun run readme:check',
  ]) {
    assert.ok(ci.includes(command), `CI must run ${command}`);
  }
});

test('CI gates Board and Contracts architecture ownership before promotion', () => {
  const archCheck = readFileSync('scripts/check-architecture-boundaries.mjs', 'utf8');
  const dockerfile = readFileSync('Dockerfile', 'utf8');
  assert.ok(archCheck.includes('APPS_DIR'), 'check-architecture-boundaries must inspect apps');
  assert.ok(
    archCheck.includes('contracts'),
    'check-architecture-boundaries must inspect contracts'
  );
  assert.match(dockerfile, /AS runtime/u);
});
