---
title: 'Monthly platform audit'
description: 'Read-only audit of GitHub Actions artifacts, workflow outcomes, permissions, registry, retention, and upstream runtime reviews.'
audience: 'operator'
status: 'active'
owner: 'operations'
lastVerified: '2026-12-03'
tags: ['platform', 'audit', 'github-actions', 'retention', 'runtime']
generated: false
---

# Monthly platform audit

The monthly audit is read-only. It records GitHub Actions artifacts and 90-day workflow outcomes, repository and workflow permissions, package-registry and billing visibility, artifact retention, and dated upstream reviews for Bun, PostgreSQL, Playwright, and the Actions runner image. Bun is the repository's only JavaScript runtime and package manager; the audit does not install or invoke Node.js.

Run locally with GitHub CLI repository-read access:

```powershell
bun run platform:audit -- --repo bjo163/moonwitness-xiv --output platform-audit-baseline.json
```

Use `--previous <report.json>` to calculate deltas. Do not commit reports containing private repository metadata. The workflow inventory currently does not include a scheduled platform-audit workflow, so this command is a local read-only audit and no hosted schedule or artifact result is claimed.

GitHub's general workflow inventory is limited to its 1,000-run API window. The audit separately queries required scheduled workflows by workflow file and `event=schedule`; missing schedule history or unavailable API access is reported as `unknown`, never as zero. A partial report is not a successful baseline.

Every `actions/upload-artifact` step must set one integer `retention-days` from 1 through 90. The cleanup section only identifies allowlisted ephemeral artifacts older than 90 days. It never deletes artifacts and has no write permission.

The [runtime support ledger](../engineering/runtime-support-review.json) records each configured version, owner, review date, deadline, and upstream source. The report marks review freshness; it does not infer support from a version number. Verify a linked upstream source and current repository configuration before changing the ledger.
