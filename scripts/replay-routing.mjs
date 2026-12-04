#!/usr/bin/env node
/**
 * Offline routing evaluation.
 *
 * Replays an exported gateway request log under three deterministic strategies and reports cost
 * and quality-proxy deltas. It never opens a provider socket and never changes routing config.
 * The log is a CSV with one row per request:
 *
 *   request_id,model,cost_micros,latency_ms,quality,provider_code
 *
 * `quality` is a 0–1 proxy (feedback score, eval suite score, or a documented fallback). Rows with
 * an empty quality value are counted but excluded from quality comparisons; pretending an absent
 * label is a 1.0 would manufacture a saving that does not exist.
 *
 * Usage:
 *   node scripts/replay-routing.mjs --log logs/gateway-export.csv --out report.md
 *   node scripts/replay-routing.mjs --dry-run
 *   node scripts/replay-routing.mjs --log ... --min-rows 1000 --json
 */

import { readFile, writeFile } from 'node:fs/promises';
import process from 'node:process';

const USAGE = [
  'Usage: node scripts/replay-routing.mjs [--log file.csv] [--out report.md] [--min-rows N] [--json] [--dry-run]',
  'CSV columns: request_id,model,cost_micros,latency_ms,quality,provider_code',
  '',
].join('\n');

function parseArgs(argv) {
  const args = { minRows: 1000 };
  for (let i = 0; i < argv.length; i += 1) {
    const flag = argv[i];
    if (flag === '--dry-run') args.dryRun = true;
    else if (flag === '--json') args.json = true;
    else if (flag === '--log' && argv[i + 1]) args.log = argv[++i];
    else if (flag === '--out' && argv[i + 1]) args.out = argv[++i];
    else if (flag === '--min-rows' && argv[i + 1]) args.minRows = Number(argv[++i]);
    else if (flag === '--help') {
      process.stdout.write(USAGE);
      process.exit(0);
    } else {
      process.stderr.write(USAGE);
      process.exit(2);
    }
  }
  if (!Number.isInteger(args.minRows) || args.minRows < 1) {
    process.stderr.write('--min-rows must be a positive integer\n');
    process.exit(2);
  }
  return args;
}

function csvLine(line) {
  const cells = [];
  let current = '';
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      if (quoted && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else quoted = !quoted;
    } else if (char === ',' && !quoted) {
      cells.push(current);
      current = '';
    } else current += char;
  }
  cells.push(current);
  return cells;
}

function parseLog(text) {
  const lines = text
    .replace(/^\uFEFF/u, '')
    .split(/\r?\n/u)
    .filter((line) => line.trim() !== '');
  if (lines.length < 2) throw new Error('log has no data rows');
  const head = csvLine(lines[0]).map((name) => name.trim());
  const required = ['request_id', 'model', 'cost_micros', 'latency_ms', 'quality', 'provider_code'];
  for (const column of required)
    if (!head.includes(column)) throw new Error(`missing column: ${column}`);
  return lines.slice(1).map((line, index) => {
    const cells = csvLine(line);
    const row = Object.fromEntries(head.map((name, i) => [name, cells[i] ?? '']));
    const cost = Number(row.cost_micros);
    const latency = Number(row.latency_ms);
    const quality = row.quality.trim() === '' ? null : Number(row.quality);
    if (!Number.isFinite(cost) || cost < 0)
      throw new Error(`row ${index + 2}: invalid cost_micros`);
    if (!Number.isFinite(latency) || latency < 0)
      throw new Error(`row ${index + 2}: invalid latency_ms`);
    if (quality !== null && (!Number.isFinite(quality) || quality < 0 || quality > 1)) {
      throw new Error(`row ${index + 2}: quality must be 0-1`);
    }
    return {
      requestId: row.request_id,
      model: row.model,
      provider: row.provider_code,
      costMicros: cost,
      latencyMs: latency,
      quality,
    };
  });
}

/**
 * A tier is a prefix of a pricing ladder ordered cheap -> expensive. The log supplies the cost of
 * the model that actually served each request; a replay maps models to tiers via `modelCost`, then
 * simulates what a strategy would have chosen. Quality is a proxy: a cheaper tier is assigned the
 * observed quality of its own model in the log, or the nearest available tier's quality when the
 * model never appears in the log. No new quality claim is invented.
 */
function tiers(rows) {
  const byModel = new Map();
  for (const row of rows) {
    const entry = byModel.get(row.model) ?? {
      cost: [],
      quality: [],
      latency: [],
      provider: row.provider,
    };
    entry.cost.push(row.costMicros);
    entry.latency.push(row.latencyMs);
    if (row.quality !== null) entry.quality.push(row.quality);
    byModel.set(row.model, entry);
  }
  return [...byModel.entries()]
    .map(([model, entry]) => ({
      model,
      provider: entry.provider,
      avgCost: entry.cost.reduce((a, b) => a + b, 0) / entry.cost.length,
      avgLatency: entry.latency.reduce((a, b) => a + b, 0) / entry.latency.length,
      avgQuality: entry.quality.length
        ? entry.quality.reduce((a, b) => a + b, 0) / entry.quality.length
        : null,
      requests: entry.cost.length,
    }))
    .sort((a, b) => a.avgCost - b.avgCost);
}

function nearestQuality(tierList, tier) {
  if (tier.avgQuality !== null) return tier.avgQuality;
  const labelled = tierList.filter((candidate) => candidate.avgQuality !== null);
  if (labelled.length === 0) return null;
  return labelled.reduce((best, candidate) =>
    Math.abs(candidate.avgCost - tier.avgCost) < Math.abs(best.avgCost - tier.avgCost)
      ? candidate
      : best
  ).avgQuality;
}

function evaluate(name, rows, tierList, choose) {
  let cost = 0;
  let qualitySum = 0;
  let labelled = 0;
  const modelUse = new Map();
  for (const row of rows) {
    const tier = choose(row, tierList);
    cost += tier.avgCost;
    modelUse.set(tier.model, (modelUse.get(tier.model) ?? 0) + 1);
    const quality = nearestQuality(tierList, tier);
    if (quality !== null && row.quality !== null) {
      qualitySum += Math.min(quality, row.quality);
      labelled += 1;
    }
  }
  return {
    strategy: name,
    total_cost_micros: Math.round(cost),
    requests: rows.length,
    quality_proxy: labelled === 0 ? null : Number((qualitySum / labelled).toFixed(4)),
    labelled_requests: labelled,
    expensive_share: Number(
      (
        rows.filter((row) => choose(row, tierList).avgCost > tierList[0].avgCost).length /
        Math.max(1, rows.length)
      ).toFixed(4)
    ),
    model_use: Object.fromEntries([...modelUse.entries()].sort()),
  };
}

function strategies(rows, tierList) {
  const cheapest = tierList[0];
  const baseline = evaluate(
    'current-priority',
    rows,
    tierList,
    (row) => tierList.find((tier) => tier.model === row.model) ?? cheapest
  );
  const costThreshold = evaluate('cost-threshold', rows, tierList, (row) => {
    const original = tierList.find((tier) => tier.model === row.model) ?? cheapest;
    return original.avgCost === cheapest.avgCost || (row.quality !== null && row.quality >= 0.8)
      ? cheapest
      : original;
  });
  const cascade = evaluate('cascade', rows, tierList, (row) => {
    const original = tierList.find((tier) => tier.model === row.model) ?? cheapest;
    if (original.avgCost === cheapest.avgCost) return cheapest;
    return row.quality !== null && row.quality < 0.7 ? original : cheapest;
  });
  return [baseline, costThreshold, cascade];
}

function report(results, tierList, rows, minRows) {
  const baseline = results[0];
  const lines = [
    '# Offline routing replay',
    '',
    `- Requests: ${rows.length} (minimum required: ${minRows})`,
    `- Models/tiers: ${tierList.length}`,
    `- Labelled requests: ${results.map((r) => `${r.strategy}=${r.labelled_requests}`).join(', ')}`,
    '',
    '| Strategy | Cost (micros) | Savings vs baseline | Quality proxy | Above cheapest |',
    '| --- | ---: | ---: | ---: | ---: |',
    ...results.map(
      (r) =>
        `| ${r.strategy} | ${r.total_cost_micros} | ${(
          ((baseline.total_cost_micros - r.total_cost_micros) /
            Math.max(1, baseline.total_cost_micros)) *
          100
        ).toFixed(1)}% | ${r.quality_proxy ?? 'n/a'} | ${(r.expensive_share * 100).toFixed(1)}% |`
    ),
    '',
    '## Recommendation',
    '',
    results.length >= 3
      ? 'DEFER production routing changes until the quality proxy is validated on labelled data. The table is a replay of past choices, not a controlled experiment: a cheaper tier may answer differently when it actually serves a request.'
      : 'Insufficient strategies evaluated.',
    '',
  ];
  return lines.join('\n');
}

const args = parseArgs(process.argv.slice(2));
if (args.dryRun) {
  process.stdout.write(`${JSON.stringify({ mode: 'dry-run', ...args }, null, 2)}\n`);
  process.exit(0);
}
if (!args.log) {
  process.stderr.write('--log is required\n');
  process.exit(2);
}
let rows;
try {
  rows = parseLog(await readFile(args.log, 'utf8'));
} catch (error) {
  process.stderr.write(`${error.message}\n`);
  process.exit(2);
}
if (rows.length < args.minRows) {
  process.stderr.write(`Only ${rows.length} rows; minimum is ${args.minRows}\n`);
  process.exit(2);
}
const tierList = tiers(rows);
const results = strategies(rows, tierList);
const markdown = report(results, tierList, rows, args.minRows);
if (args.out) await writeFile(args.out, markdown, 'utf8');
process.stdout.write(
  args.json
    ? `${JSON.stringify({ rows: rows.length, tiers: tierList, results }, null, 2)}\n`
    : markdown
);
