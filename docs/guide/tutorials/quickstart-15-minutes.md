---
title: 'Quickstart 15 menit'
description: 'Jalankan PostgreSQL, API, dan Board dalam 15 menit untuk development lokal.'
audience: 'developer'
status: 'active'
owner: 'guide'
lastVerified: '2026-12-07'
tags: ['quickstart', 'local-dev', 'postgresql', 'docker', 'packaging']
generated: false
---

# Quickstart 15 menit

Ini jalur cepat untuk menjalankan lingkungan lokal MoonWitness dalam 15 menit: PostgreSQL, API,
dan Board. Untuk penjelasan lengkap setiap langkah, gunakan [panduan quickstart](./quickstart.md).

**Prasyarat:** Bun 1.4.5, Docker Compose, dan akses ke repository. Perintah di sini menargetkan
database development lokal; jangan arahkan ke database shared atau production.

## Urutan cepat

```bash
bun install --frozen-lockfile
cp .env.example .env
docker compose up -d postgres
bun run build
bun run dev
bun run verify
```

Isi `JWT_SECRET` (minimal 32 karakter) dan `SUPERADMIN_PASSWORD` di `.env` sebelum memulai API.
Tunggu sampai `docker compose ps` menampilkan `postgres` berjalan.

Board tersedia di `http://localhost:5173`; login dengan `superadmin` dan password dari `.env`.
Hentikan layanan dengan `docker compose down`. Detail env/secret, proses yang dijalankan `bun run
dev`, pemeriksaan `/readyz`, isi `bun run verify`, dan opsi menjalankan satu proses ada di
[panduan quickstart lengkap](./quickstart.md).

Lihat juga [runtime operations](../../engineering/runtime-operations.md) dan
[packaging enterprise](../how-to/enterprise-packaging.md).
