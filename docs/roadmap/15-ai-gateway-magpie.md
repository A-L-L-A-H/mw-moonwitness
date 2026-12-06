---
title: 'M14 — AI Gateway Magpie routing & import'
description: 'Implementasi pola routing Magpie (Seat + Strategy registry) di MoonWitness, dan import backup Magpie (.magpie-backup) lewat UI Board dengan aturan no-credential-di-DB (ADR 0005).'
audience: 'developer'
status: 'active'
owner: 'roadmap'
lastVerified: '2026-12-06'
tags: ['roadmap', 'ai-gateway', 'magpie', 'routing', 'backup', 'import', 'board', 'vault']
generated: false
---

# M14 — AI Gateway Magpie routing & import

Milestone ini menutup gap yang diminta owner: router MoonWitness mengikuti **pola yang sama dengan Magpie** (`Seat` + `Strategy` registry), dan backup Magpie bisa **di-import lewat UI Board** tanpa mengetik ulang kredensial, tanpa melanggar ADR 0005 (tidak ada kredensial di kolom DB).

Rujukan: product plan [`ai-gateway-product-plan.md`](../engineering/ai-gateway-product-plan.md) §14, ADR [0005](../decisions/0005-ai-provider-catalog-and-egress.md), ADR [0006](../decisions/0006-own-ai-gateway.md), ADR [0007](../decisions/0007-magpie-backup-import.md).

**Supersedes:** `docs/planning/todo-ai-gateway-magpie.md` (the draft planner with 21 unchecked items).
**Linked from:** `docs/roadmap/tasks.json` manifest (M14 entry), `ROADMAP.md` (M14 checkbox section to be added), each task's `detailFile` and `evidence` fields.
**User instruction:** "salah harusnya buat juga task.json .. todo todo di root itu mau di hapus semua .. dan di rekonsibliasi ke task jeson sekalian saja di masukan" + "/goal kerjakan sampai selesai"

## Microtask

## M14.01 — AI Gateway: Magpie backup format parser and fixture

- **Depends on:** none.
- **Output:** `packages/ai-routing/src/magpie-backup.ts`, `packages/ai-routing/tests/fixtures/test.magpie-backup`, `packages/ai-routing/tests/magpie-backup.test.ts`
- **Acceptance:** parser membuka file backup Magpie asli (v1/v2, AES-256-GCM + PBKDF2-SHA256 600k), menolak passphrase salah, menolak versi >2, membaca gzipped usage log; tidak ada kunci di log/store.

### Langkah pelaksanaan

1. Implementasikan parser `readMagpieBackup` menggunakan Node `crypto` (tanpa dependensi baru).
2. Buat fixture dari `magpie backup` binary v0.1.5747 (passphrase `fixture-passphrase-123`, provider `acme` / `https://api.acme.test/v1` / model `gpt-4o-mini`).
3. Tes round-trip fixture; map error `ErrPassphrase`/`ErrCorrupt` ke error domain.

### Verifikasi dan syarat selesai

- `bun test packages/ai-routing/tests/magpie-backup.test.ts` hijau.
- `bun run typecheck` lulus.

## M14.02 — AI Gateway: Seat and Strategy types with registry

- **Depends on:** M14.01.
- **Output:** `packages/ai-routing/src/strategies/seat.ts`, `packages/ai-routing/src/strategies/strategy.ts`, `packages/ai-routing/src/strategies/registry.ts`
- **Acceptance:** tipe `Seat` (subset Magpie: key, weight, used, resting, spent, tokens, costPerRequest, priority, ttft, tps) dan `Strategy` (`order(pool, seats)` + flags `exact`, `byPrice`, `bySpeed`, `byUse`, `byFree`); registry `registerStrategy`, `findStrategy`, `isStrategyServed`, `applyStrategy` (gagal terbuka ke urutan asli bila order bukan permutasi atau strategy melempar).

### Langkah pelaksanaan

1. Buat file `seat.ts`, `strategy.ts`, `registry.ts` di `packages/ai-routing/src/strategies/`.
2. `applyStrategy` memvalidasi urutan adalah permutasi indeks; gagal terbuka ke identity.
3. Export semua tipe dan fungsi dari `packages/ai-routing/src/index.ts`.

### Verifikasi dan syarat selesai

- `bun test packages/ai-routing/tests/strategies.test.ts` (tests registry) hijau.
- `bun run typecheck` lulus.

## M14.03 — AI Gateway: Built-in strategies (ordered, cheapest, round_robin) ported to registry

- **Depends on:** M14.02.
- **Output:** `packages/ai-routing/src/strategies/builtin.ts`, `packages/ai-routing/tests/strategies.test.ts`
- **Acceptance:** tiga strategi lama dipindah ke registry: `priority` → `orderedStrategy` (priority asc, tie key), `cheapest` → `cheapestStrategy` (`byPrice: true`, cost asc → priority → key), `round_robin` → `roundStrategy` (identitas; rotasi di runtime). Perilaku byte-identik dengan sebelum refactor. `BUILTIN_STRATEGIES` map + `registerBuiltinStrategies()`.

### Langkah pelaksanaan

1. Implementasikan `orderedStrategy`, `cheapestStrategy`, `roundStrategy` di `builtin.ts`.
2. Daftarkan via `registerBuiltinStrategies()` saat package di-load.
3. Tes: urutan priority, urutan cheapest, tiga nama served, gagal-terbuka (throw/duplicate/short/out-of-range), register stack/unwind, double-remove ignored.

### Verifikasi dan syarat selesai

- `bun test packages/ai-routing/tests/strategies.test.ts` 7/7 hijau.
- Tes lama `packages/ai-routing` tetap hijau.

## M14.04 — AI Gateway: Runtime integration — orderProviders uses registry

- **Depends on:** M14.03.
- **Output:** `packages/ai-routing/src/runtime.ts`, `packages/ai-routing/src/index.ts` (exports)
- **Acceptance:** `orderProviders` memakai `findStrategy` + `applyStrategy`; `round_robin` rotasi via `cursor`; strategi lain kembali ordered pool; kontrak `RoutedResult` tidak berubah; circuit breaker, budget ledger, egress policy tak tersentuh.

### Langkah pelaksanaan

1. Edit `runtime.ts`: import `applyStrategy`, `findStrategy`, `type Seat`, `registerBuiltinStrategies`.
2. Panggil `registerBuiltinStrategies()` setelah `DEFAULT_DIALECT` export.
3. Ganti `orderProviders` dengan versi berbasis registry (lihat product plan §14.1).
4. Export `Seat`, `Strategy`, registry fungsi, builtin strategi dari `index.ts`.

### Verifikasi dan syarat selesai

- `bun test packages/ai-routing` 77/77 hijau.
- `bun run typecheck` lulus.

## M14.05 — AI Gateway: Encrypted vault for provider keys (AES-256-GCM, scrypt)

- **Depends on:** M14.01.
- **Output:** `apps/api/src/ai/provider-vault.ts`, `apps/api/tests/provider-vault.test.ts`
- **Acceptance:** vault file AES-256-GCM, kunci scrypt dari `MW_VAULT_KEY`; `writeProviderVault`, `readProviderVault`, `readProviderKey`; file mode `0o600`, dir `0o700`; tidak menimpa vault yang tak bisa dibuka; plaintext tidak pernah ke disk; salah master key → gagal tertutup; key sebelumnya survive write kedua.

### Langkah pelaksanaan

1. Implementasikan `provider-vault.ts` dengan konstanta `FORMAT`, `VERSION`, `KEY_BYTES=32`, `NONCE_BYTES=12`, `TAG_BYTES=16`, `MIN_MASTER_KEY_LENGTH=32`.
2. Tes: plaintext tidak di disk, key sebelumnya survive, wrong master key fails closed, missing/short master key fails closed, tampered file fails closed, unknown code → undefined.

### Verifikasi dan syarat selesai

- `bun test apps/api/tests/provider-vault.test.ts` 6/6 hijau.
- `bun run typecheck` lulus.

## M14.06 — AI Gateway: Magpie import mapper (bundle → catalog rows, keys → vault)

- **Depends on:** M14.01, M14.05.
- **Output:** `apps/api/src/ai/magpie-import.ts`, `apps/api/tests/magpie-import.test.ts` (mapper unit tests)
- **Acceptance:** `planMagpieImport(bundle)` → `{rows, keys, groups, warnings, skipped}`; `MagpieImportRow` includes `secret_vault_path` dan `enabled: false`; satu provider Magpie = satu baris katalog (model pertama); `catalogCode()` lowercases + strip ke `^[a-z][a-z0-9_]{1,39}$`; priority `order.indexOf(id)*10+10` else `(index+1)*100`; `secret_ref = MW_AI_SECRET_MAGPIE_<CODE>`; skipped sections dilaporkan nama per bagian (signIns/usage/memory/agentFiles/library).

### Langkah pelaksanaan

1. Implementasikan mapper murni di `magpie-import.ts` (tanpa I/O).
2. URL pertama usable dari chat/responses/anthropic/gemini.
3. Tes unit: 4 mapper tests + 4 route tests (non-superadmin 403, wrong passphrase 400 nothing written, fixture import → 1 disabled row + key in vault, second import idempotent).

### Verifikasi dan syarat selesai

- `bun test apps/api/tests/magpie-import.test.ts` 8/8 hijau.

## M14.07 — AI Gateway: CLI command for Magpie backup import (dry-run + apply)

- **Depends on:** M14.06.
- **Output:** `apps/api/src/commands/import-magpie-backup.ts`, `apps/api/package.json` script `ai:import-magpie-backup`
- **Acceptance:** CLI baca passphrase dari `MW_MAGPIE_PASSPHRASE` env (bukan argv); `--vault <absolute path>` required; `--apply` opt-in; 14 kolom output; usage dokumentasi di header file.

### Langkah pelaksanaan

1. Implementasikan command dengan pola `import-ai-providers.ts`.
2. Register script di `package.json`.
3. Dry-run default, `--apply` menulis ke DB dan vault.

### Verifikasi dan syarat selesai

- `bun run ai:import-magpie-backup --help` menampilkan usage.
- Dry-run tidak menulis; `--apply` menulis.

## M14.08 — AI Gateway: REST endpoint POST /api/ai/magpie/import (superadmin, multipart)

- **Depends on:** M14.06.
- **Output:** `apps/api/src/routes/magpie-import.routes.ts`, `apps/api/tests/magpie-import.test.ts` (route tests)
- **Acceptance:** multipart limits `{fileSize: 20MB, files: 1, fields: 4, fieldSize: 512}`; field `backup` (file) + `passphrase` (text); superadmin-only via `requireSuperadmin`; response `{inserted, already_present, warnings, skipped, groups}`; panggil `fastify.ai.refresh()` saat ada row inserted.

### Langkah pelaksanaan

1. Implementasikan route dengan validasi multipart.
2. Proteksi superadmin.
3. Tes route: non-superadmin 403, wrong passphrase 400, fixture import 1 disabled row + key in vault, second import idempotent.

### Verifikasi dan syarat selesai

- `bun test apps/api/tests/magpie-import.test.ts` 8/8 hijau.

## M14.09 — AI Gateway: ORM schema — add secret_vault_path to ai_providers

- **Depends on:** M14.05.
- **Output:** `packages/orm-ai-routing/src/models.ts`, `packages/orm-ai-routing/src/endpoint.ts`, `packages/orm-ai-routing` build
- **Acceptance:** field `secret_vault_path` (string, optional, label/help, tanpa `optional`/`maxLength` di `fields.string`) setelah `secret_ref`; `AiProviderRow` type punya `readonly secret_vault_path?: string | null`; `bun --filter @moonwitness/orm-ai-routing build` lulus.

### Langkah pelaksanaan

1. Tambah field di `models.ts` setelah `secret_ref` dengan label/help.
2. Update `endpoint.ts` type `AiProviderRow`.
3. Rebuild package agar kolom masuk ke `dist/`.

### Verifikasi dan syarat selesai

- `bun --filter @moonwitness/orm-ai-routing build` exit 0.
- `bun test packages/orm-ai-routing` 23/23 hijau.

## M14.10 — AI Gateway: Plugin integration — resolveVaultSecret in rebuild()

- **Depends on:** M14.09.
- **Output:** `apps/api/src/plugins/ai-routing.plugin.ts`, `apps/api/src/plugins/ai-routing.fastify.ts`, `apps/api/src/app.ts`
- **Acceptance:** `AiRuntimeOptions` tambah `resolveVaultSecret?` + `vaultSecrets?: Readonly<Record<string,string>>`; `buildRoutingConfig` **synchronous** (pakai `options.vaultSecrets?.[row.code]` fallback `resolveSecret`); `rebuild()` async loop `await options.resolveVaultSecret(row)` untuk enabled rows dengan `secret_vault_path`; `AiRoutingPluginOptions` forward `resolveVaultSecret`; `app.ts` register `magpieImportRoutes` dengan `vaultPath` dari options/env; `resolveVaultSecret` baca via `readProviderKey(vaultPath, row.code, process.env.MW_VAULT_KEY)`.

### Langkah pelaksanaan

1. Tambah `resolveVaultSecret` dan `vaultSecrets` di plugin options.
2. `buildRoutingConfig` tetap sync; vault I/O di `rebuild()`.
3. `app.ts` register import route dan provide `resolveVaultSecret`.

### Verifikasi dan syarat selesai

- `bun test apps/api` 545/545 hijau (termasuk 5 tes lama ai-routing.plugin).
- `bun run typecheck` lulus.

## M14.11 — AI Gateway: Board UI — AI Gateway page with Providers, Keys, Routing, Import tabs

- **Depends on:** M14.08.
- **Output:** `apps/board/src/app/board/ai-gateway/page.tsx`, `apps/board/src/board-pages/ai-gateway-page.tsx`, `apps/board/src/components/layout/app-shell.tsx` (nav item)
- **Acceptance:** halaman `/board/ai-gateway` 4 tab: Providers (tabel katalog), Keys (secret_ref + penjelasan vault), Routing (mode/strategy/egress/providerCount/allowed_hosts/lastError), Import (file picker `.magpie-backup`, password, submit, hasil per bagian); nav item "AI Gateway" dengan `CodeIcon` setelah WhatsApp.

### Langkah pelaksanaan

1. Buat `page.tsx` route Next.js App Router.
2. Buat `ai-gateway-page.tsx` client component dengan `useQuery` (providers), `useMutation` (import multipart).
3. Tab Providers/Keys/Routing/Import dengan komponen `@moonwitness/ui` (tabs, button, input, label, card, table, badge, toast) + icons (CheckCircleIcon, ErrorIcon, UploadIcon, WarningIcon).
4. Tambah nav item di `app-shell.tsx:128`.

### Verifikasi dan syarat selesai

- `bun run typecheck` di `apps/board` exit 0.
- Superadmin bisa import dari UI, lihat hasil, provider muncul di katalog.

## M14.12 — AI Gateway: ADR 0007 — Magpie backup import decisions (vault, omissions, one-row-per-provider, disabled)

- **Depends on:** M14.06, M14.07, M14.08, M14.11.
- **Output:** `docs/decisions/0007-magpie-backup-import.md`, `docs/decisions/INDEX.md` (regenerated)
- **Acceptance:** ADR mencatat B1 (vault file terenkripsi, bukan DB), B2 (signIns/usage/memory/agentFiles/library dibuang + log per bagian), B3 (satu provider = satu baris, model pertama carry), B4 (ADR 0006 tetap, importer lama dihapus); risiko & verifikasi terdaftar.

### Langkah pelaksanaan

1. Tulis ADR 0007 dengan front matter + sections Context, Decision (B1-B4), Consequences, Risks, Verification.
2. Jalankan `bun scripts/docs/build-index.mjs` untuk regenerate `docs/decisions/INDEX.md`.

### Verifikasi dan syarat selesai

- ADR 0007 ada di `docs/decisions/0007-magpie-backup-import.md`.
- `docs/decisions/INDEX.md` berisi baris 0007.

## M14.13 — AI Gateway: Product plan updated with Magpie routing shape and import flow

- **Depends on:** M14.12.
- **Output:** `docs/engineering/ai-gateway-product-plan.md` (§14 ditambah), `docs/engineering/INDEX.md` (regenerated)
- **Acceptance:** §14.1 bentuk routing (Seat/Strategy/registry table, 3 strategi, allowance belum diport), §14.2 import flow (CLI + Board, 4 keputusan), §14.3 next work (groups, extra models, per-tenant vault).

### Langkah pelaksanaan

1. Tambah §14 ke `ai-gateway-product-plan.md` setelah §13.
2. Jalankan `bun scripts/docs/build-index.mjs` untuk regenerate `docs/engineering/INDEX.md`.

### Verifikasi dan syarat selesai

- §14 ada di product plan.
- `docs/engineering/INDEX.md` updated.

## M14.14 — AI Gateway: Full test suite green (ai-routing, orm-ai-routing, api)

- **Depends on:** M14.11.
- **Output:** `packages/ai-routing` 77/77 tests pass, `packages/orm-ai-routing` 23/23 pass, `apps/api` 545/545 pass, typecheck exit 0
- **Acceptance:** semua test hijau, build lulus, typecheck lulus.

### Langkah pelaksanaan

1. Jalankan `bun test` di tiga package.
2. Jalankan `bun run typecheck` di root.
3. Catat statistik tes.

### Verifikasi dan syarat selesai

- 77 + 23 + 545 = 645 tests pass.
- Typecheck exit 0.

## M14.15 — AI Gateway: End-to-end verification with user's real Magpie backup (pending permission)

- **Depends on:** M14.14.
- **Output:** `docs/roadmap/evidence/M14.15.md` (to be created when owner provides backup)
- **Acceptance:** import file backup asli user → provider dari backup melayani satu request; bukti dicatat di evidence.

### Langkah pelaksanaan

1. Tunggu izin eksplisit dari owner untuk pakai backup asli.
2. Jalankan import via Board atau CLI.
3. Verifikasi request terlayani provider backup.
4. Tulis evidence.

### Verifikasi dan syarat selesai

- Evidence file dibuat setelah izin owner.

## M14.16 — AI Gateway: Routing groups entity (Magpie groups → activatable route plan)

- **Depends on:** M14.14.
- **Output:** Future: `ai_routing_groups` table, group route plan, registry integration
- **Acceptance:** grup backup menghasilkan route plan yang bisa diaktifkan; tidak hanya warning.

### Langkah pelaksanaan

1. Desain tabel `ai_routing_groups` (ORM + migrasi).
2. Integrasi ke registry strategy.
3. UI untuk aktifkan group.

### Verifikasi dan syarat selesai

- Task masa depan; belum dikerjakan.

## M14.17 — AI Gateway: Multiple models per provider (carry remaining models from Magpie)

- **Depends on:** M14.14.
- **Output:** Future: additional catalog rows per provider, UI for model selection
- **Acceptance:** model-model tambahan dari backup Magpie muncul sebagai baris katalog terpisah.

### Langkah pelaksanaan

1. Update mapper untuk carry semua model.
2. UI model selection per provider.

### Verifikasi dan syarat selesai

- Task masa depan; belum dikerjakan.

## M14.18 — AI Gateway: Per-tenant vault (blast radius isolation for paying customers)

- **Depends on:** M14.14.
- **Output:** Future: tenant-scoped vault files, MW_VAULT_KEY per tenant or KMS integration
- **Acceptance:** kredensial terpisah per tenant; blast radius terisolasi.

### Langkah pelaksanaan

1. Desain vault per tenant (file atau KMS).
2. Update `resolveVaultSecret` untuk tenant-aware.

### Verifikasi dan syarat selesai

- Task masa depan; belum dikerjakan.

## M14.19 — AI Gateway: Allowance model (Magpie pace, credits, windows, lapsing, renewal)

- **Depends on:** M14.14.
- **Output:** Future: extend Seat with allowance fields, strategy flags for ByPace/ByWindow/ByCredits
- **Acceptance:** allowance Magpie (window, pace, credit, lapsing, renewal) diport ke Seat/Strategy.

### Langkah pelaksanaan

1. Tambah field allowance ke `Seat`.
2. Tambah flag `byPace`, `byWindow`, `byCredits` ke `Strategy`.
3. Implement strategi `PaceDrain`, `FreeExpiring`, dll.

### Verifikasi dan syarat selesai

- Task masa depan; belum dikerjakan.

## M14.20 — AI Gateway: Owner confirmation on ADR 0006 vs stale exporter files

- **Depends on:** M14.12.
- **Output:** Decision recorded: ADR 0006 stands, stale exporter files removed
- **Acceptance:** keputusan tertulis di ADR 0007 B4; file importer lama yang ADR 0006 sebut dihapus dari tree.

### Langkah pelaksanaan

1. Konfirmasi ke owner: ADR 0006 otoritatif.
2. Catat di ADR 0007 B4.
3. Hapus file importer lama (jika ada di tree).

### Verifikasi dan syarat selesai

- ADR 0007 B4 mencatat keputusan.
- File importer lama tidak ada di tree.

## M14.21 — AI Gateway: Documentation indexes rebuilt (decisions, engineering)

- **Depends on:** M14.13.
- **Output:** `docs/decisions/INDEX.md`, `docs/engineering/INDEX.md` updated via `bun scripts/docs/build-index.mjs`
- **Acceptance:** kedua index regenerated, 0007 row ada di decisions index, product plan updated di engineering index.

### Langkah pelaksanaan

1. Jalankan `bun scripts/docs/build-index.mjs`.
2. Verifikasi output.

### Verifikasi dan syarat selesai

- `docs/decisions/INDEX.md` berisi 0007.
- `docs/engineering/INDEX.md` berisi product plan updated.
