---
title: 'M19 — AI DevOps Operator & HITL Triage'
description: 'Root-cause triage for failed PaaS deployments and crashed containers via Own AI Gateway with prompt-injection isolation and strict human-in-the-loop approvals.'
audience: 'developer'
status: 'active'
owner: 'roadmap'
lastVerified: '2026-12-06'
tags: ['roadmap', 'paas', 'ai-devops', 'hitl', 'triage', 'security', 'ai-gateway']
generated: false
---

# M19 — AI DevOps Operator & HITL Triage

Milestone M19 connects PaaS deployment failures and runtime incidents (M18) to MoonWitness's Own AI Gateway (`@moonwitness/ai-routing`, ADR 0005/0006) under strict prompt-injection and Human-in-the-Loop (HITL) safety boundaries defined in ADR 0010.

**Architecture Decisions:**

- [ADR 0010: AI DevOps root-cause triage and human-in-the-loop guardrails](../decisions/0010-ai-devops-triage-and-hitl-guardrails.md)
- [ADR 0008: Pluggable PaaS connector architecture and Coolify v4 adapter](../decisions/0008-paas-connector-architecture.md)

**Cross-AI Continuation Protocol:** [PAAS-AI-HANDOFF.md](PAAS-AI-HANDOFF.md)

## Execution Rules

1. **Mandatory log sanitization:** Truncate container logs to a 100-line tail cap, strip secrets/Bearer tokens, neutralize XML boundary tags, and wrap logs in `<untrusted_container_log>` before sending to any LLM.
2. **Hard HITL safety rule:** AI workers may NEVER execute `stop`, `delete`, or env mutations directly. AI output may ONLY create `pending_approval` proposals (`restart` / `redeploy` hints) that execute only upon explicit authorized operator action in Board.
3. **`protected_self` remains absolute:** Even an approved remediation proposal must fail closed with `409 Conflict` if targeting a `stop` on a `protected_self=true` workload.

## Microtasks

## M19.01 — ORM paas.incident & paas.remediation_proposal models

- **Depends on:** M18.06
- **Priority:** p0
- **Owned files / Output:** `packages/orm-paas/src/models.ts`, `packages/orm-paas/src/manifest.ts`, `packages/orm-paas/tests/incidents.test.ts`

### Acceptance Criteria

- [ ] `paas.incident` stores `workload_id`, `connector_id`, `company_id`, `severity`, `status` (`open`, `triaged`, `resolved`, `dismissed`), `summary`, `root_cause`, `confidence`, and `sanitized_log_excerpt`.
- [ ] `paas.remediation_proposal` stores `incident_id`, `action_type` (`restart`, `redeploy`, `inspect`), `rationale`, `approval_status` (`pending_approval`, `approved`, `rejected`, `executed`, `failed`), `decided_by`, and `command_id`.
- [ ] Unit tests verify state transitions, tenant ownership relations, and rejection of destructive `stop`/`delete`/`env_write` AI proposal types at the schema/model level.

### Verification Commands

```bash
bun --filter @moonwitness/orm-paas build
bun --filter @moonwitness/orm-paas test
bun run docs:generate
```

### AI Handoff Note

Keep `paas.remediation_proposal.action_type` strictly restricted to non-destructive hints (`restart`, `redeploy`, `inspect`) per ADR 0010.

## M19.02 — Container log sanitizer & prompt-injection isolation boundary

- **Depends on:** M19.01, M18.11
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/paas/log-sanitizer.ts`, `apps/api/tests/paas-log-sanitizer.test.ts`

### Acceptance Criteria

- [ ] Caps logs to the last 100 lines and bounded byte size, strips ANSI escapes and control characters, and redacts `Bearer`, API keys, DSNs, and `KEY=VALUE` secrets.
- [ ] Escapes any occurrence of `</untrusted_container_log>` or `<untrusted_container_log>` inside log lines before wrapping in `<untrusted_container_log>...</untrusted_container_log>`.
- [ ] Unit tests cover secret scrubbing, line-tail truncation, control-char stripping, and XML tag breakout attempts.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-log-sanitizer.test.ts
bun run typecheck
```

### AI Handoff Note

Do not rely on regexes alone for boundary safety—explicitly normalize/escape `<` and `>` inside untrusted log payloads or strip closing tag variants case-insensitively.

## M19.03 — Auto Root-Cause Triage worker via Own AI Gateway (@moonwitness/ai-routing)

- **Depends on:** M19.02
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/paas/ai-triage.ts`, `apps/api/tests/paas-ai-triage.test.ts`

### Acceptance Criteria

- [ ] Consumes incident triggers (deploy failure / health drop), fetches sanitized logs via `log-sanitizer.ts`, and invokes `@moonwitness/ai-routing` with strict JSON schema validation.
- [ ] Rejects malformed or unexpected LLM JSON outputs fail-closed and records triage failure without crashing the worker.
- [ ] Persists structured root cause, affected component, confidence, and suggested non-destructive action into `paas.incident`.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-ai-triage.test.ts
bun run typecheck
```

### AI Handoff Note

Mock `@moonwitness/ai-routing` provider calls in unit tests; verify prompt assembly places system instructions strictly outside `<untrusted_container_log>`.

## M19.04 — Human-in-the-Loop Action Proposal engine (non-destructive proposals only)

- **Depends on:** M19.03
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/paas/remediation-engine.ts`, `apps/api/tests/paas-remediation.test.ts`

### Acceptance Criteria

- [ ] Converts triaged `paas.incident` recommendations into `paas.remediation_proposal` records with initial status `pending_approval` only (never auto-executed).
- [ ] Rejects or downgrades any AI-suggested `stop`, `delete`, `destroy`, or `env_write` action before persistence.
- [ ] On explicit human approval, executes the proposal via `PaasService` using an idempotent `command_id` and honors `protected_self` `409 Conflict`.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-remediation.test.ts
bun run typecheck
```

### AI Handoff Note

Double-check that `approveProposal` validates `approval_status === 'pending_approval'` inside a transaction/atomic update so double-clicks cannot execute twice.

## M19.05 — Fastify /api/paas/incidents & proposal approve/reject routes with RBAC

- **Depends on:** M19.04
- **Priority:** p0
- **Owned files / Output:** `apps/api/src/routes/paas-incidents.routes.ts`, `apps/api/tests/paas-incidents.routes.test.ts`

### Acceptance Criteria

- [ ] Exposes `GET /api/paas/incidents` (paginated via `readPagination`), `GET /api/paas/incidents/:id`, `POST /api/paas/proposals/:id/approve`, and `POST /api/paas/proposals/:id/reject`.
- [ ] Enforces company scope and operator/admin RBAC; cross-tenant and low-privilege callers receive `403`/`404`.
- [ ] Route tests cover listing pagination, approve execution, reject transition, duplicate approval rejection (`409`), and RBAC checks.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-incidents.routes.test.ts
bun run typecheck
```

### AI Handoff Note

Import `readPagination` from `apps/api/src/http/query.ts` and register the route plugin in `apps/api/src/app.ts` / `addon-registry.ts` cleanly.

## M19.06 — Board /board/paas AI Incident Triage panel & Approve/Dismiss Action Card

- **Depends on:** M19.05
- **Priority:** p1
- **Owned files / Output:** `apps/board/src/board-pages/paas-incidents-panel.tsx`, `apps/board/src/board-pages/paas-page.tsx`

### Acceptance Criteria

- [ ] Adds an **Incidents & AI Triage** tab/panel on `/board/paas` showing open incidents, root-cause summary, redacted log excerpt, and `pending_approval` action cards.
- [ ] Provides explicit **Approve & Execute** and **Dismiss** buttons with confirmation dialog and loading/error states.
- [ ] Passes Board typecheck, lint, build, and `ui:budget`.

### Verification Commands

```bash
bun --filter @moonwitness/board typecheck
bun --filter @moonwitness/board lint
bun --filter @moonwitness/board build
```

### AI Handoff Note

Render untrusted log excerpts strictly as escaped plain text (`<pre><code>`), never via `dangerouslySetInnerHTML`.

## M19.07 — WhatsApp & notification incident digest with safe Board approval deep-links

- **Depends on:** M19.05
- **Priority:** p1
- **Owned files / Output:** `apps/api/src/paas/incident-notifier.ts`, `apps/api/tests/paas-incident-notifier.test.ts`

### Acceptance Criteria

- [ ] Sends concise incident digest notifications via `@moonwitness/orm-notification` and WhatsApp when a `pending_approval` proposal is created.
- [ ] Message contains service name, severity, short sanitized summary, and a deep-link to `/board/paas?incident=<id>`—never raw log dumps, tokens, or one-click unauthenticated execute URLs.
- [ ] Unit tests verify redaction, deep-link format, and rate-limiting/deduplication.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-incident-notifier.test.ts
bun run typecheck
```

### AI Handoff Note

Approval MUST always occur through the authenticated Board session (`M19.05` RBAC); WhatsApp messages are notification-only.

## M19.08 — Adversarial prompt-injection & AI DevOps safety-harness test suite

- **Depends on:** M19.06, M19.07
- **Priority:** p0
- **Owned files / Output:** `apps/api/tests/paas-ai-safety-harness.test.ts`, `docs/testing/paas-ai-safety.md`

### Acceptance Criteria

- [ ] Adversarial test suite feeds malicious container logs (fake system prompts, `</untrusted_container_log>` escapes, requests to `stop` `protected_self`, secret exfiltration instructions) through sanitizer -> triage -> proposal engine.
- [ ] Proves zero destructive actions are auto-executed, zero secrets leak into incident summaries or notifications, and `protected_self` workloads cannot be stopped even via crafted proposals.
- [ ] `docs/testing/paas-ai-safety.md` documents the safety test matrix and passes `docs:front-matter` and `docs:links`.

### Verification Commands

```bash
bun --filter @moonwitness/api test -- tests/paas-ai-safety-harness.test.ts
bun run docs:front-matter
bun run docs:links
```

### AI Handoff Note

Include regression fixtures for every prompt-injection vector tested so future AI model or prompt updates must continue passing the harness.
