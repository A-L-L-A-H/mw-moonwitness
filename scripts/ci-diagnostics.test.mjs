import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { summarizeJunitFailures } from './summarize-junit-failures.mjs';
import { renderUnitRunnerFailureReport } from './unit-runner-report.mjs';
import { assertReportsAreSanitized } from './scan-test-reports.mjs';

const workflow = readFileSync('.github/workflows/ci.yml', 'utf8');
const pagesWorkflow = readFileSync('.github/workflows/pages.yml', 'utf8');
const unitRunner = readFileSync('scripts/run-unit-tests.mjs', 'utf8');
const e2eRunner = readFileSync('scripts/run-e2e.mjs', 'utf8');
const workspaceBuildRunner = readFileSync('scripts/ci/build-workspace.mjs', 'utf8');
const rootPackage = JSON.parse(readFileSync('package.json', 'utf8'));

test('authoritative CI runs Bun unit verification and requires PostgreSQL integration tests', () => {
  assert.match(workflow, /^name: CI$/mu);
  assert.match(workflow, /run: bun run test:unit:ci/u);
  assert.match(workflow, /REQUIRE_POSTGRES_TESTS: 'true'/u);
  assert.match(workflow, /POSTGRES_TEST_URL: postgresql:\/\/postgres/u);
});

test('CI does not upload unit reports without the repository sanitizer contract', () => {
  assert.doesNotMatch(workflow, /actions\/upload-artifact/u);
  assert.doesNotMatch(workflow, /upload-test-results/u);
});

test('unit verification owns the shared UI build, contracts, and export checks', () => {
  assert.match(rootPackage.scripts['test:unit:built'], /bun run test:ui/u);
  assert.match(rootPackage.scripts['test:ui'], /bun --filter @moonwitness\/ui build/u);
  assert.match(rootPackage.scripts['test:ui'], /bun test packages\/ui\/tests/u);
  assert.match(rootPackage.scripts['test:ui'], /bun packages\/ui\/scripts\/verify-package\.mjs/u);
});

test('unit runner records a safe phase name when it fails before writing a suite report', () => {
  const report = renderUnitRunnerFailureReport('API build <failed>', 2);

  assert.deepEqual(summarizeJunitFailures(report), ['unit-runner :: API build <failed> exited 2']);
  assert.doesNotMatch(report, /compiler output|password|token/u);
  assert.match(
    unitRunner,
    /renderUnitRunnerFailureReport\(label, result\.status \?\? 1, buildFailure\)/u
  );
  assert.match(unitRunner, /renderUnitRunnerFailureReport\(label, 1\)/u);
  assert.match(unitRunner, /summarizeWorkspaceBuildDiagnostics\(output\)/u);
  assert.match(unitRunner, /title=Workspace build \$\{diagnostic\.code\}/u);
  assert.match(unitRunner, /See compiler details in the runner log\./u);
  assert.doesNotMatch(unitRunner, /::error[^\n]*\$\{diagnostic\.message\}/u);
  assert.throws(() => renderUnitRunnerFailureReport('Build', 0), /non-zero exit code/u);
});

test('workspace build JUnit exposes sanitized typecheck locations for hosted diagnosis', () => {
  const report = renderUnitRunnerFailureReport('Build', 1, {
    failedPackage: '@moonwitness/orm-request',
    diagnostics: [
      {
        path: 'packages/orm-request/src/manifest.ts',
        line: 3,
        column: 36,
        code: 'TS2307',
        message: 'Cannot find module private-token',
      },
    ],
  });

  assert.match(report, /@moonwitness\/orm-request/u);
  assert.match(report, /packages\/orm-request\/src\/manifest\.ts\(3,36\) TS2307/u);
  assert.doesNotMatch(report, /private-token|Cannot find module/u);
  assert.doesNotThrow(() => assertReportsAreSanitized(report));
});

test('unit runner executes each workspace package suite only once', () => {
  const suiteBlock = unitRunner.match(/const suites = \[([\s\S]*?)\n\];/u)?.[1];
  assert.ok(suiteBlock, 'unit runner suite list should be present');

  const packageNames = [...suiteBlock.matchAll(/packageName: '([^']+)'/gu)].map(
    (match) => match[1]
  );
  assert.ok(packageNames.length > 0, 'unit runner should define workspace package suites');
  assert.equal(new Set(packageNames).size, packageNames.length, 'package suites must be unique');
});

test('root workspace builds use the diagnostic wrapper and its tests run in CI', () => {
  assert.equal(
    rootPackage.scripts.build,
    'bun --filter @moonwitness/client build && bun scripts/ci/build-workspace.mjs'
  );
  assert.match(workspaceBuildRunner, /\['run', '--filter', '\*', '--if-present', 'build'\]/u);
  assert.doesNotMatch(workspaceBuildRunner, /--sequential/u);
  assert.match(e2eRunner, /runPreflight\('build-api', 'bun'/u);
  assert.match(e2eRunner, /runPreflight\('flaky-policy', 'bun'/u);
  assert.match(e2eRunner, /'@moonwitness\/api\.\.\.'/u);
  assert.match(
    rootPackage.scripts['test:e2e:diagnostics'],
    /scripts\/ci\/workspace-build-diagnostics\.test\.mjs/u
  );
});

test('candidate Board E2E reuses the exact workspace build produced by typecheck', () => {
  assert.equal(rootPackage.scripts['test:e2e:built'], 'bun scripts/run-e2e.mjs --built');
  assert.match(e2eRunner, /const built = args\[0\] === '--built'/u);
  assert.match(e2eRunner, /if \(built\) \{[\s\S]*Using the existing workspace build/u);
  assert.match(e2eRunner, /MW_E2E_USE_BUILT_API: 'true'/u);
  const playwrightConfig = readFileSync('apps/board/playwright.config.ts', 'utf8');
  assert.match(playwrightConfig, /MW_E2E_USE_BUILT_API !== 'true'/u);
});

test('documentation builds are isolated and portal failures annotate sanitized JUnit names', () => {
  assert.match(rootPackage.scripts['docs:build'], /bun run docs:check/u);
  assert.match(rootPackage.scripts['docs:build'], /bun scripts\/docs\/build-guide\.mjs/u);
  assert.match(rootPackage.scripts['docs:build'], /bun --filter @moonwitness\/docs portal:build/u);
  assert.match(rootPackage.scripts['docs:check'], /bun run docs:links/u);
  assert.match(rootPackage.scripts['docs:check'], /bun run docs:examples:check:built/u);
  assert.match(pagesWorkflow, /name: Test documentation portal\s+id: docs_portal_tests/u);
  const docsPackage = JSON.parse(readFileSync('apps/docs/package.json', 'utf8'));
  assert.match(
    docsPackage.scripts['portal:build'],
    /bun \.\.\/\.\.\/scripts\/docs\/build-guide\.mjs/u
  );
  assert.match(
    readFileSync('apps/docs/playwright.config.ts', 'utf8'),
    /portal:build && bun --filter @moonwitness\/docs vite preview/u
  );
  assert.match(
    pagesWorkflow,
    /name: Annotate failed documentation portal testcases\s+if: always\(\) && steps\.docs_portal_tests\.outcome == 'failure'\s+continue-on-error: true\s+run: bun scripts\/summarize-junit-failures\.mjs test-results\/junit/u
  );
});
