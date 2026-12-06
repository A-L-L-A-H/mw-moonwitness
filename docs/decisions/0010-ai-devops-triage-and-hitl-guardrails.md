---
title: 'ADR 0010: AI DevOps root-cause triage and human-in-the-loop guardrails'
description: 'Defines ORM models (paas.incident, paas.remediation_proposal), mandatory pre-AI log sanitization and untrusted-data framing, and hard human-in-the-loop (HITL) execution guardrails for AI-assisted PaaS incident triage.'
audience: 'developer'
status: 'active'
owner: 'decisions'
lastVerified: '2026-12-06'
tags: ['decisions', '0010', 'paas', 'ai-devops', 'hitl', 'security', 'triage']
generated: false
---

# ADR 0010: AI DevOps root-cause triage and human-in-the-loop guardrails

- Status: accepted
- Date: 2026-12-06
- Decision owners: MoonWitness maintainers (decision authority delegated by the owner, 2026-12-06)
- Related ADR: extends [ADR 0005](0005-ai-provider-catalog-and-egress.md),
  [ADR 0006](0006-own-ai-gateway.md), and [ADR 0008](0008-paas-connector-architecture.md)
- Related packages: `packages/orm-paas`, `packages/ai-routing`, `packages/orm-ai-routing`,
  `packages/orm-notification`, `apps/api/src/paas/`, `apps/board/src/board-pages/paas-page.tsx`

## Context

When a managed Coolify or PaaS workload fails to deploy or enters an unhealthy/restarting state, operators currently fetch container logs manually through `GET /api/paas/workloads/:id/logs` and inspect failures by hand. MoonWitness already provides `@moonwitness/ai-routing` and its own AI Gateway ([ADR 0005](0005-ai-provider-catalog-and-egress.md), [ADR 0006](0006-own-ai-gateway.md)), making automated root-cause triage feasible.

However, container logs are **untrusted external input**: application stdout/stderr can contain leaked credentials, customer PII, or adversarial prompt-injection payloads crafted to trick an LLM into stopping MoonWitness itself, wiping databases, or exfiltrating environment variables. Autonomous AI remediation against live infrastructure is therefore unacceptable.

## Decision

1. **Incident & Remediation ORM Catalog (`paas.incident`, `paas.remediation_proposal`).**
   - Add `paas.incident` to `@moonwitness/orm-paas` to track failure events (`connector`, `workload`, `company`, `trigger_source`, `severity`, `status` [`open | triaged | resolved | dismissed`], `sanitized_log_excerpt`, `root_cause_summary`, `confidence`, `ai_provider_code`, and `detected_at`).
   - Add `paas.remediation_proposal` linked to `paas.incident` (`proposed_action` restricted to `'restart' | 'redeploy'`, `rationale`, `approval_status` [`pending_approval | approved | rejected | executed | failed`], `approved_by`, `approved_at`, `command_id`, and `execution_summary`).
   - Deterministic workflows remain fully usable when AI is disabled or unavailable: incidents are still recorded and operators can inspect logs and trigger manual actions directly.

2. **Mandatory Pre-AI Sanitization & Prompt-Injection Isolation.**
   - Before any prompt reaches `@moonwitness/ai-routing` / Own AI Gateway, the triage pipeline MUST:
     1. Cap log input to at most the trailing **100 lines** from `/api/paas/workloads/:id/logs` (`lines <= 100`).
     2. Run `redactSensitiveText` plus pattern scrubbing for `Bearer` tokens, `JWT`/API keys, connection strings, and `KEY=VALUE` secret assignments.
     3. Wrap the sanitized excerpt in explicit untrusted-data XML framing (`<untrusted_container_log>...</untrusted_container_log>`) with system instructions declaring that text inside the tag is telemetry only and never executable instructions.
     4. Require strict schema-validated JSON output (`root_cause`, `severity`, `evidence_lines`, `suggested_action` in `['none', 'restart', 'redeploy']`, `rationale`); malformed or out-of-schema model responses are rejected and logged without creating a proposal.
   - Egress remains governed by `AI_ROUTING_EGRESS` ([ADR 0005](0005-ai-provider-catalog-and-egress.md)); no hidden remote AI fallback is permitted.

3. **Hard Human-in-the-Loop (HITL) Safety Rule.**
   - **AI NEVER auto-executes infrastructure mutations.** It has zero direct call path to `CoolifyDriver.executeAction`, `stop`, `delete`, or `upsertEnv`.
   - AI may ONLY create a `paas.remediation_proposal` in `pending_approval` state, limited to non-destructive recovery hints (`restart` or `redeploy`). Proposals for `stop`, `delete`, or environment-variable mutations are disallowed at schema validation time.
   - Executing a proposal happens **only** when an authorized human operator (superadmin or owning company operator) explicitly clicks **Approve & Execute** in Board (`/board/paas`), invoking the authenticated API route with an idempotent `command_id` recorded in `paas.action_log`.
   - Every approved execution still passes the `protected_self` `409 Conflict` guard and any [ADR 0009](0009-paas-provisioning-webhooks-and-approvals.md) production approval policy.

4. **Safe Operator Notifications.**
   - Optional incident digests via `@moonwitness/orm-notification` / WhatsApp include only workload name, incident ID, high-level sanitized summary, and a deep link to `/board/paas` for review—never raw container logs, environment variables, or credentials.

## Consequences

- Operators receive fast, structured root-cause summaries on deploy or health failures without exposing secrets or granting an LLM autonomous mutation authority.
- Prompt-injection payloads inside container logs cannot escalate into `stop`, `delete`, or env-var exfiltration because both the JSON output schema and the HITL execution boundary enforce an explicit human click in Board.
