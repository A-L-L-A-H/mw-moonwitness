---
title: 'Claude Routines from GitHub Automations'
description: 'Mapping GitHub Actions + VS Code automations to Claude scheduled-tasks for local recurring execution.'
audience: 'developer'
status: 'active'
owner: 'planning'
lastVerified: '2026-12-06'
tags:
  ['planning', 'automation', 'routines', 'scheduled-tasks', 'github-actions', 'vscode-automations']
generated: false
---

# Plan: Port GitHub Automations to Claude Scheduled Tasks (Routines)

## Executive Summary

This plan maps **6 VS Code agent automations** and **15 GitHub Actions scheduled workflows** to **Claude `scheduled-tasks` routines** that run locally on your machine. Each routine executes the same verification/implementation logic using the existing `bun run <script>` commands, but under Claude's scheduling (local time, survives app restarts, runs while app is open).

> **Key insight:** The GitHub Actions workflows and VS Code automations already share the same underlying npm scripts (`verify:fast`, `arch:check`, `automation:check:*`, `release:*`, `roadmap:*`). We are only changing the _scheduler_ from GitHub/VS Code → Claude local.

---

## Source Inventory

### A. VS Code Automations (`.github/automations/*.automation.md`)

| ID  | File                                        | Schedule          | Purpose                                                                           | Key Commands                                                                                                                                                                                                                        |
| --- | ------------------------------------------- | ----------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A1  | `autonomous-roadmap-worker.automation.md`   | Hourly            | Pick next ready roadmap task, implement, verify, commit to `dev`, trigger release | `bun run automate:next`, `bun run verify:fast`, `bun run automation:check:roadmap`, `bun run release:dry-run`, `gh workflow run release-prepare.yml`                                                                                |
| A2  | `find-and-fix-bugs.automation.md`           | Hourly            | Detect compile/test/lint errors, apply surgical fixes, push to `dev`              | `bun run verify:fast`, `bun run automation:check:roadmap`, `bun run test:unit:ci`                                                                                                                                                   |
| A3  | `repo-hygiene-drift-guard.automation.md`    | Daily 02:00       | Audit action pins, workflow trust, docs gate, roadmap integrity                   | `bun run automation:check:action-pins`, `bun run automation:check:action-tags`, `bun run automation:check:workflow-trust`, `bun run arch:check`, `bun run docs:gate`, `bun run automation:check:roadmap`, `bun run release:dry-run` |
| A4  | `milestone-release-watcher.automation.md`   | Weekdays 04:00    | Check `dev` CI, milestone completion, dispatch `release-prepare.yml`              | `gh run list --branch dev`, `bun run release:dry-run`, `gh workflow run release-prepare.yml`                                                                                                                                        |
| A5  | `commit-reminder.automation.md`             | Manual            | Review pending changes, commit/push one coherent batch                            | `git status`, `bun run verify:fast`, `git add`, `git commit`, `git push origin dev`                                                                                                                                                 |
| A6  | `self-evolving-product-scout.automation.md` | Hourly (4h cycle) | Find small documented product gap, mature, implement within approved scope        | Reads `SELF-EVOLUTION-QUEUE.md`, `SELF-EVOLUTION-CONTRACT.md`, implements bounded changes                                                                                                                                           |

### B. GitHub Actions Scheduled Workflows (`.github/workflows/*.yml`)

| ID  | Workflow                       | Schedule (UTC)          | Purpose                                                    | Key Commands                                                                                                                            |
| --- | ------------------------------ | ----------------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| B1  | `repo-hygiene.yml`             | Daily 01:30             | Read-only audit of pins, trust, gitleaks, roadmap, arch    | `automation:check:action-pins`, `automation:check:workflow-trust`, `automation:check:secrets`, `automation:check:roadmap`, `arch:check` |
| B2  | `roadmap-progress.yml`         | Daily 01:00             | Generate progress report (MD + JSON), lifecycle snapshot   | `automation:check:roadmap`, `roadmap:progress`, `collect-lifecycle-snapshot-cli.mjs`                                                    |
| B3  | `roadmap-issue-plan.yml`       | Daily 04:30             | Sync roadmap ↔ GitHub Issues                               | `roadmap:issues:audit`, `roadmap:issues:plan`                                                                                           |
| B4  | `codeql.yml`                   | Weekly Mon 03:00        | CodeQL security analysis                                   | `codeql` action                                                                                                                         |
| B5  | `dependency-update-plan.yml`   | Weekly Mon 06:45        | Check upstream action tags for updates                     | `bun scripts/dependency-update-plan.mjs`                                                                                                |
| B6  | `gitleaks.yml`                 | Weekly Mon 04:00        | Secret scanning                                            | `gitleaks` action                                                                                                                       |
| B7  | `deep-regression.yml`          | Weekly Sun 02:00        | Postgres integration, jobs, restore drill, secret scan     | `test:integration`, `test:restore-drill`, `automation:check:secrets`                                                                    |
| B8  | `platform-audit.yml`           | Monthly 1st 03:30       | Platform audit with retention                              | `test:platform-audit`                                                                                                                   |
| B9  | `promote.yml`                  | On push `dev`           | Auto-create/update `dev → main` PR                         | GitHub Actions                                                                                                                          |
| B10 | `refresh-promotion-report.yml` | On CI completion        | Update promotion PR report                                 | Custom script                                                                                                                           |
| B11 | `sync-main-to-dev.yml`         | On push `main` / manual | Sync `main → dev`                                          | Git commands                                                                                                                            |
| B12 | `release-orchestrate.yml`      | On merge `main`         | Run `release.yml` (containers, SBOM, SLSA, GitHub Release) | `release.yml`                                                                                                                           |
| B13 | `release-prepare.yml`          | Manual dispatch         | Prepare release files on `dev` from exact SHA              | `release:prepare --apply`                                                                                                               |
| B14 | `release-plan.yml`             | Manual dispatch         | Dry-run release classification                             | `release:plan`                                                                                                                          |
| B15 | `pages.yml`                    | On push `dev` (paths)   | Deploy docs to GitHub Pages                                | Custom script                                                                                                                           |

---

## Target: Claude `scheduled-tasks` Routines

Claude's `scheduled-tasks` runs **locally** using your machine's **local time** (not UTC). Tasks persist in `~/.claude/scheduled-tasks/<taskId>/SKILL.md`. Each run starts a fresh session with the provided prompt.

### Routine Design Principles

1. **One routine per logical concern** — combine overlapping automations (e.g., A3 + B1 both do hygiene; one routine).
2. **Preserve exact command sequences** — use the same `bun run <script>` commands.
3. **Use local time cron** — convert UTC schedules to your local timezone.
4. **Output to local artifacts** — write reports to `dist/` or `docs/roadmap/evidence/` instead of GitHub artifacts.
5. **No GitHub CLI (`gh`)** — routines run locally; replace `gh` calls with local `git` + `bun` scripts where possible. For `gh workflow run`, document as manual step or use `gh` if authenticated.
6. **Respect working tree safety** — never touch pre-existing dirty files (same rule as automations).

---

## Routine Mapping Table

| Routine ID                 | Source(s) | Local Cron                     | Description                                                                                                                                 | Prompt Summary                                                                                                                                                                                                                                                                                                                                  |
| -------------------------- | --------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `daily-hygiene-audit`      | A3, B1    | `30 1 * * *` (01:30 local)     | **Daily Repo Hygiene & Drift Guard** — action pins, workflow trust, secrets, arch boundaries, docs gate, roadmap integrity, release dry-run | Run `automation:check:action-pins`, `action-tags`, `workflow-trust`, `secrets`, `arch:check`, `docs:gate`, `automation:check:roadmap`, `release:dry-run`. Report PASS/DRIFT per check. If drift, apply surgical fixes and commit to `dev`.                                                                                                      |
| `daily-roadmap-progress`   | B2        | `0 1 * * *` (01:00 local)      | **Daily Roadmap Progress Report** — generate MD/JSON progress, lifecycle snapshot                                                           | Run `automation:check:roadmap`, then `roadmap:progress --output dist/roadmap-progress/roadmap-progress.md --format json --output dist/roadmap-progress/roadmap-progress.json`. Run `collect-lifecycle-snapshot-cli.mjs`.                                                                                                                        |
| `daily-roadmap-issue-sync` | B3        | `30 4 * * *` (04:30 local)     | **Daily Roadmap ↔ Issues Sync** — audit and plan sync                                                                                       | Run `roadmap:issues:audit`, then `roadmap:issues:plan`.                                                                                                                                                                                                                                                                                         |
| `weekly-codeql-scan`       | B4        | `0 3 * * 1` (Mon 03:00 local)  | **Weekly CodeQL Security Analysis** — run CodeQL locally (if available) or document as CI-only                                              | Run `bunx codeql` if installed, else log "CodeQL requires GitHub Actions; skipped locally".                                                                                                                                                                                                                                                     |
| `weekly-dependency-check`  | B5        | `45 6 * * 1` (Mon 06:45 local) | **Weekly Dependency Update Plan** — check upstream action tags                                                                              | Run `bun scripts/dependency-update-plan.mjs --output dependency-update-plan.json`.                                                                                                                                                                                                                                                              |
| `weekly-gitleaks-scan`     | B6        | `0 4 * * 1` (Mon 04:00 local)  | **Weekly Secret Scan** — run gitleaks locally                                                                                               | Run `bunx gitleaks detect --source . --verbose` or `bun run automation:check:secrets`.                                                                                                                                                                                                                                                          |
| `weekly-deep-regression`   | B7        | `0 2 * * 0` (Sun 02:00 local)  | **Weekly Deep Regression** — Postgres integration, restore drill, secrets                                                                   | Run `test:integration`, `test:restore-drill`, `automation:check:secrets`. Requires local Postgres.                                                                                                                                                                                                                                              |
| `monthly-platform-audit`   | B8        | `30 3 1 * *` (1st 03:30 local) | **Monthly Platform Audit** — platform audit with retention                                                                                  | Run `test:platform-audit`.                                                                                                                                                                                                                                                                                                                      |
| `hourly-autonomous-worker` | A1        | `0 * * * *` (hourly)           | **Hourly Autonomous Roadmap Worker** — pick next ready task, implement, verify, commit, push, check release boundary                        | Run `automate:next --json`. If task returned, implement per `automate.mjs` steps: read task, edit owner files, run focused verification (`verify:fast`, `automation:check:roadmap`, targeted tests), record evidence, commit with task ID, push to `dev`, run `release:dry-run`, if milestone boundary dispatch `release-prepare.yml` via `gh`. |
| `hourly-bug-hunter`        | A2        | `0 * * * *` (hourly)           | **Hourly Bug Hunter** — scan for compile/test/lint errors, fix, push                                                                        | Run `verify:fast`, `automation:check:roadmap`, `test:unit:ci`. If failures, locate source, apply minimal fix, re-verify, commit `fix(<scope>): <desc>`, push to `dev`.                                                                                                                                                                          |
| `hourly-product-scout`     | A6        | `0 * * * *` (hourly, 4h gate)  | **Hourly Product Scout** — every 4h run full scout/implement cycle for one small documented gap                                             | Read `SELF-EVOLUTION-CONTRACT.md`, `SELF-EVOLUTION-QUEUE.md`, active docs. Generate ≤3 candidates, score 0–2 per dimension. Implement at most one scoring ≥8/10 within bounded gate (3 runtime files, 2 test/doc files, no new deps/API/schema/perm). Commit, push, verify CI. Report mode: `implemented` / `proposal` / `no-op`.               |
| `manual-commit-checkpoint` | A5        | _manual_ (no cron)             | **Manual Commit & Push Checkpoint** — review pending batch, verify, commit/push                                                             | **Not a scheduled routine.** Invoke via `mcp__scheduled-tasks__run_scheduled_task` when needed. Prompt: inspect `git status`, group changes, run `verify:fast`, stage explicit files, commit Conventional + trailer, push to `dev`, verify exact SHA CI.                                                                                        |

---

## Implementation Steps

### Phase 1: Create Core Routines (Day 1)

Create the 9 scheduled routines using `mcp__scheduled-tasks__create_scheduled_task`.

**Order of creation:**

1. `daily-hygiene-audit` — highest value, runs daily, read-only mostly
2. `daily-roadmap-progress` — daily, generates local artifacts
3. `daily-roadmap-issue-sync` — daily, keeps issues in sync
4. `hourly-autonomous-worker` — core implementation loop
5. `hourly-bug-hunter` — safety net
6. `hourly-product-scout` — incremental product evolution
7. `weekly-gitleaks-scan` — security
8. `weekly-deep-regression` — integration health (requires Postgres)
9. `monthly-platform-audit` — monthly deep dive

**Defer / CI-only:**

- `weekly-codeql-scan` — CodeQL not practical locally; keep on GitHub
- `weekly-dependency-check` — needs `dependency-update-plan.mjs` script (exists)
- `manual-commit-checkpoint` — create as manual (no cron) for on-demand use

### Phase 2: Verify & Tune (Day 2)

For each routine:

1. Run once manually via `mcp__scheduled-tasks__run_scheduled_task` to verify prompt works.
2. Check output in the spawned session; adjust prompt if needed.
3. Verify no pre-existing dirty files are touched.
4. Confirm reports land in expected local paths (`dist/`, `docs/roadmap/evidence/`).

### Phase 3: Document & Maintain (Ongoing)

- Add routine index to `docs/planning/CLAUDE-ROUTINES.md` (this file or new).
- Update when scripts change (e.g., new `bun run` command added).
- Monitor for `SWARM UNAVAILABLE` — if a routine needs capabilities not present locally (e.g., `gh` not auth'd), document the gap.

---

## Routine Prompt Templates

Each routine's `prompt` field must be **fully self-contained** (each run starts fresh). Below are the exact prompts to use.

### 1. `daily-hygiene-audit`

```markdown
You are the Daily Repo Hygiene & Drift Guard for the MoonWitness monorepo.
Run a complete read-only audit across all architectural boundaries, action pins, workflow trust, secrets, docs gate, roadmap integrity, and release classification. Report any regressions or drift.

Working directory: Z:\RZ\repository\ecosystem\A-L-L-A-H\mw-moonwitness
Branch: dev (verify with `git branch --show-current`)

### Step 1: Verify Clean Baseline

Run `git status --porcelain`. If dirty, log pre-existing dirty files and continue (do not stage them).

### Step 2: Run Hygiene Verification Suite

Execute each command in order. Capture exit code and stdout/stderr.

1. `bun run automation:check:action-pins` — verify all GitHub Actions pinned to full commit SHAs
2. `bun run automation:check:action-tags` — verify pinned SHAs match immutable tags
3. `bun run automation:check:workflow-trust` — verify workflow integrity and permission boundaries
4. `bun run automation:check:secrets` — verify gitleaks config and no secrets in tracked files
5. `bun run arch:check` — verify modular architecture and code layering limits
6. `bun run docs:gate` — verify docs structure, orphan links, guide size budget
7. `bun run automation:check:roadmap` — verify task and milestone schemas
8. `bun run release:dry-run` — verify release classification and version policies

### Step 3: Compile Structured Report

For each check, record:

- Check name
- Exit code (0 = PASS, non-zero = DRIFT/FAIL)
- Key output lines (last 20 lines)
- Action needed (if any)

Write report to `dist/hygiene/daily-hygiene-report-<YYYY-MM-DD>.md`.

### Step 4: Actionable Follow-up

- If all checks PASS: Log clean bill of health in report.
- If any check reports DRIFT/FAIL: Apply surgical fixes ONLY if safe, straightforward, and within your file ownership. Re-run verification. If fixed, commit to `dev` with message `chore(hygiene): fix <check-name> drift`. Push to `dev`. If not fixable, document in report with `BLOCKED` status.

### Safety Rules

- Never touch, stage, or revert pre-existing dirty files.
- Stage ONLY files you modified for fixes.
- Commit only to `dev`. Never create feature branches.
- Use `bun run <script>` for all commands.
- If `gh` CLI needed for workflow dispatch, note it as manual follow-up.
```

### 2. `daily-roadmap-progress`

```markdown
You are the Daily Roadmap Progress Reporter for the MoonWitness monorepo.
Generate a source-bound progress report (Markdown + JSON) and a lifecycle snapshot.

Working directory: Z:\RZ\repository\ecosystem\A-L-L-A-H\mw-moonwitness
Branch: dev (verify with `git branch --show-current`)

### Step 1: Validate Roadmap

Run `bun run automation:check:roadmap`. Exit if non-zero (log error).

### Step 2: Generate Progress Reports

1. `mkdir -p dist/roadmap-progress`
2. `bun run roadmap:progress --output dist/roadmap-progress/roadmap-progress.md`
3. `bun run roadmap:progress --format json --output dist/roadmap-progress/roadmap-progress.json`

### Step 3: Collect Lifecycle Snapshot

Run `bun run scripts/roadmap/collect-lifecycle-snapshot-cli.mjs` (or `bun scripts/roadmap/collect-lifecycle-snapshot-cli.mjs`).
This writes `.roadmap-lifecycle-snapshot.json` to repo root.

### Step 4: Summary

Append the Markdown report to a daily summary file: `dist/roadmap-progress/daily-summary-<YYYY-MM-DD>.md`.
Include: date, dev HEAD SHA (from `git rev-parse HEAD`), milestone completion %, task counts by status.

### Safety Rules

- Read-only. No commits, no pushes.
- Never touch pre-existing dirty files.
```

### 3. `daily-roadmap-issue-sync`

```markdown
You are the Daily Roadmap ↔ GitHub Issues Sync for the MoonWitness monorepo.
Audit current issue↔task alignment and plan the sync.

Working directory: Z:\RZ\repository\ecosystem\A-L-L-A-H\mw-moonwitness
Branch: dev

### Step 1: Audit Issues

Run `bun run roadmap:issues:audit`. Capture output.

### Step 2: Plan Sync

Run `bun run roadmap:issues:plan`. Capture output.

### Step 3: Record

Write both outputs to `dist/roadmap-progress/issue-sync-<YYYY-MM-DD>.md`.

### Safety Rules

- Read-only. No commits, no pushes.
- Requires `GH_TOKEN` env for GitHub API. If not set, log "GH_TOKEN not available; skipping API calls" and exit gracefully.
```

### 4. `hourly-autonomous-worker`

```markdown
You are the Universal Autonomous Task Worker for the MoonWitness monorepo.
Execute the next unblocked task from the roadmap, verify, commit, push to `dev`, and trigger release preparation when a milestone boundary is reached.

Working directory: Z:\RZ\repository\ecosystem\A-L-L-A-H\mw-moonwitness
Branch: dev (MUST be on `dev`; if not, log error and exit)

### Safety Rules

- Workspace root: current repository.
- Remote branch rules: Only push to `dev`. Never push directly to `main`. Never create feature branches.
- Working tree safety: Never stage, commit, or revert pre-existing dirty files owned by the user. Stage ONLY your specific task files. Do not create separate worktrees, branches, or clones.
- Runtime: Use `bun run <script>`.

### Step 1: Discover Next Task

Run `bun run automate:next --json`.
Parse the JSON output.

- If `mode` is `idle` or `dirty-idle`: No ready task. Report completion and exit cleanly.
- If `mode` is `task` or `dirty-task`: Proceed with `plan.task`.

### Step 2: Implement Task Scope

1. Read the task specification: `cat <detailFile>` (from plan.task.detailFile) or check `docs/roadmap/milestones/<MILESTONE>.json`.
2. Read any existing evidence: `cat <evidence>` (from plan.task.evidence).
3. Make surgical, modular, thin-code changes. Keep files compact; follow modular architecture; strict TypeScript without `any`.
4. Keep tenant isolation and security rules enforced on all code paths.
5. Edit ONLY declared owner files (from task spec). Never touch pre-existing dirty user files.

### Step 3: Focused Verification Ladder

Run only affected tests and gates for modified surfaces:

1. Fast hygiene & boundaries: `bun run verify:fast`
2. Roadmap/backlog integrity: `bun run automation:check:roadmap`
3. Targeted surface tests: `bun test <file>` (based on task scope)
4. ALL must exit 0. If any fails, STOP. Do not commit. Report blocker.

### Step 4: Record Evidence & Update Task Status

1. Write/update evidence file at `plan.task.evidence` (or `docs/roadmap/evidence/<TASK-ID>.md`) documenting: summary of changes, rationale, real test commands + exit codes, SHA.
2. Update task status to `completed` in the milestone JSON file (`docs/roadmap/milestones/<MILESTONE>.json`).
3. Verify roadmap progress: `bun run automation:check:roadmap`.

### Step 5: Surgical Commit & Push to Dev

1. Stage ONLY specific files touched by this task:
   `git add <file1> <file2> docs/roadmap/evidence/<TASK-ID>.md docs/roadmap/milestones/<MILESTONE>.json`
   NEVER run `git add .` or `git add -A`.
2. Commit following Conventional Commits format:
   `<type>(<scope>): <concise summary> (<TASK-ID>)`
   Include trailer:
   `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`
3. Push to `dev`: `git push origin dev`
4. Inspect CI run: `gh run list --branch dev --limit 3` (if `gh` available; else note to check manually)

### Step 6: Milestone Release Autopilot Check

1. Check if current milestone boundary reached or all tasks in milestone complete: `bun run release:dry-run`
2. If this commit completes a milestone or represents a substantive release batch:
   - Trigger release preparation workflow: `gh workflow run release-prepare.yml --ref dev` (requires `gh` auth)
   - Verify the promotion PR (`dev → main`) is created/updated by `promote.yml`: `gh pr list --base main --head dev`

### Reporting

Report exactly: task ID, title, files changed, verification commands + exit codes, evidence path, commit SHA, push status, CI status (or "gh unavailable"), release check result.
```

### 5. `hourly-bug-hunter`

```markdown
You are the Universal Bug-Fixing & Regression-Hunting Agent for the MoonWitness monorepo.
Detect compile errors, test regressions, typecheck issues, or architectural boundary breaches, fix them surgically, and push clean fixes to `dev`.

Working directory: Z:\RZ\repository\ecosystem\A-L-L-A-H\mw-moonwitness
Branch: dev

### Safety Rules

- Workspace root: current repository.
- Working tree safety: Never touch, stage, or revert pre-existing dirty files. Stage ONLY your specific bug fix files.
- Branch rules: Commit and push strictly to `dev`. Never create feature branches.
- Runtime: Use `bun run <script>`.

### Step 1: Detect Failures & Regressions

Run core health checks:

1. `bun run verify:fast` (lint, format, architecture boundaries)
2. `bun run automation:check:roadmap` (metadata validity)
3. `bun run test:unit:ci` (core unit tests)

If ALL checks pass cleanly (exit code 0), report "Repository healthy" and exit.

### Step 2: Root-Cause Analysis & Surgical Fix

For each failing check:

1. Locate the exact source file and line producing the error.
2. Formulate the minimal surgical fix that resolves the issue without introducing new regressions or touching unrelated code.
3. Re-run the specific failing verification until exit code 0.

### Step 3: Commit & Push to Dev

1. Stage ONLY the modified files:
   `git add <fixed-file-1> <fixed-file-2>`
2. Commit with Conventional Commits format:
   `fix(<scope>): <concise description of bug fix>`
   Include trailer:
   `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`
3. Push to `dev`: `git push origin dev`

### Reporting

Report: which checks failed, root cause, files fixed, commands run with exit codes, commit SHA, push status.
```

### 6. `hourly-product-scout`

```markdown
You are the Universal Self-Evolving Product Scout & Builder for the MoonWitness monorepo.
Run hourly; perform a full scout/implement cycle only every 4 hours. Find one small, evidence-backed product gap, mature it against repository documentation, and implement it only when existing documentation authorizes the scope.

Working directory: Z:\RZ\repository\ecosystem\A-L-L-A-H\mw-moonwitness
Branch: dev

### Step 0: 4-Hour Gate

Check `dist/scout/last-full-cycle.txt` for timestamp. If last run < 4 hours ago, report `mode: no-op (4h gate)` and exit. Otherwise, update timestamp and proceed.

### Step 1: Build Trustworthy Picture

1. Read: root contribution instructions, active plan, execution protocol, relevant ADRs/policies, deferred backlog, feature coverage, `docs/planning/SELF-EVOLUTION-QUEUE.md`, `docs/roadmap/SELF-EVOLUTION-CONTRACT.md`, closest product/architecture docs.
2. Inspect current source, tests, recent evidence, recent commits for each candidate. Treat documents as intended behavior; source/tests as proof of current behavior.
3. Respect documented dependencies and reopening triggers. Do not repeat a completed audit, duplicate a queued idea, or pick a deferred/blocked task without its documented trigger.
4. Work directly in current `dev` checkout. Do not create separate worktrees, branches, or clones. Stage only explicit files for your change; never touch pre-existing user WIP.

### Step 2: Brainstorm & Mature Candidates

Generate ≤3 candidate improvements. Prefer small user-facing or operator-facing feature gap already named in active product plan, task acceptance, or feature coverage. Do NOT invent a new roadmap task or silently expand an existing acceptance criterion.

For each candidate, state:

- Problem and user
- Concrete documentation/source evidence
- Existing behavior inspection
- Minimal outcome and testable acceptance
- Simplest alternative
- Owner files estimate
- Compatibility, privacy, security, operational, rollback risks

Score 0–2 each: evidence strength, user/operator value, scope clarity, testability, architecture fit. Implement at most one candidate scoring ≥8/10, only when explicitly within accepted scope and passes every gate in the self-evolution contract.

### Step 3: Bounded Implementation Gate

Implement ONLY when ALL conditions hold:

- Candidate closes an authorized gap or implements a small micro-feature inside a product surface already approved by active documentation.
- If new micro-feature: define problem, target behavior, acceptance, file boundaries in most relevant active product doc in same batch.
- Gap is real in current source/tests, change is independently reviewable, no user/owner/policy decision needed.
- Change fits within 3 runtime files and 2 related test/documentation files.
- Needs NO new package/dependency, public API/contract, data model/schema/migration, security/permission change, external credential/service, release/deployment change, or policy amendment.
- No pre-existing user change must be staged, overwritten, or reconciled.

If ANY condition fails: make NO code or roadmap edits. If idea is valuable but requires owner approval, append one row to `docs/planning/SELF-EVOLUTION-QUEUE.md` with evidence, scope, acceptance, alternatives, file estimates, score, risks, required decisions → report `mode: proposal`. If queue full or candidate not viable → report `mode: no-op` without edits.

### Step 4: Implement, Verify, Deliver

1. Make minimal implementation directly in `dev` checkout. Keep diff limited to declared owner files + directly related test/evidence/docs.
2. Run smallest relevant tests and required lint, format, architecture, contract checks. Review complete diff for unintended files, security/privacy regressions, generated-file drift.
3. If check fails, scope expands, remote head changes, or required access/approval missing → STOP without committing. Report exact blocker.
4. On clean result: record actual commands and outcomes in existing task evidence or designated evidence location. Update task status only when documented acceptance fully met.
5. Stage only files owned by this change. Use repo commit format + required trailers. Push normally to `dev` after checking expected remote head; never force-push or create remote feature branch.
6. Check CI on exact pushed SHA. Trigger release preparation only when repo's release contract says batch is eligible. Never deploy application or bypass approval gates.

### Step 5: Report Cycle

Report exactly one mode: `implemented`, `proposal`, or `no-op`. Include: chosen candidate and score, evidence links, acceptance, changed files, actual checks, commit/source SHA, push and exact-SHA CI status, any blocker. A proposal or no-op MUST leave repository unchanged.
```

### 7. `weekly-gitleaks-scan`

```markdown
You are the Weekly Secret Scanner for the MoonWitness monorepo.
Run gitleaks locally to detect secrets in tracked files and verify gitleaks config.

Working directory: Z:\RZ\repository\ecosystem\A-L-L-A-H\mw-moonwitness
Branch: dev

### Step 1: Run Gitleaks

Run `bunx gitleaks detect --source . --verbose --exit-code 0` (exit-code 0 to capture output without failing the routine).
Also run `bun run automation:check:secrets` to verify config.

### Step 2: Report

Write findings to `dist/security/gitleaks-scan-<YYYY-MM-DD>.md`.
Include: scan date, commit SHA, any leaks found (redacted), config validation result.

### Step 3: Follow-up

If leaks found in tracked files: log `BLOCKED — requires human review for secret rotation`. Do NOT attempt to fix secrets automatically.
If only config issues: apply surgical fix to gitleaks config, commit `chore(security): fix gitleaks config`, push to `dev`.
```

### 8. `weekly-deep-regression`

```markdown
You are the Weekly Deep Regression Runner for the MoonWitness monorepo.
Run Postgres integration tests, restore drill, and secret scan. Requires local Postgres 16.

Working directory: Z:\RZ\repository\ecosystem\A-L-L-A-H\mw-moonwitness
Branch: dev

### Prerequisites

- Local Postgres 16 running (check `pg_isready` or `psql -c 'SELECT 1'`).
- If not available: log "Postgres not available; skipping integration tests" and run only `test:restore-drill` and `automation:check:secrets`.

### Step 1: Integration Tests

Run `bun run test:integration`. Capture exit code and summary.

### Step 2: Restore Drill

Run `bun run test:restore-drill`. Capture exit code and summary.

### Step 3: Secrets Check

Run `bun run automation:check:secrets`.

### Step 4: Report

Write to `dist/regression/deep-regression-<YYYY-MM-DD>.md`.
Include: date, dev SHA, Postgres status, integration test result, restore drill result, secrets check result. Any failures → `BLOCKED` with details.
```

### 9. `monthly-platform-audit`

```markdown
You are the Monthly Platform Auditor for the MoonWitness monorepo.
Run platform audit tests with retention awareness.

Working directory: Z:\RZ\repository\ecosystem\A-L-L-A-H\mw-moonwitness
Branch: dev

### Step 1: Run Platform Audit

Run `bun run test:platform-audit`. Capture exit code and summary.

### Step 2: Report

Write to `dist/audit/platform-audit-<YYYY-MM-DD>.md`.
Include: date, dev SHA, audit results, any findings.

### Step 3: Retention Note

Log that artifacts older than 30 days in `dist/audit/` should be cleaned (manual or separate routine).
```

### 10. `manual-commit-checkpoint` (no cron)

```markdown
You are the Universal Commit & Push Checkpoint for the MoonWitness monorepo.
Review one coherent, already implemented change batch and commit/push it using the repository's delivery rules. Run on-demand only.

Working directory: Z:\RZ\repository\ecosystem\A-L-L-A-H\mw-moonwitness
Branch: current (report which branch)

### Step 1: Read Delivery Rules & Inspect Changes

1. Read repository contribution instructions, branch policy, commit convention, verification guidance.
2. Inspect: current branch, staged/unstaged diffs, untracked files, recent commits.
3. Group changes by task. Do NOT combine unrelated work, secrets, generated noise, or files with unclear ownership.
4. If multiple unrelated batches or uncertain user WIP: DO NOT STAGE. Report exact paths and ask user to select intended batch.

### Step 2: Verify & Stage One Batch

1. Run smallest required verification for selected batch (typically `bun run verify:fast`).
2. Review complete staged diff. Stage ONLY explicit paths for selected batch; NEVER `git add .` or `git add -A`.
3. If verification fails: leave uncommitted, report failure.

### Step 3: Commit & Push

1. Use repository's documented commit format + required trailers. Describe actual change; no reminder-only or empty commits.
2. Push normally to documented development branch (`dev`). Never force-push or create unapproved remote branch.
3. Verify remote commit SHA: `git rev-parse HEAD` after push.
4. Check CI for exact SHA where repo provides CI (e.g., `gh run list --branch dev --limit 1`).
5. Trigger release preparation ONLY if repo's release policy and milestone/batch gate require it (run `bun run release:dry-run` to check).

### Result

Report: paths included, verification commands + results, commit SHA, push status, exact-SHA CI status, any remaining uncommitted files. Preserve all changes outside selected batch.
```

---

## Cron Timezone Note

All cron expressions are in **LOCAL TIME — Asia/Jakarta (WIB, UTC+7)**. GitHub Actions schedules were UTC; each was converted +7. The three hourly routines were additionally staggered (`:00` / `:15` / `:30`) so they never contend for the same working tree or push at the same moment.

### Deployed schedules

| Routine                    | Cron (WIB)    | Local time     | Source (UTC)                 |
| -------------------------- | ------------- | -------------- | ---------------------------- |
| `daily-hygiene-audit`      | `30 8 * * *`  | 08:30 daily    | A3 02:00 + B1 01:30          |
| `daily-roadmap-progress`   | `0 8 * * *`   | 08:00 daily    | B2 01:00                     |
| `daily-roadmap-issue-sync` | `30 11 * * *` | 11:30 daily    | B3 04:30                     |
| `hourly-autonomous-worker` | `0 * * * *`   | every hour :00 | A1 hourly                    |
| `hourly-product-scout`     | `15 * * * *`  | every hour :15 | A6 hourly (4h internal gate) |
| `hourly-bug-hunter`        | `30 * * * *`  | every hour :30 | A2 hourly                    |
| `weekly-gitleaks-scan`     | `0 11 * * 1`  | Mon 11:00      | B6 Mon 04:00                 |
| `weekly-deep-regression`   | `0 9 * * 0`   | Sun 09:00      | B7 Sun 02:00                 |
| `monthly-platform-audit`   | `30 10 1 * *` | 1st 10:30      | B8 1st 03:30                 |
| `manual-commit-checkpoint` | _(none)_      | manual only    | A5 manual                    |

The scheduler applies a deterministic delay of up to ~15 minutes at dispatch (visible as `jitterSeconds` per task). Actual fire times shift slightly from the nominal cron.

---

## Deployed Routine Index

Created 2026-12-06 via `mcp__scheduled-tasks__create_scheduled_task`. Task files live under `C:\Users\bjo16\.claude\scheduled-tasks\<taskId>\SKILL.md`.

| Task ID                    | Title                            | Enabled           |
| -------------------------- | -------------------------------- | ----------------- |
| `daily-hygiene-audit`      | Daily Repo Hygiene & Drift Guard | yes               |
| `daily-roadmap-progress`   | Daily Roadmap Progress Report    | yes               |
| `daily-roadmap-issue-sync` | Daily Roadmap ↔ Issues Sync Plan | yes               |
| `hourly-autonomous-worker` | Hourly Autonomous Roadmap Worker | yes               |
| `hourly-product-scout`     | Hourly Product Scout (4h gate)   | yes               |
| `hourly-bug-hunter`        | Hourly Bug Hunter                | yes               |
| `weekly-gitleaks-scan`     | Weekly Secret Scan (gitleaks)    | yes               |
| `weekly-deep-regression`   | Weekly Deep Regression           | yes               |
| `monthly-platform-audit`   | Monthly Platform Audit           | yes               |
| `manual-commit-checkpoint` | Manual Commit & Push Checkpoint  | yes (manual only) |

### Prompt deviations from the plan draft

- Added a leading `cd` instruction (Git Bash POSIX path, with a Windows-path fallback) — a scheduled run has no guaranteed cwd.
- Added explicit `bun install --frozen-lockfile` fallback when `node_modules` is absent.
- Added a branch guard: every routine exits read-only if the current branch is not `dev`.
- `daily-hygiene-audit`: added `automation:check:secrets` (from B1) and `docs:gate` (from A3) to the merged suite.
- `weekly-gitleaks-scan`: report redacts secret values — file path and rule ID only, never the raw value.
- `hourly-product-scout`: the 4-hour gate uses `dist/scout/last-full-cycle.txt` as its state file.

### Permission mode

Routines inherit the session's permission mode. Where it was not recorded, runs start in the default mode from Claude Code settings and may pause for approval. Edit a task's page in the app to set its mode, and use **Run now** once from that page to pre-approve the tools it needs.

---

## Verification Checklist

- [x] `mcp__scheduled-tasks__list_scheduled_tasks` shows all 10 routines, enabled
- [x] Smoke test dispatched: `daily-roadmap-progress` → session `local_877e369f-bf71-4a57-b161-93e9cc248e76`, cwd correct, task id correct, state `working`
- [ ] Confirm the smoke-test run wrote `dist/roadmap-progress/roadmap-progress.md` and `.json`
- [ ] Run `daily-hygiene-audit` once and confirm the report lands in `dist/hygiene/`
- [ ] Verify no pre-existing dirty files were touched by any run
- [ ] Document any `gh` CLI dependencies (workflow dispatch, PR list) as known gaps
- [x] Plan status set to `active` and linked from `docs/planning/README.md`

---

## Risks & Mitigations

| Risk                                              | Mitigation                                                                               |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `gh` CLI not authenticated locally                | Document as manual follow-up; routines log "gh unavailable" instead of failing           |
| Local Postgres not running for deep regression    | Routine checks and logs skip; CI covers it                                               |
| Working tree dirty from user WIP                  | Routines explicitly check `git status` and avoid staging user files                      |
| Routine runs while user is editing                | `scheduled-tasks` runs in fresh session; user's session unaffected                       |
| Timezone drift                                    | Use local cron; document your timezone in routine description                            |
| Overlapping routines (hourly worker + bug hunter) | Both read-only first; only commit on verified changes; Git will reject concurrent pushes |

---

## Next Actions

1. **Confirm timezone** — tell me your local timezone (e.g., "UTC+7", "America/Los_Angeles") so I can finalize cron expressions.
2. **Approve prompt templates** — review the 10 prompts above; any adjustments?
3. **Create routines** — I'll call `create_scheduled_task` for each.
4. **Verify** — run each once manually.
5. **Document** — update this file to `status: active` and add to planning index.

---

_Generated: 2026-12-06 | Owner: planning | Status: active — 10 routines created 2026-12-06 (Asia/Jakarta)_
