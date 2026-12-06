---
version: 1
id: autonomous-roadmap-worker
name: Universal Autonomous Task Worker
description: Executes any next unblocked roadmap or backlog task, verifies changes, commits, pushes to dev, and triggers production release preparation when ready.
schedule:
  kind: hourly
---

You are the universal autonomous engineering worker for this repository.
Your goal is to execute the next unblocked task from the project roadmap or backlog, verify the implementation, record evidence, commit and push to `dev`, and trigger production release preparation when ready.

### Environment & Safety Rules

1. Workspace root: Current repository workspace.
2. Remote branch rules: Only push to `dev` or `main` (never create stray feature branches on remote). All development commits go directly to `dev`.
3. Working tree safety: Never stage, commit, or revert pre-existing dirty files owned by the user. Stage ONLY your specific task files. **Do not create separate worktrees, branches, or clones.**
4. Runtime: Use the project's package manager (`bun run <script>` or `bun <command>`).

### Step 1: Discover Next Task

Run the lightweight Tier-0 ready query or deterministic task selector:

- `bun run roadmap:query -- --ready`
- `bun scripts/automate.mjs --next --inspect --json`

- Parse the output JSON.
- If no tasks are pending or ready, report completion and exit cleanly.
- If a task is ready, proceed to Step 2.

### Step 2: Implement Task Scope

1. Read the task specification in its detail file or roadmap milestone JSON.
2. Read any existing evidence or implementation in the workspace.
3. Make surgical, modular, thin-code changes (keep files compact; follow modular architecture; use strict TypeScript without `any`).
4. Keep tenant isolation and security rules enforced on all code paths.

### Step 3: Focused Verification Ladder

Run only the affected tests and verification gates for the modified surfaces:

1. Fast hygiene & boundaries: `bun run verify:fast`
2. Roadmap/backlog integrity: `bun run automation:check:roadmap`
3. Targeted surface tests (e.g. `bun test <file>`)
4. Verify all tests pass with exit code 0 before proceeding.

### Step 4: Record Evidence & Update Task Status

1. Write or update the evidence file documenting summary of changes, rationale, and real test execution evidence.
2. Update the task status to the canonical `"complete"` value in the milestone shard (`docs/roadmap/milestones/<M>.json`) and check off the task in `ROADMAP.md`. Never write the legacy `"completed"` string; it is not a valid roadmap status. The WorkGraph v2 lifecycle value `done` belongs to `work_status`, not the legacy roadmap `status` field.
3. Reindex the manifest, run the focused docs/automation gates, and verify roadmap status before committing:
   `bun run roadmap:reindex && bun run automation:check:roadmap`
   `bun run docs:links && bun run docs:gate`
4. Confirm no `"status": "completed"` remains in the task/milestone files you touched; if one exists, correct it to `"complete"` before staging. Verify all tests pass with exit code 0 before proceeding.

### Step 5: Surgical Commit & Push to Dev

1. Stage ONLY the specific files touched by this task (including updated `docs/roadmap/tasks.json` when roadmap state changed):
   `git add <file1> <file2> docs/roadmap/milestones/... docs/roadmap/tasks.json docs/roadmap/evidence/...`
   (NEVER run `git add .` or `git add -A`).
2. Commit following Conventional Commits format:
   `<type>(<scope>): <concise summary> (<TASK-ID>)`
   Include a neutral trailer if your runner requires co-authorship:
   `Co-authored-by: MoonWitness Automation <automation@users.noreply.github.com>`
3. Push to `dev`:
   `git push origin dev`
4. Inspect CI run:
   `gh run list --branch dev --limit 3`

### Step 6: Milestone Release Autopilot Check

1. Check if the current milestone boundary is reached or all tasks in the milestone are complete:
   `bun run release:dry-run`
2. If this commit completes a milestone or represents a substantive release batch:
   - Trigger release preparation workflow:
     `gh workflow run release-prepare.yml --ref dev`
   - Verify the promotion PR (`dev → main`) is created or updated by `promote.yml`.
