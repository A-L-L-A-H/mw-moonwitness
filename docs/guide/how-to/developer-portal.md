---
title: 'Menjalankan portal dokumentasi'
description: 'Build, preview, dan fitur SPA statis untuk portal dokumentasi MoonWitness.'
audience: 'developer'
status: 'active'
owner: 'guide'
lastVerified: '2026-12-03'
tags: ['portal', 'docs', 'vite', 'spa', 'search']
generated: false
---

# Menjalankan portal dokumentasi

**Pembaca:** contributor dokumentasi dan frontend. **Prasyarat:** Bun 1.4.5 dan dependency workspace terpasang. Portal ini adalah SPA statis; API dan database tidak diperlukan.

## Build dan preview

```bash
bun run docs:build
bun --filter @moonwitness/docs preview
```

Buka base path lokal yang ditampilkan oleh Vite, biasanya `http://localhost:5175/moonwitness-xiv/`
(dev dan preview sama-sama di 5175, `strictPort` aktif sehingga tidak pernah geser port).
Untuk development mode jalankan `bun --filter @moonwitness/docs dev`; bundle panduan harus dibuat
dengan `bun run docs:build` terlebih dahulu.

## Fitur dan routing

Navigasi dan pencarian berasal dari `docs/guide/navigation.json` serta bundle deterministik yang
dibuat oleh `bun run docs:build`. Tekan `/` untuk fokus ke search, lalu gunakan hasil sebagai tautan
keyboard-accessible. Menu sidebar dapat dibuka pada viewport sempit. Konten menggunakan parser
Markdown aman dengan tabel/task-list GitHub; raw HTML tidak dieksekusi.

Build menggunakan base path `/moonwitness-xiv/` (dapat disesuaikan via `MW_DOCS_BASE_PATH`). File `404.html` adalah fallback client router untuk
reload deep link GitHub Pages. `bun run test:docs-portal` memeriksa nested reload, search, keyboard,
sidebar responsif, 404 dan tidak adanya overflow horizontal pada layar kecil.

Keputusan framework dan tradeoff tercatat di [ADR portal docs](../../decisions/0003-docs-portal.md).
