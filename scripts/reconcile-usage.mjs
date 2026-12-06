#!/usr/bin/env node
/**
 * Compare the local AI usage ledger against provider billing exports.
 *
 * This is a manual reconciliation helper, not an automated billing authority. It reads a CSV
 * export from a provider and prints a CSV of rows whose reported cost differs from the ledger.
 * Provider credentials are never read or sent by this script — the CSV is the only input.
 *
 * Usage:
 *   node scripts/reconcile-usage.mjs --db postgres://... --provider-csv billing.csv \
 *     [--out discrepancies.csv] [--tolerance-micros 1]
 *
 * The provider CSV must have columns: request_id, cost_micros. The ledger is queried from
 * ai_usage_events. A row is a discrepancy when the provider cost differs by more than the
 * tolerance. Missing provider rows are reported as `missing_in_provider`.
 */
import { parseArgs } from 'node:util';
import { createReadStream, createWriteStream } from 'node:fs';
import { once } from 'node:events';
import { pipeline } from 'node:stream/promises';
import { createRequire } from 'node:module';
// knex is declared by @moonwitness/orm, not the root workspace. Resolve from that package.
const require = createRequire(new URL('../packages/orm/package.json', import.meta.url));
const knex = require('knex');

const { values } = parseArgs({
  options: {
    db: { type: 'string' },
    'provider-csv': { type: 'string' },
    out: { type: 'string', default: '-' },
    'tolerance-micros': { type: 'string', default: '1' },
  },
});

if (!values.db || !values['provider-csv']) {
  console.error('Usage: node scripts/reconcile-usage.mjs --db <url> --provider-csv <file.csv>');
  process.exit(2);
}

const tolerance = Number(values['tolerance-micros']);
if (!Number.isInteger(tolerance) || tolerance < 0) {
  console.error('--tolerance-micros must be a non-negative integer');
  process.exit(2);
}

/** Minimal CSV parser for the two required columns (handles quoted fields). */
function parseCsvLine(line) {
  const fields = [];
  let current = '';
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (quoted && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        quoted = !quoted;
      }
    } else if (ch === ',' && !quoted) {
      fields.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  fields.push(current.trim());
  return fields;
}

const content = await Bun.file(values['provider-csv']).text();
const lines = content.split(/\r?\n/).filter((line) => line.length > 0);
if (lines.length < 2) {
  console.error('Provider CSV must have a header and at least one row');
  process.exit(2);
}
const header = parseCsvLine(lines[0]);
const idIdx = header.indexOf('request_id');
const costIdx = header.indexOf('cost_micros');
if (idIdx < 0 || costIdx < 0) {
  console.error('Provider CSV must have request_id and cost_micros columns');
  process.exit(2);
}
const provider = new Map();
for (const line of lines.slice(1)) {
  const fields = parseCsvLine(line);
  const id = fields[idIdx];
  const cost = Number(fields[costIdx]);
  if (id && Number.isFinite(cost)) provider.set(id, Math.round(cost));
}

const db = knex(
  values.db.includes(':memory:')
    ? { client: 'better-sqlite3', connection: { filename: values.db }, useNullAsDefault: true }
    : { client: 'pg', connection: values.db }
);
const ledger = await db('ai_usage_events')
  .select('request_id', 'cost_micros', 'usage_missing')
  .whereNotNull('request_id');
await db.destroy();

const rows = [];
const seen = new Set();
for (const row of ledger) {
  const id = row.request_id;
  seen.add(id);
  const providerCost = provider.get(id);
  if (providerCost === undefined) {
    rows.push({
      request_id: id,
      issue: 'missing_in_provider',
      ledger: row.cost_micros,
      provider: '',
    });
  } else {
    const diff = Math.abs(Number(row.cost_micros) - providerCost);
    if (diff > tolerance) {
      rows.push({
        request_id: id,
        issue: 'cost_mismatch',
        ledger: row.cost_micros,
        provider: providerCost,
      });
    }
  }
}
for (const [id, cost] of provider) {
  if (!seen.has(id))
    rows.push({ request_id: id, issue: 'missing_in_ledger', ledger: '', provider: cost });
}

const output =
  [
    'request_id,issue,ledger_cost_micros,provider_cost_micros',
    ...rows.map((r) =>
      [r.request_id, r.issue, r.ledger, r.provider]
        .map((v) => (String(v).includes(',') ? `"${String(v).replaceAll('"', '""')}"` : String(v)))
        .join(',')
    ),
  ].join('\n') + '\n';

if (values.out === '-') {
  process.stdout.write(output);
} else {
  await Bun.write(values.out, output);
  console.error(`Wrote ${rows.length} discrepancies to ${values.out}`);
}
