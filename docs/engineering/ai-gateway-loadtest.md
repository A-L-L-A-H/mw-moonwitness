---
title: 'AI Gateway load test'
description: "scripts/load/gateway-stream.mjs sends concurrent streaming completions to the public gateway and reports latency for time-to-first-byte and total completion. It has no dependencies beyond Node's built-in fetch, so it can run from an operator's laptop without installing anything."
audience: 'developer'
status: 'active'
owner: 'engineering'
lastVerified: '2026-12-03'
tags: ['engineering', 'gateway', 'loadtest', 'api', 'model', 'test']
generated: false
---

# AI Gateway load test

`scripts/load/gateway-stream.mjs` sends concurrent streaming completions to the public gateway and
reports latency for time-to-first-byte and total completion. It has no dependencies beyond Node's
built-in `fetch`, so it can run from an operator's laptop without installing anything.

## Running it

```bash
# Validate the command and environment without opening a socket.
node scripts/load/gateway-stream.mjs --dry-run

# Live run against a gateway you control.
MW_GATEWAY_URL=https://gw.example.com \
MW_GATEWAY_KEY=mw_live_... \
MW_GATEWAY_MODEL=alpha \
node scripts/load/gateway-stream.mjs --concurrency 50
```

`MW_GATEWAY_KEY` is read from the environment at run time. It is never written to a file, a log, or
the repository. Do not use a production key on a shared machine, and rotate the key if it appears
in shell history.

## Reading the numbers

| Metric           | Meaning                                       | Why it matters                                                     |
| ---------------- | --------------------------------------------- | ------------------------------------------------------------------ |
| `p50 first byte` | Median time until the first SSE frame arrives | This is what a user perceives as "the assistant started answering" |
| `p95 first byte` | 95th-percentile time to first frame           | A tail here means occasional users stare at a blank screen         |
| `p50 total`      | Median time until `[DONE]`                    | Reflects provider throughput                                       |
| `p95 total`      | 95th-percentile completion time               | Reflects buffering and background contention                       |
| `failed`         | Streams that did not end cleanly              | Any non-zero value fails the run with exit code 1                  |

The script exits `0` only when every stream completed. Exit `1` means at least one stream failed;
exit `2` means the arguments or environment were invalid. `--dry-run` always exits `0` when the
arguments parse, including when the URL and key are unset — it validates the plan, not the network.

## Pass criteria for P0

- 50 concurrent requests, 50 completed, 0 failed.
- p95 time-to-first-byte below 2 s on the target deployment.
- No 429 responses unless the test period's limit was intentionally set low.
- `X-MW-Cost-Micros` present on every non-stream completion in the same window.

These are acceptance thresholds for the first paying customer, not performance guarantees. Record
the actual numbers and the command used in `.plan/ai-gateway-p0/evidence/P0-acceptance.md`; a number
copied from a document is not evidence.

### Recorded staging run

On 2026-12-02 a real local Fastify gateway with a mock SSE upstream completed 50/50 streams with
0 failures: p50 first byte 878 ms, p95 881 ms, p50 total 1601 ms, p95 total 1926 ms. This proves the
probe and the gateway work end to end; it is not a production measurement. Repeat behind the real
proxy and a real provider before treating these numbers as a launch baseline.

## What this test does not cover

It does not verify billing accuracy, provider fallback, or quota exhaustion. Those are covered by
the unit suites in `apps/api/tests/gateway-*.test.ts`. A load test against a production gateway is
an operator action and must never be added to the unit test runner.
