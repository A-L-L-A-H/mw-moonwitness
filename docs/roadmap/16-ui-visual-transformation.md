---
title: 'M15 — UI Visual Transformation'
description: 'Rekonsiliasi checklist UI visual (Home, Board, workbench, auth, WhatsApp board) dari docs/planning/todo-ui.md menjadi kartu roadmap M15 dengan acceptance criteria per task.'
audience: 'developer'
status: 'active'
owner: 'roadmap'
lastVerified: '2026-12-06'
tags: ['roadmap', 'ui', 'visual', 'board', 'homepage', 'workbench', 'design-system']
generated: false
---

# M15 — UI Visual Transformation

Milestone ini memindahkan isi `docs/planning/todo-ui.md` ke kartu roadmap yang dapat divalidasi. Setiap task punya satu kartu di dokumen ini, satu checkbox di `ROADMAP.md`, dan satu file bukti di `docs/roadmap/evidence/`.

**Supersedes:** `docs/planning/todo-ui.md` (checklist 758 baris, 20 grup: A–P + Urutan kerja + Definisi selesai).
**Linked from:** `docs/roadmap/tasks.json` (M15) → `docs/roadmap/milestones/M15.json`, `ROADMAP.md` §M15.
**Rujukan:** [`packages/ui/README.md`](../../packages/ui/README.md) (UI Bible), [`packages/ui/TOKENS.md`](../../packages/ui/TOKENS.md), [`docs/design/visual-direction.md`](../design/visual-direction.md).
**User instruction:** "salah harusnya buat juga task.json .. todo todo di root itu mau di hapus semua .. dan di rekonsibliasi ke task jeson sekalian saja di masukan".

Status per item mengikuti centang asli di `todo-ui.md`: `[x]` = sudah terbukti dengan bukti, `[ ]` = masih terbuka. Item terbuka **tidak** Elevated hanya karena dipindahkan — status `todo` di `M15.json` dan checkbox kosong di `ROADMAP.md`.

## Microtask

## M15.01 — UI: A. Baseline dan audit produk

### Langkah pelaksanaan

1. Inventarisasi halaman login, registrasi, Knowledge, profil, dan settings.
1. Inventarisasi halaman daftar/detail model, dialog, menu, sheet, toast, dan tabel.
1. Catat consumer logo, icon, token warna, efek, serta CSS lokal yang akan dimigrasikan.
1. Petakan tiap bagian mockup sebagai fitur tersedia, presentasi reusable, dekorasi, atau specimen katalog.
1. Catat data yang tersedia untuk setiap panel sebelum mengubah susunannya.
1. Pastikan nilai nol, data belum dimuat, dan request gagal tampil sebagai state berbeda.
1. Petakan KPI ke Partners, Active Users, Companies, dan Planned Activities.
1. Petakan panel operasional admin ke jobs, outbox, cron, dan audit yang tersedia.
1. Petakan aktivitas user ke aktivitas terencana yang tersedia.
1. Tandai workbench sebagai internal dan pertahankan batas tanpa publishing/upload/export.
1. Jangan menambahkan statistik crew, negara, reach, atau tren tanpa sumber data.
1. Jangan menampilkan publishing pipeline, arsip publik, poster editor, atau peta live yang belum tersedia.
1. Gunakan panel seperti itu hanya sebagai specimen katalog jika diperlukan.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** none.
- **Output:** `apps/board/e2e/visual-audit.spec.ts`, `apps/board/e2e/visual-audit.spec.ts-snapshots/`, `apps/board/e2e/public-home.spec.ts`
- **Acceptance:** screenshot homepage (1672×941, 1440×900, 390×844), Board role user & admin, workbench kosong/populated/error, dan auth tersedia sebagai baseline; inventarisasi halaman login/registrasi/Knowledge/profil/settings, halaman daftar/detail model, dialog/menu/sheet/toast/tabel, consumer logo/icon/token, pemetaan mockup → fitur, serta state zero/empty/error selesai.

### Verifikasi dan syarat selesai

- Baseline desktop/mobile ada di `apps/board/e2e/visual-audit.spec.ts-snapshots/`.
- Inventarisasi tertulis pada checklist sumber (section A) dengan path bukti.
- State zero, belum dimuat, dan request gagal tampil sebagai state berbeda.

## M15.02 — UI: Keputusan desain

### Langkah pelaksanaan

1. Tempatkan contoh konten/fitur fiktif hanya dalam UI Catalog dengan label “contoh desain”.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.01.
- **Output:** keputusan desain di `packages/ui/README.md` dan `packages/ui/TOKENS.md`
- **Acceptance:** identitas crown + brush wordmark, komposisi utama homepage dari gambar 2, gambar 1/3/4 sebagai acuan detail, mockup mengarahkan visual tanpa menambah fitur, satu app Next.js, package `@moonwitness/ui` + `@moonwitness/assets` sebagai sumber token/aset, UI Catalog sebagai specimen, data/route/permission/alur existing dipertahankan, dan contoh konten fiktif hanya di UI Catalog berlabel "contoh desain".

### Verifikasi dan syarat selesai

- Semua butir keputusan berstatus `[x]` pada checklist sumber kecuali butir fiktif-labels yang masih terbuka.

## M15.03 — UI: Cara mengerjakan checklist

### Langkah pelaksanaan

1. Kerjakan tahap secara berurutan; generator aset harus aman sebelum aset baru ditambahkan.
1. Selesaikan tiga specimen utama di UI Catalog sebelum merombak semua halaman produksi.
1. Catat path screenshot/specimen di samping item visual yang sudah disetujui.
1. Jangan mencentang hanya karena build, lint, atau gate JSX lolos.
1. Anggap tugas visual selesai setelah side-by-side review pada viewport yang ditentukan.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.01.
- **Output:** SOP review visual di UI Bible + `packages/ui/README.md`
- **Acceptance:** tahap dikerjakan berurutan; tiga specimen utama selesai sebelum route produksi dirombak; path screenshot/specimen dicatat di samping item visual; ejaan/kapitalisasi/tanda baca diperiksa sebelum menyetujui screenshot; tidak mencentang hanya karena build/lint/gate JSX lolos; task visual selesai setelah side-by-side review pada viewport ditentukan.

### Verifikasi dan syarat selesai

- Aturan review visual ada di UI Bible dengan rujukan checklist sumber.

## M15.04 — UI: B. Perbarui UI Bible

### Langkah pelaksanaan

1. Seluruh butir checklist pada bagian ini sudah tertutup di checklist sumber.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.01.
- **Output:** `packages/ui/README.md`, `packages/ui/TOKENS.md`
- **Acceptance:** aturan logo crown/brush menggantikan crescent; gambar 1–4 dipetakan; art direction (tinta gelap, paper cream, magenta, cyan, kuning, manga, kolase) ditetapkan; lockup/symbol/clear space/minimum size terdokumentasi; hierarki brush display/condensed/body/mono; brush dibatasi untuk logo dan judul pendek; ikon aksi canonical dibedakan dari doodle; torn edge/paper note/tape/speckle/halftone/ink frame; intensitas dekorasi per surface; lapisan komponen foundation → primitive → composition → pattern/effect; UI package bebas route/auth/data/domain; public import & cara menambah komponen shared; aksesibilitas/fokus/kontras/responsive/reduced motion; loading/error/empty state/SFX; contoh benar-salah; checklist review visual.

### Verifikasi dan syarat selesai

- `packages/ui/README.md` dan `packages/ui/TOKENS.md` memuat seluruh poin di atas.

## M15.05 — UI: C. Amankan asset inventory dan generator

### Langkah pelaksanaan

1. Pindahkan tiga berkas Board yang masih memakai lucide-react ke ikon canonical @moonwitness/ui: apps/board/src/components/views/chatter.tsx (19 ikon), import-wizard-dialog.tsx (9), dan query-builder-dialog.tsx (7). Sebagian sudah punya padanan canonical (add, delete, upload, download, document, archive, code, image, message, attachment, phone, bolt, calendar, mail, filter, check, save, refresh, error, check-square), tetapi masih kurang: arrow-left, jam/clock tanpa tanggal, loader/spinner, user-check, dan pembeda file vs file-text. Ikon baru wajib ditambahkan sebagai entri pada array icons di packages/assets/scripts/generate.mjs lalu node packages/assets/scripts/generate.mjs dan build @moonwitness/ui; menyimpan SVG di packages/assets/icons/ tanpa entri generator membuat manifest tidak terdaftar dan pnpm test:ui gagal pada perbandingan jumlah aset-versus-manifest (85 lawan 82). Draf sesi sebelumnya (bookmark/history/spreadsheet SVG + wrapper + screenshot baseline + spec E2E) dibuang pada 25 Oktober 2026 karena tidak punya konsumen, tidak tervalidasi oleh generator pipeline, dan spec-nya belum pernah dijalankan; item ini tetap terbuka sampai ikon masuk pipeline dan migrasi ketiga file diverifikasi pnpm test:e2e serta audit visual.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.01.
- **Output:** `packages/assets/scripts/manifest-ownership.mjs`, `packages/assets/scripts/asset-inventory.mjs`, `packages/assets/manifest.json`, `packages/assets/licenses.json`
- **Acceptance:** output tiap generator dipetakan (ownership mapping + tes); generator brand tidak menghapus entry generator lain; generator ilustrasi tidak menghapus aset manual; manifest/lisensi existing tidak diduplikasi; source/master dan turunan tercatat di inventory yang sama; creator/proses/upstream/lisensi/ukuran/dimensi/format tercatat; artwork original vs AI-assisted vs font upstream vs third-party dibedakan; file tanpa entry dan entry tanpa file divalidasi; tes jumlah aset diganti validasi aset wajib + export public; paket build menyertakan `fonts.css` dan seluruh asset public; master besar tidak masuk payload halaman; perubahan asset masuk alur ekspor docs; regenerasi dua kali deterministik.

### Verifikasi dan syarat selesai

- `pnpm assets:validate`, `pnpm test:assets`, dan `pnpm assets:generate` (2× hash identik) lulus.

## M15.06 — UI: D. Token warna, material, dan typography

### Langkah pelaksanaan

1. Migrasikan consumer alias warna lama ke token semantic.
1. Hapus alias yang tidak lagi dipakai.
1. Hindari literal warna baru di CSS halaman aplikasi.
1. Pertahankan preferensi theme Board yang sudah digunakan.
1. Gunakan art direction gelap untuk homepage publik.
1. Tambahkan token gap, padding, tebal frame, content inset, dan rotasi dekoratif.
1. Batasi rotasi pada note/tape/artwork, bukan tabel dan form.
1. Pastikan tekstur berada di lapisan dekorasi dan tidak menutupi konten.
1. Pastikan torn frame tidak memotong focus ring.
1. Muat font hanya pada route yang membutuhkannya.
1. Preload hanya face yang dipakai pada viewport pertama.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.04.
- **Output:** `packages/ui/src/styles/tokens.css`, `packages/ui/TOKENS.md`
- **Acceptance:** warna material tetap dipisah dari semantic color; paper cream tetap krem pada dark theme; pasangan foreground magenta/cyan/kuning/tinta/paper ditetapkan; brand accent dipisah dari success/warning/error/info; aksen editorial punya pasangan readable di paper & ink; alias warna lama dimigrasi ke token semantic; alias tak terpakai dihapus; literal warna baru dilarang di CSS halaman; preferensi theme Board dipertahankan; art direction gelap untuk homepage publik; token gap/padding/tebal frame/content inset/rotasi dekoratif; rotasi dibatasi ke note/tape/artwork; tekstur tidak menutupi konten; torn frame tidak memotong focus ring; font Road Rage (brush display), Anton (condensed/KPI), Space Grotesk (body), JetBrains Mono (metadata) lokal di `@moonwitness/assets` dengan lisensi/provenance/subset/hash; skala hero/masthead/section/label/body/metadata;(font dimuat hanya pada route yang butuh; preload hanya face viewport pertama).

### Verifikasi dan syarat selesai

- Tes kontras token dan screenshot `docs/design/ui-catalog/typography-indonesian-320.png`, `font-fallback-320.png` tersedia.

## M15.07 — UI: E. Brand vector, icon, dan ornamen

### Langkah pelaksanaan

1. Hapus crescent lama setelah seluruh consumer berpindah.
1. Bedakan bentuk crown logo dari crown doodle dekoratif.
1. Satukan nama semantic yang memiliki arti aksi sama.
1. Pertahankan grid canonical 24×24 dengan bobot tegas yang konsisten.
1. Uji versi stroke/filled dan ukuran optiknya.
1. Uji icon pada 16, 20, 24, dan 32 px, termasuk focus dan disabled.
1. Migrasikan icon import wizard, query builder, dan chatter.
1. Tambahkan gate lucide-react setelah seluruh consumer app sudah bermigrasi.
1. Hapus duplikasi setelah consumer bermigrasi.
1. Buat torn edge atas dan bawah.
1. Buat torn edge kiri dan kanan.
1. Buat empat corner yang bisa menyambung tanpa celah.
1. Buat brush strip pendek untuk CTA dan panjang untuk ribbon.
1. Buat paper note, tape strip, folded corner, dan stamp outline.
1. Buat ink splatter kecil dan sedang.
1. Buat tile halftone, speckle, scratch, dan scuffed border.
1. Buat star scribble, lightning bolt, smiley, dan hand-drawn arrow.
1. Buat underline, cross-out, orbit, globe grid, moon phases, dan eye/target motif.
1. Pindahkan path doodle lokal ke asset canonical.
1. Pastikan ornamen aria-hidden, tidak focusable, dan tidak menerima pointer.
1. Gunakan koordinat deterministik untuk menjaga screenshot stabil.
1. Buat contact sheet untuk review logo, icon, dan material.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.05.
- **Output:** `packages/assets/brand/source/moonwitness-master.svg`, `packages/assets/icons/`, `packages/ui/src/icons/`, `packages/assets/scripts/generate.mjs`
- **Acceptance:** master crown tiga puncak asimetris terbaca di 16/24/32 px; wordmark `MOONWITNESS` sebagai vector paths; lockup horizontal/compact/symbol; varian paper/ink/mono/magenta/cyan/kuning; favicon/app icon/social card dari master canonical; clear space & minimum size; crown lama dihapus setelah semua consumer pindah; crown logo dibedakan dari doodle dekoratif; ikon interaksi terinventarisasi (79 nama, 3 consumer tersisa), grid 24×24, React wrappers typed dari SVG canonical; SVG root attributes, transform, mask/clip ID aman, validasi tanpa script/external reference, bounds `viewBox`; gate `lucide-react` setelah migrasi selesai.

### Verifikasi dan syarat selesai

- `pnpm test:ui` (82 wrapper), `pnpm assets:check:bounds` (114 SVG), contact sheet `docs/design/assets/icon-contact-sheet-current.png` tersedia.

## M15.08 — UI: F. Artwork dan ilustrasi

### Langkah pelaksanaan

1. Tentukan posisi wajah, bulan, skyline, headline, dan CTA.
1. Buat empat thumbnail ilustratif untuk filmstrip “cara kerja”.
1. Buat artwork CTA bawah yang sesuai palet dan gaya hero.
1. Buat potongan bulan dan skyline yang dapat digunakan ulang.
1. Buat peta/orbit dekoratif tanpa data lokasi/statistik.
1. Buat cover story, poster, dan portrait fiktif untuk UI Catalog saja.
1. Beri label jelas “contoh desain” untuk seluruh fixture fiktif.
1. Jangan memasukkan portrait fiktif sebagai anggota pengguna nyata.
1. Samakan palet, lighting, halftone, dan kualitas garis antar-artwork.
1. Catat focal point, dimensi, format, alt text, dan provenance di inventory.
1. Tandai aset dekoratif agar screen reader mengabaikannya.
1. Gunakan priority untuk hero saja.
1. Lazy-load artwork di bawah fold dan artwork Board pada route Board saja.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.05.
- **Output:** `packages/assets/illustrations/`, `packages/assets/scripts/prepare-artwork.mjs`, `packages/assets/manifest.json`
- **Acceptance:** hero manga panorama kota malam + bulan besar + karakter dengan ruang copy di kiri; crop mobile khusus; artwork lorong merah, rooftop cyan, figur shadow; filmstrip empat thumbnail ilustratif; artwork CTA bawah; panorama masthead Board; panorama Story workbench; potongan bulan/skyline reusable; peta/orbit dekoratif tanpa data; cover/poster/portrait fiktif hanya UI Catalog berlabel "contoh desain"; artwork tanpa text/angka/tanggal/label/CTA tertanam; mutu visual diperiksa; master berkualitas tinggi + turunan WebP; focal point/dimensi/format/alt/provenance tercatat; aset dekoratif `aria-hidden`; priority hanya hero; lazy-load di bawah fold.

### Verifikasi dan syarat selesai

- `docs/design/assets/artwork-contact-sheet-current.png` + inventory manifest/licenses.

## M15.09 — UI: G. Perluasan komponen shared

### Langkah pelaksanaan

1. Pertahankan asChild untuk Next Link dan perilaku disabled yang benar.
1. Retheme Input, Textarea, Select, SelectField, Checkbox, Switch, Badge, Avatar, dan Label.
1. Pertahankan validation, controlled value, caret, file input, dan textarea whitespace.
1. Pertahankan checkbox indeterminate dan select empty value.
1. Bedakan zero, loading, no data, dan request error.
1. Tambahkan heading level opsional agar outline halaman tetap benar.
1. Retheme Toolbar, Pagination, Table, EmptyState, dan Skeleton.
1. Pertahankan sorting keyboard, select-all, pagination, dan overflow region.
1. Retheme Dialog, Sheet, Popover, Dropdown, Command, Tooltip, Tabs, dan Toast.
1. Periksa stacking layer, Escape, focus trap, dan pengembalian fokus.
1. Gunakan effects yang sama di Home dan Board; hapus salinan app-local.
1. Pastikan decorative effects tidak menerima pointer/fokus.
1. Tampilkan default, hover, active, focus-visible, dan disabled.
1. Tampilkan loading/error/selected bila state itu berlaku.
1. Tampilkan teks pendek dan panjang.
1. Tampilkan light dan dark theme.
1. Tampilkan desktop dan mobile.
1. Periksa reduced motion.
1. Dokumentasikan public props dan contoh import.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.06, M15.07.
- **Output:** `packages/ui/src/components/`, `packages/ui/src/styles/components.css`
- **Acceptance:** API UI `Button` (treatment solid/brush), `Panel` (surface, frame line/torn, density, heading level), `Table` (density compact/comfortable, native semantics), `PageHeader`, `SectionRibbon`, `PaperNote`, `ArtworkFrame`, `MetricTile`; treatment brush pada Button tanpa mengubah perilaku; area klik CTA stabil; `asChild` Next Link dan disabled benar; retheme Input/Textarea/Select/SelectField/Checkbox/Switch/Badge/Avatar/Label; validasi/controlled/caret/file/whitespace terjaga; checkbox indeterminate & select empty value; density compact tanpa mengubah default; Ribbon kontras per surface; PaperNote selectable; ArtworkFrame aspect stabil + fallback; MetricTile tidak menghitung data; state zero/loading/no-data/error dibedakan; heading level opsional; retheme Toolbar/Pagination/EmptyState/Skeleton; sorting keyboard/select-all/pagination/overflow; retheme Dialog/Sheet/Popover/Dropdown/Command/Tooltip/Tabs/Toast; stacking/Escape/focus trap/return focus; effects shared tanpa salinan app-local; decorative effect tanpa pointer/fokus; matriks state/viewport di UI Catalog.

### Verifikasi dan syarat selesai

- `pnpm test:ui` dan UI Catalog E2E memeriksa state memeriksa semua primitive.

## M15.10 — UI: H. UI Catalog dan visual proof

### Langkah pelaksanaan

1. Tambahkan contact sheet Icon/Decoration.
1. Tambahkan specimen Story Workbench.
1. Masukkan detail sticker/orbit dari gambar 1.
1. Tambahkan screenshot visual regression untuk specimen utama.
1. Perbaiki gap utama sebelum merombak semua route.
1. Simpan screenshot specimen yang diterima sebagai baseline regression.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.09.
- **Output:** `apps/ui-catalog/`, `docs/design/ui-catalog/`
- **Acceptance:** section Brand, Typography, Materials/Effects, contact sheet Icon/Decoration, specimen Editorial, specimen Board Dashboard, specimen Story Workbench; brand lokal monogram diganti asset canonical; hero proof berbasis gambar 2; dashboard proof berbasis gambar 4; workbench proof berbasis gambar 3; detail sticker/orbit gambar 1; komponen shared sama dengan halaman produksi; fixture deterministik berlabel "contoh desain"; pemeriksaan layout/token/theme catalog tetap lulus; screenshot visual regression untuk specimen utama; review 1672×941 dan 390×844; silhouette/proorsi/lettering/material/density diperiksa; gap utama diperbaiki sebelum route produksi dirombak; screenshot diterima disimpan sebagai baseline.

### Verifikasi dan syarat selesai

- `docs/design/ui-catalog/editorial-proof-*.png`, `board-proof-*.png` tersedia.

## M15.11 — UI: I. Homepage `/` berdasarkan gambar 2

### Langkah pelaksanaan

1. Seluruh butir checklist pada bagian ini sudah tertutup di checklist sumber.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.10.
- **Output:** `apps/board/src/app/page.tsx`, `apps/board/e2e/public-home.spec.ts`
- **Acceptance:** urutan header → hero manga → tiga panel editorial → band koneksi → filmstrip → CTA/footer; lockup crown + brush; navigasi ke section nyata dengan status aktif saat scroll; shared Button untuk CTA login; SoundToggle dengan label; search/language hanya bila aksi nyata; menu mobile accessible dari Sheet shared; hero panorama collage; karakter di tengah/kanan dengan negative space; headline & copy sebagai HTML searchable; ribbon kuning; deskripsi di blok tinta kontras; satu CTA utama + action sekunder; note/sticker/crown/star/orbit dekoratif; artwork tidak menutupi teks/fokus/CTA; fallback saat hero gagal dimuat; `fetchPriority="high"` hanya hero; panel People/Records, Knowledge, Stories; band orbit dari shared `SignalOrbit` tanpa klaim data live; tanpa statistik crew/negara/signal fiktif; filmstrip urutan cara kerja; CTA bawah berfungsi; tanpa video play/durasi atau newsletter form palsu; metadata/canonical/social card/robots; mobile: hero crop khusus, panel satu kolom, satu CTA menonjol, ornament density turun, wordmark tidak terpotong, filmstrip keyboard-scrollable, tanpa horizontal overflow.

### Verifikasi dan syarat selesai

- `apps/board/e2e/public-home.spec.ts` lulus, screenshot `docs/design/ui-catalog/homepage-*.png`.

## M15.12 — UI: J. Shell dan dashboard `/board` berdasarkan gambar 4

### Langkah pelaksanaan

1. Migrasikan ikon sidebar dan navigasi ke icon canonical shared.
1. Pertahankan menu model dinamis serta permission.
1. Pertahankan company scope.
1. Gunakan sheet sidebar pada viewport di bawah 1024 px.
1. Rapikan masthead Board dengan artwork panorama yang lebih pendek dari hero Home.
1. Atur search, company, notification, theme, sound, dan user menu dengan hierarki jelas.
1. Pastikan dropdown, tooltip, dan sheet tampil di atas frame dekoratif.
1. Tampilkan skeleton hanya saat request berjalan.
1. Tampilkan error dan retry berdasarkan request nyata.
1. Susun desktop dengan grid 12 kolom dan ukuran panel asimetris.
1. Gunakan shortcuts, activity, dan status yang tersedia.
1. Tampilkan audit/job/outbox/cron hanya untuk role yang berhak.
1. Pertahankan aksi retry, cancel, dan triage existing.
1. Style chart existing tanpa menambah grafik palsu.
1. Ganti elemen klik nonsemantic menjadi Button atau Link.
1. Pastikan panel tetap dapat dipahami jika satu query gagal.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.11.
- **Output:** `apps/board/src/components/layout/app-shell.tsx`, `apps/board/src/board-pages/`, `apps/board/e2e/visual-audit.spec.ts`
- **Acceptance:** sidebar dark editorial 208 px dengan navigasi aktif magenta; crown compact + wordmark "MoonWitness"; ikon sidebar/navigasi canonical shared; menu model dinamis + permission + company scope terjaga; sheet sidebar di bawah 1024 px; masthead Board lebih pendek dari hero; search/company/notification/theme/sound/user menu dengan hierarki jelas; dropdown/tooltip/sheet di atas frame dekoratif; MetricTile untuk Partners/Active Users/Companies/Planned Activities; angka condensed + ikon canonical + caption + torn frame; tanpa tren persen tanpa data historis; skeleton hanya saat request berjalan; error/retry dari request nyata; grid 12 kolom asimetris; shortcuts/activity/status yang tersedia; audit/job/outbox/cron hanya untuk role berhak; aksi retry/cancel/triage existing; chart existing tanpa grafik palsu; elemen klik nonsemantic jadi Button/Link; panel tetap dipahami saat satu query gagal; layout tablet dua kolom dan mobile satu kolom; angka besar/label panjang/status padat diuji.

### Verifikasi dan syarat selesai

- `apps/board/e2e/visual-audit.spec.ts` lulus pada 375/768/1440 px.

## M15.13 — UI: K. Workbench dan halaman pendukung

### Langkah pelaksanaan

1. Buat banner/toolbar dengan gaya SHADOW/command-center yang sesuai brand baru.
1. Pertahankan add/remove/reorder dan batas jumlah halaman existing.
1. Gunakan brush untuk judul pendek; isi dokumen tetap UI/body font.
1. Pertahankan whitespace textarea dan preview dengan tepat.
1. Tampilkan history revisi yang tersedia.
1. Tampilkan historical revision dalam mode read-only.
1. Tampilkan save state hanya saat request sebenarnya berjalan/selesai.
1. Pertahankan draft jika request gagal.
1. Pertahankan label INTERNAL/private.
1. Jangan tampilkan autosaved tanpa autosave.
1. Jangan tampilkan upload, publish, poster editor, asset library, atau export yang belum tersedia.
1. Gunakan artwork dekoratif pada banner/frame tanpa mengklaimnya sebagai media story tersimpan.
1. Ubah navigator dan inspector menjadi sheet/accordion pada mobile.
1. Daftarkan sumber, pembuat/metode, lisensi, dimensi, focal point, dan alt/decorative status artwork.
1. Periksa CTA dalam kondisi normal, hover, focus-visible, pressed, disabled, submitting, dan gagal.
1. Tambahkan pemisah “Authorized crew only” hanya sebagai keterangan akses yang benar dan tidak menggantikan pesan auth.
1. Gunakan eye crop, sticker “Witness the real”, globe, scribble, dan moon motif sebagai ornamen dekoratif non-interaktif.
1. Pastikan ornamen auth memakai SVG canonical, aria-hidden, tanpa tab stop, dan tidak menangkap pointer.
1. Jangan menambahkan link Privacy, Terms, atau Support menuju placeholder yang belum mempunyai tujuan.
1. Periksa keyboard mobile terbuka, scroll, safe area, dan submit tanpa panel terpotong.
1. Bandingkan screenshot login berdampingan dengan mockup “Enter the Shadow” sebelum menerima visual.
1. Pastikan kontras, fokus keyboard, label/nama aksesibel, zoom 200%, dan prefers-reduced-motion pada seluruh auth state.
1. Terapkan shared Toolbar/Table/Panel ke model list dan detail.
1. Pertahankan sorting keyboard, pagination, select-all, dan indeterminate.
1. Pertahankan filter, relational control, file input, dan row propagation.
1. Retheme import wizard, query builder, chatter, dan workflow panel.
1. Retheme Knowledge sebagai research dossier dengan citation terbaca.
1. Terapkan Field dan Form control shared pada profile/settings.
1. Pertahankan theme, bahasa, timezone, contact, dan password flow.
1. Retheme not-found, error, access-denied, empty, dan offline states.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.12.
- **Output:** `apps/board/src/board-pages/`, `apps/board/src/app/board/m/[model]/[id]/`
- **Acceptance:** banner/toolbar gaya command-center; navigator di rail kiri desktop; add/remove/reorder dan batas jumlah halaman terjaga; editor + preview di area tengah; revision/visibility/digest di inspector kanan dengan hash SHA-256 deterministik; urutan halaman berubah saat Move Up/Down; brush untuk judul pendek saja; whitespace textarea & preview terjaga; history revisi & mode read-only; save state hanya saat request nyata; draft bertahan saat request gagal; label INTERNAL/private; tanpa autosaved/upload/publish/poster editor/asset library/export palsu; artwork dekoratif tidak mengklaim media story tersimpan; inspector di kolom kedua pada tablet; navigator/inspector jadi sheet/accordion di mobile; halaman auth, model list/detail, import wizard, query builder, chatter, workflow panel, Knowledge, profile/settings, not-found/error/access-denied/empty/offline states mengikuti sistem visual sama.

### Verifikasi dan syarat selesai

- Workbench baseline populated/empty/error desktop+mobile tersedia dan direview visual.

## M15.14 — UI: L. Motion, loading, special FX, dan SFX

### Langkah pelaksanaan

1. Animasi Skeleton hanya selama request nyata; jangan memakai shimmer tanpa proses aktif.
1. Periksa success, warning, dan error feedback dengan transisi yang tidak bergantung pada warna atau gerakan saja.
1. Gunakan texture statis untuk speckle, halftone, dan tinta.
1. Hindari filter berat yang diterapkan ke setiap panel.
1. Pertahankan status bermakna tanpa animasi.
1. Gunakan skeleton hanya untuk request nyata dan bentuk konten yang dikenal.
1. Gunakan progress berlabel untuk operasi aktif.
1. Jangan mengarang persentase progress.
1. Tampilkan teks dan visual untuk success/error/empty.
1. Hentikan loading setelah request berakhir.
1. Audit clipping, durasi, channel, dan volume berkas.
1. Gunakan format terkompresi bila pengukuran membuktikan manfaat.
1. Catat source/provenance/lisensi di manifest yang ada.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.13.
- **Output:** `packages/ui/src/styles/tokens.css`, `packages/ui/src/lib/use-animation-visibility.ts`, `packages/ui/src/components/effects.tsx`
- **Acceptance:** token durasi/easing terpusat; feedback hover/active tanpa menggeser layout dan focus ring langsung terlihat; underline nav & indikator panel; animasi masuk/keluar Dialog/Sheet/Dropdown/Popover/Tooltip; audit timing Toast terhadap motion tokens; reveal copy 220 ms sekali dan nonaktif saat reduced motion; kartu editorial hover hanya pointer hover-capable; skeleton hanya saat request nyata; LoadingSpinner shared dipakai auth; label tombol menyatakan proses berjalan; success/warning/error tidak bergantung pada warna saja; animasi berhenti saat offscreen; `prefers-reduced-motion` mematikan putaran/shimmer/parallax; keyboard & pointer tidak tertunda; screenshot state deterministik; texture statis untuk speckle/halftone/tinta; orbit dekoratif statis default; tanpa filter berat per panel; status bermakna tanpa animasi; skeleton hanya request nyata; progress berlabel tanpa persentase palsu; SFX katalog `success`/`alert`/`signal`, default mute, hanya setelah aktivasi pengguna, preferensi localStorage, lazy-load, tanpa bunyi hover/scroll, satu cue aktif, error playback diabaikan; audit clipping/durasi/channel/volume berkas; batas 50 KB gabungan.

### Verifikasi dan syarat selesai

- `packages/ui/tests/audio.test.mjs` dan UI Catalog E2E reduced-motion lulus.

## M15.15 — UI: M. Gate, visual regression, dan penerimaan

### Langkah pelaksanaan

1. Pertahankan larangan raw JSX button/input/select/textarea.
1. Pertahankan larangan internal @moonwitness/ui/dist import.
1. Pastikan checker meliputi homepage dan semua Board source.
1. Tambahkan larangan impor icon library langsung setelah migrasi canonical selesai.
1. Tambahkan pemeriksaan inline decorative SVG baru di app setelah asset canonical tersedia.
1. Gunakan checker yang sama pada pre-push dan quality CI.
1. Tegaskan bahwa gate menguji struktur, bukan kemiripan visual.
1. Jadikan quality CI required check pada merge policy bila tersedia.
1. Uji zoom 200%, font fallback, dan image load failure.
1. Pertahankan layout/token snapshot katalog yang sudah tersedia.
1. Tambahkan specimen tabel, form, overlay, dan state utama.
1. Gunakan data, waktu, font, dan dekorasi deterministik.
1. Review light/dark dan reduced motion.
1. Pastikan body tidak overflow horizontal; tabel memakai scroll region berlabel.
1. Bandingkan side-by-side dengan referensi dan catat gap.
1. Gunakan screenshot regression untuk menjaga implementasi yang diterima.
1. Jangan gunakan persentase otomatis sebagai ukuran kesamaan terhadap mockup AI.
1. Uji login, return path lokal, dan penolakan redirect eksternal.
1. Uji route protection dan legacy redirect/query string.
1. Uji model/detail deep links.
1. Uji permission admin/user dan company scope.
1. Uji penyimpanan, error, dan pembacaan revisi workbench.
1. Uji aksi Board yang tersentuh migrasi visual.
1. Smoke test runtime Docker dan asset response.
1. Pertahankan budget JS/CSS existing tanpa menaikkannya untuk menyembunyikan regresi.
1. Target hero desktop maksimal sekitar 500 KB.
1. Target font viewport awal maksimal sekitar 160 KB.
1. Ukur transfer cold load, lazy assets, dan layout shift melalui browser.
1. Pastikan asset Board tidak terunduh di homepage.
1. Ukur dampak torn SVG/filter pada banyak panel.
1. Jangan terima neon recolor, border lurus, atau skyline geometris sebagai hasil akhir.
1. Jangan terima dekorasi yang menurunkan contrast atau menutupi kontrol.
1. Perbaiki gap visual utama sebelum checklist dinyatakan lengkap.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.14.
- **Output:** `scripts/check-board-ui.mjs` (atau path aktual checker), `apps/board/e2e/visual-audit.spec.ts`, `docs/design/ui-catalog/`
- **Acceptance:** satu command `pnpm board:ui:check` melarang raw JSX button/input/select/textarea, impor internal `@moonwitness/ui/dist`, dan (setelah migrasi selesai) impor icon library langsung; checker mencakup homepage + semua Board source; larangan inline decorative SVG baru; error menampilkan file/baris/replacement/command recheck; checker dipakai pre-push & quality CI; gate menguji struktur bukan kemiripan visual; quality CI jadi required check bila tersedia; pasangan warna & focus contrast; keyboard-only & accessible names; focus trap/Escape/return focus; Button as Link & disabled; controlled/disabled/error/loading; Table sort/selection/pagination/overflow; canonical SVG vs React wrapper; inventory/licenses/exports/generator deterministik; mute persistence & lazy load; reduced-motion tanpa kehilangan informasi; zoom 200%/font fallback/image load failure; screenshot regression Home/login/dashboard/workbench; specimen tabel/form/overlay/state utama; determinisme data/waktu/font/dekorasi; review 1672/1440/1024/768/390/320; review light/dark/reduced motion; body tanpa horizontal overflow; side-by-side dengan referensi; tidak ada persentase otomatis sebagai ukuran kesamaan; smoke test homepage public/metadata/CTA; route protection; permission admin/user & company scope; budget JS/CSS tidak dinaikkan; target hero desktop ~500 KB dan mobile ~220 KB; masthead Board & Story ~180 KB; font viewport awal ~160 KB; asset Board tidak terunduh di homepage.

### Verifikasi dan syarat selesai

- `pnpm board:ui:check`, `pnpm test:ui`, `pnpm test:e2e:visual` lulus.

## M15.16 — UI: N. Cleanup dan Bible final

### Langkah pelaksanaan

1. Hapus CSS skyline homepage yang sudah tidak dipakai.
1. Hapus CTA style lokal yang sudah dipindah ke Button shared.
1. Hapus logo/icon path duplikat setelah migration.
1. Hapus token alias tanpa consumer.
1. Hapus efek lokal yang sudah diganti komponen UI.
1. Hapus aset runtime tanpa consumer; pertahankan source master.
1. Perbarui packages/ui/README.md dengan API dan contoh final.
1. Perbarui packages/ui/TOKENS.md dengan nilai/kontras yang telah diuji.
1. Perbarui dokumentasi asset dengan provenance dan lisensi final.
1. Perbarui screenshot baseline setelah review diterima.
1. Catat command pemeriksaan serta hasilnya pada ringkasan implementasi.
1. Biarkan item checklist terbuka jika bukti penyelesaian belum ada.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.15.
- **Output:** `apps/board/src/index.css`, `packages/ui/README.md`, `packages/ui/TOKENS.md`, `packages/assets/manifest.json`
- **Acceptance:** CSS skyline homepage yang tak terpakai dihapus; CTA style lokal yang sudah pindah ke Button shared dihapus; logo/icon path duplikat dihapus setelah migrasi; token alias tanpa consumer dihapus; efek lokal diganti komponen UI dihapus; aset runtime tanpa consumer dihapus (source master dipertahankan); `packages/ui/README.md` diperbarui dengan API dan contoh final; `packages/ui/TOKENS.md` diperbarui dengan nilai/contrast teruji; dokumentasi asset dengan provenance & lisensi final; screenshot baseline diperbarui setelah review diterima; command pemeriksaan dan hasilnya dicatat; item checklist tetap terbuka bila bukti belum ada.

### Verifikasi dan syarat selesai

- `pnpm board:ui:check` tetap hijau setelah cleanup.

## M15.17 — UI: O. UX lampiran saat object storage S3-compatible diaktifkan

### Langkah pelaksanaan

1. Seluruh butir checklist pada bagian ini sudah tertutup di checklist sumber.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.10.
- **Output:** `packages/types/src/attachments.ts`, `apps/api/src/routes/generic.routes.ts`, `apps/api/src/routes/whatsapp.routes.ts`, `apps/board/src/`
- **Acceptance:** batas produk tunggal 10 MiB (10.485.760 byte) untuk semua alur unggah; pesan "Maksimum 10 MiB per file" di UI; validasi browser & server memakai konstanta MiB yang sama; request JSON/Base64 WhatsApp butuh body minimal 15 MiB; limit transport dipandang sebagai pagar payload; media gateway dibatasi 10 MiB tanpa menyimpan sebagian; batas 8/50 MiB lama diselaraskan; "file not found" (404) dibedakan dari storage unavailable (503); file terpilih dan konteks record dipertahankan saat retry; status upload berjalan + cegah submit ganda; retry unduh & preview media WhatsApp; pesan error publik tanpa hostname/bucket/key/signature/credential; inline error & retry di viewport mobile; standar 10 MiB di browser/API/provider dengan server sebagai otoritas; reverse proxy production wajib body 15 MiB; pengujian ukuran tepat/di atas 10 MiB untuk upload generik & WhatsApp; pesan ukuran konsisten; konsekuensi Base64 & rumus kapasitas memori terdokumentasi; streaming/presigned tidak dipakai; tanpa URL presigned/bucket di UI; alur attachment generik & composer WhatsApp tetap provider-agnostic; state loading/error/retry memakai status semantik; screenshot state storage unavailable.

### Verifikasi dan syarat selesai

- `docs/design/ui-catalog/rustfs-whatsapp-storage-error-mobile-390.png` + `docs/operations/evidence/garage-live-acceptance-2026-10-24.md`.

## M15.18 — UI: P. Board WhatsApp

### Langkah pelaksanaan

1. WUI-02 — Panel akun dan pairing: Board memberi label logout, QR expired, reconnecting, dan gateway error; QR expired memiliki aksi Refresh QR. Panel bantuan menjelaskan pemindaian Android/iPhone, masa berlaku, batas linked devices, troubleshooting, dan menjaga QR tetap privat; E2E Chromium menguji isi bantuan dan pemilihan company scope sebelum pairing. API mengirim capability management per role dan Board menyembunyikan kontrol sambung/putus dari role read-only. Status disconnected menampilkan layar Connect a WhatsApp account dan batas satu akun per perusahaan; Chromium E2E memverifikasi arahan Connect dan empty state. Axe WCAG 2.1 A/AA pada state Connect lulus di kedua tema pada 320 px; keyboard Tab dari halaman Board mencapai tombol Connect tanpa mouse; screenshot state tersebut disimpan sebagai artefak Playwright. Jika webhook belum dikonfigurasi, Board memberi tahu bahwa inbox mengandalkan refresh berkala tanpa menampilkan secret; Chromium E2E membuktikan banner dari status API mock. Dialog disconnect memperingatkan bahwa sesi linked-device akan terputus; E2E memastikan batal tidak memanggil API dan konfirmasi memanggilnya satu kali. Chromium E2E PostgreSQL disposable membuktikan error inbox cache tidak menutupi QR; pairing/QR/error-state lulus 3/3. Validasi live menemukan dan memperbaiki constraint PostgreSQL lama yang menolak qr_expired; setelah addon migrasi, Board menampilkan kontrol Connect untuk superadmin dan QR GoWA baru terlihat. API kini mempertahankan label QR expired pada polling berulang. GoWA kini melaporkan device connected; review visual QR berubah/kedaluwarsa, loading, aktivasi via keyboard, data stale, serta state gagal lain masih perlu sebelum menutup item. Tautan feature: P0-05–06, P0-21, P1-13–14, P1-16, P4-16–18.
1. WUI-03 — Navigasi inbox: Board mencari nama/JID dan isi pesan cached lewat API (debounce 250 ms), memfilter Semua/Belum dibaca/Pribadi/Grup/Active/Archived, memuat 50 percakapan berikutnya, menyediakan Mark latest as read, dan menyimpan chat/filter per user-company. Form New chat memeriksa nomor internasional melalui API sebelum mengaktifkan pembuatan chat; hasil negatif menjelaskan nomor mungkin tidak terdaftar atau GoWA gagal memverifikasi, dan aksi tetap nonaktif kecuali hasil positif. Header percakapan memberi aksi Pin/Unpin dan Archive/Unarchive sesuai capability; E2E memverifikasi pin, arsip, inbox Archived, dan restore. API mengisi preview dan menyinkronkan hingga 100 pesan terbaru saat timestamp percakapan berubah; webhook inbound memperbarui cache/unread lebih cepat dan idempotent, sementara Board tetap refresh berkala. Hitungan unread masih parsial karena GoWA tidak memberi total authoritative dan riwayat lama belum tentu tersinkron. Status pin yang diubah di perangkat lain tidak tersedia pada GoWA chat-list response. Board mempertahankan cache saat refresh gagal, menampilkan waktu sync terakhir, serta menyediakan Retry umum/per-pane; pane pesan sekarang menampilkan skeleton saat pemuatan awal, petunjuk ketika chat belum dipilih, dan ajakan memulai chat bila percakapan belum memiliki pesan. E2E Chromium membuktikan skeleton, error refresh 503 dengan cache inbox tetap terlihat dan pulih lewat Retry, kegagalan memuat history sampai aksi Retry messages eksplisit lalu pemulihan pesan (1 skenario lulus pada PostgreSQL disposable), serta pesan kosong, filter, pencarian, percakapan cache, dan pemulihan pilihan setelah reload; review aksesibilitas dan alur webhook nyata masih terbuka. Tautan feature: P1-01, P1-04–08, P1-13–14, P1-16, P1-18, P1-22, P2-21.
1. WUI-04 — Riwayat percakapan: bubble menampilkan waktu lokal dari preferensi Board, label status Sent/Received/Delivered/Read/Failed/fallback, alasan gagal yang aman, retry, Copy message, preview quote yang bisa melompat ke pesan asal (fallback bila pesan asal tak tersedia), label Forwarded/Edited/This message was deleted, agregat reaksi emoji, dan fallback ramah untuk tipe provider yang belum didukung. View-once tampil sebagai placeholder tanpa media atau aksi pesan. Pesan grup inbound menampilkan sender_display_name/from_name dari GoWA dengan fallback nomor JID, pesan outbound berlabel You, dan caption media ditampilkan walau hanya ada pada objek media; API route PostgreSQL dan E2E Chromium memverifikasi alur ini (P2-18 selesai). Profil kontak privat menampilkan nomor, verified name/About, dan foto GoWA lewat proxy terautentikasi; metadata dan bytes foto tersimpan per conversation; foto diperbarui ketika picture ID provider berubah, cache dipakai saat GoWA gagal, dan attachment reconciler menjaga blob tetap tersedia (P2-20 masih menunggu sinkronisasi otomatis). Route tests memverifikasi cache avatar dan fallback provider. Percakapan grup menampilkan foto/avatar dari GoWA melalui proxy API dan cache persisten, dengan fallback inisial; Chromium E2E memverifikasi foto terlihat. Metadata grup menampilkan topic, jumlah peserta, nama/nomor/JID anggota, dan role admin dari cache API; tombol detail mencoba refresh dan fallback cache ditandai sebagai data tersimpan. E2E Chromium mencakup daftar peserta; webhook group.participants menandai cache untuk refresh berikutnya dan menyimpan event join/leave/promote/demote sebagai pesan sistem yang ditampilkan pada timeline; route PostgreSQL dan Chromium E2E memeriksa keempat jenis event. Probe GoWA terbaru mengonfirmasi moonwitness-company-1 connected/logged-in; callback masih kosong, dan aksi/receipt live belum terbukti. Validasi event perubahan nama/pengumuman dan perubahan foto grup otomatis masih terbuka. E2E Chromium juga memverifikasi status, waktu, clipboard, quote inbound, aksi reply/forward/reaksi/edit/revoke, serta placeholder view-once/tipe masa depan; SQLite/PostgreSQL route tests memeriksa scope dan redaksi tipe provider. API receipt live masih menunggu callback aktif dan deployment publik kini sudah merutekan endpoint WhatsApp (probe origin ready 25 Oktober). Review visual/aksesibilitas state dan screenshot lintas viewport/theme masih terbuka. Tautan feature: P0-08–13, P1-11–12, P1-19, P1-28–30, P1-33–38, P2-11, P2-18, P2-20, P2-22, P2-26.
1. WUI-05 — Composer dan aksi pesan: textarea dan mode Enter tersimpan per user-company; E2E menguji kedua mode, persistensi, indikator pending, serta request quote reply_to_message_id. Reply menampilkan pesan pilihan dan Cancel; perubahan target merotasi idempotency key, sukses mengosongkan quote; teks tanpa lampiran dikirim sebagai JSON dan lampiran sebagai multipart langsung dari browser. API mengalirkan multipart ke storage, tanpa Base64. E2E Chromium PostgreSQL lulus untuk boundary multipart, caption, nama file, byte file asli, pending state, dan pemulihan draft saat API gagal (1/1). Copy message, forward, reaksi, edit, dan revoke tersedia sebagai aksi terpisah dan mengikuti izin; dialog forward mendukung pencarian server-side, arsip, pagination, error dan retry. Tipe pesan provider yang tak didukung tidak menawarkan aksi berisiko. Aksi terpadu dalam satu menu masih belum dibuat. Proteksi duplikasi lintas tab/perangkat masih perlu solusi server. Mention picker grup dengan preview peserta/@everyone lulus audit Axe WCAG 2.1 A/AA di tema terang/gelap dan pemeriksaan tanpa overflow pada 390/320 px; empat screenshot picker tersimpan sebagai artefak Playwright. Pemeriksaan keyboard-only composer/attachment dan uji kirim nyata masih terbuka. Tautan feature: P0-09–11, P0-21, P1-31–38, P2-03, P2-27.
1. WUI-06 — Alur media: preview mengikuti MIME terverifikasi dari respons API; jenis tak dikenal tampil sebagai unduhan attachment. PDF sekarang dipratinjau dalam iframe sandbox tanpa izin script/same-origin; dokumen lain diunduh sebagai attachment. MIME dan ukuran aktual ditampilkan; preview gambar menggunakan thumbnail WebP dan video memakai poster JPEG yang dicache oleh API; Board baru mengunduh file asli setelah pengguna memilih Load original image atau Load video. Audio memakai kontrol pemutar bawaan; E2E Chromium memeriksa pemutar audio dari respons MIME audio/ogg. Ekstensi aktif/eksekusi diganti .download dan nama file menghapus path/control/bidi characters. Error menjelaskan kegagalan storage, gateway, file yang sudah hilang, layanan sibuk, batas ukuran, dan lampiran terinfeksi yang dikarantina tanpa detail internal. Board menyembunyikan tautan file berstatus infected dan menampilkan alasan blokir; E2E Chromium mencakup pesan karantina. E2E Chromium juga memverifikasi error storage/gateway, PDF sandbox, metadata ukuran/MIME, dan HTML berbahaya yang tidak di-inline. Composer/preview menampilkan progress/kecepatan serta cancel; draft teks/lampiran dipulihkan dari IndexedDB per user/company/conversation setelah refresh, preview gambar draft dan remove diuji, serta cancel mempertahankan draft/idempotency key. Transfer media memakai presigned POST singkat bila API mengaktifkan direct_uploads; tiket terlindungi scope dan file diverifikasi/di-scan sebelum antre kirim. API route test memastikan OGG dikirim lewat field audio GoWA dengan caption; E2E Chromium mengembalikan storage 503, memastikan draft/file tetap utuh, lalu retry direct upload berhasil. Client unit 22/22 dan E2E Chromium QR, audio preview, pemulihan draft, cancel/retry, multipart fallback dan direct POST lulus. CORS storage nyata masih perlu dibuktikan. GoWA mengirim satu file per request; composer multi-file dan voice note/PTT masih belum ada. Tautan feature: P1-13, P2-05–11, P2-16–17, P4-22–23.
1. WUI-07 — Aksesibilitas dan lokalisasi: inbox WhatsApp mendukung / untuk fokus pencarian, ArrowUp/ArrowDown dan Home/End pada daftar chat, serta accessible label waktu yang mengikuti bahasa/zona waktu tersimpan; E2E memverifikasi shortcut dan fokus. Pada state Connect, keyboard Tab mencapai tombol Connect di 320 px. Axe WCAG 2.1 A/AA lulus pada inbox/timeline normal, cache+error/Retry desktop, Connect mobile 320 px, dan panel catatan desktop dalam dua tema. Error-state audit menemukan serta memperbaiki kontras teks terang di banner pink pada dark theme. Selesaikan keyboard-only aktivasi seluruh alur, urutan fokus, nama/role/status screen reader, menu/dialog, reduced motion, penanda status non-warna, serta label/error/waktu Indonesia dan Inggris. Gunakan ikon canonical dengan accessible name pada kontrol. Tautan feature: P1-26, P4-19–21.
1. WUI-08 — Bukti visual dan regresi: Seluruh 9 skenario WhatsApp Chromium lulus 25 Oktober 2026 di PostgreSQL disposable: inbox/avatar grup, catatan internal, label, assignment, QR/media/draft gagal, pin/archive/restore, Status, polling tab tersembunyi, dan disconnected. Axe WCAG 2.1 A/AA pada inbox/timeline normal, cache+error/Retry desktop, state Connect 320 px, panel catatan, filter label aktif, dan panel assignment terbuka lulus kedua tema; temuan kontras bubble, error, banner stale dark theme, kartu Connect, serta metadata assignment di surface pink telah diperbaiki. Audit label dan assignment memastikan tidak ada overflow pada 390/320 px di kedua tema dan menghasilkan masing-masing empat screenshot tambahan. E2E sebelumnya menghasilkan 8 screenshot inbox, 2 screenshot Connect, dan 4 screenshot panel catatan. Review keyboard-only penuh, screen reader, dan axe pada state/layar lain masih terbuka. Tautan feature: P1-11, P1-13, P1-15, P1-18–19, P1-29–31, P1-33–38, P4-23–24.
1. WUI-12 — Catatan internal percakapan: panel terpisah dari timeline pesan menampilkan catatan, penulis, dan waktu; anggota berizin dapat menambah catatan internal, sementara API menjaga scope perusahaan, audit, dan tidak membuat pesan WhatsApp. E2E Chromium membuktikan catatan tersimpan dan tidak masuk timeline; route tests SQLite/PostgreSQL memverifikasi izin dan isolasi tenant. Axe WCAG 2.1 A/AA pada panel berisi catatan lulus tema terang/gelap di desktop; test memastikan panel tidak overflow pada 390/320 px dan menyimpan empat screenshot sebagai artefak Playwright. Keyboard-only interaksi panel dan screen reader masih perlu diuji. Tautan feature: P1-25.
1. WUI-13 — Label inbox WhatsApp: label berwarna dapat dibuat/dihapus, dipasang/dilepas dari chat, dan dipakai sebagai filter inbox; pilihan filter tersimpan per user-company. Chromium E2E PostgreSQL memverifikasi alur create → assign → filter → reload → delete; audit Axe WCAG 2.1 A/AA pada filter aktif lulus untuk tema terang/gelap, dan pada 390/320 px tombol filter tetap dalam viewport tanpa horizontal overflow. Empat screenshot audit label tersimpan sebagai artefak Playwright. Pemeriksaan keyboard-only serta aksesibilitas layar/panel pengelolaan label masih terbuka. Tautan feature: P1-23.
1. WUI-14 — Assignment dan antrean agen WhatsApp: pilih anggota/tim dari percakapan, lihat penanggung jawab, filter All/Mine/Unassigned, tim, dan Open/Closed, lalu tutup atau buka kembali chat. Chromium E2E PostgreSQL memverifikasi alur anggota/tim, antrean, dan state; panel assignment yang terbuka lulus audit Axe WCAG 2.1 A/AA pada tema terang/gelap dan tetap dalam viewport pada 390/320 px tanpa horizontal overflow, dengan empat screenshot audit. Route tests SQLite/PostgreSQL menguji scope serta izin. Pemeriksaan keyboard-only untuk panel/filter dan audit telaah aksesibilitas manual masih perlu dilakukan. Tautan feature: P1-24.
1. WUI-15 — Toolbar Board pada layar sempit: toolbar bersama memakai jarak lebih rapat dan tombol suara ikon-only di bawah breakpoint sm, dengan accessible name tetap terjaga. Uji inbox WhatsApp 320/390 px lulus tanpa overflow; verifikasi halaman Board lain dan review visual/theme masih perlu dilakukan.
1. WUI-18 — Kelola grup WhatsApp: Detail grup menyediakan daftar anggota, tambah/promosi/demosi/keluarkan peserta dengan konfirmasi, baca/reset link undangan dengan konfirmasi reset, keluar grup, serta join lewat link setelah preview dan konfirmasi. Leave terkonfirmasi mengarsipkan percakapan; hasil ambigu menutup dialog aksi dan mengunci aksi lanjutan sampai metadata direfresh. Chromium E2E PostgreSQL menguji alur join, empat aksi anggota, reset link, leave, pemulihan hasil ambigu, dan viewport 390 px; seluruh 9 skenario WhatsApp Chromium lulus. Route PostgreSQL memverifikasi izin, isolasi perusahaan, validasi host link, replay join/leave, dan aksi provider (66 passed, 1 skipped). Review visual lintas viewport/theme, keyboard, aksesibilitas dialog/status, serta uji live pada device GoWA tertaut masih terbuka. Tautan feature: todo-wa.md P2-25.
1. WUI-19 — Pengaturan grup WhatsApp: Tampilkan status pesan sementara hanya jika provider mengirim metadata; tampilkan kontrol info grup dan announcement hanya jika status didukung, minta konfirmasi sebelum mengubah aturan anggota, serta tampilkan hasil terbaru setelah refresh. Chromium E2E PostgreSQL memverifikasi konfirmasi kedua kontrol dan status pesan sementara (1/1); API route tests memverifikasi company scope dan provider payload. Review visual/responsif, keyboard dan aksesibilitas dialog masih diperlukan; perubahan nyata belum diuji di grup/device GoWA tertaut. Tautan feature: todo-wa.md P2-28.
1. WUI-10 — Batas package UI: audit perubahan inbox untuk memastikan Board menangani route/data/permission, sedangkan @moonwitness/ui hanya menerima primitive presentasi dan interaksi reusable. Jika komponen baru benar-benar dipakai ulang atau diperlukan demi aksesibilitas, dokumentasikan kontrak, expose subpath publik, tambahkan specimen UI Catalog dan package checks; jika khusus WhatsApp, pertahankan di Board.
1. Tutup hanya dengan bukti path screenshot/specimen atau path file yang tercatat; build/lint yang hijau bukan bukti selesai.

- **Depends on:** M15.12, M17.04.
- **Output:** `apps/board/src/board-pages/whatsapp-*.tsx`, `apps/board/e2e/whatsapp.spec.ts`, `docs/design/ui-catalog/board-whatsapp-*.png`
- **Acceptance:** item `WUI-01`…`WUI-19` pada section P checklist sumber — akun/pairing (WUI-02), navigasi inbox (WUI-03), riwayat percakapan (WUI-04), composer (WUI-05), alur media (WUI-06), aksesibilitas & lokalisasi (WUI-07), bukti visual & regresi (WUI-08), ikon WhatsApp (WUI-09), batas package UI (WUI-10), notifikasi pesan (WUI-11), catatan internal (WUI-12), label inbox (WUI-13), assignment & antrean (WUI-14), toolbar layar sempit (WUI-15), composer Status (WUI-16), buat grup (WUI-17), kelola grup (WUI-18), pengaturan grup (WUI-19) — ditutup hanya dengan bukti interaksi dan visual yang direview.

### Verifikasi dan syarat selesai

- `apps/board/e2e/whatsapp.spec.ts` Chromium + screenshot audit tersimpan.

## M15.19 — UI: Urutan kerja

### Langkah pelaksanaan

1. Kerjakan A–C lebih dulu (baseline, pemetaan fitur, UI Bible awal, keamanan generator).
1. Lanjut D–F (token, brand/icon vector, artwork), lalu G–H (komponen shared dan tiga proof UI Catalog).
1. Lanjut I–K (homepage, dashboard, workbench, halaman pendukung), lalu L–N (motion/audio, gate, cleanup, Bible final).
1. Selaraskan O dengan pengalaman lampiran provider S3-compatible; body limit reverse proxy production tetap menjadi gate deployment.
1. Kerjakan P bersama pekerjaan feature WhatsApp; tutup item hanya dengan bukti interaksi dan visual yang direview.

- **Depends on:** M15.18.
- **Output:** urutan A–C → D–F → G–H → I–K → L–N → O → P di `docs/roadmap/16-ui-visual-transformation.md`
- **Acceptance:** urutan kerja dari checklist sumber dipertahankan sebagai urutan milestone; A–C baseline/pemetaan/Bible awal/generator aman; D–F token/brand/artwork; G–H komponen + tiga proof; I–K homepage/dashboard/workbench; L–N motion/gate/cleanup/Bible final; O keselarasan UX storage; P penyelesaian UI WhatsApp bersama feature backlog.

### Verifikasi dan syarat selesai

- Urutan tercermin pada `dependsOn` kartu M15 dan tidak ada task yang mendahului prasyaratnya.

## M15.20 — UI: Definisi selesai

### Langkah pelaksanaan

1. Pastikan Home, Board, workbench, dan halaman pendukung memakai artwork, brush lettering, crown, material, icon, token, komponen, dan detail interaksi dari sistem bersama.
1. Review komposisi terhadap referensi desktop dan mobile; pastikan alur produk/data/permission tetap benar.
1. Pastikan pipeline aset tidak merusak inventory dan bukti screenshot serta pemeriksaan terkait tersedia.

- **Depends on:** M15.16.
- **Output:** `packages/ui/README.md`, `packages/ui/TOKENS.md`, `docs/design/ui-catalog/`
- **Acceptance:** Home, Board, workbench, dan halaman pendukung memakai artwork, brush lettering, crown, material, icon, token, komponen, dan detail interaksi dari sistem bersama; komposisi direview terhadap referensi desktop dan mobile; alur produk/data/permission tetap benar; pipeline aset tidak merusak inventory; bukti screenshot dan pemeriksaan terkait tersedia.

### Verifikasi dan syarat selesai

- Semua task M15 berstatus `complete` di `docs/roadmap/milestones/M15.json` dan checkbox tercentang di `ROADMAP.md`.
