# GitHub Copilot Instructions for MoonWitness Monorepo

You are an AI assistant working on **MoonWitness** (`A-L-L-A-H/mw-moonwitness`), a high-assurance, multi-tenant knowledge and infrastructure platform.

---

## 1. Environment & Tech Stack

- **Runtime & Package Manager**: **Bun `1.4.5`** exclusively (`packageManager: "bun@1.4.5"`). Always use `bun run <script>` or `bun <script>`, never `npm`, `pnpm`, or `yarn`.
- **Backend API**: Fastify with TypeScript in `apps/api/`.
- **Database & Data Layer**: PostgreSQL 16 with Objection.js / Knex in `packages/orm*`.
  - **No raw migration files**: Schema and seeds are programmatic via ORM model definitions and addon manifests.
  - Multi-tenant tenant isolation (`company_id`, `tenant_id`) is mandatory on every query.
- **Frontend Board**: Next.js (App Router) with React, strict design tokens, and a11y standards in `apps/board/`.
- **Docs Portal**: Vite/React portal in `apps/docs/`.
- **Polyglot Contracts & Cloud Agent**:
  - `contracts/`: Protobuf v3 definitions managed by Buf (`buf.yaml`, `buf.gen.yaml`).
  - `services/cloud-agent/`: Go binary service (not inside Bun workspace; managed via Go modules).
  - All `.proto` field declarations **must end with `;`**. Use `SecretRef` / `CertificateRef` for credentials.

- **Wave 6 architecture:** WorkGraph v2 token-sliced `docs/roadmap/tasks.json`, `@moonwitness/orm-project`, `@moonwitness/client` typed WorkGraph SDK, Board `/board/projects`, CAS sync invariants I1–I6, Observatory six workspaces with p5.js Live Flow Studio, and local-only/offline ADR 0005 are stable surfaces. See [AGENTS.md](../AGENTS.md).

---

## 2. Core Repository Safety Guardrails (Zero-Tolerance)

1. **Two Branches Only (`main` and `dev`)**:
   - The remote repository has an active GitHub ruleset (`24436078`) that permits **only** `refs/heads/main` and `refs/heads/dev`.
   - **Never create feature branches or bot branches** on remote (e.g. `feature/*`, `copilot/*`, `bot/*`). They will be rejected with an immediate push failure.
   - All active development, bug fixes, features, and task implementations commit directly to `dev`.
   - `main` is protected; it is updated only through the single managed `dev → main` promotion PR.
2. **Untouched Dirty Files**:
   - Never stage, commit, revert, or format pre-existing dirty files owned by the user.
   - Always check `git status --short` before staging. Stage **only** your task's declared owner files.
3. **No Secrets / PII**:
   - Never commit API keys, passwords, database credentials, real tokens, or customer PII.
   - Always use synthetic fixtures, `.env.example`, or `SecretRef` envelopes.
4. **Strict TypeScript & No `any`**:
   - `@typescript-eslint/no-explicit-any` is enforced as an error across the entire workspace.
   - Treat untrusted input as `unknown`, then narrow with schemas or type guards.

---

## 3. Commit Convention & Release Classification

Every commit must follow **Conventional Commits** so that the automated release planner (`scripts/release-classification.mjs`) can determine the version bump:

- **Format**: `<type>(<scope>): <description> [(<TASK-ID>)]`
  - Examples:
    - `feat(api): add radius coa endpoint (M12.08)`
    - `fix(auth): reject expired jwt refresh tokens`
    - `perf(orm): optimize tenant query plan`
    - `docs(roadmap): update M12.02 evidence with test results`
    - `chore(deps): update bun dependencies`
- **Supported Types**:
  - `feat` → Bump candidate **minor**
  - `fix`, `perf`, `revert`, `security` → Bump candidate **patch**
  - Breaking changes (header with `!` or footer `BREAKING CHANGE:`) → Bump candidate **major**
  - `docs`, `chore`, `ci`, `test`, `style`, `deps`, `build` → **Non-release** (does not bump version)
- **Do not create empty commits** or manual version bump commits.

---

## 4. Verification Ladder (Run Focused Tests First)

Before pushing, verify only the affected surfaces. Do not run the entire repository suite for localized changes:

| Surface Changed       | Local Verification Command                                                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **Roadmap / Docs**    | `bun run automation:check:roadmap` + `bun run docs:links && bun run docs:gate` + `bun run test:roadmap` + `bunx prettier --check <files>`   |
| **API & Backend**     | `bun --filter @moonwitness/api test -- <test-file>` + `bun run lint`                                                                        |
| **ORM & Database**    | `bun --filter @moonwitness/orm-base test` + `bun run test:integration` (if DB modified)                                                     |
| **Board UI**          | `bun --filter @moonwitness/board typecheck` + `bun run board:budget`                                                                        |
| **Contracts & Proto** | `cd contracts && buf lint && buf generate`                                                                                                  |
| **WorkGraph / Sync**  | `bun test scripts/roadmap/workgraph-contract.test.mjs` + `bun --filter @moonwitness/orm-project test -- tests/plan-sync-invariants.test.ts` |

---

## 5. Milestone Release & Promotion Autopilot

MoonWitness uses a strict **milestone-boundary / substantive release batch** lifecycle:

```mermaid
flowchart LR
    DevCommit[Commit & Push to dev] --> DevCI[ci-gate + containers on dev]
    DevCI --> MilestoneGate{Milestone Boundary<br/>or Release Batch?}
    MilestoneGate -- Yes --> RelPlan[release:plan & release:dry-run]
    RelPlan --> RelPrep[Dispatch release-prepare.yml on dev]
    RelPrep --> PromoPR[Single PR: dev -> main with promotion report]
    PromoPR --> MergeGate{Low Risk vs Sensitive}
    MergeGate -- Low Risk --> AutoMerge[Auto-merge to main]
    MergeGate -- Sensitive --> HumanReview[CODEOWNER Review @bjo163]
    HumanReview --> AutoMerge
    AutoMerge --> MainCI[ci-gate on main exact SHA]
    MainCI --> Orchestrate[release-orchestrate.yml]
    Orchestrate --> ReleasePub[release.yml: tag + GHCR + SBOM + GitHub Release]
    ReleasePub --> SyncBack[pages.yml + sync-main-to-dev.mjs]
```

- **Never tag or release from `dev` directly.**
- Version bumps are computed automatically from the Conventional Commit range since the last baseline tag (`v1.0.0-rc.1`).
- `release.yml` produces immutable container images (`ghcr.io/a-l-l-a-h/mw-moonwitness`), SPDX SBOMs, SLSA attestations, and GitHub Release notes.

---

## 6. Architecture Guardrails (Clean, Centralized, Modular, Thin Code)

- **Addon-First ORM**: All new data models live in `@moonwitness/orm-<name>` addons. Never add models directly to `packages/orm` or `apps/api/src/models`.
- **Layer Direction**: `types` → `orm` → `orm-base` → `orm-*` → `apps/*`. Block `board` → `api/orm-*` direct deps.
- **Thin-Code Ratchet**: Routes/pages/components must stay ≤1500 LOC. Current baseline: `whatsapp-page.tsx` (4606), `group.ts` (1580), `generic.routes.ts` (1526), `list-view.tsx` (1486).
- **Dynamic Discovery**: Use `addonRegistry` (apps/api/src/addon-registry.ts) for runtime addon discovery. No hardcoded addon lists.
- **Plugin/WASM Ready**: New addons can be `--kind plugin` for WASM-ready templates.
- **Clean Repo**: Pre-existing dirty files remain user-owned and are never staged. `packages/orm-project/` is a tracked Wave 6 addon, not untracked WIP; tracked violations fail.

## 7. Automation & Schedulers

### VS Code Tasks (`.vscode/tasks.json`)

- **Default Build**: `bun run build`
- **Verify Fast**: `bun run verify:fast` (lint + format + arch:check + test:arch-boundaries)
- **Preflight Hygiene Check** (runs on folderOpen): `bun run verify:preflight` (action pins + tags + workflow trust + verify:fast)
- **Automate: Next Task**: `bun run automate:next` (deterministic roadmap task selector)
- **Roadmap Validate**: `bun run automation:check:roadmap`
- **Roadmap Progress**: `bun run roadmap:progress`
- **Addon Conformance**: `bun run test:addon-conformance`
- **Architecture Check**: `bun run arch:check`
- **Workflow Pin Checks**: `bun run automation:check:action-pins && bun run automation:check:action-tags && bun run automation:check:workflow-trust`
- **Addon: New Scaffold**: `bun run addon:new --name <name> [--kind addon|plugin]`
- **Git Hooks Install**: `bun run hooks:install`

### VS Code Agent Host Automations (`.github/automations/`)

- **autonomous-roadmap-worker.automation.md**: Hourly unattended worker executing ready roadmap tasks, verifying with tests, committing with Conventional Commits, pushing to `dev`, and initiating milestone production release workflow.
- **find-and-fix-bugs.automation.md**: Hourly bug hunter scanning for compile errors, test regressions, and broken contracts, applying surgical fixes to `dev`.
- **repo-hygiene-drift-guard.automation.md**: Daily audit (02:00) verifying GitHub Actions pins, tags, workflow trust, thin-code limits, docs gate, and roadmap integrity.
- **milestone-release-watcher.automation.md**: Weekday watcher (04:00) checking CI on `dev`, milestone boundaries, and dispatching `release-prepare.yml` when ready for promotion to `main`.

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

### Git Hooks (`.githooks/`)

- **pre-commit**: Fast hygiene/secret/pin/UI/boundary checks
- **pre-push**: Blocks accidental pushes to `main`
