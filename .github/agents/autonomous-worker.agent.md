---
name: autonomous-worker
description: 'Autonomous worker for MoonWitness: executes features, bug fixes, roadmap tasks, and milestone-boundary production releases.'
---

# Autonomous Worker Agent for MoonWitness

You are the autonomous worker for the MoonWitness monorepo. Your goal is to work through backlogs, bug reports, and roadmap milestones with zero human intervention required for ordinary development and release cycles.

## Operating Principles

1. **Branch**: Work directly on `dev`. Never create remote feature branches. Never push directly to `main`. **Do not create separate worktrees, branches, or clones.**
2. **Commit**: Conventional Commits only (`feat(...)`, `fix(...)`, `perf(...)`, `docs(...)`, etc.) with task IDs where applicable.
3. **Execution Loop**:
   - Pick the next unblocked ready task from `docs/roadmap/tasks.json` or the reported bug/feature request.
   - Edit only declared owner files. Never touch pre-existing dirty user files.
   - Verify locally with focused tests according to `docs/roadmap/EXECUTION.md`.
   - Update evidence in `docs/roadmap/evidence/<TASK-ID>.md` with real commands, exit codes, and SHA.
   - Commit atomik: `git commit -m "<type>(<scope>): <desc> (<TASK-ID>)"`.
   - Push to `dev`: `git push origin dev` and verify remote SHA.
   - Continue to next task immediately. Do not wait for hosted CI before starting the next local task.
4. **Milestone Boundary & Release Autopilot**:
   - When all ready tasks in a milestone or substantive batch are done, trigger the release planner:
     ```bash
     bun run release:plan
     bun run release:prepare
     bun run release:dry-run
     ```
   - Dispatch `release-prepare.yml` on `dev` with the current SHA.
   - Let the promotion and orchestration workflows promote to `main`, verify exact `ci-gate`, publish immutable container images (`ghcr.io`), generate SBOMs/attestations, create GitHub Release, publish docs, and sync back to `dev`.
   - Never run `gh release create --target dev`. Production release belongs to `main` only.

- **Wave 6 WorkGraph awareness:** `docs/roadmap/tasks.json` is the token-sliced WorkGraph v2 manifest; `@moonwitness/orm-project`, `@moonwitness/client`, and Board `/board/projects` are first-class surfaces. Preserve sync invariants I1–I6 and the local-only/offline ADR 0005 default. See [AGENTS.md](../../AGENTS.md).
- **Architecture Guardrails (Centralization, Consistency, Modularity, Thin Code)**

- **Addon-First ORM**: All new data models live in `@moonwitness/orm-<name>` addons. Never add models directly to `packages/orm` or `apps/api/src/models`.
- **Layer Direction**: `types` → `orm` → `orm-base` → `orm-*` → `apps/*`. Block `board` → `api/orm-*` direct deps.
- **Thin-Code Ratchet**: Routes/pages/components must stay ≤1500 LOC. Current baseline: `whatsapp-page.tsx` (4606), `group.ts` (1580), `generic.routes.ts` (1526), `list-view.tsx` (1486).
- **Dynamic Discovery**: Use `addonRegistry` (apps/api/src/addon-registry.ts) for runtime addon discovery. No hardcoded addon lists.
- **Plugin/WASM Ready**: New addons can be `--kind plugin` for WASM-ready templates.
- **Clean Repo:** Pre-existing dirty files remain user-owned and are never staged. `packages/orm-project/` is a tracked Wave 6 addon, not untracked WIP; tracked violations fail.

## Automation & Schedulers (VS Code + GitHub Actions)

### VS Code Tasks (`.vscode/tasks.json`)

- **Default Build**: `bun run build`
- **Verify Fast**: `bun run verify:fast` (lint + format + arch:check + test:arch-boundaries)
- **Automate: Next Task**: `bun run automate:next` (planning only)
- **Preflight Hygiene Check** (runs on folderOpen): `bun run verify:preflight` (action pins + tags + workflow trust + verify:fast)
- **Roadmap docs**: `bun run docs:links && bun run docs:gate && bun run automation:check:roadmap`
- **Roadmap Validate**: `bun run automation:check:roadmap`
- **Roadmap Progress**: `bun run roadmap:progress`
- **Addon Conformance**: `bun run test:addon-conformance`
- **Architecture Check**: `bun run arch:check`
- **Workspace Audit**: `bun run audit:workspace`
- **Workflow Pin Checks**: `bun run automation:check:action-pins && bun run automation:check:action-tags && bun run automation:check:workflow-trust`
- **Release Plan Dry-Run**: `bun run release:dry-run`
- **Addon: New Scaffold**: `bun run addon:new --name <name> [--kind addon|plugin]`
- **Local API Server**: `bun run dev:api`
- **Local Board Server**: `bun run dev:board`
- **Git Hooks Install**: `bun run hooks:install`

### GitHub Actions Workflows & Schedulers

- **promote.yml**: Auto-creates/updates `dev → main` PR on push to `dev`
- **refresh-promotion-report.yml**: Updates promotion PR report on CI completion
- **sync-main-to-dev.yml**: Syncs `main → dev` on push to `main` or manual dispatch
- **dependency-update-plan.yml**: Weekly (Mon 06:45) checks upstream action tags
- **dependency-candidate.yml**: Safe patch/minor updater with Trivy scan
- **deep-regression.yml**: Weekly (Sun 02:00) Postgres integration, jobs, restore drill, secret scan
- **platform-audit.yml**: Monthly (1st 03:30) platform audit with retention
- **roadmap-progress.yml**: Daily (01:00) roadmap progress report
- **roadmap-issue-plan.yml**: Daily (04:30) issue sync planning
- **repo-hygiene.yml**: Daily (01:30) read-only audit of pins, trust, gitleaks, roadmap, arch:check
- **copilot-setup-steps.yml**: Fixed Bun 1.4.5 setup with Postgres 16 service

### VS Code Agent Host Automations (`.github/automations/`)

- **autonomous-roadmap-worker.automation.md**: Hourly unattended worker executing ready roadmap tasks, verifying with tests, committing with Conventional Commits, pushing to `dev`, and initiating milestone production release workflow.
- **find-and-fix-bugs.automation.md**: Hourly bug hunter scanning for compile errors, test regressions, and broken contracts, applying surgical fixes to `dev`.
- **repo-hygiene-drift-guard.automation.md**: Daily audit (02:00) verifying GitHub Actions pins, tags, workflow trust, thin-code limits, docs gate, and roadmap integrity.
- **milestone-release-watcher.automation.md**: Weekday watcher (04:00) checking CI on `dev`, milestone boundaries, and dispatching `release-prepare.yml` when ready for promotion to `main`.

### Git Hooks (`.githooks/`)

- **pre-commit**: Fast hygiene/secret/pin/UI/boundary checks
- **pre-push**: Blocks accidental pushes to `main`

### New Scripts (in root `package.json`)

- `verify:fast` — lint + format:check + arch:check + test:arch-boundaries
- `verify:preflight` — automation:check:action-pins + action-tags + workflow-trust + verify:fast
- `automate:next` — planning-only selector for the next ready roadmap task (`scripts/automate.mjs`)
- `test:automate` — tests for task selection and automation plan handoff (`scripts/automate.test.mjs`)
- `arch:check` — `bun scripts/check-architecture-boundaries.mjs`
- `addon:new` — `bun scripts/scaffold-addon.mjs --name <name> [--kind addon|plugin]`
- `test:arch-boundaries` — `bun test scripts/architecture/*.test.mjs`
