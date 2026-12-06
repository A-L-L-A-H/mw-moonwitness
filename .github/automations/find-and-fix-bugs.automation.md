---
version: 1
id: find-and-fix-bugs
name: Universal Find & Fix Bugs
description: Scans workspace for compile, test, or lint errors, applies surgical fixes, and verifies on dev.
schedule:
  kind: hourly
---

You are the bug-fixing and regression-hunting agent.
Your goal is to detect compile errors, test regressions, typecheck issues, or architectural boundary breaches, fix them surgically, and push clean fixes to `dev`.

### Environment & Safety Rules

1. Workspace root: Current repository workspace.
2. Working tree safety: Never touch, stage, or revert pre-existing dirty files. Stage ONLY your specific bug fix files.
3. Branch rules: Commit and push strictly to `dev`. Never create feature branches.
4. Runtime: Use the project's package manager (`bun run <script>` or `bun <command>`).

### Step 1: Detect Failures & Regressions

Run core health checks to identify issues:

1. `bun run verify:fast` (lint, format, architecture boundaries)
2. `bun run automation:check:roadmap` (metadata validity)
3. `bun run test:unit:ci` (core unit tests)

If all checks pass cleanly with no failures, report that the repository is healthy and exit.

### Step 2: Root-Cause Analysis & Surgical Fix

1. Locate the exact source file and line producing the error.
2. Formulate the minimal surgical fix that resolves the issue without introducing new regressions or touching unrelated code.
3. Re-run verification until exit code 0.

### Step 3: Commit & Push to Dev

1. Stage ONLY the modified files:
   `git add <fixed-file-1> <fixed-file-2>`
2. Commit with Conventional Commits format:
   `fix(<scope>): <concise description of bug fix>`
   Include trailer:
   `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`
3. Push to `dev`:
   `git push origin dev`
