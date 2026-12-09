# Bukti deploy Garage S3 untuk production `moonwitness` — 2026-12-08

## Cakupan

Object storage Garage untuk aplikasi production `moonwitness` di Coolify (server `JKT`), menggantikan service MinIO lama. Endpoint S3 publik `https://s3.moonwitness.biz.id` (Cloudflare proxied; origin tidak dibuka). Tidak ada access key atau secret yang dicatat di dokumen ini.

## Hasil

- Service Coolify `moonwitness-s3` (`vkv8zbzo49lykft26wrgrfpv`) `running:healthy`; image `dxflrs/garage:v2.5.0`, mode `--single-node`.
- `curl -I https://s3.moonwitness.biz.id/` → HTTP 403 dengan body XML Garage (`AccessDenied`, region `garage`) — jalur proxy dan endpoint S3 hidup.
- Bucket `moonwitness-attachments` ada (alias global pada bucket default); key aplikasi (`SERVICE_USER_GARAGE`) punya izin RWO.
- Env aplikasi `moonwitness`: `ATTACHMENT_STORAGE_DRIVER=s3`, endpoint `https://s3.moonwitness.biz.id`, region `garage`, bucket `moonwitness-attachments`, path-style `true`.
- `/readyz` api production: `{"status":"healthy","database":"connected","attachmentStorage":"connected"}` — writer S3 dari aplikasi tersambung.
- Kelima kontainer `healthy`: `api`, `board`, `jobs-worker`, `jobs-scheduler`, `outbox-worker`.
- `https://moonwitness.biz.id/` → HTTP 200.

## Perbaikan yang ikut masuk

- `ecf18617` — command worker dikoreksi ke `apps/api/dist/commands/*.js` (sebelumnya `dist/commands/*.js`, path salah di image).
- `474068f8` — healthcheck worker diganti probe `/readyz` milik `worker-health.ts` (port terpisah 9091/9092/9093, loopback) menggantikan healthcheck api `:3000` yang diwarisi image dan selalu gagal.
- `7835d072` — `start_period` healthcheck api 90 detik (migrasi berjalan tiap boot).
- `BOARD_PORT=18080` — host port 8080 dimiliki `coolify-proxy`; board dipublish di loopback 18080.
- `DB_STATEMENT_TIMEOUT_MS=120000` — env Coolify; boot api sempat gagal `57014` saat build membebani host.
- Service MinIO lama `moonwitness-s3` (`jbsmmdxthzo8lercm8tu55mz`) dihapus dari Coolify (volume sudah tidak ada, tanpa data).

## Batas penerimaan

- Garage single-node, `replication_factor=1`: tidak ada HA. Kehilangan volume = kehilangan object; backup/restore drill volume `garage-data` belum ada.
- Cloudflare free plan membatasi body request ±100 MB; upload attachment besar bisa gagal.
- Deploy Coolify sempat gagal di langkah `docker compose up --wait` karena boot api kena statement timeout Postgres saat build membebani host (transien, bukan konfigurasi); distabilkan dengan `docker compose up -d` dan dua knob di atas. Deploy berikutnya memakai `DB_STATEMENT_TIMEOUT_MS` + `start_period` 90 detik.
- Round-trip tulis-baca object dengan kredensial aplikasi belum diuji terpisah dari jalur aplikasi.

Tidak ada penghapusan bucket atau perubahan policy data pengguna dalam deploy ini.
