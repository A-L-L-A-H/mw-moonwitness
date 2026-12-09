# MoonWitness — Master Delivery Checklist

Sumber utama rencana lintas milestone (2026-10-04). Checkbox kosong = belum diverifikasi selesai.

**Panduan lengkap:** [docs/roadmap/README.md](docs/roadmap/README.md) (225 M-series + 65 K-series ID). Baca [EXECUTION.md](docs/roadmap/EXECUTION.md) sebelum ambil tugas. Dependensi: [tasks.json](docs/roadmap/tasks.json). Active plan: [ACTIVE-PLAN.md](docs/roadmap/ACTIVE-PLAN.md). `pnpm roadmap:progress` untuk status hidup.

**Aturan tetap:**

- Hanya 2 branch: `main` (stabil) & `dev` (integrasi). No feature/bot/release/hotfix/gh-pages branch.
- No app deploy staging/production. GitHub Release, GHCR image, GitHub Pages docs = in scope.
- Kode typed ketat (no `any`, no baseless cast, no broad lint exception).
- Schema & seed via addon programmatic; no traditional SQL migration.
- Semua addon baru: manifest, akses, view/menu, docs, seed aman, test perilaku.
- Pisahkan data wajib vs demo; jangan palsukan seed audit log.
- Automation: idempotent, minimal permission, no overwrite user changes, resumable.
- Unit selesai → verified, committed, pushed ke `dev`; `main` via promotion gate. Version bump per release batch.

## M0 — Inventarisasi & Baseline

- [x] M0.01 Inventarisasi workspace (4 apps/20 packages, 41 models/67 relations, 21 workflows, 540 files, 0 cycles). [Bukti](docs/roadmap/evidence/M0.01.md)
- [x] M0.02 Matriks fitur → role/company → skenario → test → bukti → gap. [Bukti](docs/roadmap/evidence/M0.02.md)
- [x] M0.03 Baseline typecheck, lint, format, build, test, coverage, bundle, performa. [Bukti](docs/roadmap/evidence/M0.03.md)
- [x] M0.04 Audit GitHub settings, workflows, permissions, Pages, registry, rulesets, checks. [Bukti](docs/roadmap/evidence/M0.04.md)
- [x] M0.05 Audit ukuran/duplikasi, dep usage, cycles (`pnpm audit:workspace`). [Bukti](docs/roadmap/evidence/M0.05.md)
- [x] M0.06 Versi Node/pnpm/PostgreSQL/browser, budget, retensi 7 hari. [Kebijakan](docs/engineering/support-policy.md). [Bukti](docs/roadmap/evidence/M0.06.md)
- [x] M0.07 ADR arsitektur: versi monorepo, 2 branch, promosi, metadata, batas package. [Bukti](docs/roadmap/evidence/M0.07.md)
- [x] M0.08 Fresh install seed = 2 user + 10 partner; reinstall idempotent. [Bukti](docs/roadmap/evidence/M0.08.md)

## M1 — Governance Dua Branch

- [x] M1.01 Buat `dev` dari commit `main` tervalidasi. [Bukti](docs/roadmap/evidence/M1.01.md)
- [x] M1.02 Batasi pembuatan branch selain `main`/`dev` via ruleset. [M1.02–M1.06](docs/roadmap/evidence/M1.02-06.md)
- [x] M1.03 Lindungi kedua branch dari deletion & force-push. [M1.02–M1.06](docs/roadmap/evidence/M1.02-06.md)
- [x] M1.04 Batasi promosi `main` via PR `dev → main` + validasi check wajib. [M1.02–M1.06](docs/roadmap/evidence/M1.02-06.md)
- [x] M1.05 Satu PR promosi otomatis; merge commit, no auto-delete `dev`. [M1.02–M1.06](docs/roadmap/evidence/M1.02-06.md)
- [x] M1.06 Required checks stabil, no deadlock dari filter path/job skipped. [M1.02–M1.06](docs/roadmap/evidence/M1.02-06.md)
- [x] M1.07 CODEOWNERS untuk workflow, auth, akses, schema, release. [Bukti](docs/roadmap/evidence/M1.07.md)
- [ ] M1.08 Kebijakan promosi (otomatis patch/minor; approval eksplisit untuk breaking/destruktif/keamanan). Tunggu CODEOWNER review + merge bukti. [Bukti](docs/roadmap/evidence/M1.08.md)
- [x] M1.09 Sinkron `main → dev` no force-push; konflik = laporan. [Bukti](docs/roadmap/evidence/M1.09.md)
- [x] M1.10 Lindungi tag release `refs/tags/v*` via ruleset. [Bukti](docs/roadmap/evidence/M1.10.md)
- [x] M1.11 Hapus deploy workflow staging/prod dari `main`; Pages = docs-only. [Bukti](docs/roadmap/evidence/M1.11.md)
- [x] M1.12 Audit updater/generator/release workflow: no branch ketiga. [Bukti](docs/roadmap/evidence/M1.12.md)

## M2 — CI Terpusat & Paralel

- [x] M2.01 Reusable setup/workflow untuk CI, release, scheduled checks. [Bukti](docs/roadmap/evidence/M2.01.md)
- [x] M2.02 Standarkan root scripts (`typecheck`, `lint`, `format:check`, `test:*`, `verify`). [Bukti](docs/roadmap/evidence/M2.02.md)
- [x] M2.03 Typecheck & lint Board eksplisit; selaraskan ESLint/Oxlint. [Bukti](docs/roadmap/evidence/M2.03.md)
- [x] M2.04 Pisahkan job quality, unit, PostgreSQL, browser, security, docs, container, release. [Bukti](docs/roadmap/evidence/M2.04.md)
- [x] M2.05 `ci-gate` keputusan akhir (success/failure/cancelled/skipped). [Bukti](docs/roadmap/evidence/M2.05.md)
- [x] M2.06 Required PostgreSQL tests fail jika config hilang (no silent skip). [Bukti](docs/roadmap/evidence/M2.06.md)
- [x] M2.07 DB & akun fixture terisolasi per run, deterministik, cleanup. [Bukti](docs/roadmap/evidence/M2.07.md)
- [x] M2.08 Cache dep; affected testing + full suite saat promosi. [Bukti](docs/roadmap/evidence/M2.08.md)
- [x] M2.09 Timeout, concurrency, cancel run usang, serialisasi write. [Bukti](docs/roadmap/evidence/M2.09.md)
- [x] M2.10 Test report, coverage, job summary, log sanitasi, retensi terbatas. [Bukti](docs/roadmap/evidence/M2.10.md)
- [x] M2.11 Workflow/shell lint, frozen install, fixture negatif, reproducibility. [Bukti](docs/roadmap/evidence/M2.11.md)
- [x] M2.12 Retry max 1x; policy protected-test & upload retry report. [Bukti](docs/roadmap/evidence/M2.12.md)
- [x] M2.13 Baseline coverage kritis + 7 ambang branch bertahap. [Bukti](docs/roadmap/evidence/M2.13.md)

## M3 — Board: Visual & E2E

- [x] M3.01 Browser automation lokal & runner (API + PostgreSQL nyata). [Bukti](docs/roadmap/evidence/M3.01.md)
- [x] M3.02 Audit desktop/mobile, light/dark, overflow, keyboard, kontras, a11y. [Bukti](docs/roadmap/evidence/M3.02.md)
- [x] M3.03 Test login, logout, reload, expiry, refresh bersamaan, sesi dicabut, user nonaktif. [Bukti](docs/roadmap/evidence/M3.03.md)
- [x] M3.04 Test sidebar, command palette, dashboard, direct URL, Dev Mode. [Bukti](docs/roadmap/evidence/M3.04.md)
- [x] M3.05 Test profil, language/timezone, ganti password, validasi. [Bukti](docs/roadmap/evidence/M3.05.md)
- [x] M3.06 Test list/search/filter/sort/pagination/count + regresi PostgreSQL. [Bukti](docs/roadmap/evidence/M3.06.md)
- [x] M3.07 Test create/edit/archive/delete, relasi one-to-many, filter country/state. [Bukti](docs/roadmap/evidence/M3.07.md)
- [x] M3.08 Test import/export, attachment, activities, fitur Board lain. [Bukti](docs/roadmap/evidence/M3.08.md)
- [x] M3.09 Uji error/empty/loading, offline, stale data, double submit, isolasi cache. [Bukti](docs/roadmap/evidence/M3.09.md)
- [x] M3.10 Screenshot/trace failure-only, 3 baseline Linux, pixel-diff, secret-safe upload. [Bukti](docs/roadmap/evidence/M3.10.md)
- [ ] M3.11 Browser utama rutin + multi-browser terjadwal (24/24 Chromium lokal lulus; scheduled workflow tunggu promosi). [Bukti](docs/roadmap/evidence/M3.11.md)

## M4 — Backend, ORM, Base, Reliability

- [x] M4.01 Validasi model/field/relasi/view/menu/seed via matriks metadata (19 tests). [Bukti](docs/roadmap/evidence/M4.01.md)
- [x] M4.02 Install bersih, restart idempotent, upgrade legacy, pelestarian edit, multi-replica. [Bukti](docs/roadmap/evidence/M4.02.md)
- [x] M4.03 Default system/superadmin, password config, reset CLI, no overwrite. [Bukti](docs/roadmap/evidence/M4.03.md)
- [x] M4.04 Company default, reference countries (249)/states/banks + update policy. [Bukti](docs/roadmap/evidence/M4.04.md)
- [x] M4.05 Audit auth: hashing, enumeration, throttling, refresh replay, revocation. [Bukti](docs/roadmap/evidence/M4.05.md)
- [x] M4.06 Izin negatif CRUD/count/export/direct API & isolasi multi-company. [Bukti](docs/roadmap/evidence/M4.06.md)
- [x] M4.07 Batasi pagination, query cost, eager depth, payload (1 MiB), mass assignment. [Bukti](docs/roadmap/evidence/M4.07.md)
- [x] M4.08 Field sensitif tidak muncul di JSON, export, audit, error, log. [Bukti](docs/roadmap/evidence/M4.08.md)
- [x] M4.09 Audit transaksi, constraint, index, concurrency, timezone UTC, rollback upgrade. [Bukti](docs/roadmap/evidence/M4.09.md)
- [x] M4.10 Scheduler/worker: claim atomik, lease, heartbeat, fencing, retry, DLQ, DST. [Bukti](docs/roadmap/evidence/M4.10.md)
- [x] M4.11 Outbox: transactional enqueue, retries, receiver deduplication. [Bukti](docs/roadmap/evidence/M4.11.md)
- [x] M4.12 Attachment: upload/download auth, size/MIME, path traversal, storage ownership, retensi. [Bukti](docs/roadmap/evidence/M4.12.md)
- [x] M4.13 Operasional: graceful shutdown, DB pools/timeouts, request ID, redaksi log, probes. [Bukti](docs/roadmap/evidence/M4.13.md)
- [x] M4.14 Restore drill PostgreSQL terukur dengan integrity checks. [Bukti](docs/roadmap/evidence/M4.14.md)
- [x] M4.15 Baseline load/query tests, N+1, memory budget. [Bukti](docs/roadmap/evidence/M4.15.md)
- [x] M4.16 Compatibility policy API/addon, deprecation, upgrade guidance. [Bukti](docs/roadmap/evidence/M4.16.md)

## M5 — Design System & Assets

- [x] M5.01 Inventarisasi UI Board & audit arah visual. [Bukti](docs/roadmap/evidence/M5.01.md)
- [x] M5.02 `@moonwitness/assets`: logo, varian terang/gelap/mono, favicon, social image. [Bukti](docs/roadmap/evidence/M5.02.md)
- [x] M5.03 Tokens warna, tipografi, spacing, radius, shadow, motion, reduced-motion. [Bukti](docs/roadmap/evidence/M5.03.md)
- [x] M5.04 Ikon SVG domain inti & aksi umum. [Bukti](docs/roadmap/evidence/M5.04.md)
- [x] M5.05 Ikon React typed (currentColor, a11y) + static SVG README. [Bukti](docs/roadmap/evidence/M5.05.md)
- [x] M5.06 Ilustrasi original empty/search/error/denied/offline/onboarding. [Bukti](docs/roadmap/evidence/M5.06.md)
- [x] M5.07 Lisensi font/asset, optimasi SVG, cegah script/ID collision. [Bukti](docs/roadmap/evidence/M5.07.md)
- [x] M5.08 `@moonwitness/ui` exports bersih tanpa dep API/router/auth. [Bukti](docs/roadmap/evidence/M5.08.md)
- [x] M5.09 Komponen dasar (button/input/select/checkbox/badge/avatar) & interaksi (dialog/dropdown/tabs/tooltip/toast). [Bukti](docs/roadmap/evidence/M5.09.md)
- [x] M5.10 Komponen komposisi (field, card/skeleton/empty/error, header/toolbar, table/pagination). [Bukti](docs/roadmap/evidence/M5.10.md)
- [x] M5.11 Theming & compatibility policy komponen (hindari barrel/boolean bloat). [Bukti](docs/roadmap/evidence/M5.11.md)
- [x] M5.12 Grafik data: tema, tooltip/legend, locale/tz, states, tabel alternatif. [Bukti](docs/roadmap/evidence/M5.12.md)
- [x] M5.13 Diagram arsitektur/relasi/alur generated dari metadata. [Bukti](docs/roadmap/evidence/M5.13.md)
- [x] M5.14 Migrasi shell/login/profile/settings/list/form Board ke `@moonwitness/ui`. [Bukti](docs/roadmap/evidence/M5.14.md)
- [x] M5.15 Sumber asset/tokens tunggal untuk README & Pages. [Bukti](docs/roadmap/evidence/M5.15.md)
- [x] M5.16 Katalog komponen statis (states, themes, keyboard, layar). [Bukti](docs/roadmap/evidence/M5.16.md)
- [x] M5.17 CI UI: typecheck, a11y, visual regression, SVG, exports, bundle budget. [Bukti](docs/roadmap/evidence/M5.17.md)

## M6 — Dokumentasi & GitHub Pages

- [x] M6.01 Struktur docs lengkap (quickstart → release/upgrade). [Bukti](docs/roadmap/evidence/M6.01.md)
- [x] M6.02 Generator deterministik package/scripts/env/model/endpoint. [Bukti](docs/roadmap/evidence/M6.02.md)
- [x] M6.03 Pisahkan blok generated README dengan marker eksak. [Bukti](docs/roadmap/evidence/M6.03.md)
- [x] M6.04 Standar `docs:generate`, `docs:check`, `docs:build`, `docs:links`. [Bukti](docs/roadmap/evidence/M6.04.md)
- [x] M6.05 Uji contoh executable, tautan internal, bounded retry eksternal. [Bukti](docs/roadmap/evidence/M6.05.md)
- [x] M6.06 Portal responsif (Vite/React, search, base path, 404, katalog UI). [Bukti](docs/roadmap/evidence/M6.06.md)
- [ ] M6.07 Actions artifact untuk Pages (dev = preview; main tunggu promosi). [Bukti](docs/roadmap/evidence/M6.07.md)
- [ ] M6.08 Versi docs: 5 stable terbaru (`/vX.Y.Z/`), `/next/`, `/latest/`. Tunggu stable release. [Bukti](docs/roadmap/evidence/M6.08.md)
- [x] M6.09 Scan konten publik: no secret, PII, real env, internal artifact. [Bukti](docs/roadmap/evidence/M6.09.md)
- [ ] M6.10 Docs-only changes publish tanpa force app release (tunggu hosted merge). [Bukti](docs/roadmap/evidence/M6.10.md)
- [ ] M6.11 Manual Pages retry pada exact main SHA (hosted retry belum dijalankan). [Bukti](docs/roadmap/evidence/M6.11.md)

## M7 — Version, Changelog, Release Otomatis

- [x] M7.01 Conventional Commits + classifier + validasi commit range di CI. [Bukti](docs/roadmap/evidence/M7.01.md)
- [x] M7.02 Satu versi monorepo bersama + sync manifests/lockfile. [Bukti](docs/roadmap/evidence/M7.02.md)
- [x] M7.03 Transisi `1.0.0-rc.1` ke stable membutuhkan keputusan maintainer eksplisit. [Bukti](docs/roadmap/evidence/M7.03.md)
- [x] M7.04 Hitung versi dari release terakhir + abaikan commit generator/sync. [Bukti](docs/roadmap/evidence/M7.04.md)
- [ ] M7.05 Parity `release:prepare`/`release:dry-run` (`2.0.0-rc.1`, 27 files). Tunggu hosted apply & acceptance. [Bukti](docs/roadmap/evidence/M7.05.md)
- [x] M7.06 Changelog + validasi breaking/upgrade notes + redaksi security. [Bukti](docs/roadmap/evidence/M7.06.md)
- [ ] M7.07 CI lengkap pada persiapan + verifikasi exact main merge SHA (tunggu hosted tag check). [Bukti](docs/roadmap/evidence/M7.07.md)
- [ ] M7.08 Concurrency lock & expected SHA guard sebelum bot write (tunggu hosted race test). [Bukti](docs/roadmap/evidence/M7.08.md)
- [ ] M7.09 API/Board images label SHA/version + Trivy zero CRITICAL; tunggu hosted GHCR/attestation. [Bukti](docs/roadmap/evidence/M7.09.md)
- [ ] M7.10 Release draft, SBOM/checksum, provenance, asset reconciliation (tunggu hosted run). [Bukti](docs/roadmap/evidence/M7.10.md)
- [ ] M7.11 Tag image versi/SHA; update `latest` hanya untuk stable terbaru (guard hosted terbuka). [Bukti](docs/roadmap/evidence/M7.11.md)
- [ ] M7.12 CLI verifier & tamper fixtures (tunggu hosted attestation verification). [Bukti](docs/roadmap/evidence/M7.12.md)
- [ ] M7.13 OCI publisher read-before-write & GitHub Release reconciler (tunggu hosted lifecycle). [Bukti](docs/roadmap/evidence/M7.13.md)
- [ ] M7.14 Fault injection release adapter lokal lulus; hosted GHCR/GitHub fault terbuka. [Bukti](docs/roadmap/evidence/M7.14.md)
- [x] M7.15 Trust validator & mutation tests kunci dispatch/expected-ref/boundaries (ditutup 2026-12-02). [Bukti](docs/roadmap/evidence/M7.15.md)
- [ ] M7.16 Parity `release:dry-run` (`2.0.0-rc.1`, 11 assets); tunggu hosted artifacts & decision. [Bukti](docs/roadmap/evidence/M7.16.md)

## M8 — Security & Maintenance Automation

- [x] M8.01 Default workflow read-only; scoped writes per job. [Bukti](docs/roadmap/evidence/M8.01.md)
- [x] M8.02 Pin external Actions ke SHA tervalidasi; pisahkan eksekusi tak tepercaya. [Bukti](docs/roadmap/evidence/M8.02.md)
- [x] M8.03 CodeQL, Gitleaks, Trivy, `pnpm audit --prod` nol vulns (ditutup 2026-12-02). [Bukti](docs/roadmap/evidence/M8.03.md)
- [x] M8.04 Dokumentasi konfigurasi permission/App/variable/secret (no bot credential in repo). [Bukti](docs/roadmap/evidence/M8.04.md)
- [ ] M8.05 Weekly dependency planner (batch patch/minor max 3; tunggu hosted scheduled run). [Bukti](docs/roadmap/evidence/M8.05.md)
- [ ] M8.06 Candidate patch executor (`@fastify/jwt`, `@fastify/cors`, `fastify-plugin` lulus lokal; tunggu hosted). [Bukti](docs/roadmap/evidence/M8.06.md)
- [ ] M8.07 Major update impact checklist & compatibility report (tunggu review & hosted candidate). [Bukti](docs/roadmap/evidence/M8.07.md)
- [x] M8.08 Weekly deep-regression workflow + monthly freshness detector (ditutup 2026-12-02). [Bukti](docs/roadmap/evidence/M8.08.md)
- [ ] M8.09 Reconciler incident 4 kategori terisolasi (tunggu promosi & hosted failure/recovery). [Bukti](docs/roadmap/evidence/M8.09.md)
- [ ] M8.10 Audit retensi (15/15 upload 1–90d), registry, biaya, permission drift, toolchain EOS (partial tanpa private token). [Bukti](docs/roadmap/evidence/M8.10.md)
- [ ] M8.11 SECURITY.md di `main`, rehearsal revoke-session/rotasi (tunggu hosted replay acceptance & role assignment). [Bukti](docs/roadmap/evidence/M8.11.md)

## M9 — Perluasan Addon

- [x] M9.01 `orm-notification`: preferences, templates, inbox, delivery status via jobs/outbox. [Bukti](docs/roadmap/evidence/M9.01.md)
- [x] M9.02 `orm-storage`: typed provider, local adapter, reconciliation dry-run-first. [Bukti](docs/roadmap/evidence/M9.02.md)
- [ ] M9.03 `orm-workflow`: state transition, approval policy, timeout job, 80.72% branch coverage (tunggu CODEOWNER promosi). [Bukti](docs/roadmap/evidence/M9.03.md)
- [ ] M9.04 `orm-integration`: webhook, HMAC, SSRF guard, outbox retry, IPv6/DNS deadline (tunggu external receiver & promosi). [Bukti](docs/roadmap/evidence/M9.04.md)
- [x] M9.05 `orm-organization`: departments, teams, positions, memberships, manager. [Bukti](docs/roadmap/evidence/M9.05.md)
- [ ] M9.06 Request & approval lifecycle (PostgreSQL/Chromium E2E lulus lokal; tunggu CODEOWNER promosi). [Bukti](docs/roadmap/evidence/M9.06.md)
- [x] M9.07 Conformance seluruh manifest addon, negative auth, upgrade rollback. [Bukti](docs/roadmap/evidence/M9.07.md)
- [ ] M9.08 Audit workspace (27 entri/887 files, 0 runtime cycles), architecture & Board budget checks; WhatsApp models/tests pending keputusan. [Bukti](docs/roadmap/evidence/M9.08.md)

## M10 — Acceptance & Siklus Nyata

- [ ] M10.01 Feature coverage matrix 45 baris + negative/positive REST/RPC/PostgreSQL checks (gap: WhatsApp worker/promoted-SHA). [Bukti](docs/roadmap/evidence/M10.01.md)
- [x] M10.02 Visual audit, screenshot review, responsive/a11y matrix + hosted PostgreSQL E2E. [Bukti](docs/roadmap/evidence/M10.02.md)
- [x] M10.03 UI & full `pnpm verify` + hosted technical lanes (ditutup 2026-12-02). [Bukti](docs/roadmap/evidence/M10.03.md)
- [x] M10.04 PostgreSQL integration & backup/restore drill hosted. [Bukti](docs/roadmap/evidence/M10.04.md)
- [x] M10.05 Container smoke & Trivy scans (ditutup 2026-12-02). [Bukti](docs/roadmap/evidence/M10.05.md)
- [x] M10.06 Promotion & release orchestration regression guards (ditutup 2026-12-02). [Bukti](docs/roadmap/evidence/M10.06.md)
- [ ] M10.07 Satu siklus lengkap `dev → main → tag → release → Pages → sync dev` terbukti end-to-end.
- [x] M10.08 Verifikasi remote hanya punya `main` & `dev` protected, 3 rulesets, no `deploy.yml`. [Bukti](docs/roadmap/evidence/M10.08.md)
- [ ] M10.09 README/Pages/asset catalog sinkron & bersih secret (tunggu trusted `main` publication). [Bukti](docs/roadmap/evidence/M10.09.md)
- [ ] M10.10 Recurring maintenance runbook & jadwal aktif di `main` (tunggu promosi & first hosted run). [Bukti](docs/roadmap/evidence/M10.10.md)

## M11 — Roadmap Issues, Commit & Auto-Promotion

- [x] M11.01 Kontrak sinkronisasi roadmap ↔ GitHub Issues & otoritas field. [Bukti](docs/roadmap/evidence/M11.01.md)
- [x] M11.02 JSON Schema task tracking & cross-doc validator (148+65 tasks). [Bukti](docs/roadmap/evidence/M11.02.md)
- [ ] M11.03 Planner dry-run & apply tanpa duplikasi (123/123 lokal; tunggu remote backfill & repeat no-op). [Bukti](docs/roadmap/evidence/M11.03.md)
- [ ] M11.04 Sinkronisasi isi issue lengkap, milestone, label, dependencies (tunggu full projection & remote metadata). [Bukti](docs/roadmap/evidence/M11.04.md)
- [ ] M11.05 Pelihara catatan manusia di luar managed markers (tunggu live read-back). [Bukti](docs/roadmap/evidence/M11.05.md)
- [x] M11.06 Workflow sync terjadwal, push-triggered, manual + bounded continuation (ditutup 2026-12-02). [Bukti](docs/roadmap/evidence/M11.06.md)
- [ ] M11.07 Lifecycle issue berbasis evidence/CI/promosi/release (tunggu hosted close/recovery & audit 29 issues). [Bukti](docs/roadmap/evidence/M11.07.md)
- [ ] M11.08 Maintainer status input tanpa eksekusi kode lewat issue (tunggu App config & redelivery pilot). [Bukti](docs/roadmap/evidence/M11.08.md)
- [ ] M11.09 Dashboard kemajuan (`/roadmap`) & Projects projection (tunggu promosi & token scope). [Bukti](docs/roadmap/evidence/M11.09.md)
- [ ] M11.10 PR `dev → main` otomatis dengan task, test, release plan, risiko (tunggu `workflow_run` di `main`). [Bukti](docs/roadmap/evidence/M11.10.md)
- [ ] M11.11 Auto-merge profesional dengan expected SHA, required checks, review policy (tunggu CODEOWNER approval). [Bukti](docs/roadmap/evidence/M11.11.md)
- [x] M11.12 Aturan commit/push per unit pekerjaan selesai + no-op no empty commit. [Bukti](docs/roadmap/evidence/M11.12.md)
- [ ] M11.13 Integrasi commit/push, version bump, docs, issue sync tanpa loop (tunggu M7.05). [Bukti](docs/roadmap/evidence/M11.13.md)
- [ ] M11.14 End-to-end siklus roadmap → issue → commit → CI → PR → release → status (tunggu backfill & release). [Bukti](docs/roadmap/evidence/M11.14.md)
- [ ] M11.15 Runbook audit/recovery & `lifecycleStateDrift` detector (tunggu pagination >100 & M11.14). [Bukti](docs/roadmap/evidence/M11.15.md)

## M12 — ISP Infrastructure Contract & Swarm Execution

Microtask polyglot untuk cloud-agent, RADIUS/AAA, ACS/TR-069 dan telemetry. Detail: [13-isp-infrastructure.md](docs/roadmap/13-isp-infrastructure.md). Desain: `docs/architecture/ISP_INTEGRATION_BRAINSTORM.md`.

- [x] M12.01 ISP contract manifest and milestone skeleton. [Bukti](docs/roadmap/evidence/M12.01.md)
- [x] M12.02 Create protobuf directory and Buf workspace files. [Bukti](docs/roadmap/evidence/M12.02.md)
- [x] M12.03 Define base identity and revision contract. [Bukti](docs/roadmap/evidence/M12.03.md)
- [x] M12.04 Define cloud service contract extension. [Bukti](docs/roadmap/evidence/M12.04.md)
- [x] M12.05 Define RADIUS protocol enum contract. [Bukti](docs/roadmap/evidence/M12.05.md)
- [x] M12.06 Define RADIUS desired-state contract. [Bukti](docs/roadmap/evidence/M12.06.md)
- [x] M12.07 Define RADIUS observed-state contract. [Bukti](docs/roadmap/evidence/M12.07.md)
- [x] M12.08 Define RADIUS control service. [Bukti](docs/roadmap/evidence/M12.08.md)
- [x] M12.09 Define CWMP envelope contract.
- [x] M12.10 Define CWMP inform and parameter messages.
- [x] M12.11 Define ACS desired-state contract.
- [x] M12.12 Define ACS observed-state contract.
- [x] M12.13 Define ACS control service. [Bukti](docs/roadmap/evidence/M12.13.md)
- [x] M12.14 Define telemetry envelope contract. [Bukti](docs/roadmap/evidence/M12.14.md)
- [x] M12.15 Define flow and protocol telemetry payloads. [Bukti](docs/roadmap/evidence/M12.15.md)
- [x] M12.16 Define telemetry collector desired-state contract.
- [x] M12.17 Define telemetry query service. [Bukti](docs/roadmap/evidence/M12.17.md)
- [x] M12.18 Create RADIUS conformance fixture schema and happy path.
- [x] M12.19 Create ACS conformance fixture schema and bootstrap inform. [Bukti](docs/roadmap/evidence/M12.19.md)
- [x] M12.20 Create telemetry conformance fixture schema and enrichment. [Bukti](docs/roadmap/evidence/M12.20.md)
- [x] M12.21 Add contract generation CI validation. [Bukti](docs/roadmap/evidence/M12.21.md)
- [x] M12.22 Add TS conformance runner. [Bukti](docs/roadmap/evidence/M12.22.md)
- [x] M12.23 Add Go conformance runner skeleton. [Bukti](docs/roadmap/evidence/M12.23.md)
- [x] M12.24 Create universal swarm execution packet. [Bukti](docs/roadmap/evidence/M12.24.md)

## M13 — RADAR Network Analytics Integration

Microtask untuk integrasi RADAR (MikroTik network analytics) ke MoonWitness sebagai telemetry collector dan network visibility layer. Detail: [14-radar-integration.md](docs/roadmap/14-radar-integration.md).

- [ ] M13.01 RADAR integration manifest and milestone skeleton. [Bukti](docs/roadmap/evidence/M13.01.md)
- [ ] M13.02 Add Go toolchain and CI for radar adapter. [Bukti](docs/roadmap/evidence/M13.02.md)
- [ ] M13.03 Define radar telemetry source type extension. [Bukti](docs/roadmap/evidence/M13.03.md)
- [ ] M13.04 Implement radar → TelemetryEnvelope adapter (discovery). [Bukti](docs/roadmap/evidence/M13.04.md)
- [ ] M13.05 Implement radar → TelemetryEnvelope adapter (classification). [Bukti](docs/roadmap/evidence/M13.05.md)
- [ ] M13.06 Implement radar → TelemetryEnvelope adapter (accounting). [Bukti](docs/roadmap/evidence/M13.06.md)
- [ ] M13.07 Create radar adapter conformance fixtures. [Bukti](docs/roadmap/evidence/M13.07.md)
- [ ] M13.08 Radar adapter as telemetry collector service. [Bukti](docs/roadmap/evidence/M13.08.md)
- [ ] M13.09 Radar desktop as MoonWitness client app (optional). [Bukti](docs/roadmap/evidence/M13.09.md)
- [ ] M13.10 Radar UI as MoonWitness Board addon (optional). [Bukti](docs/roadmap/evidence/M13.10.md)
- [ ] M13.11 Documentation: radar integration guide. [Bukti](docs/roadmap/evidence/M13.11.md)
- [ ] M13.12 Master checklist update and evidence reconciliation. [Bukti](docs/roadmap/evidence/M13.12.md)

## M14 — AI Gateway & Magpie Integration

Microtask untuk routing AI Gateway (`Seat` + `Strategy` registry) dan import backup Magpie (`.magpie-backup`) ke encrypted vault. Detail: [15-ai-gateway-magpie.md](docs/roadmap/15-ai-gateway-magpie.md).

- [x] M14.01 Magpie backup format parser and fixture. [Bukti](docs/roadmap/evidence/M14.01.md)
- [x] M14.02 Seat and Strategy types with registry. [Bukti](docs/roadmap/evidence/M14.02.md)
- [x] M14.03 Built-in strategies (ordered, cheapest, round_robin) ported to registry. [Bukti](docs/roadmap/evidence/M14.03.md)
- [x] M14.04 Runtime integration — orderProviders uses registry. [Bukti](docs/roadmap/evidence/M14.04.md)
- [x] M14.05 Encrypted vault for provider keys (AES-256-GCM, scrypt). [Bukti](docs/roadmap/evidence/M14.05.md)
- [x] M14.06 Magpie import mapper (bundle → catalog rows, keys → vault). [Bukti](docs/roadmap/evidence/M14.06.md)
- [x] M14.07 CLI command for Magpie backup import (dry-run + apply). [Bukti](docs/roadmap/evidence/M14.07.md)
- [x] M14.08 REST endpoint POST /api/ai/magpie/import (superadmin, multipart). [Bukti](docs/roadmap/evidence/M14.08.md)
- [x] M14.09 ORM schema — add secret_vault_path to ai_providers. [Bukti](docs/roadmap/evidence/M14.09.md)
- [x] M14.10 Plugin integration — resolveVaultSecret in rebuild(). [Bukti](docs/roadmap/evidence/M14.10.md)
- [x] M14.11 Board UI — AI Gateway page with Providers, Keys, Routing, Import tabs. [Bukti](docs/roadmap/evidence/M14.11.md)
- [x] M14.12 ADR 0007 — Magpie backup import decisions. [Bukti](docs/roadmap/evidence/M14.12.md)
- [x] M14.13 Product plan updated with Magpie routing shape and import flow. [Bukti](docs/roadmap/evidence/M14.13.md)
- [x] M14.14 Full test suite green (ai-routing, orm-ai-routing, api). [Bukti](docs/roadmap/evidence/M14.14.md)
- [ ] M14.15 End-to-end verification with user's real Magpie backup (pending permission).
- [ ] M14.16 Routing groups entity (Magpie groups → activatable route plan). [Bukti](docs/roadmap/evidence/M14.16.md)
- [ ] M14.17 Multiple models per provider (carry remaining models from Magpie). [Bukti](docs/roadmap/evidence/M14.17.md)
- [ ] M14.18 Per-tenant vault (blast radius isolation for paying customers). [Bukti](docs/roadmap/evidence/M14.18.md)
- [ ] M14.19 Allowance model (Magpie pace, credits, windows, lapsing, renewal). [Bukti](docs/roadmap/evidence/M14.19.md)
- [ ] M14.20 Owner confirmation on ADR 0006 vs stale exporter files. [Bukti](docs/roadmap/evidence/M14.20.md)
- [x] M14.21 Documentation indexes rebuilt (decisions, engineering). [Bukti](docs/roadmap/evidence/M14.21.md)

## K — Local AI Knowledge Rebuild (K0–K9)

Track ADR 0004 (65 task). Kartu detail: [12-local-ai-rebuild.md](docs/roadmap/12-local-ai-rebuild.md).

- [x] K0-001 Centralization ADR & deployment boundary. [K0-001](docs/roadmap/evidence/K0-001-002.md)
- [x] K0-002 Exact-SHA XIV baseline & local capability survey. [K0-002](docs/roadmap/evidence/K0-001-002.md)
- [x] K0-003 Canonical boundaries & domain ownership matrix. [Bukti](docs/roadmap/evidence/K0-003.md)
- [x] K0-004 Legal rights & source ingestion policy. [Bukti](docs/roadmap/evidence/K0-004.md)
- [x] K0-005 Witness privacy consent & minor-safety policy. [Bukti](docs/roadmap/evidence/K0-005.md)
- [x] K0-006 Legacy knowledge inventory (rebuild locally, no legacy import). [Bukti](docs/roadmap/evidence/K0-006.md)
- [x] K0-007 Task lifecycle & local-agent trust contract. [Bukti](docs/roadmap/evidence/K0-007.md)
- [x] K1-001 Knowledge record types & JSON schemas. [Bukti](docs/roadmap/evidence/K1-001.md)
- [x] K1-002 Canonical ID/alias grammar & resolver. [Bukti](docs/roadmap/evidence/K1-002.md)
- [x] K1-003 Source artifact & rights schemas. [Bukti](docs/roadmap/evidence/K1-003.md)
- [x] K1-004 PROV-based activity & evidence contracts. [Bukti](docs/roadmap/evidence/K1-004.md)
- [x] K1-005 Standalone offline knowledge validator CLI. [Bukti](docs/roadmap/evidence/K1-005.md)
- [x] K1-006 Deterministic canonical JSON & snapshot hashing. [Bukti](docs/roadmap/evidence/K1-006.md)
- [x] K1-007 Independent ontology/corpus schema versioning. [Bukti](docs/roadmap/evidence/K1-007.md)
- [x] K2-001 Deterministic offline ingestion adapter. [Bukti](docs/roadmap/evidence/K2-001.md)
- [x] K2-002 Content-addressed raw artifact store. [Bukti](docs/roadmap/evidence/K2-002.md)
- [x] K2-003 Dataset release manifest & rollback pointers. [Bukti](docs/roadmap/evidence/K2-003.md)
- [x] K2-004 Revelation identity vs canon/edition ontology. [Bukti](docs/roadmap/evidence/K2-004.md)
- [x] K2-005 First rights-cleared Qur’an passage slice. [Bukti](docs/roadmap/evidence/K2-005.md)
- [x] K2-006 Second-source textual witness sample with edition guard. [Bukti](docs/roadmap/evidence/K2-006.md)
- [x] K2-007 Source/citation lookup API & SDK. [Bukti](docs/roadmap/evidence/K2-007.md)
- [x] K2-008 Corpus offline rebuild & snapshot certification. [Bukti](docs/roadmap/evidence/K2-008.md)
- [x] K3-001 Assertion with scope, polarity, epistemic status. [Bukti](docs/roadmap/evidence/K3-001.md)
- [x] K3-002 Evidence links & exact source selectors. [Bukti](docs/roadmap/evidence/K3-002.md)
- [x] K3-003 Alias/identity reconciliation with human decision. [Bukti](docs/roadmap/evidence/K3-003.md)
- [x] K3-004 Typed reviewed relation graph projection. [Bukti](docs/roadmap/evidence/K3-004.md)
- [x] K3-005 Research review & immutable decision event flow. [Bukti](docs/roadmap/evidence/K3-005.md)
- [x] K3-006 Cross-domain explanation & alternative hypothesis API. [Bukti](docs/roadmap/evidence/K3-006.md)
- [x] K3-007 Evidence-aware duplicate scoring candidates (scorer & API lokal ada; tenant isolation shared-release & old-ID map terbuka). [Bukti](docs/roadmap/evidence/K3-007.md)
- [x] K4-001 Text segmentation & lexical metadata with offsets. [Bukti](docs/roadmap/evidence/K4-001.md)
- [x] K4-002 Polarity/speaker/quotation semantic annotation. [Bukti](docs/roadmap/evidence/K4-002.md)
- [x] K4-003 Pure Asma source-derived POC (golden Q7:46 + method_policy; human method & K3-005 review terbuka). [Bukti](docs/roadmap/evidence/K4-003.md)
- [x] K4-004 Semantic RUH/HIZAB concept scope & mappings (kontrak bukti berjalan; mappings terbuka). [Bukti](docs/roadmap/evidence/K4-004.md)
- [ ] K4-005 Four-tradition cross-reference alignment candidates (persisted internal candidates ada; review route terbuka). [Bukti](docs/roadmap/evidence/K4-005.md)
- [ ] K4-006 Semantics benchmark & drift ledger.
- [x] K5-001 Local-only memory/archive ingestion manifest. [Bukti](docs/roadmap/evidence/K5-001.md)
- [x] K5-002 Privacy redaction, revocation & retention controls. [Bukti](docs/roadmap/evidence/K5-002.md)
- [x] K5-003 Witness original/correction/provenance domain (model & guard ada; scoped endpoints & privacy review terbuka). [Bukti](docs/roadmap/evidence/K5-003.md)
- [x] K5-004 Story, episode, page/media manifest contracts (synthetic store & local WEBP ref ada; lifecycle & public render terbuka). [Bukti](docs/roadmap/evidence/K5-004.md)
- [ ] K5-005 Character canon & personal terminology reconciliation (kontrak ada; belum ditegakkan di write/read path). [Bukti](docs/roadmap/evidence/K5-005.md)
- [ ] K5-006 33-BUG registry recovery & alias conflict review.
- [ ] K6-001 Mizan blueprint evaluation & policy boundary ADR.
- [ ] K6-002 Scoped analytic responsibility engine (optional).
- [ ] K6-003 BUG case workflow reuse & action/outcome models.
- [ ] K6-004 Child protection & publication risk gates.
- [ ] K6-005 Evidence-backed outcome verification.
- [x] K7-001 Local AI runtime adapter contract (disabled default). [Bukti](docs/roadmap/evidence/K7-001.md)
- [ ] K7-002 Hardware survey & model artifact registry (empty registry tercatat; artifact/license review terbuka). [Bukti](docs/roadmap/evidence/K7-002.md)
- [x] K7-003 Permission-scoped local retrieval & chunks (Q7:46 authenticated retrieval). [Bukti](docs/roadmap/evidence/K7-003.md)
- [ ] K7-004 Staging-only structured suggestion workflow (route list/read & generic denial ada; review decision terbuka). [Bukti](docs/roadmap/evidence/K7-004.md)
- [ ] K7-005 Prompt injection & action isolation (`LMI-01..13`, `SCH-01..07`, matrix 97 cells lulus lokal; model eval terbuka). [Bukti](docs/roadmap/evidence/K7-005.md)
- [ ] K7-006 Local AI evaluation & model-outage certification (boundary 503/429 teruji; model nyata & OS egress denial terbuka). [Bukti](docs/roadmap/evidence/K7-006.md)
- [ ] K8-001 Knowledge explorer in Board (live pilot lokal lulus; screen-reader & hosted gate terbuka). [Bukti](docs/roadmap/evidence/K8-001.md)
- [ ] K8-002 Witness/editorial workbench & poster pages (private editor ada; provenance, poster, approval terbuka). [Bukti](docs/roadmap/evidence/K8-002.md)
- [ ] K8-003 Approved publication read API.
- [ ] K8-004 Public website minimal knowledge shell.
- [ ] K8-005 Role-safe case/status & submission prototype.
- [ ] K8-006 Editorial/publication revision & takedown support.
- [ ] K9-001 Exact-SHA full knowledge & app CI gate.
- [ ] K9-002 Source license, PII, secrets & dependency scan.
- [ ] K9-003 Migration, interrupted-write & backup/restore drill.
- [ ] K9-004 Offline egress-denial certification.
- [ ] K9-005 Measured performance & capacity decision.
- [ ] K9-006 Protected promotion & rollback-ready release.
- [ ] K9-007 Publication-production go/no-go assessment.

## M18 — PaaS Control Plane & Coolify Adapter (v1 + v2)

Control plane PaaS pluggable (Coolify v4, Dokploy, Portainer, Docker SSH), service blueprints, HMAC webhooks, approval gate, dan backup Garage/S3. Detail: [19-paas-control-plane.md](docs/roadmap/19-paas-control-plane.md).

- [x] M18.01 ADR 0008 & @moonwitness/orm-paas ORM catalog. [Bukti](docs/roadmap/evidence/M18.01.md)
- [x] M18.02 Pluggable PaasDriverRegistry, egress guard, AES-256-GCM vault & cloud_agent stub. [Bukti](docs/roadmap/evidence/M18.02.md)
- [x] M18.03 Coolify v4 REST adapter with circuit breaker, log redaction & masked envs. [Bukti](docs/roadmap/evidence/M18.03.md)
- [x] M18.04 Fastify /api/paas/* control-plane routes, protected_self guard & offline tests. [Bukti](docs/roadmap/evidence/M18.04.md)
- [x] M18.05 Board /board/paas UI (Connectors, Services, Audit Log) & navigation wiring. [Bukti](docs/roadmap/evidence/M18.05.md)
- [x] M18.06 Workspace CI, Dockerfile manifests, docs/diagrams & architecture boundary wiring. [Bukti](docs/roadmap/evidence/M18.06.md)
- [x] M18.07 ORM paas.blueprint & paas.provision_job models in @moonwitness/orm-paas. [Bukti](docs/roadmap/evidence/M18.07.md)
- [x] M18.08 Coolify v4 provisioning driver & 1-click service catalog recipes. [Bukti](docs/roadmap/evidence/M18.08.md)
- [x] M18.09 Provisioning API route & Board 1-click Service Catalog deploy wizard. [Bukti](docs/roadmap/evidence/M18.09.md)
- [x] M18.10 Coolify HMAC webhook receiver & real-time workload status sync. [Bukti](docs/roadmap/evidence/M18.10.md)
- [x] M18.11 Scheduled PaaS sync job & WhatsApp/notification deploy-failure alerting. [Bukti](docs/roadmap/evidence/M18.11.md)
- [x] M18.12 Production Approval Gate integrating orm-workflow/orm-request. [Bukti](docs/roadmap/evidence/M18.12.md)
- [x] M18.13 Dokploy REST connector driver registered in PaasDriverRegistry. [Bukti](docs/roadmap/evidence/M18.13.md)
- [x] M18.14 Portainer API connector driver for Docker/Swarm stacks. [Bukti](docs/roadmap/evidence/M18.14.md)
- [x] M18.15 Agentless docker_ssh connector driver for bare Linux VPS hosts. [Bukti](docs/roadmap/evidence/M18.15.md)
- [x] M18.16 Cloudflare DNS & Tunnel companion hook for automated service ingress. [Bukti](docs/roadmap/evidence/M18.16.md)
- [x] M18.17 Live Coolify v4 operator onboarding runbook, smoke check & protected_self lock. [Bukti](docs/roadmap/evidence/M18.17.md)
- [x] M18.18 Unified PaaS database backup to Garage/S3 & automated restore-drill. [Bukti](docs/roadmap/evidence/M18.18.md)

## M19 — AI DevOps Operator & HITL Triage

Root-cause triage insiden PaaS via Own AI Gateway dengan sanitasi log dan human-in-the-loop approval. Detail: [20-ai-devops-operator.md](docs/roadmap/20-ai-devops-operator.md).

- [ ] M19.01 ORM paas.incident & paas.remediation_proposal models.
- [ ] M19.02 Container log sanitizer & prompt-injection isolation boundary.
- [ ] M19.03 Auto Root-Cause Triage worker via Own AI Gateway (@moonwitness/ai-routing).
- [ ] M19.04 Human-in-the-Loop Action Proposal engine (non-destructive proposals only).
- [ ] M19.05 Fastify /api/paas/incidents & proposal approve/reject routes with RBAC.
- [ ] M19.06 Board /board/paas AI Incident Triage panel & Approve/Dismiss Action Card.
- [ ] M19.07 WhatsApp & notification incident digest with safe Board approval deep-links.
- [ ] M19.08 Adversarial prompt-injection & AI DevOps safety-harness test suite.

## M20 — PaaS ISP Cloud-Agent Bridge

Bridge mTLS/gRPC driver cloud_agent ke kontrak ISP M12/M13 (RADIUS/AAA, ACS/TR-069, Telemetry) tanpa overlap dengan Coolify. Detail: [21-paas-cloud-agent-bridge.md](docs/roadmap/21-paas-cloud-agent-bridge.md).

- [ ] M20.01 cloud_agent mTLS/gRPC transport contract with FencingToken & Revision.
- [ ] M20.02 Implement live cloud_agent testConnection & ISP edge workload discovery.
- [ ] M20.03 RADIUS/AAA control bridge mapping M12 RadiusControlService contracts.
- [ ] M20.04 ACS/TR-069 CWMP bridge mapping M12 AcsControlService contracts.
- [ ] M20.05 Flow Telemetry query bridge mapping M12 TelemetryQueryService.
- [ ] M20.06 Unified /board/paas ISP Edge view alongside Coolify workloads.
- [ ] M20.07 End-to-end M12 conformance fixture suite for cloud_agent driver.
- [ ] M20.08 Coolify + Go cloud-agent fleet co-existence operations guide.

## M21 — Multi-Tenant PaaS Quota & Billing

Kebijakan kuota per-company, ledger usage metering, agregasi billing terpadu, dan portal white-label tenant. Detail: [22-paas-multi-tenant-billing.md](docs/roadmap/22-paas-multi-tenant-billing.md).

- [ ] M21.01 ORM paas.quota_policy & paas.usage_event ledger models.
- [ ] M21.02 Per-company PaaS quota enforcement & usage metering middleware.
- [ ] M21.03 Unified tenant usage & billing summary API (AI + WhatsApp + S3 + PaaS).
- [ ] M21.04 White-label tenant API projection hiding upstream PaaS hosts & credentials.
- [ ] M21.05 White-label tenant PaaS self-service portal UI in Board.
- [ ] M21.06 Cross-tenant isolation & privilege-escalation negative security test suite.
- [ ] M21.07 Multi-tenant PaaS operations guide & WIP module hygiene disposition.

## Pemeliharaan Jangka Panjang

| Frekuensi        | Pekerjaan                                                                | Bukti                      |
| ---------------- | ------------------------------------------------------------------------ | -------------------------- |
| Setiap perubahan | Quality, test relevan, docs drift, security checks                       | CI summary pada SHA        |
| Setiap promosi   | Suite penuh, versi/changelog, kontrak/kompatibilitas                     | Promotion gate             |
| Setiap release   | Artefak immutable, provenance, Pages, sync branch                        | Release manifest + run URL |
| Mingguan         | Dependency candidates, security rescan, browser/regression tambahan      | Maintenance summary        |
| Bulanan          | Restore drill, permission drift, flaky tests, bundle/perf, biaya/retensi | Review dengan tindakan     |
| Kuartalan        | Dukungan runtime, threat model, arsitektur, a11y, relevansi roadmap      | Keputusan diperbarui       |
