---
title: 'Panduan MoonWitness'
description: 'Titik masuk dokumentasi: tutorial, how-to, referensi, dan penjelasan arsitektur untuk pengguna dan pengembang.'
audience: 'user'
status: 'active'
owner: 'guide'
lastVerified: '2026-12-03'
tags: ['landing', 'navigation', 'overview']
generated: false
---

# Panduan MoonWitness

Panduan ini mengelompokkan langkah penggunaan dan pengembangan berdasarkan tujuan pembaca.
Mulai dari quickstart untuk menjalankan lingkungan lokal, lalu pilih how-to saat perlu melakukan
tugas tertentu. Halaman reference menjelaskan kontrak yang benar-benar didukung; architecture dan
engineering notes menjelaskan alasan serta batas sistem.

## Mulai

- [Quickstart lokal](tutorials/quickstart.md) — jalankan PostgreSQL, API, dan Board dengan seed
  contoh.
- [Quickstart 15 menit](tutorials/quickstart-15-minutes.md) — jalur cepat 15 menit ke lingkungan lokal.
- [Arsitektur sistem](explanations/architecture.md) — pahami batas package dan alur request.
- [Workflow dan approval](explanations/workflow-engine.md) — pahami status mesin workflow.

## Kembangkan dan operasikan

- [Membuat addon](how-to/addon-development.md)
- [Addon organisasi](how-to/organization-addon.md)
- [Contoh addon request/approval](how-to/request-approval-addon.md)
- [Menjalankan Board](how-to/board.md)
- [Menjalankan jobs dan scheduler](how-to/jobs-outbox.md)
- [Hardware dan registry model AI lokal](how-to/local-ai-hardware.md)
- [Mengamankan lingkungan lokal](how-to/security.md)
- [Mendiagnosis masalah umum](how-to/troubleshooting.md)
- [Mencadangkan dan memulihkan database](how-to/recovery.md)
- [Packaging enterprise](how-to/enterprise-packaging.md) — bangun dan jalankan production dengan Docker Compose.
- [Memutakhirkan kontrak dan addon](how-to/release-upgrade.md)
- [Menjalankan portal dokumentasi](how-to/developer-portal.md)

## Referensi

- [Kontrak API](reference/api.md)
- [Model dan metadata runtime](reference/models.md)
- [API routes yang diekstrak dari source](reference/generated/generated-api.md)
- [Model, addon, menu, akses, dan cakupan seed](reference/generated/models/index.md)
- [Paket, perintah, dan konfigurasi](reference/generated/generated-platform.md)
- [Integrasi webhook](reference/integrations.md)
- [Engineering feature matrix](../engineering/feature-matrix.md)
- [Kebijakan kompatibilitas](../engineering/compatibility.md)
- [Diagram arsitektur dari metadata](../architecture/diagrams/README.md)

Navigation machine-readable ada di [`navigation.json`](navigation.json). File tersebut sengaja
netral terhadap framework supaya dapat digunakan portal statis M6.06 tanpa mengikat panduan ke
komponen Board.
