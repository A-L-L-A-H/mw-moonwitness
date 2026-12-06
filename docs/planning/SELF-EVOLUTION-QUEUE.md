---
title: 'Antrian usulan evolusi produk'
description: 'Menyimpan usulan fitur mandiri yang memerlukan persetujuan agar automation tidak mengulang ide atau menyelundupkan perluasan scope.'
audience: 'developer'
status: 'active'
owner: 'planning'
lastVerified: '2026-12-05'
tags: ['planning', 'self-evolution', 'automation', 'proposals']
generated: false
---

# Antrian usulan evolusi produk

Antrian ini hanya untuk ide yang matang tetapi belum boleh diimplementasikan menurut [kontrak evolusi mandiri](../roadmap/SELF-EVOLUTION-CONTRACT.md). Implementasi yang sudah berada dalam kewenangan self-evolution tidak perlu menunggu antrian ini.

## Aturan antrian

- Maksimal tiga usulan `needs-review` aktif. Jika penuh, jangan menambah ide; laporkan bahwa antrian memerlukan keputusan.
- Sebelum menambah usulan, cari duplikat pada antrian, source, dokumentasi aktif, roadmap, dan riwayat commit terbaru. Perbarui baris yang sama jika ada bukti baru.
- Setiap baris harus punya bukti, manfaat, scope, acceptance, perkiraan file, skor 0–10, risiko, serta keputusan yang dibutuhkan.
- Hanya pemilik proyek yang dapat mengubah status menjadi `approved` atau `rejected`. Approval harus memperbarui dokumentasi produk yang relevan bila memang mengubah scope.
- Automation boleh mengimplementasikan proposal `approved` hanya jika semua gate kontrak masih lolos. Setelah selesai, hapus baris dan simpan bukti di lokasi delivery yang resmi.
- Jangan pernah menafsirkan diam, skor tinggi, atau status `needs-review` sebagai approval.

## Usulan yang menunggu keputusan

| ID  | Status | Masalah dan bukti | Batas serta acceptance | Files / score | Risiko dan keputusan yang dibutuhkan |
| --- | ------ | ----------------- | ---------------------- | ------------- | ------------------------------------ |

Belum ada usulan yang menunggu keputusan.
