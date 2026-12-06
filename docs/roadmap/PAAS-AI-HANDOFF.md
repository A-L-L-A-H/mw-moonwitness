---
title: 'Cross-AI Continuation & Handoff Protocol (M18-M21)'
description: 'Deterministic 4-step handoff protocol enabling any coding agent (Claude, Codex, Copilot, Gemini, Cursor, Magpie) to resume M18-M21 PaaS roadmap tasks cleanly after quota rotation or session switch.'
audience: 'developer'
status: 'active'
owner: 'roadmap'
lastVerified: '2026-12-06'
tags: ['roadmap', 'paas', 'handoff', 'ai-agents', 'protocol']
generated: false
---

# Cross-AI Continuation & Handoff Protocol (M18–M21)

Any AI agent (Claude, Codex, Copilot, Gemini, Cursor, or Magpie) picking up PaaS work across `M18`–`M21` MUST follow these four steps in order so work stays atomic, schema-safe, and verifiable across quota rotations.

## Step 1: Query the Next Unblocked `todo` Task

Run this deterministic query from the repository root on branch `dev` (never `main`) to find every `M18`–`M21` task whose `status` is not `'complete'` and whose `dependsOn` tasks are all `'complete'`:

```bash
bun -e "const d = JSON.parse(require('fs').readFileSync('docs/roadmap/tasks.json','utf8')); const m = new Set(['M18','M19','M20','M21']); const done = new Set(d.tasks.filter(t => t.status === 'complete').map(t => t.id)); console.log(d.tasks.filter(t => m.has(t.milestone) && t.status !== 'complete' && t.dependsOn.every(id => done.has(id))).map(t => ({ id: t.id, priority: t.priority, title: t.title, detailFile: t.detailFile, output: t.output })));"
```

Claim **one** unblocked task at a time (preferring `p0` over `p1`), check `git status` and `git log -n 5 --oneline` first, and do not modify unrelated milestones.

## Step 2: Mandatory Reading Order

Read only what is needed for the claimed task, in this exact order:

1. [`ROADMAP.md`](../../ROADMAP.md) — confirm current milestone status and task checkbox state.
2. Architecture decisions:
   - [ADR 0008](../decisions/0008-paas-connector-architecture.md) (ORM catalog, `PaasDriverRegistry`, `protected_self`, egress)
   - [ADR 0009](../decisions/0009-paas-provisioning-webhooks-and-approvals.md) (blueprints, webhooks, approvals, multi-driver, backup)
   - [ADR 0010](../decisions/0010-ai-devops-triage-and-hitl-guardrails.md) (AI DevOps triage & hard HITL guardrails)
   - [ADR 0011](../decisions/0011-paas-isp-bridge-and-multi-tenant-metering.md) (`cloud_agent` bridge & multi-tenant quota/billing)
3. The task's target milestone card (`docs/roadmap/19-paas-control-plane.md` for `M18`, `20-ai-devops-operator.md` for `M19`, `21-paas-cloud-agent-bridge.md` for `M20`, or `22-paas-multi-tenant-billing.md` for `M21`).
4. The task's listed `output` files and its `dependsOn` files/evidence.

## Step 3: Non-Negotiable Engineering Guardrails

- **Branch discipline:** Work on `dev` (or a worktree off `dev`); never commit directly to `main`.
- **ORM-first & zero plaintext credentials:** All new tables/fields live in `@moonwitness/orm-paas` (or sibling ORM addons) with additive schema upgrades. Per ADR 0005 and ADR 0008, NEVER store plaintext tokens, passwords, or keys in Postgres—use `secret_ref` (`MW_PAAS_SECRET_*`) or AES-256-GCM vault sealing (`secret_vault_path`).
- **Route hygiene:** Keep Fastify handlers in `apps/api/src/routes/` thin; place domain logic in `apps/api/src/paas/`. Use `readPagination` from `apps/api/src/http/query.ts` for all paginated list routes.
- **Safety invariants:** Preserve `protected_self` `409 Conflict` anti-lockout checks, fail-closed `PAAS_EGRESS` validation, `redactSensitiveText` on logs/errors, and strict HITL approval (AI never auto-executes mutations).
- **Type safety:** Zero `any` in TypeScript; match existing workspace conventions and `check-architecture-boundaries.mjs`.

## Step 4: Definition of Done (Before `feat(MXX.YY): <summary>`)

Before committing `feat(<ID>): <summary>`, complete **all** of the following in order:

1. Create `docs/roadmap/evidence/<ID>.md` (mirroring `M12.01.md` / `M18.01.md` front-matter) recording exact commands run and observed PASS results.
2. Check `[x]` for `<ID>` in `ROADMAP.md`.
3. Set `"status": "complete"` and `"evidence": "docs/roadmap/evidence/<ID>.md"` in **both** `docs/roadmap/tasks.json` and `docs/roadmap/milestones/MXX.json`.
4. Run and verify exit code `0` for all gates:
   - Relevant unit/integration tests (`bun --filter @moonwitness/orm-paas test`, `bun test apps/api/tests/paas*.test.ts`, and `bun run test:unit:ci`)
   - `bun run lint`
   - `bun run typecheck`
   - `bun run format:check`
   - `bun run docs:generate`
   - `bun run docs:index`
   - `bun run automation:check:roadmap`
5. Commit cleanly with `feat(<ID>): <concise summary>` so the next agent starts from a clean working tree.
