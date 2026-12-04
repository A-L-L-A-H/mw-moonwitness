---
title: 'Cascade evaluation'
description: 'Offline simulation of FrugalGPT-style cascade routing using exported gateway logs. No live provider calls. Recommendation: DEFER until a validated quality proxy exists.'
audience: 'developer'
status: 'active'
owner: 'engineering'
lastVerified: '2026-12-04'
tags: ['engineering', 'gateway', 'cascade', 'frugalgpt', 'evaluation']
generated: false
---

# Cascade evaluation

## Purpose

The product plan P3 mentions cascade routing (cheap → expensive). This evaluation uses
`scripts/simulate-cascade.mjs` to replay an exported gateway log under two deterministic cascade
configurations and the baseline, comparing cost and a quality proxy. **No production routing change
is proposed here.**

## Method

1. Export the gateway usage ledger to CSV (`request_id,model,cost_micros,latency_ms,quality,provider_code`).
2. Run `scripts/simulate-cascade.mjs --log <file> --out report.md --min-rows 1000`.
3. Inspect `report.md` for the cost/quality table and recommendation.

The `quality` column is a 0–1 proxy: user thumbs-up/down, an eval suite score, or a documented
fallback. Rows with an empty quality value are **excluded from quality comparisons**.

## Cascade configurations evaluated

| Configuration    | Rule                                                                                      |
| ---------------- | ----------------------------------------------------------------------------------------- |
| `cascade-3-tier` | Try cheapest tier; if proxy < 0.7 → middle tier; if already expensive → no escalation.    |
| `cascade-2-tier` | Try cheapest tier; if proxy < 0.6 → expensive tier; if already expensive → no escalation. |

## Results

**Run this section's command and paste the output.**

```bash
# Example (do not commit the output of a specific run; commit the script and this document)
node scripts/simulate-cascade.mjs --log logs/gateway-export.csv --min-rows 1000
```

## Recommendation

The default recommendation from the script is:

> DEFER production cascade implementation until the quality proxy is validated on labelled data.
> This is a replay of past choices; a cheaper tier may answer differently when it actually serves
> a request.

A `go` recommendation requires:

- ≥ 1000 labelled rows from production traffic,
- a quality proxy with a known false-positive/false-negative rate (e.g., eval suite with a confusion matrix),
- cost savings that persist across replay windows (not a single lucky batch).

## Confidence

**Low.** The quality proxy is a proxy, not a measured outcome. Real cost savings depend on the
fraction of requests that actually need the expensive tier, which the proxy only estimates.

## Files

- `scripts/simulate-cascade.mjs` — simulation engine (CSV in, markdown/JSON out)
- `docs/engineering/cascade-evaluation.md` — this document

## Dependencies

- RIA-16 (replay infrastructure)

## References

- FrugalGPT: https://arxiv.org/abs/2305.05176
- RouteLLM: https://arxiv.org/abs/2406.18665
