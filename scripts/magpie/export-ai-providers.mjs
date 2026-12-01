#!/usr/bin/env node
/**
 * Export Magpie's API-key slots into local-only Moonwitness seed data.
 *
 * This script NEVER writes a key value. It reads keys solely to count and de-duplicate slots,
 * then emits:
 *
 *   config/ai-providers.local.json  — catalog rows, all disabled, no credentials
 *   .env.ai.local                   — one empty MW_AI_SECRET_* slot per row
 *
 * Both outputs are gitignored. The user copies keys from Magpie into their own `.env` by hand;
 * no secret ever passes through this repository, a log line, or a commit.
 *
 * Run from the repository root: `bun scripts/magpie/export-ai-providers.mjs`.
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '../..');
const SOURCE =
  process.env.MAGPIE_PROVIDERS_PATH ?? path.join(homedir(), '.config', 'magpie', 'providers.json');
// The output directory is overridable so a test can generate into a temp folder without
// touching the operator's real local files.
const EXPORT_DIR = process.env.MAGPIE_EXPORT_DIR ?? ROOT;
const ROWS_FILE = path.join(EXPORT_DIR, 'config', 'ai-providers.local.json');
const ENV_FILE = path.join(EXPORT_DIR, '.env.ai.local');

/** The model's `code` validator: ^[a-z][a-z0-9_]{1,39}$ */
function normalizeCode(raw) {
  let code = String(raw)
    .toLowerCase()
    .replace(/[^a-z0-9]+/gu, '_')
    .replace(/^_+|_+$/gu, '')
    .slice(0, 34);
  if (!code || /^[0-9]/u.test(code)) code = `provider_${code}`;
  return code;
}

function isUsableKey(value) {
  return (
    typeof value === 'string' &&
    value.length >= 10 &&
    !/^https?:/iu.test(value) &&
    value !== 'clone'
  );
}

function endpointParts(baseUrl) {
  const url = new URL(baseUrl);
  return {
    host: url.hostname,
    port: url.port === '' ? (url.protocol === 'http:' ? 80 : 443) : Number(url.port),
    path: url.pathname,
    protocol: url.protocol,
  };
}

const raw = JSON.parse(await readFile(SOURCE, 'utf8'));
const list = Array.isArray(raw) ? raw : (raw.providers ?? []);
const seenKeys = new Set();
const rows = [];
const warnings = [];

for (const provider of list) {
  if (provider.off) continue;
  const candidates = (provider.keys?.length ? provider.keys : provider.key ? [provider.key] : [])
    .map((entry) => (typeof entry === 'string' ? entry : entry?.key))
    .filter(isUsableKey)
    .filter((value) => {
      if (seenKeys.has(value)) return false;
      seenKeys.add(value);
      return true;
    });
  const baseUrl = provider.chat ?? provider.baseUrl;
  if (candidates.length === 0 || !baseUrl) continue;

  let endpoint;
  try {
    endpoint = endpointParts(baseUrl);
  } catch {
    warnings.push(`${provider.id}: base URL could not be parsed; skipped`);
    continue;
  }

  // The catalog's allowlist egress accepts only HTTPS on the default port with a root path.
  // A non-root base path cannot be represented, and an IP host with a custom port cannot be
  // enabled under that policy. These rows are still exported so the operator can see them, but
  // they stay disabled and carry the reason in review_notes.
  const notes = [];
  // `/v1` is fine: the OpenAI dialect asks for `/v1/chat/completions`, which already includes
  // it. Anything else (/openai/v1, /paid/v1, /v1beta/openai) would be silently dropped by the
  // origin-relative resolver, so those rows must stay disabled until a path prefix exists.
  if (
    endpoint.path !== '/' &&
    endpoint.path !== '' &&
    endpoint.path !== '/v1' &&
    endpoint.path !== '/v1/'
  ) {
    notes.push(
      `Magpie base path ${endpoint.path} cannot be represented under allowlist egress; keeping this row disabled.`
    );
  }
  if (endpoint.protocol !== 'https:') {
    notes.push(
      `Magpie uses ${endpoint.protocol} on a non-default endpoint; confirm this is your own machine before enabling.`
    );
  }

  const models = (provider.models ?? [])
    .map((model) => (typeof model === 'string' ? model : (model?.id ?? model?.name)))
    .filter((value) => typeof value === 'string' && value.length > 0);

  candidates.forEach((_key, index) => {
    const suffix = candidates.length > 1 ? `_k${index + 1}` : '';
    const code = normalizeCode(provider.id) + suffix;
    rows.push({
      code,
      // Never copy Magpie's display name: one of them contains a string that is also a key
      // elsewhere in the config. A neutral label derived from the code carries no such risk.
      label: `${code} on ${endpoint.host} (disabled)`,
      retention: 'third_party',
      dialect: 'openai',
      endpoint_host: endpoint.host,
      endpoint_port: endpoint.port,
      // Egress rejects anything but root; the dialect supplies the real request path.
      endpoint_path: '/',
      model: models[0] ?? null,
      priority: 100,
      cost_per_request: 0,
      secret_ref: `MW_AI_SECRET_${code.toUpperCase()}`,
      enabled: false,
      review_notes: ['Imported from local Magpie config. Review before enabling.', ...notes].join(
        ' '
      ),
    });
  });
}

const codes = new Set(rows.map((row) => row.code));
if (codes.size !== rows.length)
  throw new Error('generated provider codes are not unique; aborting');

const lines = [
  '# Local-only credential slots generated from ~/.config/magpie/providers.json.',
  '# This file is gitignored. Paste each key into YOUR environment, never into a tracked file.',
  '# All providers are disabled in ai-providers.local.json until you review and enable one.',
  '',
  ...rows.flatMap((row) => [`# ${row.code} (${row.endpoint_host})`, `${row.secret_ref}=`]),
  '',
];

// Fail closed: scan both outputs for any value that looked like a key. A false positive costs
// nothing (we regenerate with a different label), while a false negative writes a credential
// into a file that could be copied into a commit.
const serializedRows = `${JSON.stringify(rows, null, 2)}\n`;
const serializedEnv = lines.join('\n');
for (const [name, content] of [
  ['catalog', serializedRows],
  ['environment', serializedEnv],
]) {
  const leaked = [...seenKeys].find((key) => content.includes(key));
  if (leaked) throw new Error(`${name} output contains a Magpie key value; refusing to write`);
}

await mkdir(path.dirname(ROWS_FILE), { recursive: true });
await writeFile(ROWS_FILE, serializedRows, 'utf8');
await writeFile(ENV_FILE, serializedEnv, 'utf8');

console.log(`Exported ${rows.length} disabled provider slots from ${SOURCE}`);
console.log(`  catalog rows: ${path.relative(EXPORT_DIR, ROWS_FILE)}`);
console.log(`  empty slots : ${path.relative(EXPORT_DIR, ENV_FILE)}`);
for (const warning of warnings) console.log(`  warning: ${warning}`);
const flagged = rows.filter(
  (row) =>
    row.review_notes.includes('cannot be represented') ||
    row.review_notes.includes('confirm this is your own')
);
console.log(
  `  review before enabling: ${flagged.length} (${[...new Set(flagged.map((row) => row.endpoint_host))].join(', ')})`
);
console.log('No key value was written to disk by this script.');
