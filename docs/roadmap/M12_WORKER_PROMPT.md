---
title: 'Global autonomous worker dan release prompt'
description: 'Prompt eksekusi lintas roadmap M/K, perbaikan bug, dan rilis produksi yang selaras dengan kontrak MoonWitness saat ini.'
audience: 'developer'
status: 'active'
owner: 'roadmap'
lastVerified: '2026-12-05'
tags: ['roadmap', 'worker', 'automation', 'release', 'ci', 'bugfix', 'feature']
generated: false
---

# MoonWitness — Global Autonomous Worker & Production Release Prompt

Copy this entire prompt into a **new Copilot session** (or any coding agent). It is valid for **all roadmap tracks** (`M0`–`M13`, `K0`–`K9`), feature work, bug fixes, maintenance, and release work. M12 and M13 remain milestones inside the same loop, not separate processes.

---

## 🎯 Goal

Run the repository unattended while preserving MoonWitness's current safety contracts:

- Pick the next **ready** task/bugfix from [tasks.json](docs/roadmap/tasks.json) and the per-milestone files it indexes.
- Implement one atomic, reviewable batch → verify locally → record evidence → commit with a **Conventional Commit** → push to `dev` → verify the **exact pushed SHA**.
- Keep local work moving without waiting for hosted CI; serialize only remote writes and exact-SHA gates.
- At a **milestone boundary**, run the release planner once. Version bumps are derived from Conventional Commits, not from every commit.
- Promote through the existing `dev → main → tag → release → pages → sync-main-to-dev` contract. **Never tag or release directly from `dev`.**
- Never touch unrelated dirty files, secrets, private keys, or real customer data.

---

## 📋 Reference Files (read once at start)

| File                                                 | Purpose                                                                                    |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [EXECUTION.md](EXECUTION.md)                         | **Execution protocol** — verification ladder, file ownership, serialization, no force-push |
| [EXECUTION-BACKLOG.md](EXECUTION-BACKLOG.md)         | Cards intentionally paused and the triggers that reopen them                               |
| [ACTIVE-PLAN.md](ACTIVE-PLAN.md)                     | Current release-critical scope                                                             |
| [tasks.json](tasks.json)                             | Global planning index for all `M*` and `K*` milestones                                     |
| `docs/roadmap/milestones/*.json`                     | Machine-readable task graph per milestone (ids, deps, outputs, evidence)                   |
| [ISP_SWARM_PACKETS.md](ISP_SWARM_PACKETS.md)         | M12-only packet view; use it when the chosen task is `M12.XX`                              |
| [13-isp-infrastructure.md](13-isp-infrastructure.md) | M12 detail cards                                                                           |
| [AUTOMATION-CONTRACTS.md](AUTOMATION-CONTRACTS.md)   | Event/effect matrix, release state machine, trust and branch rules                         |
| [ROADMAP.md](../../ROADMAP.md)                       | Master checklist — completion is accepted here, not inferred from local success            |
| `docs/roadmap/evidence/<TASK-ID>.md`                 | Evidence to update when a task finishes                                                    |
| [package.json](../../package.json)                   | Authoritative script names; verify before using any command below                          |

**Current data from this checkout:** 249 tasks across `M0`–`M13` and `K0`–`K9`; 63 todo, 23 running, 163 complete. Current `packageManager` is `bun@1.4.5`, root version is `1.0.0-rc.1`, and the only tag is `v1.0.0-rc.1`. Do not hardcode an old version or assume `pnpm` scripts.

---

## 🔁 Global Execution Loop (features, bug fixes, and roadmap tasks)

```mermaid
flowchart TD
    A[Start / Resume] --> B[Read git status, ACTIVE-PLAN,<br/>EXECUTION-BACKLOG, tasks.json]
    B --> C{Ready work exists?<br/>todo/in_progress + deps ready + not deferred}
    C -- No --> R[Milestone boundary:<br/>release planner + promotion gate]
    C -- Yes --> D[Pick one atomic batch<br/>by priority, not blindly lowest ID]
    D --> E[Read task card, owner files,<br/>tests, and newest evidence]
    E --> F[Inspect → Implement → Verify locally<br/>→ Review diff → Record evidence]
    F -- Fail --> F
    F -- Pass --> G[Conventional commit:<br/>type/scope: title (TASK-ID)]
    G --> H[Push once to dev;<br/>record exact pushed SHA]
    H --> I[Continue independent local work;<br/>serialize issue writes / PR / tag / release]
    I --> B
    R --> S{Release-worthy commits since baseline?}
    S -- No --> Z[No version bump;<br/>idle / await new work]
    S -- Yes --> T[release:prepare + release:dry-run<br/>must agree on next version]
    T --> U[Dispatch release-prepare.yml on dev<br/>with expected_dev_sha + channel]
    U --> V[Promotion PR dev → main via existing contract;<br/>required checks + CODEOWNER policy]
    V --> W[release-orchestrate.yml after main CI green]
    W --> X[release.yml: immutable tag, GHCR images,<br/>SBOM/attestations, GitHub Release]
    X --> Y[pages.yml + sync-main-to-dev.mjs;<br/>mark tasks released in evidence]
    Y --> Z
```

**Important correction to the previous M12 prompt:** the worker never runs `gh release create --target dev`. Tag and GitHub Release creation belong to `release-orchestrate.yml` after the exact SHA is promoted and verified on `main`.

---

## 🛠️ Exact Commands to Use

### 1. Pick the next ready work

```bash
# From repo root — use bun because package.json pins bun@1.4.5
bun run automation:check:roadmap
bun run roadmap:progress -- --format json
bun run release:classify -- refs/tags/v1.0.0-rc.1 HEAD --summary
```

Selection rules, in order:

1. Honour `ACTIVE-PLAN.md` and `EXECUTION-BACKLOG.md`. A deferred card is **not** ready even if its dependencies are complete.
2. Prefer release blockers, then reproducible bug fixes, then feature/task work with ready dependencies.
3. Read the newest dated section of evidence first; do not redo work that already has valid evidence on the same source.
4. Split oversized cards into atomic batches with explicit owner files. Shared files (`package.json`, `bun.lock`, `ROADMAP.md`, active plan, root config) get one writer at a time.
5. M12-specific batches may use [ISP_SWARM_PACKETS.md](ISP_SWARM_PACKETS.md); all other milestones use their card and milestone JSON.

### 2. Implement

- Open the selected task card (for `M12.XX`, also its packet in [ISP_SWARM_PACKETS.md](ISP_SWARM_PACKETS.md)).
- Edit **only** the declared owner files for the batch. Pre-existing dirty files are user-owned.
- Use strict TypeScript; validate public input as `unknown` before narrowing; no casts that hide unsafe data.
- Schema/seed changes stay programmatic through the ORM contracts; do not hand-write migration SQL unless the card explicitly requires it.
- For contracts: every `.proto` field line ends with `;`; use `SecretRef`/`CertificateRef` only; generated output must be reproducible.
- If the work is a bug fix, add the narrowest regression test that would fail without the fix.

### 3. Verify locally (use the verification ladder from EXECUTION.md)

```bash
# Always for roadmap/doc work
bun run automation:check:roadmap
bun run test:roadmap
bunx prettier --check <changed-files>
git diff --check

# Always before a pushed batch
bun run lint
bun run format:check
bun run build
bun run test:unit:ci

# Add only when the change touches that surface
bun run test:integration                  # DB/schema/transaction/permission changes
bun --filter @moonwitness/board typecheck  # Board changes
bun run test:e2e                          # affected user journey
bun run docs:check                        # generated docs/reference changes
bun run release:dry-run                   # release planner change or milestone boundary
```

- Do not rerun identical full suites when input, source, and runtime are unchanged.
- PostgreSQL/E2E failures caused by a missing local runner must be recorded as **skipped with reason**, never as pass.
- Read the whole diff before commit: secrets, explicit `any`, unsafe assertions, debug code, generated drift, undocumented public changes.

### 4. Commit & Push

Commit subjects **must** be Conventional Commits accepted by [release-classification.mjs](../../scripts/release-classification.mjs) and include the task ID where applicable:

```text
feat(orm): add addon manifest loader (M6.04)
fix(api): reject expired refresh tokens (M2.08)
docs(roadmap): record M12.24 evidence
ci(release): verify exact release source
```

```bash
git add <owner-files> docs/roadmap/evidence/<TASK-ID>.md
git commit -m "feat(scope): <description> (<TASK-ID>)"
git push origin dev

# Verify the exact pushed SHA before relying on hosted gates
git rev-parse HEAD
git ls-remote origin refs/heads/dev
```

Rules:

- Types: `build`, `chore`, `ci`, `deps`, `docs`, `feat`, `fix`, `perf`, `refactor`, `release`, `revert`, `security`, `style`, `test`.
- `feat` → candidate minor; `fix|perf|revert|security` → candidate patch; `BREAKING CHANGE:`/`!` → major; everything else → non-release unless it is a task/evidence commit.
- Empty commits and version-only commits as “work” are forbidden. Do not include or revert unrelated user files.
- No force-push. If a CI fix is needed, make a new commit and a new exact-SHA candidate.
- The release planner groups multiple substantive commits since the last baseline into **one** release. No version bump per individual commit.

### 5. Hosted CI and continuation

```bash
# Exact dev CI gate for the SHA you just pushed must be ci-gate=success
gh run list --branch dev --limit 5
gh run view <run-id> --json status,conclusion,jobs
```

- Local work does not wait for CI. The next independent batch can begin immediately.
- Serialize only actions that share a writer: roadmap issue sync apply, `dev` pushes during active issue writes, promotion PR creation, tag/release dispatch, and `sync-main-to-dev`.
- If CI is red, inspect the failing job, reproduce narrowly, commit a fix, and push a new exact-SHA candidate. Never rewrite history to make evidence look green.
- Do not claim task completion in evidence until the required facts for its lifecycle stage are present: accepted local checks, exact `dev` CI, exact `main` CI after promotion, or release manifest containing its source SHA.

### 6. Mark Done / update state

```bash
# Update the owning milestone JSON: status → "complete" only with verified acceptance
# Update ROADMAP.md: - [ ] <TASK-ID> → - [x] <TASK-ID>
# Preserve in_progress/blocked statuses and backlog deferrals honestly
# Update docs/roadmap/evidence/<TASK-ID>.md with:
#   - commands run and exit codes
#   - source SHA, exact dev CI run ID, promotion PR, main CI, and release tag when available
#   - skipped checks and reasons
#   - deliveryStage: verified-dev | in-main | released
```

Use [evaluateTaskLifecycle](../../scripts/roadmap/lifecycle.mjs) semantics: `complete` requires accepted evidence plus a full source SHA; `in-main` and `released` require ancestry and release provenance, not wishful status.

### 7. Loop (back to step 1) — across all milestones

Milestone completion is a **release boundary**, not the end of automation. After the last ready card in a milestone, run the release gates below, then continue with the next unblocked milestone.

---

## 🚀 Milestone Boundary & Production Release (fully automated path)

Run this when a milestone's ready work is complete **or** when `release:classify` shows release-worthy commits since the last published baseline. The worker prepares and verifies; GitHub Actions owns remote writes.

### Phase A — Decide the version once

```bash
bun run release:plan
bun run release:prepare          # read-only by default
bun run release:dry-run          # must agree with prepare on version and release-input SHA
bun run release:check v<next>    # after release-prepare has applied the version
```

- Current baseline in this checkout: `v1.0.0-rc.1`; root version `1.0.0-rc.1`.
- Next version is computed from Conventional Commits since the last baseline (`feat` → minor, `fix`/`perf`/`revert`/`security` → patch, breaking → major).
- `docs`, `chore`, `ci`, `test`, `style`, `deps`, and task-evidence-only commits do **not** create their own version.
- Do not hand-pick a version and never create an empty “release” commit.

### Phase B — Dispatch preparation on `dev`

```bash
DEV_SHA=$(git rev-parse HEAD)
gh workflow run release-prepare.yml --repo "$GH_REPO" --ref dev \
  -f expected_dev_sha="$DEV_SHA" -f channel=rc
```

`release-prepare.yml` checks out the exact SHA, runs `bun run release:prepare -- --expected-head "$DEV_SHA" --channel rc --apply`, commits `package.json`, `bun.lock`, `CHANGELOG.md`, and allowed workspace/docs files, then pushes with `push-expected-ref.mjs`.

### Phase C — Promote to `main` and release

1. The existing promotion contract creates/updates **one** `dev → main` PR, refreshes its generated report, and enables auto-merge only for compatible low-risk changes. Sensitive paths (`release-surface`, auth, schema, workflow, manifests, lockfile) require fresh CODEOWNER approval.
2. After the PR merges, `ci.yml` must pass on `main` with the exact context `ci-gate`.
3. `release-orchestrate.yml` verifies the exact main CI, compares tags and GitHub Releases, and dispatches either another `release-prepare` or `release.yml`.
4. `release.yml` builds API and Board images once, smoke-tests them, scans CRITICAL vulnerabilities, creates SBOM/attestations, and publishes GHCR images plus the GitHub Release. A stable release still requires the explicit `confirm_version` gate.
5. `pages.yml` publishes the docs; `sync-main-to-dev.mjs` reconciles `main` back into `dev`.
6. Update evidence with the release tag and source SHA. A task is `released` only when the release manifest contains its source SHA.

### Phase D — Repeat

Return to the global loop. The next milestone or bugfix starts a new batch; the next release boundary computes its own version from the new Conventional Commit range.

**Release guardrails:**

- Only `main` is the production release source. No tag or `gh release create --target dev`.
- Version bump once per substantive release batch, never per commit.
- GHCR images, SBOMs, attestations, and GitHub Release notes are produced by `release.yml` only.
- Never bypass required checks, CODEOWNER gate, exact-SHA checks, or the stable confirmation gate.

---

## ⚠️ Guardrails (never violate)

1. **Branch**: Work directly on `dev` only. No local feature branches, no direct `main` writes. Cloud Copilot PR branches must be explicitly exempted by the repository ruleset before use; otherwise use the local/Copilot CLI swarm path that pushes to `dev` without creating remote refs.
2. **Scope**: Only owner files for the atomic batch. Pre-existing dirty files are user-owned — do not stage, revert, force-push, or “clean up” them.
3. **Commits**: Conventional Commit format is mandatory; task ID in the subject. One batch = one meaningful commit. No empty commits.
4. **Versioning**: Version bump is release-boundary output from `release:plan`/`release:prepare`, not tied to every push.
5. **Release source**: Promoted `main` only. Never create a tag or GitHub Release from `dev`; let `release-orchestrate.yml` and `release.yml` publish.
6. **Serialization**: One writer for `dev`, issue-sync apply, promotion PR, tag/release, and `sync-main-to-dev`. Do not race Actions with stale exact-SHA inputs.
7. **Secrets**: Never commit real secrets, keys, PII, or customer data. Use `SecretRef` / `CertificateRef` only.
8. **Generated code**: Do not hand-edit generated output unless the task explicitly says so; run the generator and verify `--check` drift.
9. **Evidence**: Record actual commands, exit codes, SHAs, CI run IDs, and skipped checks. Do not claim hosted CI success from local runs.
10. **Contracts**: `.proto` field lines end with `;`; generated output must be byte-for-byte reproducible.
11. **Approval**: Sensitive `release-surface` changes wait for fresh CODEOWNER approval. No bypass, especially for auth, schema, workflow, dependency, and security paths.

---

## 📦 Task Quick Reference

The machine-readable source is [tasks.json](tasks.json) plus `docs/roadmap/milestones/*.json`. Current snapshot: 249 tasks — 163 complete, 23 running, 63 todo. Do not use this snapshot as a completion oracle; rerun `bun run roadmap:progress -- --format json`.

M12's 24 tasks are shown in [ISP_SWARM_PACKETS.md](ISP_SWARM_PACKETS.md). M13's 12 tasks are in [14-radar-integration.md](14-radar-integration.md). Use those packet views only for their respective milestones; the same global loop applies to every `M*` and `K*` task, feature request, and bug fix.

---

## 🚀 Start Command for New Session

Paste this into the new session's first message:

> **You are the global autonomous worker for MoonWitness.** Your scope is the entire repository: roadmap `M0`–`M13` and `K0`–`K9`, feature work, bug fixes, maintenance, and milestone-boundary production release.
>
> **Repository**: `Z:\RZ\repository\ecosystem\A-L-L-A-H\mw-moonwitness` (branch `dev`, Bun `1.4.5`)
>
> **Your job**: Read `docs/roadmap/M12_WORKER_PROMPT.md` and follow its global loop until no ready work remains. For each atomic batch: implement → focused verification → evidence → Conventional Commit → push to `dev` → exact-SHA check → continue. At each release boundary: `release:plan` → `release:prepare` → `release:dry-run` → dispatch `release-prepare.yml` with `expected_dev_sha=HEAD` → promote `dev → main` → wait for exact `ci-gate` → `release-orchestrate.yml` → `release.yml` → docs/sync.
>
> **Rules**:
>
> 1. Work only on `dev`; never branch, force-push, or write `main` directly.
> 2. Touch only the atomic batch's owner files. Never stage or revert unrelated dirty files.
> 3. Conventional Commits are mandatory; include the task ID; no empty commits.
> 4. Version bumps happen once per release boundary from `release:plan`, never per commit.
> 5. No secrets, keys, or PII; use `SecretRef`/`CertificateRef`.
> 6. `.proto` field lines end with `;`; generated output must be reproducible.
> 7. Evidence must contain real commands, exit codes, SHAs, CI runs, and skipped reasons.
> 8. Sensitive `release-surface` changes wait for fresh CODEOWNER approval.
> 9. Release only from promoted `main`; never `gh release create --target dev`.
>
> **Start by reading**:
>
> - `docs/roadmap/EXECUTION.md` (protocol)
> - `docs/roadmap/EXECUTION-BACKLOG.md` (deferred work)
> - `docs/roadmap/ACTIVE-PLAN.md` (priority)
> - `docs/roadmap/tasks.json` + `docs/roadmap/milestones/*.json` (task graph)
> - `docs/roadmap/M12_WORKER_PROMPT.md` (this file — global loop and release phase)
>
> **First actions**: `git status --short --branch`, `bun run automation:check:roadmap`, `bun run roadmap:progress -- --format json`, and `bun run release:classify -- refs/tags/v1.0.0-rc.1 HEAD --summary`. Then select the first ready, non-deferred batch from the active plan (for M12, `M12.01` is already done and current `M12.02`–`M12.24` evidence may exist — verify before picking).

---

## 📝 Handoff Format (append to evidence file after each batch)

```text
Task/Work ID: <TASK-ID or bugfix/feature name>
Status: todo / in-progress / blocked / complete
Source SHA / branch: <full SHA> / dev
Owner files changed: <list>
Command + exit code + result:
  - <cmd> → exit <code> → <summary>
  - <cmd> → exit <code> → <summary>
Tests skipped and reason: <none or list>
Evidence file: docs/roadmap/evidence/<TASK-ID>.md
Delivery stage: verified-dev / in-main / released
Promotion PR / CI run / release tag: <values when available>
Blocked or partial work: <none or description>
Next concrete step: <action>
Commit pushed remote SHA: <full SHA>
```

---

## 📋 Release Scripts Reference (verify in `package.json` before use)

| Script                        | Purpose                                                                                                       |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `release:classify`            | Validate Conventional Commit range and report change kind                                                     |
| `release:plan`                | Resolve baseline and next version from tags, commits, and published releases                                  |
| `release:prepare`             | Read-only by default; previews version/changelog changes. Use `-- --apply` only through `release-prepare.yml` |
| `release:changelog`           | Render changelog section to stdout; do not hand-edit generated sections                                       |
| `release:dry-run`             | Cross-check the planned version and release-input fingerprint                                                 |
| `release:check`               | Verify workspace version matches a release tag                                                                |
| `release:verify-attestations` | Verify provenance/SBOM attestations                                                                           |
| `release:preflight:built`     | Final preflight on built artifacts                                                                            |
| `test:release-orchestration`  | Policy tests for the exact-SHA release orchestrator                                                           |
| `test:workflow-trust`         | Workflow checkout/concurrency/trust contract tests                                                            |

Version bump rule: one bump per substantive release batch at a milestone boundary. It is computed by `release:plan`; the worker does not invent `v0.12.0` or any other number.

---

**Good luck. The loop is deterministic: verify the real repository state, respect the ownership and release contracts, push atomic Conventional Commit batches to `dev`, promote only through `main`, and repeat.** 🚀
