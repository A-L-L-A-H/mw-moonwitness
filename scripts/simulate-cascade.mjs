#!/usr/bin/env node
/**
 * Offline cascade evaluation.
 *
 * Replays an exported gateway request log under two deterministic cascade configurations and the
 * baseline, comparing cost and a quality proxy. It never opens a provider socket. The log format
 * is identical to `scripts/replay-routing.mjs` (CSV with quality proxy). This is an evaluation
 * only; no production routing change is proposed.
 *
 * Usage:
 *   node scripts/simulate-cascade.mjs --log logs/gateway-export.csv --out report.md
 *   node scripts/simulate-cascade.mjs --dry-run
 */

import { readFile, writeFile } from 'node:fs/promises';
import process from 'node:process';

const USAGE = [
  'Usage: node scripts/simulate-cascade.mjs [--log file.csv] [--out report.md] [--min-rows N] [--json] [--dry-run]',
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
    model_use: Object.fromEntries([...modelUse.entries()].sort()),
  };
}

function cascadeConfigs(tierList) {
  const cheapest = tierList[0];
  const middle = tierList.length > 1 ? tierList[1] : cheapest;
  const expensive = tierList[tierList.length - 1];

  // Two configurations: 3-tier (cheap->middle->expensive) and 2-tier (cheap->expensive)
  return [
    {
      name: 'cascade-3-tier',
      choose: (row) => {
        const original = tierList.find((tier) => tier.model === row.model) ?? expensive;
        // If already expensive, no escalation.
        if (original.avgCost === expensive.avgCost) return expensive;
        // Try cheapest first; if proxy < 0.7, escalate to middle.
        if (row.quality !== null && row.quality < 0.7) return middle;
        // Otherwise stay cheap.
        return cheapest;
      },
    },
    {
      name: 'cascade-2-tier',
      choose: (row) => {
        const original = tierList.find((tier) => tier.model === row.model) ?? expensive;
        if (original.avgCost === expensive.avgCost) return expensive;
        // Try cheapest; if proxy < 0.6, escalate directly to expensive.
        if (row.quality !== null && row.quality < 0.6) return expensive;
        return cheapest;
      },
    },
  ];
}

function report(results, tierList, rows, minRows) {
  const baseline = results[0];
  const lines = [
    '# Cascade evaluation',
    '',
    `- Requests: ${rows.length} (minimum required: ${minRows})`,
    `- Models/tiers: ${tierList.length}`,
    `- Labelled requests: ${results.map((r) => `${r.strategy}=${r.labelled_requests}`).join(', ')}`,
    '',
    '| Strategy | Cost (micros) | Savings vs baseline | Quality proxy |',
    '| --- | ---: | ---: | ---: |',
    ...results.map(
      (r) =>
        `| ${r.strategy} | ${r.total_cost_micros} | ${(
          ((baseline.total_cost_micros - r.total_cost_micros) /
            Math.max(1, baseline.total_cost_micros)) *
          100
        ).toFixed(1)}% | ${r.quality_proxy ?? 'n/a'} |`
    ),
    '',
    '## Recommendation',
    '',
    results.length >= 3
      ? 'DEFER production cascade implementation until the quality proxy is validated on labelled data. This is a replay of past choices; a cheaper tier may answer differently when it actually serves a request.'
      : 'Insufficient strategies evaluated.',
    '',
    '## Confidence',
    '',
    'Low. The quality proxy is a proxy, not a measured outcome. Real cost savings depend on the fraction of requests that actually need the expensive tier, which the proxy only estimates.',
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
const cheapest = tierList[0];
const baseline = evaluate(
  'current-priority',
  rows,
  tierList,
  (row) => tierList.find((tier) => tier.model === row.model) ?? cheapest
);
const cascadeResults = cascadeConfigs(tierList).map((cfg) =>
  evaluate(cfg.name, rows, tierList, cfg.choose)
);
const results = [baseline, ...cascadeResults];
const markdown = report(results, tierList, rows, args.minRows);
if (args.out) await writeFile(args.out, markdown, 'utf8');
process.stdout.write(
  args.json
    ? `${JSON.stringify({ rows: rows.length, tiers: tierList, results }, null, 2)}\n`
    : markdown
);
