---
title: 'Runtime and maintenance support baseline'
description: 'Updated: 2026-12-01'
audience: 'developer'
status: 'active'
owner: 'engineering'
lastVerified: '2026-12-03'
tags: ['engineering', 'support', 'policy', 'workflow', 'release', 'security', 'test']
generated: false
---

# Runtime and maintenance support baseline

**Updated:** 2026-12-01

Bun 1.4.5 is the repository's sole JavaScript runtime and package manager. The root manifest pins it exactly, `.github/actions/setup-bun` installs that version, and all Docker build and runtime stages use the matching `oven/bun:1.4.5-debian` image. CI and local scripts invoke `bun` directly. The project does not require a separately installed Node.js runtime. GitHub Actions may use Node internally to execute third-party actions; that is part of the hosted Actions service, not this repository's application toolchain.

| Component      | Repository configuration            | Policy status                                                                                                 |
| -------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Bun            | 1.4.5 runtime and package manager   | Pinned consistently; monthly upstream review is tracked in [the support ledger](runtime-support-review.json). |
| Next.js        | 16.4.6                              | 16.x is Active LTS; pinned lockfile release includes current security fixes.                                  |
| PostgreSQL     | Docker Compose and CI use 16-alpine | Current tested major; ledger review is due.                                                                   |
| Browser        | Playwright 1.63                     | Chromium per change and browser matrix when its workflow is available; ledger review is due.                  |
| Actions runner | ubuntu-24.04                        | Explicit runner image; ledger review is due.                                                                  |

The ledger records the review owner, date, deadline, and upstream source for each component. `bun run platform:audit` reports review freshness; a current review does not by itself claim compatibility or support. Do not weaken security or required checks to make a pipeline pass.

## Initial CI service objectives (measurement targets, not guarantees)

- PR quick verification target: under 10 minutes wall-clock, measured over at least 10 representative affected runs. Not yet measured as a separate stable cohort.
- Full promotion suite target: under 20 minutes wall-clock, measured over at least 10 full runs. Ten successful full push runs were observed in historical CI evidence; those results used the toolchain recorded at the time and do not verify this Bun migration.
- If targets are missed, report slow jobs and separate required gates; never omit PostgreSQL/browser/security merely to hit the target.
- Browser failure reports/traces/screenshots/video use explicit 7-day artifact retention in CI. Repository-level artifact/log retention is inherited; actual log retention remains unverified.
- Scheduled reliability: GitHub schedules are best-effort; workflows must be manually runnable and stale/missed runs must be detected.

Before treating a runtime as supported, confirm the chosen version is maintained, CI/container parity passes, and dependency compatibility is verified. Upgrade runtime versions with a dedicated compatibility review.
