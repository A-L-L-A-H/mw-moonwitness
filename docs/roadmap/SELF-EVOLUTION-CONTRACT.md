---
title: 'Contract evolusi mandiri yang terkendali'
description: 'Menetapkan cara automation menemukan, mematangkan, memilih, dan menerapkan satu peningkatan kecil tanpa memperluas scope yang sudah disetujui.'
audience: 'developer'
status: 'active'
owner: 'roadmap'
lastVerified: '2026-12-05'
tags: ['roadmap', 'automation', 'self-evolution', 'scope', 'delivery']
generated: false
---

# Contract evolusi mandiri yang terkendali

Dokumen ini membatasi automation scout-and-build agar peningkatan produk tumbuh dari kebutuhan yang bisa dibuktikan, bukan dari ide model yang terus menambah scope. Automation berjalan satu siklus kecil, membaca kontrak repository, lalu menerapkan paling banyak satu peningkatan di dalam kemampuan produk yang sudah disetujui dokumen aktif. Jalur ini boleh membuat micro-feature baru dalam domain tersebut selama semua batas dan gate di bawah terpenuhi.

## Otoritas dan urutan membaca

Sebelum mencari kandidat, baca instruksi repository dan sumber yang relevan menurut urutan berikut:

1. Kebijakan keamanan, privasi, governance, serta ADR yang berlaku. Semua larangan dan approval gate di sini mengikat.
2. [Jalur rilis aktif](ACTIVE-PLAN.md), [protokol eksekusi](EXECUTION.md), dan [backlog tertunda](EXECUTION-BACKLOG.md). Backlog tertunda hanya dibuka jika pemicu yang tertulis benar-benar terjadi.
3. Master checklist dan kartu pada [roadmap](README.md), atau rencana produk/operasi aktif yang secara eksplisit menjelaskan perilaku yang diharapkan.
4. [Feature coverage](../engineering/feature-coverage.md), inventaris, arsitektur, kontrak, implementasi, dan tes yang berhubungan dengan kandidat.
5. Bukti terdahulu untuk mengetahui perilaku yang sudah ada, gap yang masih nyata, dan verifikasi yang masih berlaku.

Dokumen arsip, daftar ide model, atau hasil pencarian tanpa bukti bukan otorisasi untuk mengubah produk. Status `complete` tidak boleh disimpulkan hanya dari adanya file atau catatan lama; cocokkan acceptance dengan source dan bukti aktual.

## Batas brainstorm dan pemilihan kandidat

Setiap siklus boleh menilai paling banyak tiga kandidat, tetapi hanya satu kandidat yang boleh diterapkan. Untuk setiap kandidat, rumuskan:

- Masalah dan siapa yang mengalaminya, dengan tautan ke bukti atau intent produk yang aktif.
- Perilaku saat ini berdasarkan source dan tes, bukan asumsi dari nama file.
- Hasil kecil yang diinginkan, acceptance yang bisa diuji, serta file pemilik yang diperkirakan.
- Alternatif paling sederhana dan alasan memilihnya.
- Dampak arsitektur, privasi, kompatibilitas, operasi, rollback, dan tes.

Nilai lima dimensi dari 0–2: kekuatan bukti, manfaat pengguna/operator, kejelasan batas, kemudahan verifikasi, dan kesesuaian arsitektur. Kandidat perlu nilai minimal 8/10 **dan** harus tetap berada di scope yang sudah disetujui. Skor tinggi tidak menggantikan persetujuan atau acceptance dokumen.

Pilih gap terkecil yang menyelesaikan kebutuhan bernilai, tidak menduplikasi task atau fitur yang sudah ada, serta bisa dirilis mandiri. Jika tidak ada kandidat yang memenuhi syarat, jangan mengubah file; laporkan satu ide terbaik sebagai usulan dengan alasan dan bukti yang diperlukan untuk meninjaunya.

## Kapan implementasi otomatis diizinkan

Implementasi otomatis hanya boleh dilakukan bila semua syarat berikut benar:

1. Kandidat menutup gap pada acceptance task/intent aktif, **atau** menambahkan micro-feature dalam kemampuan produk yang secara eksplisit sudah disetujui dokumentasi aktif. Micro-feature harus tetap berada pada domain dan batas produk tersebut.
2. Untuk micro-feature baru, tulis dahulu problem, perilaku target, acceptance, dan batasnya pada dokumen produk aktif yang paling relevan dalam batch yang sama. Jangan mengubah acceptance task lama, menambah task/issue roadmap, atau mengklaim fitur itu sudah dirilis.
3. Dependensi siap, tidak ada status blocked/deferred yang berlaku, dan tidak dibutuhkan keputusan kebijakan atau pemilik domain.
4. Gap/kebutuhan terkonfirmasi di source, tes, atau dokumentasi; solusi berdampak pada satu perilaku yang bisa dijelaskan dan diuji.
5. Batas implementasi maksimal tiga file runtime dan dua file tes/dokumentasi terkait. Reuse package dan primitive yang sudah ada.
6. Tidak memerlukan dependency/package baru, endpoint atau kontrak publik baru, model/schema/migration baru, perubahan hak akses/tenant, perubahan kebijakan security/privacy/retensi/source-rights, kredensial/akses eksternal, atau perubahan release/deployment/workflow.
7. Tidak mengubah file WIP pengguna atau menggabungkan perubahan yang sudah ada di checkout utama.

Syarat ini adalah batas otomatisasi, bukan batas ukuran fitur secara umum. Pekerjaan yang melampaui batas tetap bisa direncanakan melalui jalur roadmap normal.

## Kapan hanya membuat usulan

Jangan menulis kode apabila fitur memerlukan domain/intent produk baru, scope tidak jelas, bukti kebutuhan lemah, keputusan pengguna/owner atau policy diperlukan, gap bertentangan dengan ADR, atau risikonya melewati batas di atas. Jangan menambahkan task roadmap, issue GitHub, dependency, ataupun policy baru secara otomatis. Untuk ide matang yang memerlukan keputusan, catat satu usulan unik di [antrian evolusi](../planning/SELF-EVOLUTION-QUEUE.md) dengan masalah, bukti, alternatif, scope, acceptance, estimasi owner files, skor, risiko, dan gate. Implementasi menunggu pemilik menyetujui usulan dan mencatat scope melalui jalur perencanaan resmi. Jangan mengulang proposal yang sudah ada di antrian.

Jangan membuka kembali item backlog tertunda sebelum pemicu dokumenternya terpenuhi. Jangan mengulang audit atau test matrix yang sudah punya bukti valid tanpa perubahan source atau pemicu baru.

## Isolasi dan delivery

1. Baca instruksi eksekusi repository. Gunakan branch, package manager, verification ladder, commit format, dan approval gate yang ditetapkan di sana; jangan mengasumsikan konvensi project lain.
2. Periksa status checkout. **Semua implementasi terjadi langsung di checkout `dev` yang sama.** Jangan membuat worktree, branch, atau clone terpisah. Jangan memakai `git add .`, `git add -A`, force push, atau menghapus WIP.
3. Catat remote head sebelum bekerja. Jalankan tes paling sempit yang membuktikan perubahan, lint/format terdampak, dan pemeriksaan diff. Jangan menyebut pass jika command belum selesai.
4. Jika validasi gagal, ada perubahan remote bersamaan, atau aturan membutuhkan approval yang belum tersedia, berhenti tanpa push dan laporkan kondisi serta langkah lanjut.
5. Setelah validasi lulus, commit hanya file milik batch tersebut, push normal sesuai delivery contract, lalu periksa CI pada SHA yang tepat. Rilis hanya pada milestone/batch yang memenuhi release policy; jangan deploy aplikasi.
6. Catat perubahan, acceptance, perintah dan hasil, commit/SHA, CI, serta pekerjaan yang tidak dijalankan pada evidence yang sesuai. Task hanya ditutup bila semua acceptance dan gate selesai.

## Format laporan setiap siklus

Laporan harus ringkas dan memuat mode (`implemented`, `proposal`, atau `no-op`), kandidat beserta skor dan sumber, batas/acceptance, file yang berubah, command dan hasil aktual, commit/source SHA, status push/CI, serta blocker atau approval yang diperlukan. Jangan membuat laporan seolah-olah ada fitur baru jika siklus berakhir no-op.
