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

Panduan ini menjalankan lingkungan lokal MoonWitness dalam 15 menit: PostgreSQL, API, dan Board.
Semua perintah di halaman ini menargetkan database development lokal; jangan arahkan ke database
shared atau production.

**Prasyarat:** Bun 1.4.5, Docker Compose, dan akses ke repository.

## 1. Siapkan environment dan PostgreSQL

```bash
bun install --frozen-lockfile
cp .env.example .env
docker compose up -d postgres
```

Isi `.env` minimal:

- `JWT_SECRET` — string acak minimal 32 karakter, buat dengan:
  ```bash
  bun -e "console.log(crypto.randomBytes(48).toString('base64url'))"
  ```
- `SUPERADMIN_PASSWORD` — password awal untuk akun `superadmin`; hanya diterapkan saat akun belum
  punya hash di database.

Di PowerShell, salin template dengan `Copy-Item .env.example .env`. Tunggu sampai
`docker compose ps` menampilkan service `postgres` berjalan sebelum memulai API.

## 2. Build dan jalankan API serta Board

```bash
bun run build
bun run dev
```

`bun run dev` menjalankan API, Board, jobs worker, scheduler, dan outbox worker bersama-sama.
Periksa `http://localhost:3000/readyz`: hasil yang diharapkan adalah HTTP 200 dengan readiness
bernilai sehat.

Board tersedia di `http://localhost:5173`. Login dengan `superadmin` dan password yang diisi di
`.env`. Jika hanya ingin menjalankan satu proses:

```bash
bun run dev:api
bun run dev:board
```

## 3. Verifikasi perubahan

```bash
bun run verify
```

`bun run verify` menjalankan lint, format, build/typecheck, unit test, architecture check, serta
docs check. Hasil yang diharapkan adalah command berakhir dengan exit code 0.

## 4. Hentikan service lokal

```bash
docker compose down
```

Tambahkan `-v` hanya bila memang ingin menghapus volume database development dan seluruh
seed/perubahan lokal.

Lihat juga [panduan quickstart lengkap](docs/guide/tutorials/quickstart.md).
