---
title: 'Documentation Contract — MoonWitness'
description: 'Version: 1.0 Status: Active Source of Truth: This file defines the canonical structure, naming, and validation rules for all documentation in this repository. Plan: the phased work that brings the repository into compliance lives in docs-system-plan.md.'
audience: 'developer'
status: 'active'
owner: 'engineering'
lastVerified: '2026-12-03'
tags: ['docs', 'contract', 'workflow', 'release', 'security', 'addon', 'api', 'model']
generated: false
---

# Documentation Contract — MoonWitness

**Version:** 1.0
**Status:** Active
**Source of Truth:** This file defines the canonical structure, naming, and validation rules for all documentation in this repository.
**Plan:** the phased work that brings the repository into compliance lives in [docs-system-plan.md](engineering/docs-system-plan.md).

---

## 1. Folder Structure

```
docs/
├── guide/                    # Developer guide (hand-authored, versioned)
│   ├── index.md              # Entry point
│   ├── navigation.json       # Machine-readable navigation (schemaVersion: 1)
│   ├── tutorials/            # Step-by-step learning paths
│   ├── how-to/               # Task-oriented guides
│   ├── explanations/         # Conceptual deep-dives
│   └── reference/            # Hand-authored reference (supplements generated)
│       ├── api.md
│       ├── models.md
│       ├── integrations.md
│       └── generated/        # ← GENERATED CONTENT ONLY (see §4)
│           ├── generated-api.md
│           ├── generated-platform.md
│       ├── generated-platform.json
│       └── models/               # ← SPLIT GENERATED MODEL PAGES
│           ├── index.md
│           ├── base.md
│           └── <addon>.md
├── architecture/             # Architecture diagrams & decisions
│   ├── diagrams/             # Mermaid source (.mmd) + generated SVG/JSON
│   │   ├── README.md         # Index of diagrams
│   │   ├── workspace-dependencies.mmd
│   │   ├── core-model-relations.mmd
│   │   ├── auth-refresh.mmd
│   │   ├── jobs-outbox.mmd
│   │   ├── addon-install.mmd
│   │   └── release-lifecycle.mmd
│   └── knowledge-domain-ownership.md
├── decisions/                # Architecture Decision Records (ADRs)
│   ├── 0001-platform-contracts.md
│   ├── 0002-ui-catalog.md
│   ├── 0003-docs-portal.md
│   ├── 0004-knowledge-rebuild-centralization.md
│   └── 0005-ai-provider-catalog-and-egress.md
├── engineering/              # Engineering notes, inventories, policies
│   ├── baseline.md
│   ├── feature-matrix.md
│   ├── feature-coverage.md
│   ├── inventory.md
│   ├── github-capabilities.md
│   ├── issue-sync-policy.md
│   ├── maintenance-runbook.md
│   ├── refactor-map.md
│   ├── runtime-operations.md
│   ├── support-policy.md
│   ├── compatibility.md
│   ├── performance-baseline.md
│   ├── runtime-support-review.json
│   ├── assets-provenance.md
│   ├── attachments.md
│   ├── authentication-security.md
│   ├── bun-migration-files.txt
│   ├── bun-runtime-migration.md
│   └── jobs-runtime.md
├── operations/               # Operational runbooks & procedures
│   ├── attachment-storage.md
│   ├── github-bootstrap.md
│   ├── local-ai-evaluation.md
│   ├── local-ai-hardware-survey.md
│   ├── platform-audit.md
│   ├── release-activation-checklist.md
│   ├── release-artifact-flow.md
│   ├── roadmap-sync.md
│   ├── security-incident-response.md
│   ├── whatsapp-whatsmeow-migration-plan.md
│   ├── whatsapp.md
│   ├── workflow-triggers.md
│   └── evidence/             # Operational evidence (dated)
│       ├── garage-live-acceptance-2026-10-24.md
│       └── rustfs-compose-acceptance-2026-10-24.md
├── roadmap/                  # Roadmap & delivery tracking
│   ├── README.md             # Index & reading order
│   ├── tasks.json            # Sharded WorkGraph v2 manifest (schemaVersion: 2)
│   ├── plan.schema.json      # JSON schema for v2 plan manifest
│   ├── milestone.schema.json # JSON schema for milestone shards
│   ├── task.schema.json      # JSON schema for tasks.json (v1/v2 compatible)
│   ├── milestones/           # Per-milestone JSON shards (M*.json, K*.json)
│   ├── AUTOMATION-CONTRACTS.md
│   ├── DESIGN-SPEC.md
│   ├── ISSUE-SYNC-CONTRACT.md
│   ├── TEST-SCENARIOS.md
│   ├── EXECUTION.md
│   ├── ACTIVE-PLAN.md
│   ├── EXECUTION-BACKLOG.md
│   ├── 00-baseline.md
│   ├── 01-governance.md
│   ├── 02-ci.md
│   ├── 03-board.md
│   ├── 04-backend.md
│   ├── 05-design-system.md
│   ├── 06-documentation.md
│   ├── 07-release.md
│   ├── 08-security-maintenance.md
│   ├── 09-addons.md
│   ├── 10-acceptance.md
│   ├── 11-issues-delivery.md
│   ├── 12-local-ai-rebuild.md
│   └── evidence/             # Task evidence files (one per task or range)
│       ├── TEMPLATE.md
│       ├── M0.01.md
│       ├── M1.02-06.md       # Range evidence (shared)
│       └── ...
├── addons/                   # Addon-specific documentation
│   ├── orm-integration.md
│   ├── orm-workflow.md
│   └── orm-request.md
├── agents/                   # Agent/knowledge system docs
│   └── knowledge.md
├── knowledge/                # Knowledge rebuild narratives
│   ├── legacy-source-inventory.json
│   ├── legacy-source-inventory.schema.json
│   ├── revelation-identity.md
│   ├── schema-versioning.md
│   ├── source-rights-and-ingestion.md
│   ├── source-rights-policy-fixtures.json
│   └── narratives/           # Large narrative documents
│       ├── INDEX.md
│       ├── BLUEPRINT_READINESS_V1.md
│       ├── CORRELATION_MATRIX_V1.md
│       ├── MASTER_NARRATIVE_V10_1_EXPANDED.md
│       ├── MASTER_NARRATIVE_V10_PUBLIC_DRAFT.md
│       ├── PROGRESS_LEDGER_2023_2026.md
│       ├── RECOVERY_GAPS_V10.md
│       └── SOURCE_CROSSWALK_V10.md
├── governance/               # Governance & privacy
│   ├── knowledge-privacy-and-safeguarding.md
│   └── privacy-policy-fixtures.json
├── security/                 # Security policies
│   └── vulnerability-policy.json
├── testing/                  # Testing policies & evidence
│   ├── coverage-thresholds.json
│   ├── flaky-tests.json
│   ├── FLAKY-TESTS.md
│   └── whatsapp-verification.md
├── design/                   # Design system reference
│   ├── brand-assets.md
│   ├── components.md
│   ├── icons.md
│   ├── illustrations.md
│   ├── tokens.md
│   ├── ui-catalog.md
│   ├── visual-direction.md
│   ├── reference-mockups/
│   │   ├── README.md
│   │   ├── board-dashboard-the-empire.png
│   │   ├── board-mission-control.png
│   │   └── board-project-universe.png
│   └── ui-catalog/           # UI catalog screenshots (generated)
├── planning/                 # Long-lived planners (moved from root)
│   ├── README.md
│   ├── todo-ui.md
│   ├── todo-wa.md
│   └── todo-minio-orm.md
├── schema/                   # Validation schemas
│   ├── front-matter.schema.json
│   └── navigation.schema.json
├── archive/                  # Historical documents with date prefix
│   ├── 2026-10-15-execution-history.md
│   ├── 2026-10-15-delivery-plan.md
│   ├── 2026-10-15-master-roadmap.md
│   └── 2026-12-03-transform.md
├── assets/                   # Static assets (served by docs portal)
│   └── moonwitness/          # Brand, icons, illustrations, fonts, sounds
│       ├── brand/
│       ├── icons/
│       ├── illustrations/
│       ├── fonts/
│       ├── sounds/
│       ├── styles/
│       └── asset-map.json    # Generated manifest
├── doc-orphans.allow.json    # Allowlist for orphan documents (ratchet)
└── README.md                 # Wiki root (wiki-style index)
```

---

## 2. Naming Conventions

| Category            | Convention                                 | Examples                                          |
| ------------------- | ------------------------------------------ | ------------------------------------------------- |
| **Files**           | kebab-case, lowercase                      | `addon-development.md`, `generated-platform.json` |
| **Directories**     | kebab-case, lowercase                      | `how-to/`, `reference/generated/`                 |
| **ADRs**            | `NNNN-short-title.md` (4-digit sequence)   | `0001-platform-contracts.md`                      |
| **Roadmap cards**   | `NN-name.md` (2-digit milestone)           | `06-documentation.md`                             |
| **Evidence files**  | `TASK-ID.md` or `TASK-ID-RANGE.md`         | `M1.02-06.md`, `K3-005.md`                        |
| **Generated files** | `generated-*.md` or `generated-*.json`     | `generated-api.md`, `generated-platform.json`     |
| **Diagrams**        | `name.mmd` (source), `name.svg` (rendered) | `workspace-dependencies.mmd`                      |
| **Narratives**      | `UPPER_SNAKE_CASE.md`                      | `MASTER_NARRATIVE_V10_1_EXPANDED.md`              |

---

## 3. Content Categories (Diátaxis-aligned)

| Category        | Purpose                             | Location                                                | Examples                                    |
| --------------- | ----------------------------------- | ------------------------------------------------------- | ------------------------------------------- |
| **Tutorial**    | Learning-oriented, step-by-step     | `guide/tutorials/`                                      | `quickstart.md`                             |
| **How-to**      | Problem-oriented, task-focused      | `guide/how-to/`                                         | `addon-development.md`, `security.md`       |
| **Explanation** | Understanding-oriented, conceptual  | `guide/explanations/`                                   | `architecture.md`, `workflow-engine.md`     |
| **Reference**   | Information-oriented, authoritative | `guide/reference/`, `addons/`, `architecture/diagrams/` | `api.md`, `models.md`, `orm-integration.md` |

---

## 4. Generated vs Hand-Authored Content

### Generated Content (Machine-maintained)

- **Location:** `docs/guide/reference/generated/`
- **Files:** `generated-api.md`, `models/index.md`, `models/<addon>.md`, `generated-platform.md`, `generated-platform.json`
- **Source:** `scripts/docs/generate-reference.mjs`
- **Validation:** `bun run docs:generate && bun run docs:check:built`
- **Markers:** Each generated file MUST start with:
  ```markdown
  # Generated [title]

  Source fingerprint: `<sha256>`. This reference contains [description]; it does not contain [what it excludes].
  ```
- **Never edit by hand** — changes are lost on next generation.

### Hand-Authored Content (Human-maintained)

- **Location:** All other `.md` files under `docs/`
- **Authority:** Single source of truth for concepts, procedures, decisions
- **Cross-references:** Link to generated content using relative paths (e.g., `../reference/generated/models/index.md`)

### Generated Assets

- **Location:** `docs/assets/moonwitness/`
- **Source:** `scripts/export-doc-assets.mjs` (from `packages/assets/manifest.json`)
- **Manifest:** `docs/assets/moonwitness/asset-map.json` (schemaVersion: 1)
- **Validation:** `bun run assets:check:docs`

---

## 5. Navigation Contract

### `docs/guide/navigation.json`

- **Schema:** `schemaVersion: 1`
- **Structure:**
  ```json
  {
    "schemaVersion": 1,
    "title": "MoonWitness Guide",
    "sections": [
      {
        "title": "Section Title",
        "items": [
          {
            "title": "Page Title",
            "kind": "tutorial|how-to|reference|explanation",
            "path": "docs/guide/..."
          }
        ]
      }
    ]
  }
  ```
- **Rules:**
  - All paths MUST start with `docs/guide/`
  - No `..` or `.` path segments
  - No duplicate paths across sections
  - Every referenced file MUST exist
  - `kind` MUST be one of: `tutorial`, `how-to`, `reference`, `explanation`

### Wiki-style Index Pages

Each major section SHOULD have an index page:

- `docs/guide/index.md` — Guide entry point
- `docs/architecture/diagrams/README.md` — Diagram index
- `docs/roadmap/README.md` — Roadmap reading order
- `docs/design/reference-mockups/README.md` — Mockup index
- `docs/operations/README.md` — Operations index

---

## 6. Cross-Reference Rules

### Internal Links

- Use Markdown relative paths from the current file: `how-to/addon-development.md`, `../reference/models.md`
- Anchor links: `models.md#query-relation`
- Never use absolute URLs for internal docs

### Generated Content References

- Hand-authored docs link TO generated content (not vice versa)
- Use stable relative paths: `../reference/generated/models/index.md`

### Roadmap Evidence Links

- Format: a descriptive label linked to `roadmap/evidence/TASK-ID.md` from repository-root documents
- Range evidence: label `M1.02–M1.06` linked to `roadmap/evidence/M1.02-06.md`
- Validation: `scripts/roadmap/validate-roadmap.mjs` checks all links exist

### Architecture Diagram Links

- Source: `docs/architecture/diagrams/name.mmd`
- Rendered: `docs/architecture/diagrams/name.svg`
- JSON: `docs/architecture/diagrams/name.json` (for programmatic use)

---

## 7. Validation Rules (Enforced by CI)

| Check                             | Script                                        | Trigger                            |
| --------------------------------- | --------------------------------------------- | ---------------------------------- |
| **Markdown links & anchors**      | `scripts/check-docs.mjs`                      | `bun run docs:links`               |
| **Navigation validity**           | `scripts/check-doc-navigation.mjs`            | `bun run docs:links`               |
| **External link health**          | `scripts/check-external-doc-links.mjs`        | `bun run docs:links:external`      |
| **Generated reference freshness** | `scripts/docs/generate-reference.mjs --check` | `bun run readme:check`             |
| **README generated block**        | `scripts/docs/update-readme.mjs --check`      | `bun run readme:check`             |
| **Roadmap consistency**           | `scripts/roadmap/validate-roadmap.mjs`        | `bun run automation:check:roadmap` |
| **Asset manifest integrity**      | `scripts/export-doc-assets.mjs --check`       | `bun run assets:check:docs`        |
| **Docs publication safety**       | `scripts/check-docs-publication.mjs`          | `bun run docs:publication:check`   |
| **Versioned site packaging**      | `scripts/docs/versioned-site.mjs`             | Release workflow                   |

### Required for Every Commit

```bash
bun run lint && bun run format:check && bun run typecheck && bun run docs:links
```

### Required for Every Push (CI)

```bash
bun run verify  # Includes docs:build:built
```

---

## 8. Content Lifecycle

### Adding New Documentation

1. Choose correct category (§3) and location (§1)
2. Follow naming convention (§2)
3. Add to `navigation.json` if under `guide/`
4. Run `bun run docs:links` to validate
5. Update relevant index/README if needed

### Deprecating Documentation

1. Move to `docs/archive/` (create if needed) with date prefix: `archive/2026-12-02-old-file.md`
2. Update all cross-references
3. Remove from `navigation.json`
4. Run validation

### Generated Content Updates

- **Never edit directly** — modify source (`scripts/docs/generate-reference.mjs`, addon manifests, route files)
- Run `bun run docs:generate` to regenerate
- Commit both source and generated changes together

---

## 9. Prohibited Patterns

| Pattern                                | Reason                   | Alternative                        |
| -------------------------------------- | ------------------------ | ---------------------------------- |
| Duplicate content across files         | Drift, confusion         | Single source + cross-reference    |
| Hand-editing generated files           | Lost on regeneration     | Fix source, regenerate             |
| Absolute GitHub URLs for internal docs | Breaks in forks, offline | Relative paths                     |
| `../` traversal in `navigation.json`   | Security, portability    | Paths from `docs/guide/`           |
| Untracked binary assets in `docs/`     | Repo bloat               | `packages/assets/` + export script |
| Orphan files (no inbound links)        | Unfindable               | Add to index/navigation or remove  |
| Multiple files for same topic          | Fragmentation            | Consolidate, use anchors           |

---

## 10. Migration Checklist (Current → Contract)

Remaining items are sequenced, sized and assigned in [docs-system-plan.md](engineering/docs-system-plan.md). Update this checklist only when an item is verifiably done.

- [x] Create `docs/guide/reference/generated/` directory, move generated files there
- [x] Update all cross-references to new generated paths
- [x] Update `scripts/docs/generate-reference.mjs` output paths to `guide/reference/generated/`
- [x] Update `scripts/docs/build-guide.mjs` to read from new structure
- [x] Validate all links with `bun run docs:links`
- [x] Create `docs/operations/README.md` index
- [x] Add `docs/guide/index.md` and `docs/guide/navigation.json` entries for all guide pages
- [x] Move `docs/transform.md` → archive or consolidate
- [x] Consolidate `docs/roadmap/*.md` milestone files (keep as cards, not duplicates of MASTER-ROADMAP)
- [x] Archive `docs/roadmap/DELIVERY-PLAN-HISTORY-2026-10-15.md` and `EXECUTION-HISTORY-2026-10-15.md`
- [ ] Move large binary assets from `docs/design/` to `packages/assets/` + export

---

## 11. Tooling Contract

| Tool                       | Purpose                                | Input                                 | Output                                     |
| -------------------------- | -------------------------------------- | ------------------------------------- | ------------------------------------------ |
| `generate-reference.mjs`   | Extract API, models, platform metadata | Source code, manifests                | `guide/reference/generated/*.md`, `*.json` |
| `update-readme.mjs`        | Inject workspace reference into README | `generated-platform.json`             | `README.md` (generated block)              |
| `build-guide.mjs`          | Bundle guide for portal                | `navigation.json` + markdown          | `dist/docs/guide.bundle.json`              |
| `versioned-site.mjs`       | Package versioned docs snapshot        | Built portal + metadata               | `docs-site-vX.Y.Z.tar.gz`                  |
| `export-doc-assets.mjs`    | Export design assets to docs           | `packages/assets/manifest.json`       | `docs/assets/moonwitness/*`                |
| `validate-roadmap.mjs`     | Validate roadmap consistency           | `tasks.json`, `ROADMAP.md`, evidence/ | Pass/fail                                  |
| `check-docs.mjs`           | Validate markdown links                | All tracked `.md` files               | Pass/fail                                  |
| `check-doc-navigation.mjs` | Validate navigation.json               | `navigation.json` + filesystem        | Pass/fail                                  |

---

## 12. Governance

- **Owner:** Documentation maintainers (see `CODEOWNERS`)
- **Review:** Changes to this contract require PR with `docs` label
- **Versioning:** Semantic versioning for contract changes
- **Exceptions:** Documented in PR, time-bounded, tracked in roadmap

---

_This contract is the single source of truth for documentation structure. All automation, validation, and tooling MUST conform to it._
