---
title: 'Packaging enterprise'
description: 'Build dan jalankan MoonWitness di production dengan Docker Compose production.'
audience: 'operator'
status: 'active'
owner: 'guide'
lastVerified: '2026-12-07'
tags: ['packaging', 'production', 'docker', 'deploy', 'enterprise']
generated: false
---

# Packaging enterprise

Panduan ini membangun dan menjalankan MoonWitness di production menggunakan Docker Compose
production. Semua perintah di halaman ini adalah perintah nyata dari `package.json` dan `README.md`.

## 1. Siapkan environment production

Salin `.env.production.example` ke `.env.production`, isi variabel bertanda wajib, dan lindungi
file itu di host:

```sh
cp .env.production.example .env.production
```

Variabel wajib termasuk `DATABASE_URL` (eksplisit, tanpa fallback database lokal) dan
`JWT_SECRET` (persisten minimal 32 karakter). Rotasi secret membatalkan semua access token yang
berlaku.

## 2. Build dan jalankan production

```sh
docker compose --env-file .env.production -f docker-compose.production.yml up -d --build
docker compose --env-file .env.production -f docker-compose.production.yml ps
docker compose --env-file .env.production -f docker-compose.production.yml logs -f api jobs-worker jobs-scheduler outbox-worker
```

Compose menjalankan Board (Next.js standalone, port container 8080), API (3000), job worker,
scheduler, dan outbox worker. Database production tetap eksternal/terkelola. Semua port dipetakan
ke loopback; pasang reverse proxy HTTPS di depannya. Container berjalan sebagai user non-root,
dengan filesystem read-only dan tanpa Linux capabilities.

## 3. Build artifact lokal (alternatif tanpa Compose)

```bash
bun run build
bun --filter @moonwitness/api start
bun --filter @moonwitness/board start
```

API membaca `DATABASE_URL`, `API_HOST`, `API_PORT`, `JWT_SECRET`, serta password bootstrap dari
environment. Startup memvalidasi secret sebelum menyentuh database.

## 4. Tambahkan handler domain ke image production

Tambahkan handler domain ke image dan isi `JOB_HANDLERS_MODULE`/`OUTBOX_HANDLERS_MODULE` dengan
path modul di dalam image.

## 5. Health dan metrik

- `/livez` hanya memeriksa proses.
- `/readyz` menguji koneksi database dan cocok untuk readiness probe.
- `/health` tetap tersedia untuk kompatibilitas.
- `/metrics` mengaktifkan metrik Prometheus bila `METRICS_TOKEN` (acak, minimal 32 karakter)
  diisi; scrape dengan `Authorization: Bearer <METRICS_TOKEN>`.

## 6. Backup dan restore

Jadwalkan `bash scripts/backup-postgres.sh` dengan `DATABASE_URL`, `BACKUP_DIR` di storage
terenkripsi/terpisah, dan `BACKUP_RETENTION_DAYS` (default 14).

Pulihkan dengan `bash scripts/restore-postgres.sh` setelah mengatur `BACKUP_FILE`,
`DATABASE_URL`, dan `ALLOW_DATABASE_RESTORE=true`. Untuk prosedur restore dua langkah lengkap,
lihat [recovery](recovery.md).

Lihat juga [runtime operations](../../engineering/runtime-operations.md).
