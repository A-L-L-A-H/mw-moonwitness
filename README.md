---
title: 'MoonWitness'
description: 'Monorepo TypeScript untuk aplikasi bisnis metadata-driven. Model dideklarasikan sekali di addon; @moonwitness/orm menurunkan tipe, validasi, tabel, relasi, hak akses, REST/JSON-RPC, dan tampilan data dari deklarasi yang sama.'
audience: 'user'
status: 'active'
owner: 'root'
lastVerified: '2026-12-03'
tags: ['moonwitness', 'monorepo', 'typescript', 'metadata-driven']
generated: false
---

# MoonWitness

![MoonWitness — every model, one board](https://unpkg.com/@moonwitness/assets@12.0.0/brand/readme-banner.svg)

<p align="center">
  <a href="https://bun.sh"><img alt="Bun 1.4.5" src="https://img.shields.io/badge/Bun-1.4.5-f9f1e1?logo=bun&logoColor=000" /></a>
  <a href="https://www.typescriptlang.org"><img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white" /></a>
  <a href="https://www.postgresql.org"><img alt="PostgreSQL 16" src="https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white" /></a>
  <a href="https://fastify.dev"><img alt="Fastify 5" src="https://img.shields.io/badge/Fastify-5-000000?logo=fastify&logoColor=white" /></a>
  <a href="https://nextjs.org"><img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white" /></a>
  <img alt="Status 2.1.0-rc.1" src="https://img.shields.io/badge/status-2.1.0-rc.1-2ea44f" />
</p>

**MoonWitness** adalah monorepo TypeScript untuk aplikasi bisnis _metadata-driven_. Model
dideklarasikan sekali di addon; `@moonwitness/orm` menurunkan tipe, validasi, tabel, relasi, hak
akses, REST/JSON-RPC, dan tampilan data dari deklarasi yang sama. API, Board, audit, job queue, dan
operasi produksi bergerak dari satu sumber kebenaran.

> **Status rilis:** `2.1.0-rc.1` · [Changelog](CHANGELOG.md) · [Master Roadmap](ROADMAP.md) ·
> [Kebijakan kompatibilitas](docs/engineering/compatibility.md)

Mulai cepat: [Quickstart](#quickstart) · [Panduan developer](docs/guide/index.md) ·
[Arsitektur](#arsitektur) · [Kontrak API](docs/guide/reference/api.md) ·
[WhatsApp gateway](docs/operations/whatsapp.md)

## Daftar isi

- [Sorotan](#sorotan)
- [Quickstart](#quickstart)
- [Arsitektur](#arsitektur)
- [Peta workspace](#peta-workspace)
- [Mesin model dan addon](#mesin-model-dan-addon)
- [Model bisnis bawaan](#model-bisnis-bawaan)
- [API dan data](#api-dan-data)
- [Autentikasi dan keamanan](#autentikasi-dan-keamanan)
- [Job queue, scheduler, dan outbox](#job-queue-scheduler-dan-outbox)
- [Board admin](#board-admin)
- [WhatsApp gateway](#whatsapp-gateway)
- [Perintah penting](#perintah-penting)
- [Kualitas dan CI](#kualitas-dan-ci)
- [Deploy dan operasi](#deploy-dan-operasi)
- [Dokumentasi](#dokumentasi)
- [Generated workspace reference](#generated-workspace-reference)

## Sorotan

| Pilar               | Yang didapat                                                                                                               |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Model deklaratif    | `defineModel` menghasilkan tipe, validasi, kolom, constraint, relasi, dan metadata UI dari satu deklarasi.                 |
| Addon transaksional | Model, seed, menu, akses, dan upgrade hook dipasang dalam satu transaksi tanpa SQL migration manual.                       |
| API generik         | REST CRUD dinamis dan JSON-RPC 2.0 dengan filter Polish notation, cursor pagination, dan audit otomatis.                   |
| Board data-driven   | Next.js App Router merender daftar, form, filter, dan detail record dari metadata API.                                     |
| Aman secara default | RBAC per grup, batas multi-company, redaksi rahasia, serta audit dan outbox dalam transaksi yang sama.                     |
| Siap operasi        | Job queue ber-lease, cron scheduler, metrics, health probe, backup/restore drill, dan image non-root dengan filesystem RO. |

## Quickstart

Prasyarat: **Bun 1.4.5** dan **Docker Compose**.

```bash
bun install --frozen-lockfile
cp .env.example .env
docker compose up -d postgres
bun run build
bun run dev
```

Isi `.env` minimal:

- `JWT_SECRET` — string acak minimal 32 karakter dan persisten. Buat dengan:

  ```bash
  bun -e "console.log(crypto.randomBytes(48).toString('base64url'))"
  ```

- `SUPERADMIN_PASSWORD` — password awal `superadmin`; hanya diterapkan selama akun belum punya hash
  di database.

### Centralized identity (mw-identity)

API menerima access token RS256 dari [mw-identity](https://identity.apps.e-isp.id) bila
`IDENTITY_JWKS_URL` diisi. Setiap token diverifikasi terhadap JWKS endpoint tersebut dengan
issuer/audience/tenant claim yang dikonfigurasi. Subject mw-identity dipetakan ke user lokal
berbasis partner/company yang sudah ada (login `identity:<sub>`), jadi session HS256 bawaan
tetap berfungsi sebagai fallback saat `IDENTITY_JWKS_URL` kosong.

| Variable                | Default     | Fungsi                                           |
| ----------------------- | ----------- | ------------------------------------------------ |
| `IDENTITY_JWKS_URL`     | _kosong_    | JWKS endpoint; kosong = verifikasi identity mati |
| `IDENTITY_ISSUER`       | _kosong_    | `iss` yang diharapkan dari access token         |
| `IDENTITY_AUDIENCE`     | `mw-identity` | `aud` yang diharapkan                          |
| `IDENTITY_TENANT_CLAIM` | `tid`       | claim UUID tenant (sesuai token mw-identity)    |

Nilai production: `IDENTITY_JWKS_URL=https://identity.apps.e-isp.id/oauth2/jwks`,
`IDENTITY_ISSUER=https://identity.apps.e-isp.id`, `IDENTITY_AUDIENCE=mw-identity`,
`IDENTITY_TENANT_CLAIM=tid`.

`bun run dev` menjalankan API, Board, jobs worker, scheduler, dan outbox worker. `docker compose up -d`
menyalakan PostgreSQL, ClamAV, dan Omniroute (gateway LLM lokal); gunakan `docker compose up -d postgres`
bila hanya membutuhkan database.

| Endpoint  | Default                        | Fungsi                                    |
| --------- | ------------------------------ | ----------------------------------------- |
| Board     | `http://localhost:5173`        | homepage publik, login, dan Board admin   |
| API       | `http://localhost:3000`        | REST `/api/*` dan JSON-RPC `/jsonrpc`     |
| Readiness | `http://localhost:3000/readyz` | HTTP 200 berarti proses dan database siap |
| Liveness  | `http://localhost:3000/livez`  | proses hidup, tanpa pemeriksaan database  |

Login lokal memakai username `superadmin` dan password yang Anda isi di `.env`. Seed berisi company,
partner, negara, dan contoh data lain untuk eksplorasi; jangan dipakai di production.

Panduan langkah demi langkah, termasuk tes PostgreSQL terisolasi, ada di
[quickstart](docs/guide/tutorials/quickstart.md). Untuk jalur cepat 15 menit dan packaging
production, lihat [quickstart 15 menit](docs/guide/tutorials/quickstart-15-minutes.md) dan
[enterprise packaging](docs/guide/how-to/enterprise-packaging.md).

## Arsitektur

```mermaid
flowchart LR
  B["Board<br/>Next.js · :5173"]
  A["API<br/>Fastify 5 · :3000"]
  O["@moonwitness/orm<br/>model · addon · domain query"]
  J["Worker · scheduler · outbox"]
  D[("PostgreSQL 16")]
  W["GoWA gateway<br/>(hosted)"]

  B -->|"/api · /auth · /jsonrpc"| A
  A --> O
  O --> D
  A --> J
  J --> D
  A <-->|"REST + webhook"| W
```

- **Board** memakai `@moonwitness/client` dan mem-proxy request same-origin ke API.
- **API** memasang addon secara programmatic saat startup, lalu melayani REST dinamis, JSON-RPC,
  auth, admin, dan command worker.
- **`@moonwitness/orm`** adalah mesin model/query; `orm-base` menyediakan model dan seed dasar,
  sedangkan `@moonwitness/types` menjadi kontrak lintas package.
- **Queue, scheduler, dan outbox** berada di `@moonwitness/jobs` dan memakai database yang sama,
  bukan state di memori.
- **`@moonwitness/ui` dan `@moonwitness/assets`** tidak menjadi dependensi API; keduanya melayani
  Board, katalog, dan dokumentasi.

Diagram dependency workspace, relasi model, auth refresh, jobs/outbox, dan instalasi addon tersedia
di [diagram arsitektur](docs/architecture/diagrams/README.md); penjelasan batas komponen ada di
[arsitektur sistem](docs/guide/explanations/architecture.md).

## Peta workspace

### Aplikasi

| Workspace                                     | Peran                                                                      |
| --------------------------------------------- | -------------------------------------------------------------------------- |
| `@moonwitness/api` (`apps/api`)               | Fastify API: REST dinamis, JSON-RPC 2.0, auth, admin, dan command worker.  |
| `@moonwitness/board` (`apps/board`)           | Next.js App Router: homepage publik dan Board admin dari origin yang sama. |
| `@moonwitness/docs` (`apps/docs`)             | Portal dokumentasi dan halaman desain berbasis Vite.                       |
| `@moonwitness/ui-catalog` (`apps/ui-catalog`) | Katalog statis interaktif untuk komponen `@moonwitness/ui`.                |

### Paket

| Lapisan           | Paket                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Model dan kontrak | `orm`, `orm-base`, `types`                                                                                               |
| Addon domain      | `orm-organization`, `orm-request`, `orm-workflow`, `orm-notification`, `orm-integration`, `orm-knowledge`, `orm-storage` |
| Runtime           | `auth`, `jobs`, `logger`, `local-ai`                                                                                     |
| Klien dan UI      | `client`, `ui`, `assets`                                                                                                 |
| Konten            | `knowledge`, `corpus`, `research`                                                                                        |
| Tooling           | `eslint-config`                                                                                                          |

API memasang addon `base`, `auth`, `jobs`, `integration`, `whatsapp`, `request`, `notification`,
`organization`, `workflow`, dan `knowledge`. Inventaris lengkap beserta script tiap workspace ada di
[generated workspace reference](#generated-workspace-reference).

## Mesin model dan addon

`@moonwitness/orm-base` hanya mendeklarasikan model, manifest, dan data. Field cukup ditulis sekali;
mesin `@moonwitness/orm` menghasilkan tipe TypeScript, validasi, kolom database, constraint, relasi,
dan metadata view. Field `id`, `active`, timestamp, serta UID pembuat/pengubah diwarisi otomatis.

```ts
export const User = defineModel('base.user', {
  table: 'users',
  fields: {
    login: fields.string({ required: true, unique: true }),
    password: fields.password(),
    partner: fields.belongsTo(Partner, { required: true, unique: true }),
    role: fields.enum(['system', 'superadmin', 'user'], { default: 'user' }),
  },
});

export const manifest = defineAddon({
  name: 'base',
  version: '1.0.0',
  models: [
    Country,
    Currency,
    Language,
    Company,
    Partner,
    User,
    Tag,
    TagLink,
    Attachment,
    Activity,
    Sequence,
  ],
  data,
});
```

API memanggil `await installAddons(db, [manifest, ...])`. Installer mengurutkan dependensi
addon/model, membuat tabel, menambah kolom yang aman, dan memasang seed dalam satu transaksi. Tidak
ada `schema.ts`, SQL migration, atau hook instalasi pada addon.

Instalasi bersifat _additive_: kolom lama tidak dihapus, diganti nama, atau diubah tipenya otomatis.
Field wajib tanpa default atau field unik pada tabel berisi data ditolak; lakukan backfill eksplisit
terlebih dahulu. Relasi opsional dapat ditambahkan dengan nilai kosong pada record lama. Jalankan
instalasi dari satu proses saat mengubah skema; replica API/worker memakai PostgreSQL advisory lock
saat startup.

### Seed stabil

```ts
seed(User, 'base.user_system', {
  login: 'system',
  role: 'system',
  partner: ref('base.partner_system'),
});
```

Installer menyimpan pemetaan ID di tabel internal `_orm_data`. Perubahan email atau login tidak
membuat record baru, dan nilai yang sudah diedit tidak ditimpa. Pada pemasangan pertama, record lama
dapat diadopsi melalui field unik; referensi yang hilang atau konflik identitas membatalkan
transaksi.

### Upgrade versi

Installer mencatat versi addon di ledger `_orm_addons`. Perubahan data yang membutuhkan backfill
memakai hook programmatic di dalam transaksi installer:

```ts
defineAddon({
  name: 'sales',
  version: '1.1.0',
  models,
  upgrade: {
    '1.0.0': async (trx) => {
      await trx('sales_orders').whereNull('state').update({ state: 'draft' });
    },
  },
});
```

Hook menerima Knex transaction; tidak ada runner migrasi SQL. Versi turun ditolak dan schema sync
tidak melakukan perubahan destruktif otomatis.

## Model bisnis bawaan

`orm-base` menyiapkan data awal: **1 company** (`MoonWitness`), **2 user** (`system`, `superadmin`),
**10 partner**, dan **249 negara/area** berkode ISO 3166-1 alpha-2. Company default memakai United
States, USD, English (US), dan UTC. User dapat memilih bahasa dan zona waktu sendiri; nilai kosong
mengikuti pengaturan company dari profil partner, lalu fallback aplikasi `en-US` dan `UTC`.

Company dan Partner menyimpan alamat ringkas (`street`, `city`, `postal_code`, dan country). Nama,
email, dan telepon hanya disimpan di Partner. Profil dan company dimuat melalui
`GET /api/base.user?with=partner.company`.

### Partner, kategori, dan alamat

`base.partner_category` menyimpan kategori reusable seperti Customer dan Vendor;
`base.partner_category_link` menghubungkan banyak kategori ke satu partner. Alamat dipisah ke
`base.partner_address` dengan tipe contact/invoice/delivery/other, alamat jalan, kota,
state/province, kode pos, negara, dan penanda alamat utama. Field alamat lama pada `base.partner`
tetap tersedia agar record lama tidak rusak; record baru sebaiknya memakai model alamat
terstruktur. Seed contoh menghubungkan Acme Studio ke kategori Customer dan menyediakan alamat
Headquarters di San Francisco. Graph profile dapat dimuat dengan
`with=addresses.country,category_links.category`.

### Tag, attachment, dan activity

`base.tag` menyimpan label bersama dan `base.tag_link` menghubungkannya ke record dengan pasangan
`resource_model`/`resource_id`. API memeriksa bahwa model sudah terpasang dan record tujuan ada;
addon boleh memakai relasi yang sama tanpa mengubah skema addon base. Tag dapat dibaca semua user,
sedangkan perubahan memerlukan role administrator.

`base.attachment` menyimpan metadata file dan kunci objek penyimpanan saja; konten file tetap di
storage provider. `base.activity` menyediakan pengingat dengan jenis, tenggat, status, penanggung
jawab, dan target record. API memvalidasi target polimorfik dan mencegah target yang masih
direferensikan dihapus. Instalasi base menyertakan contoh metadata attachment; file tidak otomatis
dibuat di storage.

### Sequence

`base.sequence` menyimpan prefix, padding, dan penghitung berikutnya. Kode addon mengambil nomor
melalui helper transaksi agar pemanggilan bersamaan tidak menghasilkan nomor yang sama:

```ts
const reference = await nextSequence('sales.order'); // e.g. SO-0001
```

Seed base juga menyertakan tag Customer dan tautannya, aktivitas tindak lanjut, sequence
`sales.order`, membership superadmin, serta grant baca partner untuk grup `user`.

### Grup akses

`base.access_group` dan `base.group_membership` mengelompokkan user; pendaftaran otomatis memasukkan
user baru ke grup `user`. `base.model_access` memberi izin read/create/write/unlink per model kepada
grup. Role `system` dan `superadmin` mempertahankan hak admin; model akun, audit, dan pengaturan
akses tidak bisa dibuka melalui grant grup. Hak dibaca ulang dari database pada setiap request.

### Multi-company

`base.company_membership` adalah sumber izin company. Header `X-Company-Id` hanya diterima bila user
memiliki membership aktif; tanpa header, request memakai membership default. Record ber-company
dibatasi ke company terpilih untuk semua role. Record-rule addon ditambahkan sebagai syarat AND
sehingga tidak dapat menghapus batas tenant. Relasi ke record milik company lain dan perpindahan
record antar-company ditolak. Endpoint admin juga memeriksa role secara eksplisit.

### Audit dan outbox

Mutasi generic REST, action, dan JSON-RPC menjalankan perubahan record, audit log, dan event
`base.outbox_event` dalam satu transaksi database. Kegagalan salah satu langkah membatalkan semuanya.
Payload audit/outbox menyimpan snapshot terbatas dan menghapus nilai yang menyerupai password, token,
secret, credential, atau hash. Dispatcher outbox bersifat _at-least-once_; consumer harus memakai
`eventId` sebagai idempotency key untuk efek eksternal.

## API dan data

- REST generik di `/api/:model` dan JSON-RPC 2.0 di `/jsonrpc` memakai model, view, dan aturan akses
  yang sama.
- Collection mendukung keyset pagination `?cursor=0&limit=80`; lanjutkan dengan `nextCursor` dari
  response. Cursor memakai urutan `id asc`, tidak boleh digabung dengan offset, dan membatasi halaman
  hingga 500 record. Offset tetap tersedia untuk halaman kecil.
- Graph relasi dimuat dengan `with=`, misalnya `GET /api/base.user?with=partner.company`.
- Record nonaktif tidak tampil di pencarian standar dan dapat dipulihkan dengan `action_unarchive`.
  API menolak pengarsipan/penghapusan record referensi yang masih dipakai serta menolak user aktif
  dengan partner nonaktif.
- Perubahan melalui REST dan JSON-RPC ditulis ke `base.audit_log`, berisi actor, model, record,
  operasi, dan diff field. Log hanya bisa dibaca role `system`/`superadmin` dan tidak dapat
  diubah/dihapus lewat generic API.

Addon memasang indeks idempotent untuk `(active, id)`, `create_uid`, dan setiap foreign key.

## Autentikasi dan keamanan

`@moonwitness/auth` menyediakan login kredensial dan refresh token berotasi. Token rotasi berbagi
`family`; replay setelah lease kedaluwarsa mencabut seluruh family. Refresh token disimpan sebagai
fingerprint HMAC-SHA256, bukan plaintext, dan lease rotasi dibaca semua instance API dari database.
Default: access token 900 detik, refresh token 14 hari, dan rate limit login 10 percobaan.

### Password

`fields.password()` otomatis mengubah input menjadi hash scrypt dengan salt acak pada insert/update
ORM. Database hanya menyimpan hash pada kolom `users.password`; field ini tidak diserialisasikan ke
JSON dan tidak dapat dipilih melalui parameter `fields` API. `verifyPassword(input, user.password)`
tersedia untuk verifikasi. Jangan menulis password melalui query Knex mentah karena jalur itu
melewati hook hashing ORM.

Atur `SUPERADMIN_PASSWORD` di `.env` root sebelum menjalankan API. Saat startup, password diterapkan
pada akun dengan external ID `base.user_superadmin` hanya jika password-nya masih kosong, termasuk
untuk instalasi lama. Mengganti nilai `.env` setelah password terisi tidak mereset password akun.
Nilai kosong tidak mengaktifkan password; akun `system` tetap tanpa password awal.

### Peran dan akses

- `system` — akses administrasi penuh.
- `superadmin` — mengelola akun lain, tetapi tidak dapat membuat atau mengubah akun `system`.
- `user` — hanya membaca model bisnis dan tidak dapat membaca `base.user`.

Hak efektif adalah irisan role, membership company, dan grant `base.model_access`. Model akun, audit,
dan pengaturan akses tidak dapat dibuka melalui grant grup.

## Job queue, scheduler, dan outbox

`@moonwitness/jobs` menyediakan model `base.job`, `base.job_run`, `base.cron`, dan
`base.outbox_event`. Payload job divalidasi oleh handler bertipe saat enqueue dan sebelum dieksekusi.
Worker memakai lease, heartbeat, fencing token, retry dengan backoff, dead-letter, pembatalan
kooperatif, serta idempotency key. Handler tetap perlu idempotent karena proses dapat mati setelah
efek eksternal terjadi namun sebelum hasil tersimpan.

```sh
bun run jobs:worker
bun run jobs:scheduler
bun run jobs:outbox
```

Scheduler mendukung timezone cron, misfire `skip`/`coalesce`/`catch_up`, dan concurrency
`allow`/`forbid`/`replace`. Worker production memuat handler domain dari `JOB_HANDLERS_MODULE`;
consumer outbox dimuat dari `OUTBOX_HANDLERS_MODULE`. Event tanpa consumer tetap pending.

Kontrol admin tersedia di `GET /admin/jobs/health`, `GET /admin/jobs`, `GET /admin/jobs/:id/runs`,
endpoint retry/cancel, `GET/POST/PATCH /admin/crons`, serta `GET /admin/outbox` dan retry dead
letter. Daftar tidak mengirim payload job/outbox, dan semua operasi kontrol dicatat ke audit log.

## Board admin

`apps/board` adalah aplikasi Next.js App Router yang menyajikan homepage publik dan Board dari
origin yang sama. Di development, Next.js meneruskan `/api`, `/auth`, `/jsonrpc`, `/health`,
`/livez`, `/readyz`, `/metrics`, `/notifications`, `/whatsapp`, dan `/workflows` ke
`BOARD_API_TARGET` (default `http://127.0.0.1:3000`).

| Route                                          | Fungsi                           |
| ---------------------------------------------- | -------------------------------- |
| `/`                                            | homepage publik, server-rendered |
| `/login`, `/register`                          | autentikasi                      |
| `/board`                                       | dashboard terproteksi            |
| `/board/profile`, `/board/settings`            | profil dan pengaturan            |
| `/board/knowledge`, `/board/stories/workbench` | knowledge dan story workbench    |
| `/board/m/:model`, `/board/m/:model/:id`       | daftar dan detail record         |
| `/board/whatsapp`                              | pairing dan inbox WhatsApp       |

URL lama (`/profile`, `/settings`, `/m/...`) diarahkan ke route `/board/...`. Board memakai
`@moonwitness/ui` untuk kontrol, token, dan pola komposisi; lihat [UI Bible](https://unpkg.com/@moonwitness/ui@12.0.0/README.md)
dan [TOKENS.md](https://unpkg.com/@moonwitness/ui@12.0.0/TOKENS.md).

Build production memakai `output: 'standalone'`. Set `NEXT_PUBLIC_SITE_URL` ke origin kanonik
sebelum build agar metadata, sitemap, dan robots benar. Halaman login dan area utama dipisah agar
bundle awal lebih kecil.

## WhatsApp gateway

Board memakai GoWA REST yang di-host; kredensial tetap di server dan browser tidak pernah menerima
Basic Auth. Route WhatsApp memakai company aktif dari sesi, sehingga client tidak dapat memilih
device GoWA atau JID company lain. `system` dan `superadmin` dapat pairing, disconnect, dan
mengirim; `user` membaca dalam company aktif dan membutuhkan grant `ModelAccess` eksplisit untuk
`whatsapp.account.write`, `whatsapp.conversation.create`, atau `whatsapp.message.create`.

Set `WHATSAPP_GATEWAY_URL`, `WHATSAPP_GATEWAY_USERNAME`, dan `WHATSAPP_GATEWAY_PASSWORD`. Untuk
receipt real-time, set `WHATSAPP_WEBHOOK_URL` ke origin HTTPS publik API dan
`WHATSAPP_WEBHOOK_SECRET` ke secret acak minimal 32 karakter. API memverifikasi
`X-Hub-Signature-256` terhadap raw body dan mencocokkan `session_id` dengan device yang dipetakan.
Tanpa webhook, Board memakai polling REST sebagai jalur refresh.

Panduan pairing, webhook, dan batasan volume ada di
[WhatsApp gateway](docs/operations/whatsapp.md).

## Perintah penting

| Kebutuhan                     | Perintah                                                                   |
| ----------------------------- | -------------------------------------------------------------------------- |
| API + Board + outbox          | `bun run dev`                                                              |
| API saja / Board saja         | `bun run dev:api` / `bun run dev:board`                                    |
| Build seluruh workspace       | `bun run build`                                                            |
| Unit test                     | `bun run test`                                                             |
| Tes integrasi PostgreSQL      | `bun run test:integration`                                                 |
| End-to-end                    | `bun run test:e2e`                                                         |
| Lint / cek format             | `bun run lint` / `bun run format:check`                                    |
| Typecheck                     | `bun run typecheck`                                                        |
| Gerbang lengkap lokal         | `bun run verify`                                                           |
| Worker, scheduler, outbox     | `bun run jobs:worker` / `bun run jobs:scheduler` / `bun run jobs:outbox`   |
| Reset password superadmin     | `bun run reset:superadmin-password`                                        |
| Cabut seluruh sesi auth       | `bun run revoke:auth-sessions`                                             |
| Regenerate docs dan referensi | `bun run docs:generate`                                                    |
| Regenerate diagram arsitektur | `bun run architecture:generate`                                            |
| Cek artefak generated         | `bun run readme:check`, `bun run docs:check`, `bun run architecture:check` |

Daftar lengkap script root dan workspace ada di
[generated workspace reference](#generated-workspace-reference).

## Kualitas dan CI

CI pada `.github/workflows/ci.yml` berjalan untuk pull request dan push ke `dev`/`main`, serta
manual dispatch. Gerbang `ci-gate` menjalankan lint, format, build/typecheck, unit test, dan pemeriksaan
dokumentasi. Job container membangun serta memindai image secara terpisah. PostgreSQL integration test
(`bun run test:integration`) dan backup/restore drill (`bun run test:restore-drill`) adalah pemeriksaan
manual/release terpisah; keduanya tidak dijalankan oleh workflow CI umum.

Tes PostgreSQL lokal:

```bash
bun run db:test:prepare
export POSTGRES_TEST_URL=postgresql://postgres:postgres@127.0.0.1:5432/moonwitness_test
bun run test:integration
```

`bun run test` menjalankan unit test dengan SQLite. Tanpa `POSTGRES_TEST_URL`, tes PostgreSQL dilewati.
Gunakan database kosong bernama `test`/`e2e`/`ci` dan jangan arahkan ke database berisi data penting.
Untuk memilih tes terkecil yang relevan, lihat
[panduan verifikasi lokal](docs/testing/FLAKY-TESTS.md#choose-the-smallest-useful-local-check).

### Artefak generated

Inventaris paket, routes, model, diagram arsitektur, dan blok workspace di README dihasilkan dari
metadata. Setelah mengubah model, dependency, atau script:

```bash
bun run docs:generate
bun run architecture:generate
bun run readme:check
```

Commit source dan artefak generated dalam perubahan yang sama. `bun run verify` menjalankan lint, format,
typecheck, unit test, architecture check, dan docs build.

## Deploy dan operasi

### Build dan jalankan

```bash
bun run build
bun --filter @moonwitness/api start
bun --filter @moonwitness/board start
```

API membaca `DATABASE_URL`, `API_HOST`, `API_PORT`, `JWT_SECRET`, serta password bootstrap dari
environment. Production mewajibkan `DATABASE_URL` eksplisit (tanpa fallback database lokal) dan
`JWT_SECRET` persisten minimal 32 karakter; rotasi secret membatalkan semua access token yang
berlaku. Startup memvalidasi secret sebelum menyentuh database, lalu memastikan PostgreSQL, addon
base/auth, dan akun default siap. Logging production berupa JSON ke stdout; development memakai file
dan output pretty.

### Compose production

Salin `.env.production.example` ke `.env.production`, isi variabel bertanda wajib, lindungi file itu
di host, lalu:

```sh
docker compose --env-file .env.production -f docker-compose.production.yml up -d --build
docker compose --env-file .env.production -f docker-compose.production.yml ps
docker compose --env-file .env.production -f docker-compose.production.yml logs -f api jobs-worker jobs-scheduler outbox-worker
```

Compose menjalankan Board (Next.js standalone, port container 8080), API (3000), job worker,
scheduler, dan outbox worker. Database production tetap eksternal/terkelola. Semua port dipetakan ke
loopback; pasang reverse proxy HTTPS di depannya. Container berjalan sebagai user non-root, dengan
filesystem read-only dan tanpa Linux capabilities. Endpoint readiness tetap gagal sampai PostgreSQL
siap.

Tambahkan handler domain ke image dan isi `JOB_HANDLERS_MODULE`/`OUTBOX_HANDLERS_MODULE` dengan path
modul di dalam image.

### Health dan metrik

- `/livez` hanya memeriksa proses.
- `/readyz` menguji koneksi database dan cocok untuk readiness probe.
- `/health` tetap tersedia untuk kompatibilitas.
- `/metrics` mengaktifkan metrik Prometheus bila `METRICS_TOKEN` (acak, minimal 32 karakter) diisi;
  scrape dengan `Authorization: Bearer <METRICS_TOKEN>`. Metrik berisi request count/durasi per route
  template dan process uptime, tanpa label berisi ID pengguna.

### Backup dan restore

Jadwalkan `bash scripts/backup-postgres.sh` dengan `DATABASE_URL`, `BACKUP_DIR` di storage
terenkripsi/terpisah, dan `BACKUP_RETENTION_DAYS` (default 14). File custom-format memiliki izin
terbatas.

Pulihkan dengan `bash scripts/restore-postgres.sh` setelah mengatur `BACKUP_FILE`, `DATABASE_URL`,
dan `ALLOW_DATABASE_RESTORE=true`; skrip meminta operator mengetik nama database target sebelum
mengubahnya. `bun run test:restore-drill` menjalankan drill ke dua database bernama acak dan membuktikan
mismatch confirmation ditolak tanpa mengubah sentinel target. Drill ini tidak menetapkan RPO/RTO
produksi: frekuensi backup off-host dan waktu provisioning/cutover harus ditetapkan serta diukur
operator. Simpan backup produksi di luar server/database utama dan gunakan enkripsi storage yang
dikelola infrastruktur.

### Deployment dan insiden

Deployment aplikasi dikelola operator di luar workflow GitHub repository ini. Sebelum mengganti
image: pastikan CI `ci-gate` hijau pada SHA yang tepat, jalankan PostgreSQL integration dan backup/restore
drill sesuai prosedur, backup database, dan verifikasi provenance image. Setelah perubahan: periksa `/readyz`, `/livez`, login, alur mutasi,
job/outbox, dan log; catat image, commit, waktu, backup, serta hasil smoke test.

Saat insiden: kurangi traffic atau hentikan proses yang terdampak, simpan log dan metrik, periksa
readiness serta dead-letter job/outbox, dan jangan menghapus record antrean sebelum payload/penyebab
ditinjau. Jika credential bocor, rotasi secret di pengelola environment dan cabut sesi refresh;
rotasi `JWT_SECRET` juga membatalkan semua access token. Rollback image hanya aman bila schema/data
baru masih kompatibel, karena hook upgrade tidak dibalik otomatis. Pemulihan database adalah tindakan
terpisah dan destruktif: lakukan ke target terpilih dengan backup teruji, ikuti konfirmasi nama
database, lalu smoke test sebelum membuka traffic.

Panduan lanjutan: [attachment storage](docs/operations/attachment-storage.md),
[runtime operations](docs/engineering/runtime-operations.md),
[security incident response](docs/operations/security-incident-response.md), dan
[release artifact flow](docs/operations/release-artifact-flow.md).

## Dokumentasi

| Mulai di sini                                                                         | Isi                                                            |
| ------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| [Developer guide](docs/guide/index.md)                                                | Quickstart, how-to, reference, dan explanation.                |
| [Quickstart](docs/guide/tutorials/quickstart.md)                                      | Menjalankan PostgreSQL, API, dan Board.                        |
| [Arsitektur sistem](docs/guide/explanations/architecture.md)                          | Batas komponen dan alur request.                               |
| [Diagram arsitektur](docs/architecture/diagrams/README.md)                            | Dependency workspace, relasi model, auth, jobs, addon install. |
| [Panduan addon](docs/guide/how-to/addon-development.md)                               | Model, view, menu, seed, dependency, dan upgrade.              |
| [Kontrak API](docs/guide/reference/api.md)                                            | REST, JSON-RPC, filter, pagination, dan error.                 |
| [Model dan metadata](docs/guide/reference/models.md)                                  | Field, relasi, view, dan akses.                                |
| [Jobs dan outbox](docs/guide/how-to/jobs-outbox.md)                                   | Worker, scheduler, retry, dan dead letter.                     |
| [WhatsApp gateway](docs/operations/whatsapp.md)                                       | Pairing GoWA, webhook, dan inbox.                              |
| [Attachment storage](docs/operations/attachment-storage.md)                           | Storage lokal dan Garage S3.                                   |
| [Local AI](docs/guide/how-to/local-ai-hardware.md)                                    | Runtime loopback-only dan kebutuhan hardware.                  |
| [Kebijakan kompatibilitas](docs/engineering/compatibility.md)                         | Aturan perubahan kontrak dan addon.                            |
| [Feature coverage](docs/engineering/feature-coverage.md)                              | Bukti tes per fitur, role, dan company.                        |
| [Roadmap](ROADMAP.md) · [Changelog](CHANGELOG.md) · [Security](SECURITY.md)           | Rencana, riwayat rilis, dan kebijakan keamanan.                |
| [Brand assets](docs/design/brand-assets.md) · [UI catalog](docs/design/ui-catalog.md) | Sumber brand, token, dan katalog komponen.                     |

Referensi model, field, relasi, akses, environment, dan endpoint yang dihasilkan otomatis ada di
[generated platform reference](docs/guide/reference/generated/generated-platform.md).

---

<!-- Blok di bawah dihasilkan dari docs/guide/reference/generated/generated-platform.json. Jangan edit manual; jalankan `bun run readme:generate`. -->

<!-- BEGIN GENERATED WORKSPACE REFERENCE -->

## Generated workspace reference

Monorepo version: `2.1.0-rc.2` · metadata fingerprint: `3b139c901771676bda1b42cc0b74f8e54404821f5f62c124b2da3fdb15505391`.

| App/package                     | Kind    | Version      | Workspace scripts                                                                                                                                                                                                                                                                                                                              |
| ------------------------------- | ------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@moonwitness/api`              | App     | `2.1.0-rc.2` | `ai:import-providers`, `attachments:migrate-to-s3`, `attachments:reconcile`, `build`, `dev`, `jobs:outbox`, `jobs:scheduler`, `jobs:scheduler:built`, `jobs:worker`, `jobs:worker:built`, `reset:superadmin-password`, `revoke:auth-sessions`, `start`, `start:built`, `test`, `test:postgres`, `typecheck:integration`, `visual-audit:server` |
| `@moonwitness/board`            | App     | `2.1.0-rc.2` | `build`, `dev`, `lint`, `preview`, `start`, `start:built`, `typecheck`                                                                                                                                                                                                                                                                         |
| `@moonwitness/docs`             | App     | `2.1.0-rc.2` | `dev`, `portal:build`, `portal:build:built`, `preview`, `test`, `typecheck`                                                                                                                                                                                                                                                                    |
| `@moonwitness/ui-catalog`       | App     | `2.1.0-rc.2` | `build`, `build:built`, `dev`, `preview`, `test`                                                                                                                                                                                                                                                                                               |
| `@moonwitness/web-avatar`       | App     | `2.1.0-rc.2` | `build`, `dev`, `lint`, `start`, `typecheck`                                                                                                                                                                                                                                                                                                   |
| `@moonwitness/ai-routing`       | Package | `2.1.0-rc.2` | `build`, `test`, `typecheck`                                                                                                                                                                                                                                                                                                                   |
| `@moonwitness/auth`             | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@avatar/db`                    | Package | `0.1.0`      | —                                                                                                                                                                                                                                                                                                                                              |
| `@avatar/ui`                    | Package | `0.1.0`      | `build`, `typecheck`                                                                                                                                                                                                                                                                                                                           |
| `@moonwitness/client`           | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@moonwitness/cloud-contract`   | Package | `2.1.0-rc.2` | `build`, `conformance`, `test`, `test:watch`, `typecheck`                                                                                                                                                                                                                                                                                      |
| `@moonwitness/corpus`           | Package | `2.1.0-rc.2` | `build`, `test`, `typecheck`                                                                                                                                                                                                                                                                                                                   |
| `@moonwitness/eslint-config`    | Package | `2.1.0-rc.2` | —                                                                                                                                                                                                                                                                                                                                              |
| `@moonwitness/jobs`             | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@moonwitness/knowledge`        | Package | `2.1.0-rc.2` | `build`, `test`, `typecheck`                                                                                                                                                                                                                                                                                                                   |
| `@moonwitness/local-ai`         | Package | `2.1.0-rc.2` | `build`, `test`, `typecheck`                                                                                                                                                                                                                                                                                                                   |
| `@moonwitness/logger`           | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@moonwitness/orm`              | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@moonwitness/orm-ai-gateway`   | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@moonwitness/orm-ai-routing`   | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@moonwitness/orm-ai-usage`     | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@moonwitness/orm-base`         | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@moonwitness/orm-integration`  | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@moonwitness/orm-knowledge`    | Package | `2.1.0-rc.2` | `build`, `test`, `test:postgres`                                                                                                                                                                                                                                                                                                               |
| `@moonwitness/orm-notification` | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@moonwitness/orm-organization` | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@moonwitness/orm-paas`         | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@moonwitness/orm-project`      | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@moonwitness/orm-request`      | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@moonwitness/orm-storage`      | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@moonwitness/orm-workflow`     | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |
| `@moonwitness/research`         | Package | `2.1.0-rc.2` | `build`, `test`, `typecheck`                                                                                                                                                                                                                                                                                                                   |
| `@moonwitness/types`            | Package | `2.1.0-rc.2` | `build`, `test`                                                                                                                                                                                                                                                                                                                                |

Root commands: `bun run addon:new`, `bun run arch:check`, `bun run architecture:check`, `bun run architecture:check:built`, `bun run architecture:generate`, `bun run assets:check:docs`, `bun run assets:export:docs`, `bun run assets:generate`, `bun run assets:generate:illustrations`, `bun run attachments:migrate-to-s3`, `bun run attachments:production-preflight`, `bun run attachments:reconcile`, `bun run audit:workspace`, `bun run automate:next`, `bun run automation:check:action-pins`, `bun run automation:check:action-tags`, `bun run automation:check:roadmap`, `bun run automation:check:secrets`, `bun run automation:check:workflow-trust`, `bun run board:budget`, `bun run board:ui:check`, `bun run board:visual:update`, `bun run build`, `bun run ci:affected`, `bun run contract:check`, `bun run db:test:prepare`, `bun run dependency:candidate`, `bun run dependency:plan`, `bun run dev`, `bun run dev:api`, `bun run dev:avatar`, `bun run dev:board`, `bun run dev:docs`, `bun run dev:ui-catalog`, `bun run docs:build`, `bun run docs:build:built`, `bun run docs:change:classify`, `bun run docs:check`, `bun run docs:check:built`, `bun run docs:examples:check`, `bun run docs:examples:check:built`, `bun run docs:front-matter`, `bun run docs:front-matter:strict`, `bun run docs:gate`, `bun run docs:generate`, `bun run docs:index`, `bun run docs:index:check`, `bun run docs:links`, `bun run docs:links:external`, `bun run docs:publication:check`, `bun run format`, `bun run format:check`, `bun run hooks:install`, `bun run jobs:outbox`, `bun run jobs:scheduler`, `bun run jobs:worker`, `bun run lint`, `bun run lint:fix`, `bun run platform:audit`, `bun run ports:check`, `bun run promotion:approval-check`, `bun run promotion:risk`, `bun run readme:check`, `bun run readme:generate`, `bun run release:changelog`, `bun run release:check`, `bun run release:classify`, `bun run release:dry-run`, `bun run release:plan`, `bun run release:preflight:built`, `bun run release:prepare`, `bun run release:verify-attestations`, `bun run reset:superadmin-password`, `bun run revoke:auth-sessions`, `bun run roadmap:complete`, `bun run roadmap:enrich`, `bun run roadmap:issues:audit`, `bun run roadmap:issues:plan`, `bun run roadmap:progress`, `bun run roadmap:promote-evidence`, `bun run roadmap:query`, `bun run roadmap:reindex`, `bun run roadmap:set`, `bun run setup:local`, `bun run start`, `bun run start:built`, `bun run test`, `bun run test:action-pins`, `bun run test:action-tags`, `bun run test:addon-conformance`, `bun run test:affected`, `bun run test:arch-boundaries`, `bun run test:architecture`, `bun run test:artifact-safety`, `bun run test:assets`, `bun run test:assets:source`, `bun run test:automate`, `bun run test:board-budget`, `bun run test:board-csv`, `bun run test:ci-gate`, `bun run test:ci-workflow`, `bun run test:coverage-policy`, `bun run test:cross-repo-e2e`, `bun run test:dependency-candidate`, `bun run test:dependency-plan`, `bun run test:docs-navigation`, `bun run test:docs-portal`, `bun run test:docs-publication`, `bun run test:e2e`, `bun run test:e2e:built`, `bun run test:e2e:diagnostics`, `bun run test:e2e:visual`, `bun run test:e2e:visual:matrix`, `bun run test:expected-ref`, `bun run test:flaky-policy`, `bun run test:integration`, `bun run test:integration:built`, `bun run test:knowledge-cli:built`, `bun run test:maintenance-incidents`, `bun run test:package-manager`, `bun run test:platform-audit`, `bun run test:promotion-policy`, `bun run test:promotion-report`, `bun run test:release-asset-reconcile`, `bun run test:release-classification`, `bun run test:release-dry-run`, `bun run test:release-image-publish`, `bun run test:release-latest-policy`, `bun run test:release-orchestration`, `bun run test:release-plan`, `bun run test:release-prepare`, `bun run test:release-prepare-workflow`, `bun run test:release-verify-attestations`, `bun run test:release-workflow`, `bun run test:render-changelog`, `bun run test:restore-drill`, `bun run test:roadmap`, `bun run test:secrets`, `bun run test:security-policy`, `bun run test:ui`, `bun run test:ui-budget`, `bun run test:ui-catalog`, `bun run test:unit`, `bun run test:unit-runner-policy`, `bun run test:unit:built`, `bun run test:unit:ci`, `bun run test:versioned-docs`, `bun run test:whatsapp`, `bun run test:workflow-trust`, `bun run test:workspace-version-policy`, `bun run typecheck`, `bun run ui:budget`, `bun run ui:visual:update`, `bun run verify`, `bun run verify:fast`, `bun run verify:preflight`, `bun run whatsapp:verify:deployment`.

Generated model, field, relation, access, environment-name, and endpoint references are in the [developer guide](docs/guide/index.md).

<!-- END GENERATED WORKSPACE REFERENCE -->
