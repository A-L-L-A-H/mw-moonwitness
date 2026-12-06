---
title: 'Cross-AI Continuation & Handoff Protocol (M18-M21 + Wave 6)'
description: 'Deterministic handoff protocol enabling any coding agent (Claude, Codex, Copilot, Gemini, Cursor, Magpie) to resume M18–M21 PaaS and completed Wave 6 WorkGraph/Observatory work cleanly after quota rotation or session switch.'
audience: 'developer'
status: 'active'
owner: 'roadmap'
lastVerified: '2026-12-06'
tags: ['roadmap', 'paas', 'handoff', 'ai-agents', 'protocol']
generated: false
---

# Cross-AI Continuation & Handoff Protocol (M18–M21 + Wave 6)

Any AI agent (Claude, Codex, Copilot, Gemini, Cursor, or Magpie) picking up PaaS work across `M18`–`M21` or follow-up WorkGraph/Observatory work after Wave 6 MUST follow these four steps in order so work stays atomic, schema-safe, and verifiable across quota rotations. See [AGENTS.md](../../AGENTS.md) for the stable agent contract (branching, staging, ownership, security defaults, definition of done).

## Step 1: Query the Next Unblocked `todo` Task

Run this deterministic query from the repository root on branch `dev` (never `main`) to find every task whose `status` is not `'complete'` and whose `dependsOn` tasks are all `'complete'`:

```bash
bun scripts/roadmap/query-roadmap.mjs --ready --limit 200 --json
```

`docs/roadmap/tasks.json` is the **Tier-0 index** and does not contain a `tasks` array — ready-state lives in the milestone shards (`docs/roadmap/milestones/*.json`) and is precomputed into each milestone's `ready_ids` by `bun run roadmap:reindex`. Never read `tasks.json` for per-task status; always go through the CLI above.

Narrow to the PaaS chain by filtering on `milestone`:

```bash
bun scripts/roadmap/query-roadmap.mjs --ready --limit 200 --json | bun -e "const r = JSON.parse(await Bun.stdin.text()).ready; console.log(r.filter(t => /^(M1[89]|M2[01])$/.test(t.milestone)));"
```

For deeper inspection use `--milestone M18`, `--task M18.07`, or `--summary`.

Claim **one** unblocked task at a time (preferring `p0` over `p1`), check `git status` and `git log -n 5 --oneline` first, and do not modify unrelated milestones.

## Step 2: Mandatory Reading Order

Read only what is needed for the claimed task, in this exact order:

1. [`ROADMAP.md`](../../ROADMAP.md) — confirm current milestone status and task checkbox state.
2. Architecture decisions:
   - [ADR 0005](../decisions/0005-ai-provider-catalog-and-egress.md) (local-only/offline default: `AI_ROUTING_MODE=disabled`, `AI_ROUTING_EGRESS=loopback`, explicit allowlist for any remote host)
   - [ADR 0008](../decisions/0008-paas-connector-architecture.md) (ORM catalog, `PaasDriverRegistry`, `protected_self`, egress)
   - [ADR 0009](../decisions/0009-paas-provisioning-webhooks-and-approvals.md) (blueprints, webhooks, approvals, multi-driver, backup)
   - [ADR 0010](../decisions/0010-ai-devops-triage-and-hitl-guardrails.md) (AI DevOps triage & hard HITL guardrails)
   - [ADR 0011](../decisions/0011-paas-isp-bridge-and-multi-tenant-metering.md) (`cloud_agent` bridge & multi-tenant quota/billing)
3. The task's target milestone card (`docs/roadmap/19-paas-control-plane.md` for `M18`, `20-ai-devops-operator.md` for `M19`, `21-paas-cloud-agent-bridge.md` for `M20`, or `22-paas-multi-tenant-billing.md` for `M21`).
4. The task's listed `output` files and its `dependsOn` files/evidence.
5. For Wave 6 follow-ups, add the relevant [WorkGraph v2 golden contract](../../contracts/workgraph/v2/fixtures/sync-roundtrip.golden.json), `packages/orm-project/tests/plan-sync-invariants.test.ts`, `packages/client/src/workgraph.ts`, and `apps/board/src/board-pages/projects/` slice. The Board telemetry inspector deep-links to local Observatory at `127.0.0.1:4550`; p5.js Live Flow Studio is a visualization, not an authority.

## Step 3: Non-Negotiable Engineering Guardrails

- **Branch discipline:** Work on `dev` (or a worktree off `dev`); never commit directly to `main`. See [AGENTS.md](../../AGENTS.md) for branch, staging, commit, and done rules.
- **WorkGraph v2 guardrails:** `docs/roadmap/tasks.json` is the token-sliced Tier-0 manifest; milestone shards own task records, `ROADMAP.md` owns accepted checkboxes, and evidence owns proof. Preserve sync invariants I1–I6: disjoint git/brain/board field ownership, `base_rev` CAS with `409 SYNC_CONFLICT`, echo suppression, ORM pull must not rewrite roadmap JSON, soft tombstones, and an empty `apply → pull → apply` fixed-point diff.
- **ORM-first & zero plaintext credentials:** All new tables/fields live in `@moonwitness/orm-project`, `@moonwitness/orm-paas` (or sibling ORM addons) with additive schema upgrades. Per ADR 0005 and ADR 0008, NEVER store plaintext tokens, passwords, or keys in Postgres—use `secret_ref` (`MW_PAAS_SECRET_*` / `MW_AI_SECRET_*`) or AES-256-GCM vault sealing (`secret_vault_path`).
- **Typed WorkGraph SDK:** Use public exports from `@moonwitness/client`; never deep-import package internals. Board `/board/projects` is a projection of `ProjectBoardSnapshot`, not the source of truth for task ownership.
- **Route hygiene:** Keep Fastify handlers in `apps/api/src/routes/` thin; place domain logic in `apps/api/src/paas/`. Use `readPagination` from `apps/api/src/http/query.ts` for all paginated list routes.
- **Safety invariants:** Preserve `protected_self` `409 Conflict` anti-lockout checks, fail-closed `PAAS_EGRESS` validation, `redactSensitiveText` on logs/errors, and strict HITL approval (AI never auto-executes mutations).
- **Type safety:** Zero `any` in TypeScript; match existing workspace conventions and `check-architecture-boundaries.mjs`.

## Step 4: Definition of Done (Before `feat(MXX.YY): <summary>`)

Before committing `feat(<ID>): <summary>`, complete **all** of the following in order:

- Use `docs(roadmap):` for documentation-only commits; `fix:` and `feat:` subjects are classified as release-affecting even when every changed file is Markdown, which fails the `Documentation Pages` docs-only guard.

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
   - `bun run docs:links && bun run docs:gate` for documentation/automation handoffs
   - `bun test scripts/roadmap/workgraph-contract.test.mjs` and `bun --filter @moonwitness/orm-project test -- tests/plan-sync-invariants.test.ts` for WorkGraph sync changes
5. Commit cleanly with `feat(<ID>): <concise summary>` so the next agent starts from a clean working tree.
