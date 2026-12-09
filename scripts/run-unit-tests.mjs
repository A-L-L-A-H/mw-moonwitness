import { mkdir } from 'node:fs/promises';
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { renderUnitRunnerFailureReport } from './unit-runner-report.mjs';
import { resolvePackageManager } from './package-manager.mjs';
import { unitRunnerChecks, bunTestArgs } from './unit-runner-policy.mjs';
import {
  findFailedWorkspacePackage,
  renderWorkspaceBuildFailure,
  summarizeWorkspaceBuildDiagnostics,
} from './ci/workspace-build-diagnostics.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const reportDirectory = path.join(root, 'test-results', 'junit');
const packageManager = resolvePackageManager();
if (!packageManager) {
  process.stderr.write(
    'Run test:unit:ci through bun run so the package manager can be resolved safely.\n'
  );
  process.exit(2);
}

await mkdir(reportDirectory, { recursive: true });

function run(args, label, cwd = root) {
  const result = spawnSync(packageManager.command, [...packageManager.prefixArgs, ...args], {
    cwd,
    encoding: 'utf8',
    maxBuffer: 10 * 1024 * 1024,
    ...(packageManager.shell ? { shell: true } : {}),
  });
  const output = `${result.stdout ?? ''}${result.stderr ?? ''}`;
  process.stdout.write(output);
  if (result.error) {
    writeFileSync(
      path.join(reportDirectory, 'unit-runner.xml'),
      renderUnitRunnerFailureReport(label, 1),
      'utf8'
    );
    process.stderr.write(`${label} could not be started.\n`);
    process.exit(1);
  }
  if (result.status !== 0) {
    const buildFailure =
      label === 'Build' ? renderWorkspaceBuildFailure(output, result.status ?? 1) : undefined;
    writeFileSync(
      path.join(reportDirectory, 'unit-runner.xml'),
      renderUnitRunnerFailureReport(label, result.status ?? 1, buildFailure),
      'utf8'
    );
    if (buildFailure && process.env.GITHUB_STEP_SUMMARY) {
      const summary = [
        '## Workspace build failure diagnostics',
        '',
        `- Failed package: ${buildFailure.failedPackage ?? 'unknown package'}`,
        `- Exit code: ${buildFailure.exitCode}`,
        ...(buildFailure.diagnostics.length > 0
          ? buildFailure.diagnostics.map(
              (item) => `- TypeScript: \`${item.path}:${item.line}:${item.column}\` — ${item.code}`
            )
          : ['- No allowlisted TypeScript location could be extracted from this build output.']),
        '',
      ].join('\n');
      writeFileSync(process.env.GITHUB_STEP_SUMMARY, summary, { flag: 'a', encoding: 'utf8' });
    }
    if (label === 'Build') {
      const diagnostics = summarizeWorkspaceBuildDiagnostics(output);
      for (const diagnostic of diagnostics) {
        process.stdout.write(
          `::error file=${diagnostic.path},line=${diagnostic.line},col=${diagnostic.column},title=Workspace build ${diagnostic.code}::See compiler details in the runner log.\n`
        );
      }
      if (diagnostics.length === 0) {
        const packageName = findFailedWorkspacePackage(output);
        const subject = packageName ? ` for ${packageName}` : '';
        process.stdout.write(
          `::error title=Workspace build failed::Recursive build${subject} exited ${result.status ?? 1}; see the runner log.\n`
        );
      }
    }
    process.stderr.write(`${label} failed with exit code ${result.status ?? 1}\n`);
    process.exit(result.status ?? 1);
  }
}

run(['run', 'test:unit-runner-policy'], 'Unit runner CI ownership policy');
run(['run', 'build'], 'Build');

run(bunTestArgs('scripts/magpie/export-ai-providers.test.mjs'), 'Magpie export no-leak guard');
for (const check of unitRunnerChecks) {
  run(check.args, check.name);
}

process.stdout.write(`JUnit reports written to ${path.relative(root, reportDirectory)}\n`);
