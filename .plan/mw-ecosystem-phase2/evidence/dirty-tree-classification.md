# Dirty tree classification

Snapshot source: `git status --short --untracked-files=all` in `mw-moonwitness` at commit `00bf4572` (branch `swarm-w2-hygiene-facc6447`), captured before this evidence file was created.

> [!NOTE]
> The live worktree reports 62 paths, not the 48 named in W2_01. All 62 observed paths are classified below exactly once so the acceptance criterion "every path from git status appears" remains true. The extra paths are concurrent `.plan/` deliverables present in this worktree at capture time.

## Commit

| Path                                                                   | Reason                                                                                                          |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `.plan/claude-magpie-delivery-optimization/waves/W1.json`              | Tracked plan state includes a lifecycle update (`model_tier`, `attempts`); reformat the JSON before committing. |
| `.commitlintrc.json`                                                   | Repository-wide commit-message policy configuration.                                                            |
| `.plan/mw-ecosystem-phase2.md`                                         | Phase-2 plan ledger.                                                                                            |
| `.plan/mw-ecosystem-phase2/ADR-001-mw-ecosystem-phase2.md`             | Phase-2 architecture decision.                                                                                  |
| `.plan/mw-ecosystem-phase2/decisions.json`                             | Recorded phase-2 decisions.                                                                                     |
| `.plan/mw-ecosystem-phase2/evidence/W1_01.proof.json`                  | Phase-2 wave evidence.                                                                                          |
| `.plan/mw-ecosystem-phase2/evidence/W1_02.proof.json`                  | Phase-2 wave evidence.                                                                                          |
| `.plan/mw-ecosystem-phase2/evidence/W1_03.proof.json`                  | Phase-2 wave evidence.                                                                                          |
| `.plan/mw-ecosystem-phase2/evidence/W3_01.proof.json`                  | Phase-2 wave evidence.                                                                                          |
| `.plan/mw-ecosystem-phase2/evidence/W3_02.proof.json`                  | Phase-2 wave evidence.                                                                                          |
| `.plan/mw-ecosystem-phase2/evidence/W3_03.proof.json`                  | Phase-2 wave evidence.                                                                                          |
| `.plan/mw-ecosystem-phase2/evidence/billing-unblock.json`              | Phase-2 delivery evidence.                                                                                      |
| `.plan/mw-ecosystem-phase2/evidence/publish-readiness.json`            | Phase-2 delivery evidence.                                                                                      |
| `.plan/mw-ecosystem-phase2/manifest.json`                              | Phase-2 workgraph manifest.                                                                                     |
| `.plan/mw-ecosystem-phase2/specs/W0.md`                                | Phase-2 wave specification.                                                                                     |
| `.plan/mw-ecosystem-phase2/specs/W1.md`                                | Phase-2 wave specification.                                                                                     |
| `.plan/mw-ecosystem-phase2/specs/W2.md`                                | Phase-2 wave specification.                                                                                     |
| `.plan/mw-ecosystem-phase2/specs/W3.md`                                | Phase-2 wave specification.                                                                                     |
| `.plan/mw-ecosystem-phase2/specs/W4.md`                                | Phase-2 wave specification.                                                                                     |
| `.plan/mw-ecosystem-phase2/specs/W5.md`                                | Phase-2 wave specification.                                                                                     |
| `.plan/mw-ecosystem-phase2/waves/W0.json`                              | Phase-2 wave graph.                                                                                             |
| `.plan/mw-ecosystem-phase2/waves/W1.json`                              | Phase-2 wave graph.                                                                                             |
| `.plan/mw-ecosystem-phase2/waves/W2.json`                              | Phase-2 wave graph.                                                                                             |
| `.plan/mw-ecosystem-phase2/waves/W3.json`                              | Phase-2 wave graph.                                                                                             |
| `.plan/mw-ecosystem-phase2/waves/W4.json`                              | Phase-2 wave graph.                                                                                             |
| `.plan/mw-ecosystem-phase2/waves/W5.json`                              | Phase-2 wave graph.                                                                                             |
| `.plan/mw-identity-integration.md`                                     | Concurrent plan ledger; commit with its plan batch.                                                             |
| `.plan/mw-identity-integration/ADR-001-mw-identity-integration.md`     | Concurrent plan decision.                                                                                       |
| `.plan/mw-identity-integration/evidence/T02.proof.json`                | Concurrent plan evidence.                                                                                       |
| `.plan/mw-identity-integration/evidence/T03.proof.json`                | Concurrent plan evidence.                                                                                       |
| `.plan/mw-identity-integration/manifest.json`                          | Concurrent plan manifest.                                                                                       |
| `.plan/mw-identity-integration/specs/W0.md`                            | Concurrent plan specification.                                                                                  |
| `.plan/mw-identity-integration/specs/W1.md`                            | Concurrent plan specification.                                                                                  |
| `.plan/mw-identity-integration/waves/W0.json`                          | Concurrent plan wave graph.                                                                                     |
| `.plan/mw-identity-integration/waves/W1.json`                          | Concurrent plan wave graph.                                                                                     |
| `.plan/skill-ecosystem-hardening.md`                                   | Concurrent plan ledger; commit with its plan batch.                                                             |
| `.plan/skill-ecosystem-hardening/ADR-001-skill-ecosystem-hardening.md` | Concurrent plan decision.                                                                                       |
| `.plan/skill-ecosystem-hardening/manifest.json`                        | Concurrent plan manifest.                                                                                       |
| `.plan/skill-ecosystem-hardening/specs/W0.md`                          | Concurrent plan specification.                                                                                  |
| `.plan/skill-ecosystem-hardening/specs/W1.md`                          | Concurrent plan specification.                                                                                  |
| `.plan/skill-ecosystem-hardening/specs/W2.md`                          | Concurrent plan specification.                                                                                  |
| `.plan/skill-ecosystem-hardening/specs/W3.md`                          | Concurrent plan specification.                                                                                  |
| `.plan/skill-ecosystem-hardening/specs/W4.md`                          | Concurrent plan specification.                                                                                  |
| `.plan/skill-ecosystem-hardening/waves/W0.json`                        | Concurrent plan wave graph.                                                                                     |
| `.plan/skill-ecosystem-hardening/waves/W1.json`                        | Concurrent plan wave graph.                                                                                     |
| `.plan/skill-ecosystem-hardening/waves/W2.json`                        | Concurrent plan wave graph.                                                                                     |
| `.plan/skill-ecosystem-hardening/waves/W3.json`                        | Concurrent plan wave graph.                                                                                     |
| `.plan/skill-ecosystem-hardening/waves/W4.json`                        | Concurrent plan wave graph.                                                                                     |
| `LICENSE`                                                              | Repository license file.                                                                                        |
| `scripts/publish-manifest.mjs`                                         | Phase-2 publish-manifest tool used by the plan.                                                                 |

## Discard

| Path                             | Reason                                                                                                                                                                             |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.prettierignore`                | Diff shows encoding corruption (BOM, lost glob stars and backticks) plus an unrelated `.plan/` ignore; restore the tracked version and make any intended ignore change separately. |
| `README.md`                      | Generated fingerprint/workspace-list drift unrelated to this work; regenerate only if the source workspace actually changed.                                                       |
| `docs/port-contract.md`          | Formatting-only table churn plus an empty added code-fence line; restore the tracked version.                                                                                      |
| `asanct.bin`                     | Untracked 7.2 MB binary scratch artifact (W2_04).                                                                                                                                  |
| `scratch-timeout-probe.test.mjs` | Untracked timing probe (W2_04).                                                                                                                                                    |
| `temp_ci.yml`                    | Untracked root-level CI copy/scratch artifact (W2_04).                                                                                                                             |

## Ignore

| Path                                                           | Reason                            |
| -------------------------------------------------------------- | --------------------------------- |
| `.plan/claude-magpie-delivery-optimization/.leases.local.json` | Local agent lease state.          |
| `.plan/memory/episodes.jsonl`                                  | Local agent memory/runtime state. |
| `.plan/mw-ecosystem-phase2/.leases.local.json`                 | Local agent lease state.          |
| `.plan/mw-identity-integration/.leases.local.json`             | Local agent lease state.          |
| `.plan/roadmap/.leases.local.json`                             | Local agent lease state.          |
| `.plan/skill-ecosystem-hardening/.leases.local.json`           | Local agent lease state.          |
