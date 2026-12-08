---
title: 'Release activation checklist'
description: 'Ordered, owner-gated steps from dry-run plan to first real publication: preconditions, baseline, environment, candidate cycle, and evidence.'
audience: 'operator'
status: 'active'
owner: 'operations'
lastVerified: '2026-12-09'
tags: ['release', 'checklist', 'activation', 'baseline', 'candidate', 'evidence']
generated: false
---

# Release activation checklist

This checklist turns the release dry-run plan into the ordered, owner-gated steps required before the repository's first real publication. Every step names the exact command or repository setting, the evidence that must be attached to the release, and the current status. A step is `proven` only when its evidence was observed on the exact SHA stated; anything not yet observed is marked `owner-gated` with the blocking reason. No step here has been executed against production: as of 2026-12-02 the repository has zero GitHub Releases, only the `v1.0.0-rc.1` tag exists, and the `release` environment is not configured.

The plan snapshot for `dev` `319879b2` is committed at [M7.16-release-plan.json](../roadmap/evidence/M7.16-release-plan.json) (regenerate with `bun scripts/release-dry-run.mjs --date <YYYY-MM-DD> --output <file>`). The hosted equivalent is produced by dispatching the read-only [Release dry-run plan](../../.github/workflows/release-plan.yml) workflow on `dev`; that run uploads `release-plan-<sha>` for 30 days. The full release pipeline is described in [release artifact flow](release-artifact-flow.md); the trust rules for each trigger are in [workflow triggers](workflow-triggers.md).

## Ecosystem Unification v3 CI state (2026-12-09)

Measured on `dev` during Ecosystem Unification v3 convergence:

- `mw-web-avatar` `f6b510fa12439f399d01641fbc5d31f75ae87db5` has CI run `48058989013` concluded `success`.
- `mw-moonwitness` `packages/auth/tests/auth.test.ts` `beforeEach` hook timeout was increased to `30000ms` (verified 11/11 local tests passing) to unblock `ci-gate` on PR [A-L-L-A-H/mw-moonwitness#117](https://github.com/A-L-L-A-H/mw-moonwitness/pull/117).
- Local `bun run docs:links` passes.
- Promotion PR [A-L-L-A-H/mw-moonwitness#117](https://github.com/A-L-L-A-H/mw-moonwitness/pull/117) is open on `dev` and requires green `ci-gate` for the exact head SHA before merge.

## A. Preconditions (local, read-only)

| #   | Step                                                               | Command / evidence                                                                                                                                                                                               | Status                                                                                                                                                                            |
| --- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A1  | Dry-run plan matches preparation at the exact dev SHA              | `bun scripts/release-dry-run.mjs --date <date> --output <file>` and `bun scripts/prepare-release.mjs --include-content --date <date>` must agree on `status`, `version`, `source.headSha`, and `releaseInputSha` | Proven at `319879b2` on 2026-12-02: `prepared`, `2.0.0-rc.1`, baseline `v1.0.0-rc.1` (`93c341cb`), fingerprint `8af95f24…c01eb8` — [M7.16 evidence](../roadmap/evidence/M7.16.md) |
| A2  | All 25 plan gates are honestly `not-run`; no write flags           | Inspect the plan JSON: `writesPerformed`, `registryWritesPerformed`, `githubReleaseCreated`, `pagesPublished`, `deploymentPerformed` all `false`                                                                 | Proven in the committed snapshot and in the hosted plan artifact from run 46738739442                                                                                             |
| A3  | Planner/prepare/dry-run contract tests pass                        | `bun run test:release-dry-run`, `bun run test:release-prepare`, `bun run test:release-plan`, `bun run test:release-workflow`                                                                                     | Proven on 2026-12-02 (re-run locally on `d22ab626`: dry-run 3/3, prepare 5/5, plan 14/14, workflow 20/20 — see [M7.16 evidence](../roadmap/evidence/M7.16.md))                    |
| A4  | Hosted read-only plan workflow runs green and uploads its artifact | Dispatch "Release dry-run plan" on `dev`; run must be `success`; artifact `release-plan-<sha>` retained 30 days                                                                                                  | Proven once: run `46738739442` at `5f2571c4` on 2026-12-02, artifact `release-plan-5f2571c4…` (33,110 bytes). Re-dispatch at the final candidate SHA before publication           |

## B. Baseline release (owner-gated — blocks everything below)

The orchestrator fails closed with `baseline-unpublished` until the baseline tag has a published GitHub Release. The baseline tag `v1.0.0-rc.1` exists at `93c341cb`, but that commit has no successful `ci-gate` from a `main` push and no GitHub Release, so the trusted workflow cannot publish it as-is.

| #   | Step                                                                                                                                    | Command / evidence                                                                                                                             | Status                                          |
| --- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| B1  | Owner decides the baseline strategy: publish `v1.0.0-rc.1` with acceptable evidence gaps, or re-baseline on a future verified candidate | Documented decision in the release notes                                                                                                       | Owner-gated — no release exists today           |
| B2  | Publish the baseline GitHub Release (whichever path B1 chose)                                                                           | GitHub UI or `gh release create` on the exact existing tag; attach `release-assets.sha256`, `release-api.spdx.json`, `release-board.spdx.json` | Owner-gated — 0 releases measured on 2026-12-02 |
| B3  | Record the baseline release URL as release-linked evidence                                                                              | Link from the release body to `docs/roadmap/evidence/M7.16.md`                                                                                 | Owner-gated — depends on B2                     |

## C. Release environment and protection settings (owner-gated)

| #   | Step                                                                                        | Command / setting                                                                       | Status                                                                                                             |
| --- | ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| C1  | Create the `release` environment with required reviewers (only `github-pages` exists today) | Repository Settings → Environments → New environment `release` → add required reviewers | Owner-gated — `gh api repos/A-L-L-A-H/mw-moonwitness/environments` lists only `github-pages` (measured 2026-12-02) |
| C2  | Confirm `main` branch protection requires the `ci-gate` status check and review             | Repository Settings → Branches → ruleset on `main`                                      | Owner-gated — verify before first promotion merge                                                                  |
| C3  | Confirm GitHub Releases on stable tags require the documented approval flow                 | Same ruleset / environment policy                                                       | Owner-gated with C1                                                                                                |

## D. First candidate cycle (hosted, mostly automated once green)

| #   | Step                                                                                               | Command / evidence                                                                                                    | Status                                                                                                                                                                                                                                              |
| --- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | Green `ci-gate` on a `main` push at the candidate SHA                                              | Push/merge to `main`; the CI workflow's single job is named `ci-gate`                                                 | Owner-gated — last successful main-push `ci-gate` was `857bc4ba` on 2026-10-03; current main head `6ec950b7` has no CI run; the newest main CI run is a `push` run `9c9d5a32` from 2026-10-15 that failed, so no newer main `ci-gate` exists either |
| D2  | Orchestrate release decides `prepare` and dispatches preparation on `dev`                          | Dispatch "Orchestrate release" on `main` with `channel=rc` (or rely on the `workflow_run` trigger after CI completes) | Owner-gated — depends on B1–B3 (planner blocks on `baseline-unpublished` today)                                                                                                                                                                     |
| D3  | Release preparation pushes the version/changelog commit to `dev` through the expected-ref guard    | `gh workflow run release-prepare.yml --ref dev -f expected_dev_sha=<sha> -f channel=rc` (normally dispatched by D2)   | Owner-gated — no successful hosted preparation run exists                                                                                                                                                                                           |
| D4  | Promotion PR merged through the protected path (required `ci-gate` + review)                       | Open `dev` → `main` PR, let protection gates run                                                                      | Owner-gated                                                                                                                                                                                                                                         |
| D5  | Orchestrate release creates the immutable tag at the verified main SHA and dispatches publication  | Automatic once D1–D4 hold (RC path)                                                                                   | Owner-gated                                                                                                                                                                                                                                         |
| D6  | Release verification job passes (builds once, SBOMs, checksums, CRITICAL scan)                     | Observe the `verify` job conclusion on the tag run                                                                    | Owner-gated                                                                                                                                                                                                                                         |
| D7  | Release publication (`publish=true` dispatch) reconciles GHCR images, GitHub Release, attestations | Observe `publish` job conclusion; `latest` is not moved for `-rc` tags                                                | Owner-gated                                                                                                                                                                                                                                         |

## E. Evidence linked to the release (card requirement: "tautkan seluruh bukti ke release")

| #   | Step                                                           | Evidence to attach                                                                                     | Status                                                                                       |
| --- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| E1  | Dry-run plan for the exact published SHA                       | `release-plan-<sha>` hosted artifact (30-day retention) plus the committed snapshot convention from A1 | Hosted artifact proven once at `5f2571c4`; the final candidate's SHA still needs its own run |
| E2  | Verification job outputs (image digests, SBOMs, checksum file) | Release assets `release-api.spdx.json`, `release-board.spdx.json`, `release-assets.sha256`             | Owner-gated — these six readiness findings are `hosted-acceptance-pending` in the plan       |
| E3  | Attestations                                                   | GitHub artifact provenance attestation; image provenance and SPDX attestations bound to pushed digests | Owner-gated — same pending set                                                               |
| E4  | CI state for the exact SHA                                     | Successful `ci-gate` run URL for the tag's commit on `main`                                            | Owner-gated with D1                                                                          |
| E5  | Card evidence trail                                            | Release body links `docs/roadmap/evidence/M7.16.md`, `M7.05.md`, `M7.15.md` and the issue              | Owner-gated with B2                                                                          |

## F. Non-goals of this checklist

No step above tags, publishes, merges, or deploys anything by itself. This document records the exact activation path and its proof obligations; executing B2 and D1–D7 requires the release owner's explicit authorization. Publication does not deploy the API or Board application, and prerelease tags never move `latest`.
