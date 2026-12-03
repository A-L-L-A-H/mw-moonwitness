---
title: 'Rencana produk: MoonWitness AI Gateway'
description: 'Kita membangun gateway sendiri dan tidak menempatkan aggregator eksternal di jalur produk. Yang dijual adalah satu endpoint OpenAI-compatible, multi-tenant, dengan plafon biaya keras dan audit yang bisa ditunjukkan ke pelanggan. Aggregator eksternal menyimpan key pelanggan, melihat semua'
audience: 'developer'
status: 'active'
owner: 'engineering'
lastVerified: '2026-12-03'
tags: ['engineering', 'gateway', 'product', 'plan', 'addon', 'api', 'model']
generated: false
---

# Rencana produk: MoonWitness AI Gateway

- Status: draft eksekusi
- Diperbarui: 2026-12-02
- Keputusan arsitektur: [ADR 0006](../decisions/0006-own-ai-gateway.md)
- Kode terkait: `packages/ai-routing`, `packages/orm-ai-routing`, `apps/api/src/plugins/ai-routing.*`

## 1. Keputusan dalam satu paragraf

Kita membangun gateway sendiri dan tidak menempatkan aggregator eksternal di jalur produk. Yang
dijual adalah **satu endpoint OpenAI-compatible, multi-tenant, dengan plafon biaya keras dan audit
yang bisa ditunjukkan ke pelanggan**. Aggregator eksternal menyimpan key pelanggan, melihat semua
prompt, dan memutuskan routing di luar kendali kita; untuk produk berbayar, tiga hal itu tidak bisa
didelegasikan.

## 2. Pembeli dan janji produk

Segmen pertama: tim produk kecil (3–20 developer) dan agensi di Indonesia yang memakai tiga provider
atau lebih, lelah mengelola key dan limit sendiri, dan butuh satu tagihan bulanan alih-alih enam
invoice dalam dolar.

Janji produk, satu kalimat, harus benar sebelum kita menagih siapa pun:

> Ganti base URL saja. Semua model tetap jalan, dan plafon biaya per company tidak bisa dilewati.

Yang **bukan** janji kita: routing paling pintar di dunia. Itu lomba yang tidak bisa kita menangkan
dan tidak dibutuhkan pembeli pertama.

## 3. Aset yang sudah ada — jangan dibangun ulang

| Aset                      | Isi                                                                                                                              | Lokasi                                             |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Mesin routing             | `priority` / `round_robin` / `cheapest`, fallback berurutan, circuit breaker, budget ledger, 2 dialect (`openai`, `moonwitness`) | `packages/ai-routing/src` (782 baris, 4 suite tes) |
| Katalog provider          | Baris global + override per company, `secret_ref` (tidak ada kredensial di kolom), alur review superadmin                        | `packages/orm-ai-routing/src/models.ts`            |
| Ledger pemakaian          | `ai_usage_events` append-only (trigger menolak UPDATE/DELETE), recorder antrean tanpa I/O di jalur request                       | `packages/orm-ai-usage/src`                        |
| Kebijakan egress          | `loopback` default, `allowlist` harus eksplisit dua tempat                                                                       | ADR 0005, `apps/api/src/config/ai-routing.ts`      |
| Konfigurasi runtime       | `AI_ROUTING_MODE`, `AI_ROUTING_SOURCE`, `AI_ROUTING_STRATEGY`, `AI_ROUTING_EGRESS`, `AI_ROUTING_ALLOWED_HOSTS`                   | `apps/api/src/config/ai-routing.ts`                |
| Tenancy, auth, rate limit | Company, membership, REST + JSON-RPC, plugin auth/observability                                                                  | `apps/api/src/plugins`                             |

Artinya bagian tersulit — memilih provider, gagal-aman, dan menjaga prompt tidak keluar tanpa izin —
sudah selesai dan sudah punya tes. Yang belum ada adalah **kulit komersialnya**.

## 4. Gap yang menghalangi penjualan

Ini daftar yang menentukan urutan kerja, bukan daftar keinginan.

| #   | Gap                              | Bukti di kode                                                                                                                           | Kenapa menghalangi                                   | Fase |
| --- | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ---- |
| 1   | Tidak ada endpoint publik `/v1`  | `ai-routing.fastify.ts` hanya menghias `app.aiRouting`; tidak ada satu pun `route()`                                                    | Tidak ada yang bisa dipanggil pelanggan              | P0   |
| 2   | Streaming belum ada              | `packages/ai-routing/src/wire.ts` memaksa `stream: false` dengan komentar eksplisit                                                     | Chat tanpa SSE tidak layak dijual di 2026            | P0   |
| 3   | Key pelanggan belum ada          | Katalog hanya punya `secret_ref` milik operator                                                                                         | Tidak ada cara onboarding pelanggan                  | P0   |
| 4   | Metering token belum ada         | `ai_usage_events` ada (`cost_unit`, `duration_ms`, `outcome`), tetapi tanpa `prompt_tokens`/`completion_tokens` dan tanpa relasi ke key | Tidak bisa menagih, tidak bisa membuktikan pemakaian | P0   |
| 5   | Plafon keras belum ada           | Budget ledger hidup di memori; restart atau replika kedua menghapusnya                                                                  | Plafon bocor justru saat trafik naik                 | P0   |
| 6   | Harga per token belum ada        | `cost_per_request` satu kolom integer                                                                                                   | Tidak ada margin, tidak bisa bedakan input/output    | P0   |
| 7   | Ekspor tagihan belum ada         | Tidak ada                                                                                                                               | Tidak bisa menagih walau metering sudah akurat       | P0   |
| 8   | Observability belum dipersist    | `onRoute` mengirim event, tidak ada yang menyimpannya                                                                                   | Tidak bisa menjawab "kenapa tagihan saya naik"       | P1   |
| 9   | Onboarding provider masih manual | Katalog diisi lewat review superadmin                                                                                                   | Menambah provider butuh deploy                       | P1   |
| 10  | Abuse control per key            | Rate limit ada di level API, belum per key/concurrency                                                                                  | Satu key bocor bisa menguras kredit                  | P1   |

## 5. Arsitektur target

### 5.1 Bentuk

Fase awal menaruh `/v1` di `apps/api` sebagai plugin terisolasi, tetapi **di hostname berbeda**
(`api.` untuk admin, `gw.` untuk publik). Route `/v1/*` tidak terdaftar di JSON-RPC dan tidak
menumpang pada router admin mana pun. Pemisahan hostname ini yang mencegah permukaan admin ikut
terbuka, tanpa harus mengoper dua aplikasi sejak hari pertama.

Ekstraksi ke `apps/gateway` terpisah dilakukan ketika salah satu ini benar: p95 latency gateway
melewati 400 ms, kebutuhan scaling berbeda dari API, atau gateway perlu rilis lebih sering daripada
API. Bukan sebelumnya.

### 5.2 Alur satu request

```text
client
  → POST /v1/chat/completions   Authorization: Bearer mw_live_…
  → auth key (lookup hash) → resolve company
  → reserve kuota (atomic, sebelum request dikirim)
  → pilih provider (ai-routing: strategy + egress policy + breaker)
  → proxy ke provider (SSE pass-through, tanpa buffer)
  → tangkap usage (blok usage non-stream, chunk terakhir saat stream)
  → koreksi reserve → append usage event → update counter periode
  → response + header X-MW-Cost-Micros
```

Aturan yang tidak boleh dilanggar: **reserve dinaikkan sebelum request dikirim**, lalu dikoreksi
setelah selesai. Kalau proses mati di tengah jalan, reserve tetap terpakai. Kita memilih gagal
tertutup terhadap biaya, bukan terhadap pelanggan.

### 5.3 Mengapa bukan satu request satu transaksi panjang

Transaksi database yang dibuka selama streaming akan menahan koneksi selama puluhan detik dan
membuat pool habis sebelum trafik mencapai 50 pengguna. Reserve-then-correct memakai dua transaksi
pendek dan tetap akurat dalam satu unit kerja.

## 6. Model data baru

Semua uang disimpan sebagai **integer micros** (1e-6 unit mata uang). Tidak ada `float` untuk uang,
tidak ada `numeric` yang dibaca sebagai string lalu di-parse ulang di klien.

### `ai_api_keys`

`id`, `company`, `name`, `prefix` (8 karakter, untuk ditampilkan), `hash` (SHA-256 dari key utuh),
`scopes` (model allowlist), `rate_limit_rpm`, `concurrency_limit`, `expires_at`, `revoked_at`,
`last_used_at`, `created_by`.

Key hanya ditampilkan sekali saat dibuat. Yang disimpan hash-nya; kolom `hash` tidak pernah masuk
respons mana pun.

### `ai_usage_events` — sudah ada, diperluas

Sudah ada di `@moonwitness/orm-ai-usage`: `company`, `provider_slug`, `model_key`, `outcome`,
`duration_ms`, `cost_unit`, `request_digest` (hidden), dengan trigger yang menolak UPDATE dan DELETE.
Yang ditambahkan: `api_key` (relasi ke key pelanggan), `prompt_tokens`, `completion_tokens`,
`cost_micros`, `request_id` (korelasi ke respons HTTP; `request_digest` adalah hash prompt, bukan id
request). Kolom baru harus nullable agar baris lama tetap valid.

### `ai_quota_periods`

`company`, `period_start`, `period_end`, `limit_micros`, `reserved_micros`, `used_micros`, `state`
(`open` / `exhausted`). Satu baris per company per periode; penagihan membaca baris ini, bukan
menjumlah ulang seluruh event.

### `ai_model_prices`

`provider_code`, `model`, `input_micros_per_1k`, `output_micros_per_1k`, `markup_bps`,
`effective_from`. Harga berlaku berdasarkan waktu request, bukan waktu tagihan, supaya perubahan
harga tidak mengubah tagihan yang sudah terbit.

### `ai_request_logs` (opsional, opt-in per company)

Metadata saja: `request_id`, `status`, `latency_ms`, `provider_code`, `error_class`. Retensi 30 hari.
Isi prompt **tidak** disimpan secara default; kalau pelanggan menyalakannya, itu tertulis di kontrak.

## 7. Kontrak API publik

| Endpoint                    | Keterangan                                         |
| --------------------------- | -------------------------------------------------- |
| `POST /v1/chat/completions` | `stream: true` dan `false`, field mengikuti OpenAI |
| `GET /v1/models`            | Hanya model yang diizinkan untuk key tersebut      |
| `POST /v1/embeddings`       | P2                                                 |
| `GET /v1/usage`             | Ringkasan periode berjalan untuk key/company       |

Header yang kita janjikan: `X-Request-Id`, `X-MW-Cost-Micros`, `X-RateLimit-Limit/Remaining/Reset`,
dan `Retry-After` pada 429.

Taksonomi error — dipakai konsisten, karena inilah yang membuat pelanggan percaya:

| Status | Arti                                             | Jangan dipakai untuk       |
| ------ | ------------------------------------------------ | -------------------------- |
| 401    | Key tidak valid, dicabut, atau kedaluwarsa       | Key valid tapi kuota habis |
| 402    | Kredit habis                                     | Rate limit                 |
| 429    | Rate/concurrency terlampaui                      | Provider down              |
| 502    | Provider membalas bukan JSON yang kita kenal     | Timeout kita sendiri       |
| 503    | Tidak ada provider sehat (semua breaker terbuka) | Kuota habis                |
| 504    | Timeout kita ke provider                         | Pelanggan lambat           |

## 8. Fase dan gate penerimaan

### P0 — "bisa ditagih"

Deliverable: plugin `/v1/chat/completions` + `/v1/models`, SSE pass-through, `ai_api_keys`,
`ai_usage_events`, `ai_quota_periods`, `ai_model_prices`, ekspor CSV per periode.

Gate, harus lulus semua sebelum ada pelanggan berbayar:

1. `curl` dari luar dengan `stream: true` mengalir token per token, bukan sekaligus di akhir.
2. Pemakaian tercatat dan cocok dengan `usage` yang dikirim provider, selisih < 0,5%.
3. Request ke-`n+1` setelah plafon habis mengembalikan 429 dengan `Retry-After`, dan **tidak** ada
   satu pun request yang sampai ke provider.
4. Restart proses di tengah periode tidak mengembalikan counter ke nol.
5. CSV periode bisa direkonsiliasi dengan `ai_usage_events` baris per baris.

### P1 — "bisa dipercaya"

Fallback dan breaker ditampilkan (bukan hanya bekerja), health per provider, dashboard biaya per
company, log metadata opt-in, rate limit per key dan concurrency.

Gate: satu provider sengaja dimatikan, seluruh trafik pindah tanpa error yang terlihat pelanggan, dan
dashboards menunjukkan perpindahan itu.

### P2 — "bisa dijual sebagai langganan"

Kredit prabayar, paket, invoice, seat per company, halaman pemakaian untuk pelanggan.

Gate: satu pelanggan bisa top-up, memakai, melihat sisa, dan menerima invoice yang cocok tanpa kita
menyentuh database.

### P3 — pembeda

Routing sadar-biaya (pilih model termurah yang lolos syarat), cache respons untuk prompt identik,
allowlist model per tenant, laporan kualitas per model.

## 9. Model harga

Dua jalur, keduanya harus ada sejak P0 karena pembeli pertama berbeda-beda:

- **BYOK** — pelanggan membawa key sendiri. Kita menagih biaya platform tetap per bulan; margin
  datang dari langganan, bukan dari token. Risiko kita hampir nol, dan ini jalur tercepat untuk
  pelanggan pertama.
- **Managed** — kita memegang key provider. Markup di atas biaya provider, disimpan di
  `markup_bps` sehingga bisa berubah tanpa deploy.

Untuk pasar Indonesia, penagihan prabayar lewat transfer/QRIS lebih realistis daripada menunggu
Stripe. Kredit prabayar juga menyelesaikan masalah penagihan terburuk: pelanggan tidak bisa
menunggak karena tidak ada yang bisa dipakai.

Aturan yang harus dijaga: harga jual **selalu** dihitung dari `ai_model_prices` saat request, bukan
dari tabel harga yang di-hardcode di kode. Kalau provider menaikkan harga, kita harus bisa
menyesuaikan tanpa rilis.

## 10. Guardrail legal dan operasional

1. **Tidak ada upstream berbasis subscription atau cookie di jalur produk.** Itu sebabnya Magpie dan
   OmniRoute keluar. Berbagi akun konsumen untuk trafik pelanggan melanggar ToS provider dan
   menempatkan seluruh bisnis pada satu teguran.
2. **Prompt tidak disimpan secara default.** Yang disimpan metadata dan angka. Kalau ada fitur yang
   butuh isi prompt, itu keputusan produk terpisah dengan persetujuan tertulis.
3. **Retensi log 30 hari**, dapat dihapus lebih cepat atas permintaan pelanggan.
4. **Lokasi data provider dicantumkan** di halaman status, karena sebagian pelanggan korporat
   menanyakannya di minggu pertama.
5. **Key pelanggan hanya ditampilkan sekali** dan tidak bisa dilihat kembali oleh tim kita. Dukungan
   teknis melakukan rotasi, bukan pengungkapan.

## 11. Yang sengaja tidak dibangun

Compression engine, MCP/A2A server, plugin marketplace, aplikasi desktop, cache semantik, dan
routing adaptif berbasis umpan balik kualitas. Semuanya menarik, tidak satu pun dibutuhkan untuk
tagihan pertama, dan semuanya menambah permukaan yang harus dijaga.

## 12. Dua minggu pertama

Urutan ini dipilih supaya ada sesuatu yang bisa didemokan ke calon pembeli di akhir minggu kedua.

| Hari  | Pekerjaan                                                                                     | Selesai bila                                                            |
| ----- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 1     | Skema `ai_api_keys`, `ai_usage_events`, `ai_quota_periods`, `ai_model_prices` + migrasi addon | Migrasi naik dan turun bersih di SQLite dan PostgreSQL                  |
| 2     | Penerbitan key: pembuatan, hash, tampil-sekali, cabut, daftar                                 | Tes: key mentah tidak pernah tersimpan dan tidak muncul di respons      |
| 3     | `GET /v1/models` di balik auth key                                                            | Key salah → 401, key benar → hanya model yang diizinkan                 |
| 4–6   | `POST /v1/chat/completions` non-stream, reserve-then-correct                                  | Usage tercatat dan cocok dengan respons provider                        |
| 7–8   | SSE pass-through, tanpa buffer, dengan `AbortSignal` berantai                                 | `curl -N` mengalir per token; klien putus → request provider ikut batal |
| 9     | Kuota keras + 429 + `Retry-After`                                                             | Request ke-n+1 tidak menyentuh provider                                 |
| 10    | Ekspor CSV periode                                                                            | Rekonsiliasi baris per baris dengan event                               |
| 11    | Halaman pemakaian minimal (company + key)                                                     | Pelanggan bisa melihat sisa kredit sendiri                              |
| 12    | Uji beban 50 konkurensi streaming                                                             | Pool koneksi tidak habis, p95 tercatat                                  |
| 13–14 | Satu provider nyata, satu pelanggan uji, satu invoice                                         | Uang berpindah, dan kita tahu angkanya benar                            |

## 13. Keputusan yang masih terbuka untuk owner

1. **BYOK dulu atau managed dulu?** Rekomendasi: BYOK untuk 3 pelanggan pertama, managed setelah
   metering terbukti akurat dua periode berturut-turut.
2. **Siapa yang memegang key provider di jalur managed?** Kalau kita, kita butuh kebijakan rotasi
   dan asuransi kegagalan; kalau pelanggan, kita hanya butuh `secret_ref` per tenant.
3. **Batas kredit awal.** Angka ini menentukan apakah satu key bocor bisa menghabiskan uang kita
   dalam semalam.
4. **Model apa yang diluncurkan.** Rekomendasi: dua atau tiga model, bukan dua puluh. Katalog besar
   membuat tabel harga, dokumentasi, dan dukungan tumbuh lebih cepat daripada pendapatan.
