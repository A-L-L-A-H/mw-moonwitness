# Dokumentasi MoonWitness

Selamat datang di dokumentasi MoonWitness. Halaman ini adalah **akar wiki** — peta 15 area dokumentasi dengan tujuan, titik masuk, dan bahasa dominan tiap area.

> **Catatan:** Dokumentasi ini mengikuti [kontrak sistem dokumentasi](../CONTRACT.md) dan [rencana pembenahan](../engineering/docs-system-plan.md). Setiap dokumen memiliki front matter YAML yang divalidasi oleh skema [`docs/schema/front-matter.schema.json`](../schema/front-matter.schema.json).

---

## 15 Area Dokumentasi

| Area                             | Tujuan                                                                 | Titik Masuk                                        | Bahasa                     | Pemilik        |
| -------------------------------- | ---------------------------------------------------------------------- | -------------------------------------------------- | -------------------------- | -------------- |
| [`guide/`](guide/)               | Panduan pengguna & pengembang: tutorial, how-to, referensi, penjelasan | [`guide/index.md`](guide/index.md)                 | Indonesia                  | `guide`        |
| [`engineering/`](engineering/)   | Desain teknis, arsitektur, migrasi, baseline performa                  | [`engineering/README.md`](engineering/README.md)   | Inggris                    | `engineering`  |
| [`operations/`](operations/)     | Runbook, checklist rilis, insiden, sinkronisasi roadmap                | [`operations/README.md`](operations/README.md)     | Campur (mayoritas Inggris) | `operations`   |
| [`roadmap/`](roadmap/)           | Perencanaan, bukti delivery, kontrak otomatisasi, baseline             | [`roadmap/README.md`](roadmap/README.md)           | Indonesia                  | `roadmap`      |
| [`design/`](design/)             | Sistem desain: token, komponen, ikon, ilustrasi, mockup                | [`design/README.md`](design/README.md)             | Inggris                    | `design`       |
| [`decisions/`](decisions/)       | Architecture Decision Records (ADR) bernomor                           | [`decisions/README.md`](decisions/README.md)       | Inggris                    | `decisions`    |
| [`testing/`](testing/)           | Strategi tes, flaky tests, verifikasi WhatsApp                         | [`testing/README.md`](testing/README.md)           | Inggris                    | `testing`      |
| [`architecture/`](architecture/) | Diagram arsitektur & kepemilikan domain pengetahuan                    | [`architecture/README.md`](architecture/README.md) | Inggris                    | `architecture` |
| [`knowledge/`](knowledge/)       | Narasi domain, skema versi, hak sumber, identitas                      | [`knowledge/README.md`](knowledge/README.md)       | Campur                     | `knowledge`    |
| [`addons/`](addons/)             | Panduan pengembangan addon (ORM, request, workflow)                    | [`addons/README.md`](addons/README.md)             | Inggris                    | `addons`       |
| [`agents/`](agents/)             | Dokumentasi khusus agen AI (knowledge retrieval)                       | [`agents/README.md`](agents/README.md)             | Inggris                    | `agents`       |
| [`governance/`](governance/)     | Kebijakan privasi, perlindungan pengetahuan                            | [`governance/README.md`](governance/README.md)     | Inggris                    | `governance`   |
| [`planning/`](planning/)         | Planner berumur panjang (todo-*, brainstorming)                        | [`planning/README.md`](planning/README.md)         | Campur                     | `planning`     |
| [`schema/`](schema/)             | Skema validasi (front matter, navigasi, dll.)                          | [`schema/README.md`](schema/README.md)             | Inggris                    | `schema`       |
| [`archive/`](archive/)           | Dokumen historis dengan prefix tanggal                                 | [`archive/README.md`](archive/README.md)           | Campur                     | `archive`      |

---

## Navigasi Cepat

- **Mulai belajar:** [Panduan MoonWitness](guide/index.md) → [Quickstart](guide/tutorials/quickstart.md)
- **Referensi API:** [API Reference](guide/reference/api.md) • [Models](guide/reference/models.md) • [Integrations](guide/reference/integrations.md)
- **Arsitektur:** [Knowledge Domain Ownership](architecture/knowledge-domain-ownership.md) • [Diagrams](architecture/diagrams/)
- **Rilis & Operasi:** [Release Activation Checklist](operations/release-activation-checklist.md) • [Security Incident Response](operations/security-incident-response.md)
- **Keputusan Arsitektur:** [ADR Index](decisions/README.md)
- **Roadmap & Delivery:** [Roadmap Overview](roadmap/README.md) • [M6 Dokumentasi](roadmap/06-documentation.md)

---

## Validasi & Kontribusi

```bash
# Validasi semua tautan internal
bun run docs:links

# Validasi front matter (ratchet: hanya file yang berubah)
bun scripts/docs/check-front-matter.mjs

# Bangun indeks per area dari front matter
bun scripts/docs/build-index.mjs --check

# Gate lengkap (orphan, script mati, budget guide)
bun run docs:gate
```

Lihat [CONTRACT.md](../CONTRACT.md) untuk aturan struktur, penamaan, dan validasi lengkap.
