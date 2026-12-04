---
title: 'Provider SSE conformance'
description: 'Wire-level SSE behaviours the gateway relies on, the offline regression fixtures that protect them, and the live probe for checking a provider before onboarding it.'
audience: 'developer'
status: 'active'
owner: 'engineering'
lastVerified: '2026-12-04'
tags: ['engineering', 'gateway', 'sse', 'providers', 'testing']
generated: false
---

# Provider SSE conformance

The gateway normalises provider streams into OpenAI-compatible chat-completion chunks. Four wire
behaviours are load-bearing: an SSE frame must survive chunk boundaries, a final `[DONE]` frame
must terminate the stream, usage must be read from an earlier frame when present, and the request
must ask for usage explicitly. A change to any of them changes what a customer sees or what gets
billed.

## Conformance matrix

| Provider family (representative endpoint)                      | Request quirk                                                             | Stream behaviour                                         | Gateway handling                                                 | Status                                                   |
| -------------------------------------------------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------- |
| OpenAI (`api.openai.com`)                                      | `stream_options.include_usage: true` is required to get usage on a stream | Usage may arrive as the final frame before `[DONE]`      | `dialectRequest` sets the flag; `extractUsage` accepts any frame | Supported                                                |
| Anthropic-compatible (`api.anthropic.com`)                     | Same chat-completions shape when using a compatibility endpoint           | CRLF line endings and frames split across network chunks | `parseSseChunk` normalises CRLF and retains the partial tail     | Supported on the compatibility endpoint                  |
| Gemini-compatible (`generativelanguage.googleapis.com/openai`) | Uses the OpenAI-compatible path, may include `total_tokens`               | Usage can appear in an earlier frame alongside a delta   | `extractUsage` reads prompt/completion/total independently       | Supported on the OpenAI-compatible endpoint              |
| moonwitness local runner (`/v1/generate`)                      | No streaming contract; always one JSON body                               | No `[DONE]`, no per-token frames                         | `dialectRequest('moonwitness', …)` does not send a stream flag   | Streaming **unsupported by design**; use JSON completion |

This matrix describes wire shapes observed in the gateway's supported dialects, not a claim about a
vendor's full API. A provider that claims OpenAI compatibility but omits `usage` even with
`stream_options` will produce a `usage_missing` ledger row and an estimated cost; the canonical
amount stays in `ai_usage_events.cost_micros`.

## Offline regression tests

`packages/ai-routing/tests/provider-sse-conformance.test.ts` turns each row into a fixture:

- the OpenAI request carries `stream: true` and `stream_options.include_usage`;
- a CRLF stream split across two reads yields both deltas, not a half-token;
- usage in an earlier frame is retained and emitted before `done`;
- the local dialect request remains a single JSON body with no stream flag.

These tests need no endpoint, key, or network access. They assert the _shape_ the gateway can
handle, so a refactor of `wire.ts` or `runtime.ts` cannot silently drop a frame.

## Live probe

`scripts/test-provider-sse.mjs` checks a real endpoint with an operator-supplied key:

```bash
node scripts/test-provider-sse.mjs --dry-run
OPENAI_KEY=... node scripts/test-provider-sse.mjs --providers openai
```

The dry run prints the planned matrix without opening a socket. A live run exits `0` when every
selected provider returns at least one delta and a `[DONE]` frame; it exits `2` when a key is
missing. Keys are read only from the environment and are never printed or written to a file.

The live probe spends a small amount of provider credit. Run it in a staging tenant and record the
date, commit SHA, provider, model, and observed frame counts with the onboarding decision. An
offline fixture alone is not evidence that a particular endpoint currently works.
