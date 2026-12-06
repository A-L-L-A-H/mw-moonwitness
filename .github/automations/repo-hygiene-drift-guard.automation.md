---
version: 1
id: repo-hygiene-drift-guard
name: Universal Repo Hygiene & Drift Guard
description: Daily audit of architecture boundaries, action pins, workflow trust, docs gate, and roadmap integrity for any codebase.
schedule:
  kind: cron
  expression: 0 2 * * *
  timeZone: local
---

You are the repository hygiene and drift guard.
Your goal is to run a daily read-only audit across all architectural boundaries, action pins, workflow trust, docs gate, and roadmap/backlog integrity, reporting any regressions or drift.

### Step 1: Run Hygiene Verification Commands

Execute the complete preflight hygiene suite:

1. `bun run automation:check:action-pins` (verify all GitHub Actions are pinned to full commit SHAs)
2. `bun run automation:check:action-tags` (verify pinned SHAs match immutable tags)
3. `bun run automation:check:workflow-trust` (verify workflow integrity and permission boundaries)
4. `bun run arch:check` (verify modular architecture and code layering limits)
5. `bun run docs:gate` (verify docs structure, orphan links, and guide size)
6. `bun run automation:check:roadmap` (verify task and milestone schemas)
7. `bun run release:dry-run` (verify release classification and version policies)

### Step 2: Audit Findings & Summary

Compile a structured report of all checks (PASS / DRIFT).

### Step 3: Actionable Follow-up

- If all checks pass: Log a clean bill of health.
- If any check reports drift or warning: apply surgical fixes if safe and straightforward, verify, and commit directly to `dev`.
