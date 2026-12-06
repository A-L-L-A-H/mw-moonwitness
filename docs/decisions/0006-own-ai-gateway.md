---
title: 'ADR 0006: Own AI gateway as the product surface; no external aggregator'
description: 'ADR 0005 settled which providers may receive a prompt and who may add them. It did not settle how a prompt reaches us in the first place, because at that point the only caller was MoonWitness itself.'
audience: 'developer'
status: 'active'
owner: 'decisions'
lastVerified: '2026-12-03'
tags: ['decisions', '0006', 'own', 'gateway', 'workflow', 'release', 'addon', 'api']
generated: false
---

# ADR 0006: Own AI gateway as the product surface; no external aggregator

- Status: accepted
- Date: 2026-12-02
- Decision owners: MoonWitness maintainers (decision authority delegated by the owner, 2026-12-02)
- Related ADR: extends [ADR 0005](0005-ai-provider-catalog-and-egress.md); does not amend it
- Related packages: `packages/ai-routing`, `packages/orm-ai-routing`, `apps/api/src/plugins/ai-routing.*`
- Plan: [AI gateway product plan](../engineering/ai-gateway-product-plan.md)
- Load test: [AI gateway load test](../engineering/ai-gateway-loadtest.md)

## Context

ADR 0005 settled which providers may receive a prompt and who may add them. It did not settle how a
prompt reaches us in the first place, because at that point the only caller was MoonWitness itself.

Selling AI access changes the caller. A customer points their own code at an endpoint we publish, and
three questions appear that the existing design never had to answer:

- **D1** — do we publish an OpenAI-compatible surface of our own, or front an existing aggregator
  (OmniRoute, Magpie, or similar)?
- **D2** — if we front an aggregator, whose keys and whose prompts sit inside it?
- **D3** — what do we actually charge for, and can we prove the number?

Two aggregators were evaluated and are now removed from the tree: an OmniRoute container in the dev
compose file, and a provider exporter that read a local Magpie installation. Both were useful for
development and neither can be part of a product we bill for.

The constraints were already accepted: no credential in a database column, egress is deny-by-default,
deterministic workflows must survive AI being unavailable, and every schema change goes through the
addon upgrade path.

## Decision

1. **D1 — we publish our own surface.** `POST /v1/chat/completions`, `GET /v1/models`, and later
   `/v1/embeddings` are served by this repository, backed by `packages/ai-routing`. We do not proxy a
   third-party gateway. A gateway in the request path is not a library we call; it is a service that
   owns our customers' credentials and reads their prompts. That is the one thing ADR 0005 spent its
   length preventing, and buying it back as a dependency would undo it.

2. **D2 — no aggregator holds customer keys or customer prompts.** Removing the aggregators is part
   of this decision, not a cleanup that happened alongside it. The dev compose file no longer starts
   an OmniRoute service, and `apps/api/src/commands/import-ai-providers.ts` is deleted along with its
   `ai:import-providers` script, because its only input was an export produced outside this
   repository. The provider catalog is now the single source of truth for what we may call, and
   `secret_ref` remains the only way a credential enters the runtime.

3. **D3 — we charge for tokens, so tokens must be counted by us.** A per-request integer
   (`cost_per_request`) cannot express input/output price differences and cannot support a margin.
   Pricing moves to a per-model table with separate input and output micros-per-1k rates and a markup
   in basis points, and usage is recorded as an append-only event stream that an invoice can be
   reconciled against line by line. Money is stored as integer micros; no floating point.

4. **Quota is reserved before the request leaves us.** The existing budget ledger is per-process and
   in-memory, which is correct for a single developer and wrong for a billed tenant: a restart, a
   second replica, or a rolling deploy silently resets the cap. The durable period counter is
   incremented before dispatch and corrected after completion, so a crash over-charges the reserve
   rather than under-charging the customer.

5. **Streaming is in scope for the first sellable version.** `packages/ai-routing/src/wire.ts`
   currently forces `stream: false` and says so in a comment. That is the honest choice for an
   in-process caller and an unacceptable one for a chat product; the gateway surface must pass SSE
   through without buffering, and a client disconnect must cancel the upstream request.

6. **Upstreams are API keys and reviewed endpoints only.** Subscription and cookie-based upstreams
   stay out of the product regardless of how well they work locally. Sharing a consumer account for
   customer traffic is a terms-of-service problem that no amount of routing quality compensates for.

## Consequences

- The repository now contains the entire commercial path: key issuance, metering, quota, pricing, and
  the public endpoint. There is no third-party state that a customer's traffic depends on, and no
  vendor outage that becomes our outage.
- We own the operational cost of that path. A gateway that bills money needs its own health checks,
  error taxonomy, load test, and reconciliation test; none of these are optional once an invoice
  exists.
- The `apps/api` process serves two audiences with different trust levels. The mitigation in this
  decision is a separate hostname for `/v1` and no JSON-RPC registration for those routes; if p95
  latency or release cadence diverges, the extraction to a dedicated `apps/gateway` is a known,
  planned step rather than a redesign.
- `packages/ai-routing` stops being only an internal library and becomes a published contract. Its
  result union (`disabled` / `unavailable` / `generated`) is narrower than what an HTTP client needs,
  so the gateway maps it to the status taxonomy in the plan instead of leaking it.
- Deleting the import command removes the last code path that depended on a machine outside this
  repository. The provider catalog is now populated through review, and any future bulk load belongs
  in an admin API with the same review gate.
- The roadmap gains a product track that is not a documentation or release concern. It is tracked in
  the plan linked above rather than as M-series cards, because the M-series measures a platform
  release, not a commercial launch.
