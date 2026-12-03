---
title: "Roadmap issue sync audit and recovery"
description: "Read-only audit of GitHub issue drift vs task index, bounded manual recovery via CLI, safety rules, and recurring audit contract."
audience: "operator"
status: "active"
owner: "operations"
lastVerified: "2026-12-03"
tags: ["roadmap", "issue-sync", "audit", "recovery", "cli", "drift"]
generated: false
---

# Roadmap issue sync audit and recovery

This runbook covers the read-only roadmap issue drift audit and bounded manual recovery using the local CLI scripts in `scripts/roadmap/`. The Git source on `dev` remains authoritative for Task ID, scope, dependencies, acceptance, and evidence. A GitHub issue is a projection plus maintainer-owned discussion. The audit never deletes issues, closes/reopens them, or rewrites maintainer notes.

**Current reality (2026-12-02):** the hosted `Roadmap issue sync` workflows (including `roadmap-issue-plan.yml`) were deleted in commit `9e68b9dc` as part of disabling hosted automation. All audit, plan, and apply operations are therefore local CLI commands. Do not re-enable or recreate hosted workflows without explicit owner authorization. Helper scripts that reference the old workflow dispatch path (`resume-stale-issue-sync.mjs`, `issue-sync-continuation.mjs`) still exist in the repository but their dispatch target is gone; their revalidation logic is exercised by tests, and their dispatch path is **NOT APPLICABLE** until a hosted workflow is intentionally restored. Recovery below is manual and local.

## Run a read-only audit

The auditor is `scripts/roadmap/audit-issues.mjs`. It reads the public (or token-scoped) issue inventory anonymously, compares it against the task index at the exact current source SHA, and prints counts only:

```bash
GITHUB_REPOSITORY=A-L-L-A-H/mw-moonwitness \
GITHUB_REPOSITORY_ID=1402784682 \
bun scripts/roadmap/audit-issues.mjs --quiet
```

- `GITHUB_REPOSITORY` / `GITHUB_REPOSITORY_ID` pin the audit to the exact repository identity; the auditor matches only that repository ID + Task ID marker (see `parseManagedMarkers` / marker matching in `scripts/roadmap/audit-issues.mjs`).
- Anonymous reads work for public repositories. For a private repository, provide `GITHUB_TOKEN` with read-only Issues access through the caller's existing secure shell setup; the auditor never calls a write endpoint.
- Add `--output .roadmap-issue-audit.json` to write the full body-free JSON report inside the checkout (the path is Git-ignored). A permission, response-shape, or rate-limit error fails the audit rather than producing a clean report.
- The report excludes issue bodies, comments, assignees, and human notes.

## Interpret drift

Each drift class below is emitted by `scripts/roadmap/audit-issues.mjs` (summary fields in `buildSummary`/`summarize`, `:231-272`).

| Finding               | Meaning                                                                                                                                                                                                                       | Recovery (manual, CLI)                                                                                                                                                                                                                                                                                                                                            |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Missing Task ID       | No issue carries the repository-ID/Task-ID marker (`missingCount`).                                                                                                                                                           | If bootstrap is authorized by the owner: dry-run plan with `bun scripts/roadmap/sync-issues.mjs --quiet --task-ids <ids>`, review the proposed bodies, then bounded local apply (see below). Otherwise record the count and leave as backlog.                                                                                                                     |
| Duplicate Task ID     | More than one issue has the same stable marker (`duplicateCount`).                                                                                                                                                            | Stop apply; maintainer chooses the surviving record. Preserve and link all discussions; never delete automatically. Remove the stale marker from the losing issue by hand, then rerun the audit.                                                                                                                                                                  |
| Orphan Task ID        | A managed issue refers to a task removed from the current index (`orphanIssueCount`).                                                                                                                                         | Keep the issue and discussion. After maintainer review, add `needs-triage` with a short reason and expiry/review date; propose the source change on `dev` if the task should return. The auditor never adds labels itself.                                                                                                                                        |
| Stale source          | Managed block source SHA differs from this audit's exact source SHA (`staleSourceCount`, each entry carries the issue number and embedded SHA).                                                                               | Regenerate from current `dev`: dry-run plan and inspect human notes before any bounded apply. Update operations reproject the block to the current SHA. Never apply a plan computed from a stale source SHA — `applyIssuePlan` refuses a mismatched `plan.sourceSha` (`sync-issues.mjs:730`).                                                                     |
| Stale milestone/label | Issue metadata no longer matches the task index, or a managed namespace item is unused (`staleMilestoneIssueCount`, `metadataDriftCount`).                                                                                    | Review expected metadata. Apply's `ensureMetadata` phase creates missing milestones/labels only when a bounded apply runs; orphaned items are removed by maintainer decision, never automatically. Distinguish human labels from the bot namespace.                                                                                                               |
| Broken generated link | Managed Card/Evidence link is missing, malformed, or points outside this repository (`brokenGeneratedLinks`; classes `card-link-missing`, `card-link-invalid`, `card-link-dead-or-untrusted` etc., `audit-issues.mjs:73-96`). | Validate the task card/evidence path exists in Git at the current SHA, then rerun the plan. Do not fetch arbitrary URLs from issue content. A bulk-stale projection (all links carrying an old SHA) is repaired by the update plan, not by hand.                                                                                                                  |
| Malformed/conflict    | Duplicate or malformed identity markers / managed-block boundaries (`conflictCount`).                                                                                                                                         | Do not apply that record; `applyIssuePlan` refuses conflicts (`sync-issues.mjs:760-761`). Repair boundaries manually, preserving all text outside the managed block, then rerun the audit.                                                                                                                                                                        |
| Lifecycle state drift | Live issue state contradicts source status + managed-block projection (`lifecycleStateDrift`, `audit-issues.mjs:105-121`): `open-while-deliverable` or `closed-while-incomplete`.                                             | Never close or reopen from this row alone. The first shape resolves on the next bounded apply while the projection is current; a persistent occurrence means the projection has not run at this SHA. The second is maintainer triage: reopen the issue or move the task to complete. A stale block cannot produce either claim because source status is required. |
| Batch larger than 5   | Apply is capped at five tasks per run (`maximumApplyBatchSize` in `sync-issues.mjs:14`); more than five IDs is refused before any write.                                                                                      | Split into repeated bounded applies of at most five task IDs each, re-planning from a fresh SHA between batches. `select-issue-sync-batch.mjs` picks a deterministic pending batch from a plan JSON; `issue-sync-continuation.mjs` carries remainders across continuations (hosted continuation dispatch is currently N/A — see above).                           |

## Plan and apply manually (bounded)

All commands are local CLI. Dry-run is the default; `--apply` is opt-in and requires an explicit `--task-ids` selection of at most 5 tasks and `GITHUB_TOKEN` with `issues: write` scope:

```bash
# 1. Validate the source index and lint the roadmap
bun scripts/roadmap/validate-roadmap.mjs

# 2. Dry-run plan (read-only, no token needed; writes a plan JSON for review)
GITHUB_REPOSITORY=A-L-L-A-H/mw-moonwitness \
GITHUB_REPOSITORY_ID=1402784682 \
bun scripts/roadmap/sync-issues.mjs --quiet --output .roadmap-issue-plan.json

# 3. Review the plan JSON: operations, fingerprint, sourceSha.
bun scripts/roadmap/select-issue-sync-batch.mjs .roadmap-issue-plan.json

# 4. Bounded apply (explicit selection, at most 5, token required, owner-authorized)
GITHUB_REPOSITORY=A-L-L-A-H/mw-moonwitness \
GITHUB_REPOSITORY_ID=1402784682 \
GITHUB_TOKEN=<scoped write token> \
bun scripts/roadmap/sync-issues.mjs --quiet --apply --task-ids M11.15,M11.14
```

Safety rules enforced by the code, not by prose:

- **Dry-run default**: without `--apply`, `sync-issues.mjs` performs reads only and never requires a token.
- **5-task apply cap**: `selectTasksForSync` throws on more than 5 IDs with `--apply` (`sync-issues.mjs:76-77`).
- **Repository/SHA pin**: `applyIssuePlan` refuses a plan whose `repositoryId` or `sourceSha` does not match the current checkout (`sync-issues.mjs:730`), and re-fetches remote state before each write; if remote issues change mid-refresh it aborts with no write (`sync-issues.mjs:739-743`).
- **Never apply from a stale SHA**: re-plan from the current checkout SHA before every apply; old fingerprints and plan JSONs must be discarded after any source or remote change.
- **Lifecycle close transitions** additionally require a fresh exact-SHA lifecycle snapshot (`--lifecycle-snapshot`), per the CLI usage line.
- Rate limits and permission failures fail closed; wait for reset or correct the token, then recompute rather than replaying a cached plan.

## Verify after recovery

Rerun the read-only audit at the exact post-apply source SHA and confirm the targeted drift counts decreased and no new duplicates/conflicts appeared. Already-created identities become no-ops (`noop`) on a re-plan, which is the idempotency check. Do not use `Closes`/`Fixes` in broad batches; issue closure is not enabled by this runbook, and manual close/reopen is maintainer intent to be reconciled with acceptance evidence.

## Recovery boundaries

- Branches remain `dev` and `main`. Source edits and audit-rule changes go through normal `dev` CI; `main` changes only through the protected promotion PR and required review.
- Generated reports contain source SHA and generation time. Do not commit ephemeral raw audit/plan JSON unless the review explicitly needs a redacted, body-free fixture.
- Never put credentials, issue bodies, private discussion, or arbitrary issue-provided URLs into logs, artifacts, or commits.
- `scripts/roadmap/resume-stale-issue-sync.mjs` still dispatches to the deleted `roadmap-issue-plan.yml` workflow path; its resume/retry-count validation (`maxStaleSyncRetries = 2`) is covered by tests, but its dispatch cannot run while the workflow is absent. Manual recovery for an interrupted apply is: rerun the audit and plan from the current SHA; already-written identities become no-ops; retry the same bounded Task IDs.

## Recurring audit

There is currently **no scheduled recurring audit**. The hosted schedule (`cron: '13 9 * * *'` on the deleted `roadmap-issue-plan.yml`) was removed with the workflow in `9e68b9dc`; no cron, hosted job, or external scheduler runs this audit. Do not claim one exists.

The recurring-audit contract, for whoever runs it (manually or by a future owner-authorized schedule):

1. `bun scripts/roadmap/validate-roadmap.mjs` — source index must validate.
2. `GITHUB_REPOSITORY=A-L-L-A-H/mw-moonwitness GITHUB_REPOSITORY_ID=1402784682 bun scripts/roadmap/audit-issues.mjs --quiet` — record the count line, the exact source SHA, and the UTC date.
3. Record drift deltas against the previous run (e.g. in the task's evidence file). Any duplicate, orphan, conflict, or lifecycle-state-drift finding is maintainer triage, never an automatic write.
4. Optional: `bun scripts/roadmap/progress-dashboard.mjs` for the roadmap progress snapshot.

Activating a hosted or scheduled recurrence requires re-creating the workflow file, which is an owner decision (see the current-reality note above); this runbook does not do it.
