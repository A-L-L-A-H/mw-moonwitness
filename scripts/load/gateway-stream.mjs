#!/usr/bin/env node
/**
 * Repeatable load probe for the public streaming gateway.
 *
 * It sends N concurrent streaming completions and reports p50/p95 for both time-to-first-byte and
 * total completion. No external library: adding a load framework to this repository would cost
 * more to maintain than the 80 lines of fetch and sorting below.
 *
 * The key is read from the environment at run time and is never written to a file, a log, or this
 * source. `--dry-run` validates configuration and prints the plan without opening a socket.
 */

const CONCURRENCY = 50;
const DEFAULT_TIMEOUT_MS = 60_000;

function usage() {
  return [
    'Usage: node scripts/load/gateway-stream.mjs [--dry-run] [--concurrency N] [--prompt TEXT]',
    '',
    'Environment:',
    '  MW_GATEWAY_URL   base URL of the gateway (required unless --dry-run)',
    '  MW_GATEWAY_KEY   customer key, sent as a bearer token (required unless --dry-run)',
    '  MW_GATEWAY_MODEL model code from GET /v1/models (default: alpha)',
  ].join('\n');
}

function parseArgs(argv) {
  const options = { dryRun: false, concurrency: CONCURRENCY, prompt: 'halo' };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--dry-run') options.dryRun = true;
    else if (arg === '--help' || arg === '-h') options.help = true;
    else if (arg === '--concurrency') {
      const value = Number(argv[++i]);
      if (!Number.isInteger(value) || value < 1 || value > 500) {
        throw new Error('--concurrency must be an integer from 1 to 500');
      }
      options.concurrency = value;
    } else if (arg === '--prompt') {
      options.prompt = argv[++i] ?? '';
      if (options.prompt.length === 0) throw new Error('--prompt must not be empty');
    } else throw new Error(`unknown argument: ${arg}`);
  }
  return options;
}

function percentile(values, fraction) {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.min(sorted.length - 1, Math.ceil(sorted.length * fraction) - 1);
  return sorted[index];
}

function formatRow(label, firstByte, total) {
  return `${label.padEnd(12)} ${String(firstByte).padStart(8)} ms ${String(total).padStart(8)} ms`;
}

async function runOne(baseUrl, key, model, prompt, index) {
  const startedAt = performance.now();
  let firstByteMs = 0;
  const response = await fetch(new URL('/v1/chat/completions', baseUrl), {
    method: 'POST',
    headers: {
      authorization: `Bearer ${key}`,
      'content-type': 'application/json',
      accept: 'text/event-stream',
    },
    body: JSON.stringify({
      model,
      stream: true,
      messages: [{ role: 'user', content: `${prompt} #${index}` }],
    }),
    signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
  });
  if (!response.ok || response.body === null) {
    throw new Error(`stream ${index}: HTTP ${response.status}`);
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (firstByteMs === 0) firstByteMs = Math.round(performance.now() - startedAt);
    buffer += decoder.decode(value, { stream: true });
    if (buffer.includes('data: [DONE]')) break;
  }
  if (firstByteMs === 0) firstByteMs = Math.round(performance.now() - startedAt);
  return { firstByteMs, totalMs: Math.round(performance.now() - startedAt) };
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    process.stdout.write(`${usage()}\n`);
    return 0;
  }

  const baseUrl = process.env.MW_GATEWAY_URL ?? '';
  const key = process.env.MW_GATEWAY_KEY ?? '';
  const model = process.env.MW_GATEWAY_MODEL ?? 'alpha';

  if (options.dryRun) {
    process.stdout.write(
      [
        'DRY RUN — no network calls',
        `  requests:     ${options.concurrency}`,
        `  endpoint:     ${baseUrl ? new URL('/v1/chat/completions', baseUrl).toString() : '(not set; live run would fail)'}`,
        `  model:        ${model}`,
        `  key present:  ${key.length > 0 ? 'yes' : 'no'}`,
        `  prompt chars: ${options.prompt.length}`,
        '',
        'Plan validated. Set MW_GATEWAY_URL and MW_GATEWAY_KEY for a live run.',
      ].join('\n') + '\n'
    );
    return 0;
  }

  if (!/^https?:\/\//u.test(baseUrl)) throw new Error('MW_GATEWAY_URL must be an http(s) URL');
  if (key.length === 0) throw new Error('MW_GATEWAY_KEY must be set');

  const results = await Promise.allSettled(
    Array.from({ length: options.concurrency }, (_, index) =>
      runOne(baseUrl, key, model, options.prompt, index)
    )
  );
  const ok = results.filter((result) => result.status === 'fulfilled');
  const failed = results.length - ok.length;
  const first = ok.map((result) => result.value.firstByteMs);
  const total = ok.map((result) => result.value.totalMs);

  process.stdout.write(
    [
      `requests:   ${results.length}`,
      `completed:  ${ok.length}`,
      `failed:     ${failed}`,
      '',
      `${'metric'.padEnd(12)} ${'(first byte)'.padStart(8)} ${'(total)'.padStart(8)}`,
      formatRow('p50', percentile(first, 0.5), percentile(total, 0.5)),
      formatRow('p95', percentile(first, 0.95), percentile(total, 0.95)),
      '',
    ].join('\n')
  );
  return failed > 0 ? 1 : 0;
}

main()
  .then((code) => process.exit(code))
  .catch((error) => {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exit(2);
  });
