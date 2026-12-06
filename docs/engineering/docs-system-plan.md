---
title: 'Rencana Pembenahan Sistem Dokumentasi'
description: 'Status: Usulan aktif Tanggal baseline: 2026-12-03 Kontrak acuan: docs/CONTRACT.md Pemilik: Documentation maintainers (CODEOWNERS) Relasi roadmap: meneruskan M6 — Dokumentasi; tidak mengubah status centang di ROADMAP.md'
audience: 'developer'
status: 'active'
owner: 'engineering'
lastVerified: '2026-12-03'
tags: ['engineering', 'docs', 'system', 'plan', 'workflow', 'security', 'addon', 'api']
generated: false
---

# Rencana Pembenahan Sistem Dokumentasi

**Status:** Fase 0–2 selesai; Fase 3 berikutnya
**Tanggal baseline:** 2026-12-03
**Kontrak acuan:** [docs/CONTRACT.md](../CONTRACT.md)
**Pemilik:** Documentation maintainers (`CODEOWNERS`)
**Relasi roadmap:** meneruskan [M6 — Dokumentasi](../roadmap/06-documentation.md); tidak mengubah status centang di [ROADMAP.md](../../ROADMAP.md)

Dokumen ini adalah rencana eksekusi, bukan kontrak. Aturan struktur dan validasi tetap di [`CONTRACT.md`](../CONTRACT.md). Setiap fase punya kriteria selesai terukur sehingga pekerjaan bisa dihentikan di batas fase tanpa meninggalkan kondisi setengah jadi.

---

## 1. Tujuan dan ruang lingkup

**Masalah.** Dokumentasi sudah punya kontrak, indeks guide dan validasi link, tetapi belum bisa dipakai seperti wiki: tidak ada akar `docs/`, tidak ada metadata, 15 dokumen tidak punya tautan masuk, satu halaman menguasai 63% bundel portal, 96% byte `docs/` adalah biner, dan tidak ada satu pun pemeriksaan dokumentasi yang berjalan di PR — semuanya baru berjalan setelah merge.

**Sasaran akhir.**

1. Dokumen bisa ditemukan tanpa harus tahu nama filenya (indeks per area + tag).
2. Setiap dokumen punya pemilik, status dan tanggal verifikasi.
3. Portal memuat seluruh dokumentasi tulisan tangan, bukan 20% saja.
4. Ukuran `docs/` turun ke ±4 MB biner tracked tanpa menghilangkan aset.
5. Kesalahan dokumentasi gagal di PR, bukan setelah merge.
6. Instruksi command di dokumentasi selalu bisa dijalankan.

**Di luar ruang lingkup.** Rewriting agar setiap dokumen sempurna, penerjemahan penuh, migrasi ke generator situs statis lain, dan pembersihan riwayat git (`filter-repo`). Riwayat pack tidak berubah oleh rencana ini.

---

## 2. Baseline terukur

Semua angka diukur ulang pada 2026-12-03 dan dapat direproduksi dengan perintah di kolom terakhir.

| #   | Metrik                                            | Nilai                                                                                                                                                  | Cara ukur                                  |
| --- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| 1   | File tracked di `docs/`                           | 550                                                                                                                                                    | `git ls-files docs \| wc -l`               |
| 2   | Komposisi                                         | 299 `.md`, 228 biner, 16 `.json`, 6 `.mmd`                                                                                                             | `git ls-files docs` dikelompokkan ekstensi |
| 3   | Ukuran markdown                                   | 3,23 MB                                                                                                                                                | jumlah `stat` file `.md`                   |
| 4   | Ukuran biner                                      | 67,76 MB (**95,5%** dari byte `docs/`)                                                                                                                 | jumlah `stat` file non-`.md`/`.json`       |
| 5   | Dokumen tulisan tangan (tanpa evidence+generated) | **107 tracked** (113 di disk, termasuk draft belum di-commit)                                                                                          | filter path                                |
| 6   | Halaman di portal                                 | **21** (≈20% dari 107)                                                                                                                                 | `docs/guide/navigation.json`               |
| 7   | YAML front matter                                 | **0 dari 299**                                                                                                                                         | regex `^---\n…\n---`                       |
| 8   | `docs/README.md`                                  | tidak ada                                                                                                                                              | `Test-Path docs/README.md`                 |
| 9   | Area dengan halaman indeks                        | **3 dari 15** top-level (`guide`, `operations`, `roadmap`) + 3 subfolder (`architecture/diagrams`, `design/reference-mockups`, `knowledge/narratives`) | cek `README.md`/`index.md` per direktori   |
| 10  | Dokumen tanpa tautan masuk (non-evidence)         | **15** di `docs/` + 1 di root                                                                                                                          | graf tautan relatif antar `.md` tracked    |
| 11  | Bundel portal                                     | 211.443 B; `generated-models.md` **63,2%**; top-5 **83,4%**                                                                                            | `dist/docs/guide.bundle.json`              |
| 12  | Sebutan `pnpm` di dokumen hidup                   | **198** (2.298 di `roadmap/evidence/` yang frozen)                                                                                                     | hitung `\bpnpm\b` per file                 |
| 13  | Target `bun run` yang tidak ada di `package.json` | **6** (`install`, `workspace`, `vitest`, `scripts`, `11`, `attachments:production-preflight`)                                                          | cocokkan 133 script nyata                  |
| 14  | Bahasa dominan                                    | `guide` 89% Indonesia, `engineering` 3% Indonesia, `operations` 11%, `roadmap` (tangan) 61%                                                            | heuristik kata fungsi per area             |
| 15  | Gate dokumentasi di PR                            | **tidak ada**; `docs:links` hanya di `pages.yml` (push, path-filtered)                                                                                 | `.github/workflows/ci.yml`                 |
| 16  | Dokumen terbesar (tanpa evidence)                 | 156 KB `feature-coverage.md`, 120 KB `EXECUTION-HISTORY-2026-10-15.md`, 43 KB `12-local-ai-rebuild.md`                                                 | `stat` diurutkan                           |
| 17  | Planner di root                                   | 100,8 KB `todo-wa.md`, 92,7 KB `todo-ui.md`, 37,0 KB `todo-minio-orm.md`                                                                               | `stat`                                     |

**Dua temuan yang tidak masuk hitungan di atas dan perlu keputusan pemilik:**

- `MOONWITNESS_XI_LOCAL_AI_REBUILD_PLAN_2026-10-15/` telah dihapus dari Git dan referensinya dialihkan ke `docs/roadmap/12-local-ai-rebuild.md` serta `docs/roadmap/tasks.json`. Tiga dokumen yang sebelumnya menunjuk ke sana: [`knowledge-domain-ownership.md:5`](../architecture/knowledge-domain-ownership.md), [`0004-knowledge-rebuild-centralization.md:6`](../decisions/0004-knowledge-rebuild-centralization.md), [`12-local-ai-rebuild.md:5`](../roadmap/12-local-ai-rebuild.md).
- `dist/docs/guide.bundle.json` tidak di-commit; angka bundel diukur dari hasil build lokal `bun scripts/docs/build-guide.mjs`.

---

## 3. Keputusan yang dipakai

Tiga keputusan terbuka dipakai dengan default di bawah agar pekerjaan tidak tertahan. Semuanya bisa dibatalkan sebelum fase terkait dimulai; biaya pembatalan naik setelah fase berjalan.

| ID  | Keputusan                         | Default yang dipakai                                                                                                                    | Alasan                                                                             | Batas pembatalan |
| --- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------- |
| D1  | Strategi aset biner               | **Hibrida**: mockup + UI catalog → Git LFS; aset brand/ikon tetap di `packages/assets/` dengan export; screenshot evidence → artefak CI | LFS menyimpan riwayat visual, pipeline export sudah ada untuk aset yang digenerate | Sebelum Fase 4   |
| D2  | Kebijakan bahasa                  | **Guide Indonesia; engineering/operations/decisions/design/testing Inggris; roadmap + planning Indonesia**                              | Mengikuti mayoritas isi tiap area hari ini, jadi tidak ada penerjemahan massal     | Sebelum Fase 5   |
| D3  | Sumber navigasi portal            | **Dibuat dari front matter + indeks area**; `navigation.json` menjadi override manual                                                   | Satu sumber metadata, bukan dua daftar yang bisa berbeda                           | Sebelum Fase 6   |
| D4  | Bundel planner `MOONWITNESS_XI_…` | Arahkan ulang 3 rujukan ke [`12-local-ai-rebuild.md`](../roadmap/12-local-ai-rebuild.md) + `tasks.json`, lalu hapus sisa folder tracked | Isi bundle sudah diproyeksikan ke `tasks.json`; folder tidak ada di disk           | Sebelum Fase 2   |

---

## 4. Fase

Setiap fase: **Tujuan → Deliverable → File → Selesai bila → Verifikasi → Risiko → Effort**. Effort: **S** ≤1 hari, **M** 2–4 hari, **L** ≥1 minggu (satu orang).

### Fase 0 — Guardrail sebelum merge (S)

**Tujuan.** Kesalahan dokumentasi gagal di PR, bukan setelah merge.

**Deliverable**

1. `ci.yml`: tambahkan `bun run docs:links` dan `bun run readme:check` di dalam job `ci-gate` (bukan job baru — ruleset hanya mewajibkan konteks `ci-gate`, job tambahan tidak akan memblokir merge).
2. `scripts/ci-workflow-contract.test.mjs`: perluas assertion `for (const command of [...])` agar kedua command wajib ada di `ci.yml`. Tanpa ini, penambahan bisa dihapus tanpa test merah.
3. `scripts/docs/check-guide-budget.mjs`: hitung ukuran bundel; mode `--report` (selalu exit 0) dulu, enforcement menyusul di Fase 3. Anggaran target: **300 KB total, 40 KB per halaman**.
4. `scripts/docs/check-doc-orphans.mjs` + `docs/doc-orphans.allow.json`: dokumen tanpa tautan masuk gagal **kecuali** ada di allowlist. Ratchet: allowlist diisi 15 orphan yang ada sekarang, lalu menyusut setiap fase.

**File.** `.github/workflows/ci.yml`, `scripts/ci-workflow-contract.test.mjs`, `scripts/docs/check-guide-budget.mjs`, `scripts/docs/check-doc-orphans.mjs`, `docs/doc-orphans.allow.json`, `package.json` (`docs:gate`).

**Selesai bila.** PR yang merusak tautan internal, membuat orphan baru, atau menjalankan `bun run <script-tidak-ada>` menjadi merah. `bun run docs:gate` selesai < 60 detik.

**Verifikasi.** `bun test scripts/ci-workflow-contract.test.mjs scripts/docs/check-doc-orphans.test.mjs && bun run docs:links && bun run readme:check`.

**Risiko.** Menambah langkah ke `ci-gate` memperpanjang jalur wajib. Mitigasi: `docs:links` sudah < 5 detik untuk 321 file; ukur waktu di PR pertama.

---

### Fase 1 — Metadata dan akar wiki (M)

**Tujuan.** Setiap dokumen dapat ditemukan, dimiliki, dan dievaluasi kesegarannya.

**Deliverable**

1. `docs/schema/front-matter.schema.json` dengan field: `title`, `description`, `audience` (`user|developer|operator|agent`), `status` (`active|draft|deprecated|frozen`), `owner`, `lastVerified` (`YYYY-MM-DD`), `tags` (array), `generated` (boolean). Skema ini menjadi rujukan tunggal; `CONTRACT.md` §1 menautkannya.
2. `docs/README.md` sebagai akar wiki: tabel 15 area + tujuan + titik masuk + bahasa area.
3. `scripts/docs/build-index.mjs`: menghasilkan `INDEX.md` per area dari front matter dan isi direktori; mendukung `--check`.
4. `scripts/docs/check-front-matter.mjs`: memvalidasi field wajib. Berlaku **ratchet** — hanya file yang berubah, sampai backfill selesai.
5. Backfill front matter: 107 dokumen tulisan tangan, dikerjakan per area mulai dari `guide` → `engineering` → `operations` → sisanya.

**File.** `docs/schema/`, `docs/README.md`, `docs/*/INDEX.md` (15), `scripts/docs/{build-index,check-front-matter}.mjs`, `docs/CONTRACT.md` (§1, §4).

**Selesai bila.** 15 area punya halaman indeks dan `docs/README.md` menautkan semuanya; 100% dokumen tulisan tangan punya front matter valid; tidak ada orphan baru.

**Verifikasi.** `bun scripts/docs/build-index.mjs --check && bun scripts/docs/check-front-matter.mjs --strict && bun run docs:links`.

**Risiko.** Backfill 107 file berisiko salah pemilik. Mitigasi: `owner` diisi per area (bukan per orang) lebih dulu, penyempurnaan menyusul.

---

### Fase 2 — Konsolidasi (M)

> **Status 2026-12-03: selesai.** `docs/planning/` berisi tiga planner; dua file riwayat dan `MASTER-ROADMAP.md` sudah diarsipkan; allowlist orphan turun 12 → 10. `ARCHITECTURE_BRAINSTORM.md` masih menjadi artefak sesi lain dan tidak dipindahkan.

**Tujuan.** Menghapus duplikasi dan menempatkan setiap dokumen di kategori yang benar.

**Deliverable**

1. Area baru `docs/planning/` + `README.md` untuk planner berumur panjang. Pindahkan `todo-ui.md` (92,7 KB), `todo-wa.md` (100,8 KB), `todo-minio-orm.md` (37,0 KB), `ARCHITECTURE_BRAINSTORM.md` dari root. Perbarui 6 tautan masuk (`docs/archive/2026-12-03-transform.md`, `docs/design/reference-mockups/README.md`, `docs/operations/whatsapp.md`, `packages/ui/README.md`, `todo-*.md` saling silang).
2. `docs/archive/`: pindahkan `EXECUTION-HISTORY-2026-10-15.md` (120 KB) dan `DELIVERY-PLAN-HISTORY-2026-10-15.md` (36 KB), beri prefix tanggal sesuai konvensi kontrak §8.
3. `MASTER-ROADMAP.md` (8,8 KB, orphan): lipat isinya ke [`docs/roadmap/README.md`](../roadmap/README.md), lalu arsipkan file.
4. D4: arahkan ulang 3 rujukan bundel `MOONWITNESS_XI_…`, lalu `git rm` folder tracked yang sudah tidak ada di disk.
5. `CONTRACT.md` §1: tambahkan `planning/`, `schema/`, `doc-orphans.allow.json`.

**Selesai bila.** Root hanya berisi `README.md`, `ROADMAP.md`, `SECURITY.md`, `CHANGELOG.md`; setiap planner punya tautan masuk; allowlist orphan turun dari 15 → ≤8.

**Verifikasi.** `bun run docs:links && bun run automation:check:roadmap && bun test scripts/roadmap/validate-roadmap.test.mjs`.

**Risiko.** Pemindahan planner memutus tautan relatif di dalam file. Mitigasi: `docs:links` menangkap semuanya; kerjakan satu file per commit agar `git log --follow` tetap berguna.

---

### Fase 3 — Pemecahan dokumen dan bundel (M)

**Tujuan.** Tidak ada halaman atau bundel yang menguasai mayoritas beban.

**Deliverable**

1. `generate-reference.mjs`: pecah `generated-models.md` (126 KB) menjadi `generated/models/<addon>.md` + `models/index.md`. Pertahankan determinisme byte-identik dan marker `Source fingerprint`.
2. `docs/engineering/feature-coverage/`: pecah 156 KB `feature-coverage.md` per domain + tabel ringkas di indeks.
3. `build-guide.mjs`: ganti bundel tunggal menjadi `manifest.json` + satu file per halaman sehingga portal bisa memuat halaman sesuai kebutuhan. Portal (`apps/docs/src/portal.tsx`) mengambil markdown per rute, bukan seluruh bundel di awal muat.
4. `check-guide-budget.mjs` beralih dari `--report` ke mode blocking: **300 KB total, 40 KB per halaman**.

**Selesai bila.** Halaman terbesar ≤ 40 KB; total bundel ≤ 300 KB; muat awal portal < 50 KB; seluruh 21 (lalu 107) halaman tetap terbangun.

**Verifikasi.** `bun test scripts/docs/*.test.mjs && bun scripts/docs/generate-reference.mjs --check && bun scripts/docs/build-guide.mjs && bun run test:docs-portal`.

**Risiko.** Perubahan format bundel menyentuh kontrak portal dan `versioned-site.mjs`. Mitigasi: jaga `schemaVersion` bundel; publikasikan sebagai versi baru dan pertahankan pembaca lama satu rilis.

---

### Fase 4 — Offload biner (M–L, default D1)

**Tujuan.** `docs/` kembali bisa di-clone tanpa mengunduh 68 MB gambar.

**Deliverable** sesuai D1 (hibrida):

| Sumber                               | Ukuran  | Tujuan                                            |
| ------------------------------------ | ------- | ------------------------------------------------- |
| `docs/design/ui-catalog/`            | 31,7 MB | Git LFS (screenshot hasil generate)               |
| `docs/design/assets/`                | 18,4 MB | `packages/assets/` + `bun run assets:export:docs` |
| `docs/design/reference-mockups/`     | 8,2 MB  | Git LFS                                           |
| `docs/roadmap/evidence/screenshots/` | 4,3 MB  | Artefak CI; yang tetap di repo hanya `.md`        |

Tambahan: `.gitattributes` dengan pola LFS + dokumentasi pemulihan di `docs/operations/`; `assets:check:docs` diperluas agar gagal bila aset milik paket disalin manual ke `docs/`.

**Selesai bila.** Biner tracked di `docs/` ≤ 4 MB; `bun run assets:check:docs` lulus; portal tetap menampilkan seluruh gambar; clone bersih tetap membangun portal tanpa aset LFS (fallback placeholder).

**Verifikasi.** `git lfs ls-files | wc -l`, `bun run assets:check:docs`, `bun run docs:build:built`.

**Risiko.** Kuota LFS dan klon tanpa `git lfs install`. Mitigasi: dokumentasikan prasyarat di `docs/README.md`; jalur build tidak boleh gagal karena aset hilang. Catatan jujur: langkah ini menurunkan biaya clone/pull ke depan, **bukan** ukuran pack historis.

---

### Fase 5 — Kesegaran dan kebijakan bahasa (S–M, default D2)

**Tujuan.** Instruksi di dokumentasi selalu bisa dijalankan dan tidak pernah usang tanpa ketahuan.

**Deliverable**

1. `scripts/docs/check-doc-commands.mjs`: setiap `bun run <target>` harus ada di `package.json`; `pnpm` dilarang di dokumen hidup, diizinkan di `docs/roadmap/evidence/**` dan `docs/archive/**` lewat allowlist.
2. Perbaiki utang yang ada: 198 sebutan `pnpm` di dokumen hidup dan 6 target `bun run` yang tidak ada.
3. Laporan drift `lastVerified` > 180 hari; dijalankan di workflow mingguan `docs-freshness.yml` yang membuka/memperbarui satu issue.
4. Kebijakan bahasa D2 ditulis di `CONTRACT.md` sebagai tabel per area; 6 dokumen campur bahasa dinormalkan saat disentuh berikutnya.

**Selesai bila.** 0 sebutan `pnpm` di dokumen hidup; 0 target `bun run` yang tidak ada; workflow mingguan berjalan sekali dan menghasilkan laporan.

**Verifikasi.** `bun run docs:gate && bun run docs:links`.

**Risiko.** Memblokir `pnpm` bisa memerahkan dokumen sejarah. Mitigasi: allowlist berbasis path, bukan berbasis pengecualian manual.

---

### Fase 6 — Portal berbentuk wiki (L, default D3)

**Tujuan.** Portal memuat seluruh dokumentasi dengan navigasi yang dihasilkan otomatis.

**Deliverable**

1. `build-guide.mjs`: longgarkan batas `docs/guide/` menjadi seluruh `docs/` dengan allowlist area; `check-doc-navigation.mjs` tetap memvalidasi `kind` dan keberadaan file.
2. Navigasi dibangun dari front matter + `INDEX.md`; `navigation.json` hanya berisi override.
3. `apps/docs/src/portal.tsx`: breadcrumb, prev/next, tautan edit, halaman tag, dan backlink dari graf tautan.
4. Indeks pencarian dipecah per area dan dimuat sesuai kebutuhan.

**Selesai bila.** Seluruh 107 dokumen tulisan tangan dapat diakses dari portal; tidak ada halaman yatim di portal; muat awal < 50 KB; `bun run test:docs-portal` lulus.

**Verifikasi.** `bun run docs:build && bun run test:docs-portal && bun run docs:publication:check`.

**Risiko.** Cakupan publik meluas ke dokumen internal. Mitigasi: klasifikasi `audience` dari Fase 1 menentukan apa yang boleh tampil; `check-docs-publication.mjs` tetap berjalan atas keluaran gabungan.

---

## 5. Graf dependensi

```mermaid
graph LR
  F0["Fase 0<br/>Guardrail PR"]
  F1["Fase 1<br/>Metadata + akar wiki"]
  F2["Fase 2<br/>Konsolidasi"]
  F3["Fase 3<br/>Pemecahan"]
  F4["Fase 4<br/>Offload biner"]
  F5["Fase 5<br/>Kesegaran"]
  F6["Fase 6<br/>Portal wiki"]

  F0 --> F1
  F1 --> F2
  F1 --> F5
  F2 --> F6
  F3 --> F6
  F4 --> F6
  F5 --> F6
```

Fase 0 adalah satu-satunya prasyarat keras: tanpa gate, setiap fase berikutnya bisa diam-diam rusak. Fase 3 dan 4 independen satu sama lain dan bisa berjalan paralel. Fase 6 menunggu 2, 3, 4 dan 5 karena navigasi otomatis, anggaran bundel, aset, dan metadata semuanya menjadi masukannya.

---

## 6. Urutan eksekusi

| Urutan | Fase | Dampak | Effort | Risiko | Alasan urutan                                           |
| ------ | ---- | ------ | ------ | ------ | ------------------------------------------------------- |
| 1      | 0    | Tinggi | S      | Rendah | Murah, langsung mencegah regresi, membuka jalan sisanya |
| 2      | 1    | Tinggi | M      | Sedang | Semua fase lain butuh metadata dan indeks               |
| 3      | 2    | Sedang | M      | Sedang | Mengurangi permukaan sebelum dipecah dan dipetakan      |
| 4      | 3    | Sedang | M      | Sedang | Menurunkan bundel sebelum portal diperluas              |
| 5      | 5    | Sedang | S–M    | Rendah | Bisa jalan paralel dengan 3 dan 4                       |
| 6      | 4    | Tinggi | M–L    | Sedang | Menyentuh git; butuh kesepakatan kuota LFS              |
| 7      | 6    | Tinggi | L      | Tinggi | Puncak: butuh keluaran semua fase sebelumnya            |

Batas aman berhenti: setelah Fase 0 (gate aktif), setelah Fase 2 (struktur rapi), setelah Fase 5 (isi dapat dipercaya). Fase 3, 4 dan 6 menambah kualitas, bukan kebenaran.

---

## 7. Definisi selesai dan rantai validasi

Berlaku untuk setiap fase:

1. `bun run docs:links` — tautan internal dan navigasi.
2. `bun run readme:check` — blok generated README.
3. `bun run docs:gate` — anggaran bundel, orphan, command, front matter.
4. `bun test scripts/docs scripts/*.test.mjs` — unit test tooling dokumentasi.
5. `bun run automation:check:roadmap` — bila fase menyentuh `docs/roadmap/` atau `ROADMAP.md`.
6. `bun run verify` — sebelum merge ke `main`, bila fase menyentuh tooling atau workflow.

Fase dianggap selesai hanya bila keenam langkah relevan hijau **dan** angka baseline pada §2 yang menjadi target fase itu berubah sesuai target. Jangan menonaktifkan pemeriksaan agar fase terlihat selesai.

---

## 8. Rollback

| Fase | Titik balik aman                                                           |
| ---- | -------------------------------------------------------------------------- |
| 0    | Hapus langkah dari `ci-gate` dan assertion test; tidak ada artefak tersisa |
| 1    | Front matter aditif; hapus `docs/schema/` dan indeks hasil generate        |
| 2    | `git revert` per pemindahan; `git mv` menjaga riwayat                      |
| 3    | Kembalikan `build-guide.mjs` dan pembaca bundel ke `schemaVersion` lama    |
| 4    | LFS dapat di-`migrate` mundur; aset paket hanya dipindah, bukan diubah     |
| 5    | Allowlist diperlebar sampai utang benar-benar nol                          |
| 6    | `navigation.json` manual tetap dipertahankan sebagai fallback              |

---

## 9. Risiko lintas fase

| Risiko                                               | Dampak | Mitigasi                                                          |
| ---------------------------------------------------- | ------ | ----------------------------------------------------------------- |
| Gate dokumentasi memperlambat `ci-gate`              | Sedang | Ukur durasi di PR pertama; `docs:links` saat ini < 5 detik        |
| Backfill metadata 107 file tidak konsisten           | Sedang | Ratchet per area; `owner` level area lebih dulu                   |
| Perubahan format bundel memutus `versioned-site.mjs` | Tinggi | Naikkan `schemaVersion`; pertahankan pembaca lama satu rilis      |
| Kuota LFS habis                                      | Sedang | Mockup + UI catalog saja; screenshot evidence tetap di artefak CI |
| Cakupan publik portal melebar ke dokumen internal    | Tinggi | `audience` + `check-docs-publication.mjs` atas keluaran gabungan  |
| Pekerjaan bertabrakan dengan perubahan kode lain     | Sedang | Satu fase per PR; jangan campur dengan perubahan `packages/*`     |

---

## 10. Yang tidak dikerjakan

- Menulis ulang isi dokumen yang sudah benar hanya agar gayanya seragam.
- Menerjemahkan seluruh dokumentasi ke satu bahasa.
- Memindahkan portal ke generator situs pihak ketiga.
- Menulis ulang riwayat git untuk mengecilkan pack historis.
- Mengubah status centang di [`ROADMAP.md`](../../ROADMAP.md); status milik roadmap, bukan rencana ini.
