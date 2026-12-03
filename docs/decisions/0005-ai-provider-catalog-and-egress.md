---
title: "ADR 0005: AI provider catalog, egress policy, and who may leave the machine"
description: "ADR 0004 item 4 requires that any runtime AI be \"disabled by default, local-only, incapable of hidden remote fallback\". That clause answered the question it was written for — a single development assistant talking to one loopback endpoint — but it does not answer the question a catalog poses: _once "
audience: "developer"
status: "active"
owner: "decisions"
lastVerified: "2026-12-03"
tags: ["decisions", "0005", "provider", "catalog", "and", "egress", "workflow", "addon"]
generated: false
---
# ADR 0005: AI provider catalog, egress policy, and who may leave the machine

- Status: accepted
- Date: 2026-12-01
- Decision owners: MoonWitness maintainers (decision authority delegated by the owner, 2026-12-01)
- Related ADR: amends [ADR 0004](0004-knowledge-rebuild-centralization.md) item 4 only
- Related packages: `packages/ai-routing`, `packages/orm-ai-routing`, `apps/api/src/plugins/ai-routing.plugin.ts`

## Context

ADR 0004 item 4 requires that any runtime AI be "disabled by default, local-only,
incapable of hidden remote fallback". That clause answered the question it was
written for — a single development assistant talking to one loopback endpoint —
but it does not answer the question a catalog poses: _once there is more than one
provider, which ones may receive a prompt, who decides, and how does the system
prove the decision was respected?_

Four questions had no recorded answer, and implementing them ad hoc would have
put the answer in code comments instead of in a reviewable decision:

- **K1** — may a prompt ever leave the machine?
- **K2** — is `163.61.134.104:3001` (`mygwinet`) one of _our_ machines?
- **K3** — is the provider list global, per company, or both?
- **K4** — who is allowed to add or review a provider?

The constraints that bound the answers were already accepted: strict TypeScript,
the addon/upgrade path for any schema, no credential in a database column, and
"deterministic workflows must remain usable with AI unavailable".

## Decision

1. **K1 — prompts may leave the machine, but never by default.** The egress mode
   is `AI_ROUTING_EGRESS`, defaulting to `loopback`, which permits only `http` to
   `localhost`, `127.0.0.1`, or `::1`. Reaching any other host requires the
   operator to set `AI_ROUTING_EGRESS=allowlist` _and_ name the host in
   `AI_ROUTING_ALLOWED_HOSTS`. Two independent gaps must therefore be crossed,
   which is what makes "hidden remote fallback" impossible rather than merely
   discouraged: there is no configuration in which a remote host is reachable
   because someone forgot to turn something off. This supersedes ADR 0004 item 4
   only in the narrow sense that remote is now _expressible_; it remains
   unreachable until an operator says so, in two places, in writing, in a file
   that is reviewed.
2. **K2 — `163.61.134.104:3001` is not treated as a local endpoint.** A public IP
   is reachable by anyone on the internet and its traffic crosses a network we do
   not control; calling it "loopback" would make the product's central promise
   false. It is therefore rejected under `loopback` egress. If the owner later
   determines it is a machine they own on a private network, the reversible path
   is `AI_ROUTING_EGRESS=allowlist` with that host listed — a configuration
   change, not a code change, and one that shows up in review and in
   `GET /api/ai/providers`.
3. **K3 — the catalog is global, with a per-company override.** One table,
   `ai_providers`, owns every row. A row with `company_id IS NULL` is a global
   provider; a row with a `company_id` overrides the global row of the same
   `code` _for that company only_. The merge rule lives in one function
   (`mergeCatalogRows`) so "which providers apply here" has exactly one answer in
   the codebase. A per-company-only table was rejected because it would duplicate
   the same provider once per tenant and let them drift; a global-only table was
   rejected because a tenant cannot then be given a different endpoint without
   editing the deployment for everyone.
4. **K4 — only `superadmin` may add, edit, review, or delete a provider.** The
   catalog decides where _every_ prompt in the deployment may go, so it is not a
   tenant setting: a company that could add a provider could redirect another
   company's prompts to a host it controls. The route layer enforces the role and
   returns `403` for anything else.

Two supporting decisions make the four above hold under pressure:

- **The database cannot hold a credential.** The row stores `secret_ref`, which is
  an _environment variable name_ matching `MW_AI_SECRET_*`, never a key. The
  endpoint is reconstructed from three columns (`endpoint_host`,
  `endpoint_port`, `endpoint_path`) rather than stored as a URL, so there is
  nowhere for userinfo, a query string, or a fragment to hide. A test asserts
  that no column name in the model matches a credential-shaped pattern.
- **Write-time validation is duplicated on purpose.** The routes run the same
  `parseProviderEndpoint` and `assertAllowedEndpoint` the runtime runs, _including
  for a disabled row_, because an operator staging a review should learn about a
  mistake immediately rather than weeks later when they enable the row and
  routing silently stays off. The runtime keeps its own check regardless: the
  database is not the only way a row can appear.

### Wire dialects (added 2026-12-01, after the first review)

The initial implementation posted `{ prompt }` to `/v1/generate` for every
provider, which is only correct for this repository's own local runner. Every
hosted provider speaks the chat-completions shape instead, so a fully populated
catalog would have failed at the first request. Two consequences are now
recorded here:

1. Each row declares a `dialect` — `openai` (the default) or `moonwitness` — and
   the runtime composes the request path and body from it. The dialect path is
   resolved against the endpoint origin, so the row's stored `endpoint_path`
   cannot produce a doubled path.
2. Each row's `secret_ref` is resolved to a value at build time and attached to
   _that_ provider only. A row naming a variable the process does not define
   produces a warning naming the variable, never a silent unauthenticated
   request that reads like an outage.

The credential guard shaped one naming decision: the reply-length cap is stored
as `response_limit`, not `max_tokens`, because a column whose name contains
`token` is exactly what the guard exists to reject, and weakening the guard to
admit it would have cost more than renaming the column.

### Usage ledger (added 2026-12-01)

`@moonwitness/orm-ai-usage` adds one append-only model, `ai.usage_event`. It
records six outcomes, not the three in `LocalAiResult`: `budget_exhausted` and
`breaker_open` short-circuit before any socket opens, and a tenant must not be
indistinguishable from one with no traffic. The public result keeps its
three-value contract — telemetry widened, the caller-visible 503 did not.

The ledger stores a SHA-256 prompt digest, never the prompt and never a keyed
MAC (there is no key in this package that would survive an export). `onRoute`
is installed before a prompt exists, so the digest travels on `RouteEvent`
rather than through a closure shared across concurrent requests. Writes are
queued by `createUsageRecorder` and failures are swallowed: losing a telemetry
row must not fail a request that already reached a provider.

Append-only is enforced by triggers in both SQLite and PostgreSQL, shared with
the knowledge add-on through `installAppendOnlyTriggers` in `@moonwitness/orm`.
A model hook would not survive a migration or a direct SQL session.

## Consequences

- The default deployment still sends nothing anywhere. Enabling a remote provider
  is a visible, reviewable act in `.env` and in the catalog, not an emergent one.
- `AI_ROUTING_MODE` defaults to `disabled`, so a deployment that never sets any
  `AI_ROUTING_*` variable keeps the pre-existing behaviour exactly.
- A rejected or unreadable catalog leaves routing **off** rather than crashing the
  API: `rejectedConfigurations` and `lastError` are exposed on
  `GET /api/ai/providers` so the failure is diagnosable without reading logs.
- Breakers, budget counters, and round-robin cursors are keyed per company, so one
  tenant's failing provider cannot trip another tenant's traffic.
- The `code` is immutable after creation. It is the routing identity in logs and
  in the ledger; renaming it would silently detach history. An operator who needs
  a different identity deletes and recreates, which is visible in both.
- Changing the egress policy requires a restart, because it is read from the
  environment at startup. This is intentional: it keeps the policy out of reach of
  a runtime request, so no request can widen it.
- This ADR does not authorize deployment (ADR 0001 and ADR 0004 item 7 still
  hold), does not approve a specific third-party vendor, and does not change the
  rule that deterministic workflows stay usable with AI unavailable.
