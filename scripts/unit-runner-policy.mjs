// CI runs a single job, so there is no other job to delegate these contracts to:
// the unit runner owns them on every machine, local and hosted alike.
export const unitRunnerChecks = [
  { name: 'Board bundle budget contract', args: ['run', 'test:board-budget'] },
  { name: 'Board production bundle budget', args: ['run', 'board:budget'] },
  { name: 'Versioned documentation', args: ['run', 'test:versioned-docs'] },
  { name: 'brand asset contracts', args: ['run', 'test:assets'] },
  { name: 'shared UI token contracts', args: ['run', 'test:ui'] },
];

// Bun's test runner hard-codes a 5000ms per-test timeout. In Bun 1.4.5 neither
// `BUN_CONFIG_TEST_TIMEOUT` nor `bunfig.toml [test] timeout` nor the third
// `node:test` timeout argument changes it: only the `--timeout` CLI flag does.
// Several legitimate suites here (brand asset verification hashes every
// committed asset) sit right on that 5s edge and intermittently fail, so the
// value lives here as the one source of truth and is passed explicitly.
export const BUN_TEST_TIMEOUT_MS = 30_000;
export const BUN_TEST_TIMEOUT_FLAG = `--timeout=${BUN_TEST_TIMEOUT_MS}`;

/** Builds `bun test` arguments with the repository-wide per-test timeout. */
export function bunTestArgs(...files) {
  return ['test', BUN_TEST_TIMEOUT_FLAG, ...files];
}
