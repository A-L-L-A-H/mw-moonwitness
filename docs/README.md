---
title: 'Dokumentasi MoonWitness'
description: 'Akar wiki: peta seluruh area dokumentasi MoonWitness dengan tujuan, titik masuk, dan bahasa dominan tiap area.'
audience: 'user'
status: 'active'
owner: 'root'
lastVerified: '2026-12-03'
tags: ['docs', 'wiki', 'index', 'navigation']
generated: false
---

# Dokumentasi MoonWitness

Selamat datang di dokumentasi MoonWitness. Halaman ini adalah **akar wiki** — peta 16 area dokumentasi dengan tujuan, titik masuk, dan bahasa dominan tiap area.

> **Catatan:** Dokumentasi ini mengikuti [kontrak sistem dokumentasi](CONTRACT.md) dan [rencana pembenahan](engineering/docs-system-plan.md). Setiap dokumen memiliki front matter YAML yang divalidasi oleh skema [`docs/schema/front-matter.schema.json`](schema/front-matter.schema.json).

---

## 16 Area Dokumentasi

| Area                             | Tujuan                                                                 | Titik Masuk                                                          | Bahasa                     | Pemilik        |
| -------------------------------- | ---------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------- | -------------- |
| [`guide/`](guide/)               | Panduan pengguna & pengembang: tutorial, how-to, referensi, penjelasan | [`guide/index.md`](guide/index.md)                                   | Indonesia                  | `guide`        |
| [`engineering/`](engineering/)   | Desain teknis, arsitektur, migrasi, baseline performa                  | [`engineering/INDEX.md`](engineering/INDEX.md)                       | Inggris                    | `engineering`  |
| [`operations/`](operations/)     | Runbook, checklist rilis, insiden, sinkronisasi roadmap                | [`operations/INDEX.md`](operations/INDEX.md)                         | Campur (mayoritas Inggris) | `operations`   |
| [`roadmap/`](roadmap/)           | Perencanaan, bukti delivery, kontrak otomatisasi, baseline             | [`roadmap/INDEX.md`](roadmap/INDEX.md)                               | Indonesia                  | `roadmap`      |
| [`planning/`](planning/)         | Planner berumur panjang UI, WhatsApp, storage                          | [`planning/INDEX.md`](planning/INDEX.md)                             | Indonesia                  | `planning`     |
| [`design/`](design/)             | Sistem desain: token, komponen, ikon, ilustrasi, mockup                | [`design/INDEX.md`](design/INDEX.md)                                 | Inggris                    | `design`       |
| [`decisions/`](decisions/)       | Architecture Decision Records (ADR) bernomor                           | [`decisions/INDEX.md`](decisions/INDEX.md)                           | Inggris                    | `decisions`    |
| [`testing/`](testing/)           | Strategi tes, flaky tests, verifikasi WhatsApp                         | [`testing/INDEX.md`](testing/INDEX.md)                               | Inggris                    | `testing`      |
| [`architecture/`](architecture/) | Diagram arsitektur & kepemilikan domain pengetahuan                    | [`architecture/INDEX.md`](architecture/INDEX.md)                     | Inggris                    | `architecture` |
| [`knowledge/`](knowledge/)       | Narasi domain, skema versi, hak sumber, identitas                      | [`knowledge/INDEX.md`](knowledge/INDEX.md)                           | Campur                     | `knowledge`    |
| [`addons/`](addons/)             | Panduan pengembangan addon (ORM, request, workflow)                    | [`addons/INDEX.md`](addons/INDEX.md)                                 | Inggris                    | `addons`       |
| [`agents/`](agents/)             | Dokumentasi khusus agen AI (knowledge retrieval)                       | [`agents/INDEX.md`](agents/INDEX.md)                                 | Inggris                    | `agents`       |
| [`governance/`](governance/)     | Kebijakan privasi, perlindungan pengetahuan                            | [`governance/INDEX.md`](governance/INDEX.md)                         | Inggris                    | `governance`   |
| [`schema/`](schema/)             | Skema validasi (front matter, navigasi, dll.)                          | [`schema/front-matter.schema.json`](schema/front-matter.schema.json) | Inggris                    | `schema`       |
| [`archive/`](archive/)           | Dokumen historis dengan prefix tanggal                                 | [`archive/INDEX.md`](archive/INDEX.md)                               | Campur                     | `archive`      |

---

## Navigasi Cepat

- **Mulai belajar:** [Panduan MoonWitness](guide/index.md) → [Quickstart](guide/tutorials/quickstart.md)
- **Referensi API:** [API Reference](guide/reference/api.md) • [Models](guide/reference/models.md) • [Integrations](guide/reference/integrations.md)
- **Arsitektur:** [Knowledge Domain Ownership](architecture/knowledge-domain-ownership.md) • [Architecture Brainstorm](../ARCHITECTURE_BRAINSTORM.md) • [ISP Integration Brainstorm](architecture/ISP_INTEGRATION_BRAINSTORM.md) • [Change Assurance Lab](../tools/change-assurance-lab/README.md) • [Diagrams](architecture/diagrams/)
- **Rilis & Operasi:** [Release Activation Checklist](operations/release-activation-checklist.md) • [Security Incident Response](operations/security-incident-response.md)
- **Keputusan Arsitektur:** [ADR Index](decisions/INDEX.md) • [ADR 0008 PaaS Connectors](decisions/0008-paas-connector-architecture.md) • [ADR 0009 PaaS v2 Blueprints & Webhooks](decisions/0009-paas-provisioning-webhooks-and-approvals.md) • [ADR 0010 AI DevOps Triage & HITL](decisions/0010-ai-devops-triage-and-hitl-guardrails.md) • [ADR 0011 ISP Bridge & Multi-Tenant Metering](decisions/0011-paas-isp-bridge-and-multi-tenant-metering.md) • [PAAS-AI-HANDOFF.md](roadmap/PAAS-AI-HANDOFF.md)
- **Roadmap & Delivery:** [Roadmap Overview](roadmap/README.md) • [M6 Dokumentasi](roadmap/06-documentation.md)
- **Planner aktif:** [Planner index](planning/INDEX.md) • [Cara baca planner](planning/README.md) • [UI](planning/todo-ui.md) • [WhatsApp](planning/todo-wa.md) • [Storage](planning/todo-minio-orm.md)

---

## Validasi & Kontribusi

```bash
# Validasi semua tautan internal
bun run docs:links

# Validasi front matter seluruh dokumen
bun run docs:front-matter

# Bangun indeks per area dari front matter
bun run docs:index:check

# Gate lengkap (orphan, script mati, budget guide)
bun run docs:gate
```

Lihat [CONTRACT.md](CONTRACT.md) untuk aturan struktur, penamaan, dan validasi lengkap.
