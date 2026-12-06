---
title: 'Offline routing evaluation'
description: 'Replay-based evaluation of cost-aware routing strategies using exported gateway logs. No live provider calls. Recommendation: DEFER until a validated quality proxy exists.'
audience: 'developer'
status: 'active'
owner: 'engineering'
lastVerified: '2026-12-04'
tags: ['engineering', 'gateway', 'routing', 'evaluation', 'cost-aware']
generated: false
---

# Offline routing evaluation

## Purpose

The product plan P3 mentions cost-aware routing. This evaluation uses `scripts/replay-routing.mjs`
to replay an exported gateway log under three deterministic strategies and compare the cost/quality
trade-off. **No production routing change is proposed here.** The replay is an evidence-gathering
step; a cheaper model may answer differently when it actually serves a request.

## Method

1. Export the gateway usage ledger to CSV (`request_id,model,cost_micros,latency_ms,quality,provider_code`).
2. Run `scripts/replay-routing.mjs --log <file> --out report.md --min-rows 1000`.
3. Inspect `report.md` for the cost/quality table and recommendation.

The `quality` column is a 0–1 proxy: user thumbs-up/down, an eval suite score, or a documented
fallback. Rows with an empty quality value are **excluded from quality comparisons**; assigning a
default would fabricate a saving that does not exist.

## Strategies evaluated

| Strategy           | Rule                                                                                             |
| ------------------ | ------------------------------------------------------------------------------------------------ |
| `current-priority` | Replay what happened: the model that actually served each request.                               |
| `cost-threshold`   | Send requests with quality proxy ≥ 0.8 to the cheapest tier; keep the original model otherwise.  |
| `cascade`          | Try cheapest tier first; if the observed quality proxy is < 0.7, escalate to the original model. |

## Results

**Run this section's command and paste the output.**

```bash
# Example (do not commit the output of a specific run; commit the script and this document)
node scripts/replay-routing.mjs --log logs/gateway-export.csv --min-rows 1000
```

## Recommendation

The default recommendation from the script is:

> DEFER production routing changes until the quality proxy is validated on labelled data. The table
> is a replay of past choices, not a controlled experiment: a cheaper tier may answer differently
> when it actually serves a request.

A `go` recommendation requires:

- ≥ 1000 labelled rows from production traffic,
- a quality proxy with a known false-positive/false-negative rate (e.g., eval suite with a confusion matrix),
- cost savings that persist across replay windows (not a single lucky batch).

## Files

- `scripts/replay-routing.mjs` — replay engine (CSV in, markdown/JSON out)
- `docs/engineering/routing-evaluation.md` — this document

## Dependencies

- RIA-07 (metrics must exist to export the log)
- RIA-13 (real request log with quality labels)

## References

- RouteLLM: https://arxiv.org/abs/2406.18665
- Hybrid LLM: https://arxiv.org/abs/2404.14618
- FrugalGPT: https://arxiv.org/abs/2305.05176
