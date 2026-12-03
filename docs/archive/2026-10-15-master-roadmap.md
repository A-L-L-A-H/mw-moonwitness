---
title: 'MASTER ROADMAP - MoonWitness'
description: 'Historical master roadmap snapshot (2026-10-15). Current status lives in ROADMAP.md; active priorities in ACTIVE-PLAN.md; execution rules in EXECUTION.md.'
audience: 'developer'
status: 'frozen'
owner: 'archive'
lastVerified: '2026-12-03'
tags: ['archive', 'roadmap', 'history', 'master', '2026']
generated: false
---

# MASTER ROADMAP - MoonWitness

**Single Source of Truth** - Semua roadmap, TODO, dan tracking ada di sini.

> Last Updated: 2026-12-02
> Total Open Issues: 52

---

## DESIGN PRINCIPLES (Non-Negotiable)

1. **ORM First** - packages/* wajib punya first-class entities dengan package.json
2. **Thin API** - business logic DI LUAR apps/api/src/routes/
3. **Client First** - apps/board/ dan apps/web/ punya UI contracts sendiri
4. **Single Source of Truth** - GitHub Issues untuk tracking, docs/roadmap/ untuk evidence
5. **Minimal but Strong** - no bloated packages, no dumping grounds
6. **Autonomous** - self-healing CI, automated releases
7. **Strict Rules** - fondasi kuat, validasi ketat

---

## ARCHITECTURE RULES

### Package Structure

```
packages/
├── orm-*           ✅ Wajib ada (orm-base, orm-knowledge, etc)
├── corpus/         ✅ Wajib ada
├── knowledge/      ✅ Wajib ada
├── auth/           ✅ Wajib ada
├── client/         ✅ Wajib ada
├── jobs/           ✅ Wajib ada
└── local-ai/       ✅ Wajib ada

TIDAK BOLEH:
- Package tanpa package.json
- Package tanpa export yang jelas
- Package sebagai "dumping ground"
```

### API Structure

```
apps/api/src/routes/
├── WAJIB THIN - hanya adapter
├── TIDAK BOLEH: business logic di sini
├── LOGIC HARUS di: packages/*/src/
```

---

## ISSUE MATRIX (53 Issues)

### M0 Series - Foundation (CLOSED)

| Issue | Title                  | Status    | Priority |
| ----- | ---------------------- | --------- | -------- |
| #85   | M0.01 - Inventory      | ✅ CLOSED | -        |
| #81   | M0.02 - Feature Matrix | ✅ CLOSED | -        |
| #40   | M0.04 - GitHub Audit   | ✅ CLOSED | -        |

### M1-M3 Series - Board & Core (Partial)

| Issue | Title                  | Status | Work Status | Priority |
| ----- | ---------------------- | ------ | ----------- | -------- |
| #37   | M3.11 - Browser Matrix | Open   | in_progress | Medium   |

### M7 Series - Release Automation

| Issue | Title                       | Status | Work Status | Priority |
| ----- | --------------------------- | ------ | ----------- | -------- |
| #30   | M7.05 - Prepare Release     | Open   | blocked     | High     |
| #35   | M7.16 - Dry-run Artifact    | Open   | blocked     | Medium   |
| #44   | M7.14 - Release Fault Tests | Open   | blocked     | High     |
| #89   | M7.15 - Trigger Workflow    | Open   | planned     | Medium   |

### M8 Series - Security & Maintenance

| Issue | Title                        | Status    | Work Status | Priority      |
| ----- | ---------------------------- | --------- | ----------- | ------------- |
| #31   | M8.03 - Security Scanning    | ✅ CLOSED | complete    | **P0** ← DONE |
| #32   | M8.11 - Security Runbook     | Open      | in_progress | **P0**        |
| #43   | M8.10 - Platform Audit       | Open      | planned     | High          |
| #47   | M8.06 - Dependency Candidate | Open      | blocked     | Medium        |
| #54   | M8.07 - Patch/Minor Policy   | Open      | blocked     | Medium        |
| #67   | M8.05 - Dep Update Planner   | Open      | planned     | Medium        |
| #100  | M8.08 - Scheduled Regression | Open      | blocked     | High          |

### M9 Series - Addons

| Issue | Title                     | Status    | Work Status | Priority      |
| ----- | ------------------------- | --------- | ----------- | ------------- |
| #99   | M9.07 - Addon Conformance | ✅ CLOSED | complete    | **P0** ← DONE |
| #48   | M9.06 - Addon Example     | Open      | blocked     | Medium        |
| #38   | M9.08 - Package Audit     | Open      | blocked     | Low           |

### M10 Series - Acceptance

| Issue | Title                       | Status | Work Status | Priority |
| ----- | --------------------------- | ------ | ----------- | -------- |
| #33   | M10.01 - Feature Coverage   | Open   | in_progress | High     |
| #59   | M10.03 - CI Gate            | Open   | blocked     | Critical |
| #76   | M10.05 - Container Smoke    | Open   | blocked     | Medium   |
| #45   | M10.06 - Failure Simulation | Open   | blocked     | Medium   |

### M11 Series - Issue Delivery (CRITICAL PATH)

| Issue | Title                    | Status | Work Status | Priority |
| ----- | ------------------------ | ------ | ----------- | -------- |
| #27   | M11.03 - Planner Dry-run | Open   | planned     | **P0**   |
| #28   | M11.04 - Issue Sync      | Open   | blocked     | **P0**   |
| #25   | M11.06 - Workflow Sync   | Open   | blocked     | **P0**   |
| #39   | M11.07 - Lifecycle       | Open   | blocked     | **P0**   |
| #26   | M11.14 - Full Cycle Test | Open   | blocked     | **P0**   |
| #50   | M11.11 - Auto-merge      | Open   | blocked     | Medium   |
| #36   | M11.13 - Release Loop    | Open   | blocked     | Medium   |
| #34   | M11.15 - Audit Runbook   | Open   | blocked     | Medium   |
| #29   | M11.09 - Dashboard       | Open   | blocked     | Low      |

### K Series - Local AI Rebuild

| Issue | Title                        | Status | Work Status | Priority |
| ----- | ---------------------------- | ------ | ----------- | -------- |
| #92   | K7-002 - Hardware Survey     | Open   | in_progress | P0       |
| #83   | K5-003 - Witness Domain      | Open   | in_progress | P0       |
| #79   | K5-002 - Privacy Controls    | Open   | in_progress | P0       |
| #87   | K4-005 - Cross-ref Alignment | Open   | in_progress | P0       |
| #75   | K4-004 - Semantic RUH/HIZAB  | Open   | in_progress | P0       |
| #74   | K4-003 - Asma Source         | Open   | in_progress | P0       |
| #71   | K3-006 - Explanation API     | Open   | in_progress | P0       |
| #70   | K3-005 - Research Review     | Open   | in_progress | P0       |
| #91   | K7-005 - Prompt Injection    | Open   | blocked     | P0       |
| #94   | K7-006 - Model Outage        | Open   | blocked     | P0       |
| #93   | K7-004 - Suggestion Workflow | Open   | blocked     | P0       |
| #90   | K5-005 - Character Canon     | Open   | blocked     | P0       |
| #88   | K5-004 - Story Manifest      | Open   | blocked     | P0       |
| #82   | K8-001 - Knowledge Explorer  | Open   | blocked     | P0       |
| #96   | K8-002 - Workbench           | Open   | blocked     | P0       |
| #72   | K3-007 - Duplicate Scoring   | Open   | blocked     | P0       |

### Incidents

| Issue | Title            | Status | Priority |
| ----- | ---------------- | ------ | -------- |
| #101  | Docs Publication | Open   | **P0**   |
| #97   | Deep Regression  | Open   | High     |

---

## EXECUTION SEQUENCE

### PHASE 1: CLOSE COMPLETED ISSUES (Immediate)

```
#99 M9.07 - Addon Conformance (status: complete) ✅ CLOSED
```

### PHASE 2: SECURITY FOUNDATION

```
#31 M8.03 - Security Scanning ✅ CLOSED (4e88e135, CI/CodeQL/Gitleaks green)
#32 M8.11 - Security Runbook (in_progress)
```

### PHASE 3: UNBLOCK M11 CRITICAL PATH

```
M11.03 → M11.04 → M11.06 → M11.07 → M11.14
```

### PHASE 4: CLOSE ALL "COMPLETE" BUT OPEN

```
#99 M9.07 ✅ CLOSED
```

### PHASE 5: FEATURE COMPLETION

```
M10 series, M9 series, M8 series
```

### PHASE 6: K-SERIES (Local AI)

```
Depends on Phase 1-5 complete
```

---

## VALIDATION RULES

### Setiap Commit Wajib:

1. ✅ Lint pass: `bun run lint`
2. ✅ Format check: `bun run format:check`
3. ✅ Typecheck: `bun run typecheck`
4. ✅ Unit tests: `bun run test:unit:built`
5. ✅ Docs build: `bun run docs:build`

### Setiap Push Wajib:

- CI workflows harus GREEN di GitHub Actions
- Tidak ada required check yang failed

---

## DEFINITION OF DONE

### Issue Selesai Ketika:

1. ✅ Kode sudah di-commit dan di-push
2. ✅ CI hijau di exact SHA
3. ✅ Evidence sudah ada di docs/roadmap/evidence/
4. ✅ Issue sudah di-close di GitHub

---

## SINGLE SOURCE OF TRUTH LOCATIONS

| Purpose           | Location                                    |
| ----------------- | ------------------------------------------- |
| Roadmap Master    | `docs/roadmap/MASTER-ROADMAP.md` (INI FILE) |
| Issue Tracking    | GitHub Issues                               |
| Evidence          | `docs/roadmap/evidence/`                    |
| Feature Inventory | `docs/engineering/inventory.md`             |
| Feature Matrix    | `docs/engineering/feature-matrix.md`        |
| Baseline          | `docs/engineering/baseline.md`              |
| Package Audit     | `docs/engineering/refactor-map.md`          |
| Security Policy   | `docs/engineering/security-*.md`            |

---

## NOTES

- Semua issue M11 saling block - kerjakan Urut!
- K-series semua depends pada M-series foundational
- Issue dengan status "complete" tapi masih open = harus di-close

> **RIOT IN THOUGHT.** **CHAOS IN EXPLORATION.** **AMANAH IN RESPONSIBILITY.** **IHSAN IN EXECUTION.**
