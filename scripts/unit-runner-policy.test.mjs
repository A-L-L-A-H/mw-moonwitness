import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { describe, it } from 'node:test';
import { URL } from 'node:url';
import { BUN_TEST_TIMEOUT_FLAG, bunTestArgs, unitRunnerChecks } from './unit-runner-policy.mjs';

const workflow = await readFile(
  new URL('../.github/workflows/release.yml', import.meta.url),
  'utf8'
);
const unitRunner = await readFile(new URL('./run-unit-tests.mjs', import.meta.url), 'utf8');
const policy = await readFile(new URL('./unit-runner-policy.mjs', import.meta.url), 'utf8');
const rootPackage = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));

describe('unit runner release ownership', () => {
  it('owns every shared contract executed by the release verification job', () => {
    assert.deepEqual(
      unitRunnerChecks.map(({ name, args }) => [name, args.join(' ')]),
      [
        ['Board bundle budget contract', 'run test:board-budget'],
        ['Board production bundle budget', 'run board:budget'],
        ['Versioned documentation', 'run test:versioned-docs'],
        ['brand asset contracts', 'run test:assets'],
        ['shared UI token contracts', 'run test:ui'],
      ]
    );
  });

  it('runs those contracts from the release verification job', () => {
    const jobsBlock = workflow.split(/\njobs:\r?\n/u)[1];
    assert.ok(jobsBlock);
    const jobNames = [...jobsBlock.matchAll(/^ {2}([a-z][\w-]+):\r?$/gmu)].map(([_, name]) => name);
    assert.deepEqual(jobNames, ['verify', 'attest-artifact', 'publish']);
    assert.match(workflow, /^name: Release\r?$/mu);
    assert.match(jobsBlock, /run: bun run test:unit:built/u);
    const unitBuilt = rootPackage.scripts['test:unit:built'];
    for (const { args } of unitRunnerChecks) {
      assert.ok(
        unitBuilt.includes(args.slice(1).join(' ')),
        `missing release check: ${args.join(' ')}`
      );
    }
  });

  it('raises the Bun per-test timeout through the only mechanism Bun honours', () => {
    // Bun 1.4.5 ignores BUN_CONFIG_TEST_TIMEOUT, bunfig `[test] timeout`, and the
    // node:test third argument; only the --timeout CLI flag is effective. Pin the
    // flag here so a future "cleanup" cannot silently reintroduce 5s flakes.
    assert.match(policy, /export const BUN_TEST_TIMEOUT_MS = 30_000;/u);
    assert.match(policy, /export function bunTestArgs/u);
    assert.equal(BUN_TEST_TIMEOUT_FLAG, '--timeout=30000');
    assert.deepEqual(bunTestArgs('a.test.mjs'), ['test', '--timeout=30000', 'a.test.mjs']);
    // The ineffective env-var mechanism must not come back.
    assert.doesNotMatch(unitRunner, /BUN_CONFIG_TEST_TIMEOUT/u);
    assert.match(unitRunner, /bunTestArgs\('scripts\/roadmap\/addon-conformance\.test\.mjs'\)/u);
    assert.match(unitRunner, /bunTestArgs\('scripts\/magpie\/export-ai-providers\.test\.mjs'\)/u);
  });

  it('keeps the asset scripts split the way the checks expect', () => {
    assert.match(
      rootPackage.scripts['test:assets'],
      /test:assets:source && bun run assets:check:docs/u
    );
    assert.match(rootPackage.scripts['test:assets:source'], /export-doc-assets\.test\.mjs/u);
  });

  it('runs CI scripts, binaries, and files through Bun entry points', () => {
    assert.match(unitRunner, /run\(\['run', 'build'\], 'Build'\)/u);
    assert.match(unitRunner, /bunTestArgs/u);
    assert.match(unitRunner, /const args = \['run', 'vitest', 'run', '--testTimeout=30000'\]/u);
    assert.match(unitRunner, /'run',\s*'tsc',/u);
    assert.match(unitRunner, /directory: 'apps\/api'/u);
    assert.match(unitRunner, /suite\.directory \?\? path\.join\('packages', suite\.name\)/u);
    assert.match(
      unitRunner,
      /run\(\['scripts\/check-coverage\.mjs'\], 'Critical branch coverage'\)/u
    );
    assert.doesNotMatch(unitRunner, /'exec',\s*'node'/u);
  });
});
