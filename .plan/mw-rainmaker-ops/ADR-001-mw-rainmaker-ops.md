# ADR-001 — MoonWitness rainmaker and jizz ops addon

## Status

accepted

## Context

Rainmaker (income engine) and jizz (trend radar) are backend-only services per ecosystem decision: MoonWitness is the single ops console UI, mw-orchestrator-api is the control plane, TaskOS runs n8n/Forgejo, CALO is the LLM gateway. MoonWitness must expose rainmaker/jizz ops data on its Board without new frontend code.

## Decision

- MoonWitness installs `@moonwitness/orm-rainmaker` addon registering models Signal, Opportunity, Campaign, RenderJob, PublishJob, OpsEvent with Board views and menus. Board renders `/board/m/[model]` generically from registered addons — no new frontend code needed.
- Rainmaker/jizz expose backend-only APIs via mw-orchestrator-api capability registry; all mutating job dispatch, auth, audit, and rate limiting flow through orchestrator-api.
- All control-plane state (auth, job dispatch, audit, capability registry) lives in mw-orchestrator-api; rainmaker/jizz only own their domain model rows.
- State shared via OpsEvent records from rainmaker/jizz into MoonWitness; provenance/korelasi handled by mw-nexus via event references, not direct writes.
- LLM calls go only to CALO (OpenAI-compatible); rainmaker/jizz workers never hold vendor keys.
