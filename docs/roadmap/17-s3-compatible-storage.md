---
title: 'M16 — S3-Compatible Storage'
description: 'Rekonsiliasi checklist integrasi S3-compatible (Garage production, RustFS development) dengan ORM dan lampiran dari docs/planning/todo-minio-orm.md menjadi kartu roadmap M16.'
audience: 'developer'
status: 'active'
owner: 'roadmap'
lastVerified: '2026-12-06'
tags: ['roadmap', 'storage', 's3', 'garage', 'rustfs', 'orm', 'attachments']
generated: false
---

# M16 — S3-Compatible Storage

Milestone ini memindahkan isi `docs/planning/todo-minio-orm.md` ke kartu roadmap yang dapat divalidasi. Setiap task punya satu kartu di dokumen ini, satu checkbox di `ROADMAP.md`, dan satu file bukti di `docs/roadmap/evidence/`.

**Supersedes:** `docs/planning/todo-minio-orm.md` (checklist 12 bagian).
**Linked from:** `docs/roadmap/tasks.json` (M16) → `docs/roadmap/milestones/M16.json`, `ROADMAP.md` §M16.
**Rujukan:** [`docs/operations/attachment-storage.md`](../operations/attachment-storage.md), [`docs/operations/evidence/garage-live-acceptance-2026-10-24.md`](../operations/evidence/garage-live-acceptance-2026-10-24.md), [`docs/operations/evidence/rustfs-compose-acceptance-2026-10-24.md`](../operations/evidence/rustfs-compose-acceptance-2026-10-24.md).
**User instruction:** "salah harusnya buat juga task.json .. todo todo di root itu mau di hapus semua .. dan di rekonsibliasi ke task jeson sekalian saja di masukan".

Status per item mengikuti centang asli di `todo-minio-orm.md`: `[x]` = sudah terbukti dengan bukti, `[ ]` = masih terbuka. Item terbuka **tidak** Elevated hanya karena dipindahkan.

## Microtask

## M16.01 — Storage: 1. Ringkasan hasil pemeriksaan proyek

### Langkah pelaksanaan

1. Seluruh butir checklist pada bagian ini sudah tertutup di checklist sumber.

- **Depends on:** none.
- **Output:** `packages/orm-storage/`, `packages/orm-base/`, `packages/orm/`, `apps/api/src/routes/generic.routes.ts`, `apps/api/src/routes/whatsapp.routes.ts`, `apps/api/src/app.ts`
- **Acceptance:** workspace monorepo TypeScript dengan pnpm terpetakan; ORM Objection.js + Knex 3; database PostgreSQL via `DATABASE_URL`; paket inti ORM di `packages/orm`, model dasar di `packages/orm-base`; abstraksi `AttachmentStorage` di `packages/orm-storage`; implementasi existing `LocalFileAttachmentStorage`; tabel `attachments` menyimpan metadata + `storage_key` tanpa byte; alur unggah/unduh generik dan media WhatsApp memakai `AttachmentStorage`; injeksi provider di `app.ts` sehingga provider baru tidak mengubah model ORM inti; konfigurasi `ATTACHMENT_STORAGE_DIR` + volume lampiran di Compose; perintah rekonsiliasi hanya mendukung lokal; kesimpulan object storage S3-compatible dapat diintegrasikan tanpa mengganti ORM/database.

### Verifikasi dan syarat selesai

- Semua butir section 1 pada checklist sumber tercentang dan terpetakan ke path nyata.

## M16.02 — Storage: 2. Sasaran dan batas integrasi

### Langkah pelaksanaan

1. Seluruh butir checklist pada bagian ini sudah tertutup di checklist sumber.

- **Depends on:** M16.01.
- **Output:** kontrak storage di `packages/orm-storage/src/index.ts`, konfigurasi di `packages/types/src/config.ts`
- **Acceptance:** byte lampiran disimpan lewat provider S3-compatible (target production Garage privat); metadata/otorisasi/audit/relasi tetap di PostgreSQL; satu antarmuka `AttachmentStorage` agar route tidak bergantung pada SDK S3; provider abstrak `local|s3`; migrator dry-run/apply opsional; tidak ada kredensial object storage atau URL bertanda tangan di metadata model; konfigurasi S3 tervalidasi saat startup tanpa fallback diam-diam ke disk lokal; keputusan pemilik: unggahan baru masuk object storage aktif, berkas legacy lokal boleh tidak tersedia setelah cutover; standar ukuran 10 MiB (10.485.760 byte) untuk semua jalur penyimpanan berkas; batas payload transport 15 MiB untuk request WhatsApp berbasis JSON/Base64.

### Verifikasi dan syarat selesai

- Butir section 2 checklist sumber tercentang; keputusan pemilik tercatat di runbook storage.

## M16.03 — Storage: 3. Keputusan desain yang perlu ditetapkan

### Langkah pelaksanaan

1. Seluruh butir checklist pada bagian ini sudah tertutup di checklist sumber.

- **Depends on:** M16.02.
- **Output:** `packages/types/src/config.ts`, `apps/api/src/config/env.ts`, `packages/orm-storage/src/s3.ts`
- **Acceptance:** pemilih backend `ATTACHMENT_STORAGE_DRIVER=local|s3`; variabel S3 generik `ATTACHMENT_S3_ENDPOINT`, `ATTACHMENT_S3_REGION`, `ATTACHMENT_S3_BUCKET`, `ATTACHMENT_S3_ACCESS_KEY`, `ATTACHMENT_S3_SECRET_KEY`, `ATTACHMENT_S3_FORCE_PATH_STYLE`; endpoint URL HTTP(S) lengkap tanpa kredensial inline; bucket privat diprovision operator (aplikasi tidak membuat bucket); default region `us-east-1` dengan override (`garage` untuk production); satu konstanta 10 MiB untuk ukuran berkas mentah; body limit 15 MiB end-to-end untuk WhatsApp/Base64; media gateway dibatasi 10 MiB sebelum `put` tanpa menyimpan objek parsial; limit dipusatkan di `@moonwitness/types` dengan server sebagai otoritas akhir; key UUID lama dipertahankan; unggah/unduh lewat API tanpa presigned URL; kegagalan lintas PostgreSQL/object store dikompensasi dengan error 503 aman + logging + rekonsiliasi orphan; retry SDK maksimum 3×, timeout koneksi 3 s, socket 15 s, path-style default.

### Verifikasi dan syarat selesai

- Butir section 3 checklist sumber tercentang; nilai konstanta diverifikasi di source.

## M16.04 — Storage: 4. Rencana implementasi rinci

### Langkah pelaksanaan

1. Penerimaan cutover Garage pada runtime API production, proxy API, database production, backup offsite dan restore production belum dilakukan; bukti live Garage menggunakan runtime tes lokal.

- **Depends on:** M16.03.
- **Output:** `packages/orm-storage/src/index.ts`, `packages/orm-storage/src/s3.ts`, `packages/orm-storage/package.json`, `apps/api/src/storage/`, `apps/api/src/commands/attachments-reconcile.ts`, `apps/api/src/commands/attachments-migrate-to-s3.ts`
- **Acceptance:** kontrak provider mencakup `put`/`get`/`delete`/`list`; UUID acak sebagai key dengan migrator yang menolak konflik isi dan aman diulang; `get` memetakan key hilang → `null`; `delete` idempoten; SHA-256 dihitung di aplikasi dan disimpan sebagai metadata S3 (ETag bukan checksum); checksum diverifikasi dengan membaca objek; UUID divalidasi sebelum tiap operasi; kontrak buffer untuk limit 10 MiB (streaming ditunda atas dasar keputusan); AWS SDK S3 JavaScript dipakai; SDK + HTTP handler di `packages/orm-storage` terpisah dari ORM/model; `S3AttachmentStorage` diimplementasikan; endpoint/region/kredensial/bucket/timeout/retry/addressing lewat konstruktor (kelas provider tidak membaca environment); MIME dari metadata ORM saat unduh; listing `ListObjectsV2` dengan pagination dan key non-UUID diabaikan; bucket tidak publik dan unduhan lewat API dengan header privat; provider + tipe diekspor; config storage di `@moonwitness/types`; parsing/validasi env di API; driver tak dikenal ditolak dengan pesan jelas; secret tidak keluar di error/readiness/log; factory storage tunggal dipakai bersama route generik & WhatsApp; opsi injeksi `attachmentStorage` dipertahankan; `ATTACHMENT_STORAGE_DIR` untuk driver lokal; contoh env tanpa kredensial; Compose meneruskan konfigurasi ke API dan seluruh worker.

### Verifikasi dan syarat selesai

- Sub-bagian A–E checklist sumber tercentang; `pnpm --filter @moonwitness/orm-storage build` dan `pnpm --filter @moonwitness/api build` lulus.

## M16.05 — Storage: 5. Urutan pengerjaan yang disarankan

### Langkah pelaksanaan

1. Tahap 9 — API/ORM sudah diverifikasi live ke Garage; rollout aplikasi ke runtime production, proxy API, backup offsite, dan verifikasi production tetap diperlukan. Legacy copy tidak dilakukan.
1. Tahap 10 — Pantau error dan kapasitas; pertahankan volume legacy lokal sampai retensi/rollback diputuskan.

- **Depends on:** M16.04.
- **Output:** urutan 10 tahap di `docs/roadmap/17-s3-compatible-storage.md` dan `docs/operations/attachment-storage.md`
- **Acceptance:** tahap 1–8 (kontrak konfigurasi & bucket, provider S3-compatible, parsing + factory, route generik & WhatsApp共享 provider, Compose + secret/bucket, migrator opsional, rekonsiliasi + orphan cleanup, verifikasi unggah/unduh/hapus dan kegagalan integrasi) selesai; tahap 9 (rollout ke runtime production, proxy API, backup offsite, verifikasi production) terbuka; tahap 10 (pemantauan error & kapasitas, retensi volume legacy) terbuka.

### Verifikasi dan syarat selesai

- Butir section 5 checklist sumber mencerminkan status; tahap 9–10 tetap terbuka dengan pemilik dan alasan.

## M16.06 — Storage: 6. Berkas dan area kode yang kemungkinan berubah

### Langkah pelaksanaan

1. Seluruh butir checklist pada bagian ini sudah tertutup di checklist sumber.

- **Depends on:** M16.04.
- **Output:** `packages/orm-storage/src/index.ts`, `packages/orm-storage/src/s3.ts`, `packages/orm-storage/package.json`, `packages/types/src/config.ts`, `packages/types/src/attachments.ts`, `apps/api/src/config/env.ts`, `apps/api/src/app.ts`, `apps/api/src/storage/`, `apps/api/src/commands/attachments-reconcile.ts`, `apps/api/src/commands/attachments-migrate-to-s3.ts`, `.env.example`, `.env.production.example`, Compose development/production, tes provider storage, tes API ORM/WhatsApp, `docs/operations/attachment-storage.md`, `scripts/verify-attachment-storage-production-env.mjs`
- **Acceptance:** setiap area yang tercentang di section 6 benar-benar berubah dan file-nya ada di tree.

### Verifikasi dan syarat selesai

- Semua path pada section 6 ada di working tree.

## M16.07 — Storage: 7. Risiko dan mitigasi

### Langkah pelaksanaan

1. Batas reverse proxy API berbeda dari S3 proxy. Uji request WhatsApp Base64 sampai 15 MiB melalui reverse proxy API production masih diperlukan.

- **Depends on:** M16.03.
- **Output:** `docs/operations/attachment-storage.md` §risiko
- **Acceptance:** object store dan transaksi SQL tidak atomik → kompensasi, idempotensi, log, grace-period orphan, reconcile; ETag bukan SHA-256 → checksum eksplisit; pergantian provider membuat objek legacy lokal tidak tersedia (sesuai keputusan pemilik, volume lokal disimpan untuk retensi/rollback); rekonsiliasi remote dapat memindai volume besar → pagination, batas, grace period, dry-run default, apply eksplisit; konfigurasi endpoint/proxy memengaruhi signature S3 → request live Garage TLS/SigV4 berhasil; kredensial terlalu luas → policy minimal didokumentasikan; penghapusan objek gagal setelah metadata dihapus → log + orphan cleanup; penggunaan buffer membatasi throughput → limit 10 MiB, streaming ditunda. Risiko terbuka: batas reverse proxy API berbeda dari S3 proxy (uji 15 MiB Base64 lewat reverse proxy production belum dilakukan).

### Verifikasi dan syarat selesai

- Tiap risiko tercentang pada section 7 punya bukti di runbook; item terbuka tercatat eksplisit.

## M16.08 — Storage: 8. Keputusan operasional dan konfigurasi

### Langkah pelaksanaan

1. Pastikan semua proxy/deployment di depan API menerima request WhatsApp Base64 sampai 15 MiB, sambil tetap membatasi berkas mentah 10 MiB.
1. Cutover production ke Garage dilakukan saat maintenance singkat; dual-write/replay tidak dibutuhkan tanpa migrasi legacy, tetapi perubahan driver/runtime belum diterapkan.

- **Depends on:** M16.03.
- **Output:** `docs/operations/attachment-storage.md`, `docker-compose.prd.yml`
- **Acceptance:** bukti development historis RustFS `1.0.3` service `storage` + bucket privat + loopback; keputusan pemilik: unggahan baru ke object storage, data lokal lama tidak dimigrasikan; konfigurasi production menunjuk Garage eksternal `https://s3.moonwitness.biz.id`, region `garage`, path-style, TLS wajib; verifikasi bucket/key Garage live (readiness + operasi S3/API) tanpa nilai credential di bukti; region/path-style/TLS/SigV4 terverifikasi; provider lokal dipertahankan untuk development dan retensi/rollback legacy; Compose development satu replica API, production wajib endpoint/bucket sama di semua replica. Terbuka: proxy/deployment depan API menerima 15 MiB Base64; cutover production saat maintenance singkat.

### Verifikasi dan syarat selesai

- Runbook memuat endpoint, bucket, region, TLS, dan provisioning key tanpa secret.

## M16.09 — Storage: 9. Temuan arsitektur mendalam yang wajib memengaruhi desain

### Langkah pelaksanaan

1. Seluruh butir checklist pada bagian ini sudah tertutup di checklist sumber.

- **Depends on:** M16.02.
- **Output:** `docs/operations/attachment-storage.md`, `packages/orm-storage/src/s3.ts`, `apps/api/src/commands/attachments-reconcile.ts`
- **Acceptance:** `AttachmentStorage` melayani dua domain (lampiran umum + media WhatsApp) dengan pemilik key `base.attachment.storage_key` dan `WhatsappMessage.media_key`; rekonsiliasi melindungi kedua tabel; tes regresi media WhatsApp tanpa baris `attachments`; snapshot key lintas domain; UUID polos tanpa prefix baru; cleanup orphan hanya dengan `--apply` + cutoff eksplisit; `storage_key` tidak menyimpan driver/bucket; strategi rilis alih global tanpa copy legacy dan tanpa fallback otomatis ke disk lokal; tanpa skema penyimpanan campuran; pemetaan crash window upload/hard-delete/send/fetch; kompensasi delete pada kegagalan SQL; log kegagalan hard-delete; WhatsApp send/fetch kompensasi; tanpa outbox/worker storage khusus pada fase 1; delete idempoten; grace period 24 jam untuk dry-run; storage unavailable 503 vs key hilang 404; batas 10 MiB di ingress generik & WhatsApp; formula perencanaan memori terdokumentasi; timeout SDK 3 s/15 s dan retry ≤3; tanpa multipart upload untuk objek 10 MiB; SHA-256 dari byte diterima; `size_bytes` dari panjang byte; ETag tidak dipakai sebagai checksum; rekonsiliasi checksum membaca objek penuh; versioning bucket & purge versi lama ditangani operator.

### Verifikasi dan syarat selesai

- Sub-bagian A–E section 9 checklist sumber tercentang dan tercermin di implementasi.

## M16.10 — Storage: 10. Prosedur cutover yang aman

### Langkah pelaksanaan

1. Pastikan bucket Garage privat, endpoint HTTPS/proxy valid, key hanya mendapat akses bucket yang diperlukan, serta backup/retensi diputuskan pada runtime target.
1. Saat rollout, catat nilai runtime production aktual untuk versi, endpoint/TLS, volume, replica, dan tabel pemegang key.
1. Buat snapshot database dan backup volume lokal sebelum cutover untuk retensi/rollback.
1. Terapkan konfigurasi tersebut pada seluruh replica production secara serentak; verifikasi tidak ada replica dengan driver berbeda.
1. Pantau upload/download/delete, latensi, error signature, kapasitas bucket, dan respons 404/5xx.
1. Siapkan dan verifikasi backup DB sebelum deployment production serta pertahankan salinannya selama jendela rollback.
1. Setelah rollout, simpan tanggal cutover production, versi aktual, pengecualian, dan hasil verifikasi runtime.
1. Hapus volume sumber hanya setelah jendela rollback berlalu dan backup terverifikasi.

- **Depends on:** M16.04, M16.08.
- **Output:** `docs/operations/attachment-storage.md` §cutover & rollback
- **Acceptance:** Fase 0 — bucket privat, endpoint HTTPS valid, key scoped per bucket, backup/retensi diputuskan; catat bukti development; saat rollout catat nilai runtime production aktual; snapshot database dan backup volume lokal sebelum cutover; tidak menghitung/copy inventory legacy; catat exception legacy. Fase 1 — migrator `attachments:migrate-to-s3` tetap opsional dan tidak dijalankan. Fase 2 — maintenance singkat saat ganti backend global tanpa dual-write; key legacy tidak wajib ada; uji API/ORM live terhadap Garage; konfigurasi Compose production seragam lewat env anchor; terapkan ke seluruh replica production serentak; pantau upload/download/delete, latensi, error signature, kapasitas bucket, respons 404/5xx; volume lokal read-only selama S3 aktif; siapkan dan verifikasi backup DB sebelum deployment. Fase 3 — rekonsiliasi lintas domain, ulang rekonsiliasi setelah tes live, key non-UUID dipisah ke `unsupportedReferences`, tanpa manifest migrasi legacy, restore drill aplikasi development + pemulihan objek Garage, simpan tanggal penerimaan. Rollback — pemicu, reverse-sync objek baru dari Garage, maintenance terkoordinasi, pertahankan kedua salinan sampai rekonsiliasi selesai.

### Verifikasi dan syarat selesai

- Runbook memuat seluruh fase; item terbuka (rollback production, hapus volume sumber) tetap terbuka.

## M16.11 — Storage: 11. Matriks kegagalan dan tindakan

### Langkah pelaksanaan

1. Seluruh butir checklist pada bagian ini sudah tertutup di checklist sumber.

- **Depends on:** M16.07.
- **Output:** tabel matriks kegagalan di `docs/operations/attachment-storage.md`
- **Acceptance:** timeout upload → error terkontrol + retry idempoten + rekonsiliasi; upload sukses/insert DB gagal → kompensasi delete + log; hard-delete DB sukses/delete objek gagal → log + orphan grace period; object store down saat download → 502/503 bukan 404 palsu; objek hilang → 404 + alert integritas; patch `media_key` gagal → error tercatat + rekonsiliasi lintas domain; key WhatsApp tak masuk reconcile → larangan apply cleanup + tes regresi; policy/kredensial salah → preflight/startup gagal tanpa membocorkan secret; checksum migrasi berbeda → tidak ditandai verified.

### Verifikasi dan syarat selesai

- Tabel matriks ada di runbook dan selaras dengan perilaku route/storage.

## M16.12 — Storage: 12. Definisi selesai yang dapat diaudit

### Langkah pelaksanaan

1. Seluruh butir checklist pada bagian ini sudah tertutup di checklist sumber.

- **Depends on:** M16.10, M16.11.
- **Output:** `docs/operations/attachment-storage.md`, `docs/roadmap/evidence/M16.12.md`
- **Acceptance:** driver S3 hanya aktif dengan konfigurasi lengkap tervalidasi dan secret tidak masuk log/response; kedua domain memakai provider bersama dengan contract tests dan API tests provider palsu; otorisasi unduh resource dijalankan sebelum membaca objek; key UUID lama tanpa migrasi skema; rekonsiliasi melindungi setiap domain; error storage dibedakan dari objek hilang dan jalur log/reconcile terdokumentasi; crash window punya kompensasi atau jalur orphan reconcile; migrator menyediakan dry-run, batch resume, checksum, laporan; batas 10 MiB diuji tepat pada batas dan di atas dengan payload 15 MiB diterima; bucket privat, kontrol akses per-bucket, TLS, backup/restore, retensi didokumentasikan; sumber lokal tidak pernah dihapus migrator dan hanya boleh dihapus operator setelah masa rollback; laporan migrasi opsional dan prosedur audit tersedia tanpa inventaris legacy.

### Verifikasi dan syarat selesai

- Semua butir section 12 tercentang di checklist sumber; backup offsite dan pemulihan production dicatat sebagai gap tersisa.
