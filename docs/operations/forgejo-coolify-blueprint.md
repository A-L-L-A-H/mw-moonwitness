---
title: 'Forgejo on Coolify deployment blueprint'
description: 'Blueprint for self-hosted Forgejo with act_runner and webhook wiring; migration from GitHub not executed.'
audience: 'operator'
status: 'draft'
owner: 'operations'
lastVerified: '2026-12-08'
tags: ['operations', 'forgejo', 'coolify', 'git', 'ci', 'webhook', 'migration']
generated: false
---

# Forgejo on Coolify deployment blueprint

Dokumen ini adalah **blueprint** untuk migrasi hosting Git dari GitHub-only ke Forgejo self-hosted di Coolify. Migrasi belum dieksekusi; gunakan sebagai panduan pra-cutover.

## 1. Keputusan migrasi

Ekosistem memutuskan pindah dari GitHub-only hosting ke Forgejo self-hosted untuk kontrol penuh atas data, CI runner, dan kebijakan retensi. Dokumen ini hanya mencatat arsitektur target; tidak ada deployment, pindah data, atau perubahan DNS yang sudah dilakukan.

## 2. Coolify service definition

**Add Service → Docker Compose** di Coolify dengan komposisi berikut:

```yaml
services:
  forgejo:
    image: codeberg.org/forgejo/forgejo:1.21
    restart: unless-stopped
    environment:
      FORGEJO_DOMAIN: ${FORGEJO_DOMAIN}
      FORGEJO_ADMIN_USER: ${FORGEJO_ADMIN_USER}
      FORGEJO_ADMIN_PASSWORD: ${FORGEJO_ADMIN_PASSWORD}
      SSH_PORT: ${SSH_PORT}
      HTTP_PORT: 3000
      ROOT_URL: https://${FORGEJO_DOMAIN}
      SSH_DOMAIN: ${FORGEJO_DOMAIN}
      SSH_PORT: ${SSH_PORT}
      DB_TYPE: sqlite3
    volumes:
      - forgejo-data:/data
      - forgejo-config:/etc/forgejo
      - forgejo-repos:/var/lib/forgejo/repositories
      - forgejo-lfs:/var/lib/forgejo/lfs
    ports:
      - '3000:3000'
      - '${SSH_PORT}:${SSH_PORT}'
    healthcheck:
      test: ['CMD', 'curl', '-f', 'http://localhost:3000/api/healthz']
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s

  act_runner:
    image: gitea/act_runner:0.2
    restart: unless-stopped
    environment:
      FORGEJO_URL: https://${FORGEJO_DOMAIN}
      REGISTRATION_TOKEN: ${ACT_RUNNER_REGISTRATION_TOKEN}
      LABELS: 'self-hosted,linux,X64,default'
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
      - act-runner-data:/data
    depends_on:
      - forgejo
```

**Volume layout persistensi**:

- `forgejo-data` — database SQLite, session, attachment
- `forgejo-config` — `app.ini` custom
- `forgejo-repos` — bare repositories
- `forgejo-lfs` — LFS objects
- `act-runner-data` — runner cache, tool cache

**Catatan runner**: container `act_runner` hanya memerlukan Docker socket (`/var/run/docker.sock`) jika job CI membangun image. Jika hanya menjalankan test/lint, socket bisa dihilangkan.

## 3. act_runner per trust boundary

Satu runner per trust boundary (mis. `infra`, `apps`, `data`). Registrasi via `REGISTRATION_TOKEN` yang dihasilkan di Forgejo **Admin → Actions → Runners**. Label `self-hosted,linux,X64,default` memastikan runner memenuhi `runtime.ci_runner_labels` kontrak ekosistem.

## 4. Webhook wiring

**Endpoint target**: `https://webhook.e-isp.id/api/paas/webhooks/forgejo` (layanan kontrak `mw-webhook`).

**Konfigurasi Forgejo**:

- **Settings → Webhooks → Add webhook**
- **URL**: `https://webhook.e-isp.id/api/paas/webhooks/forgejo`
- **Secret**: `${FORGEJO_WEBHOOK_SECRET}` (HMAC SHA256, placeholder env)
- **Events**: `push`, `pull_request`, `ping`
- **Timeout**: 10s (default Forgejo), **Retry**: 3× dengan backoff eksponensial (dokumentasikan di runbook ops)

**Verifikasi**: kirim `ping` dari UI Forgejo → pastikan `200 OK` di log `mw-webhook`. Lakukan satu `push` ke repo tes → pastikan payload diterima dan `connector_code=forgejo` tercatat.

## 5. Mirroring/backup path

- **One-shot import**: gunakan `forgejo admin repo migrate` atau UI "Migrate Repository" dari GitHub (butuh PAT GitHub dengan scope `repo`).
- **Push mirror (ongoing)**: di repo Forgejo → Settings → Mirrors → Add Push Mirror ke GitHub (untuk fase transisi dua-ara) atau Pull Mirror dari GitHub (untuk sinkron ke Forgejo).
- **Volume backup**: tata kelola backup volume (`forgejo-data`, `forgejo-repos`, `forgejo-lfs`) mengacu ke `paas-backup-restore.md` — backup terenkripsi ke S3/Garage, verifikasi restore rutin ke database tes.

## 6. Pre-cutover checklist

| Item                  | Verifikasi                                                                                                                                                    |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DNS                   | `forgejo.example.com` → A/AAAA ke Coolify host; `ssh.forgejo.example.com` (opsional) ke host yang sama                                                        |
| TLS                   | Sertifikat valid (Let's Encrypt/ACME via Coolify) untuk domain Forgejo                                                                                        |
| SSH port              | `${SSH_PORT}` (mis. 2222) terbuka di firewall host dan Coolify; tidak bentrok dengan SSH host (port 22)                                                       |
| Runner registration   | `act_runner` terdaftar di Forgejo, status `Online`, label `self-hosted,linux,X64,default` terlihat                                                            |
| Webhook delivery test | `ping` → 200; satu `push` ke repo tes → payload diterima `mw-webhook` dengan `connector_code=forgejo`                                                         |
| Rollback plan         | GitHub tetap _authoritative remote_; `origin` di lokal developer belum diganti; dokumentasi rollback: `git remote set-url origin git@github.com:org/repo.git` |

## 7. Risiko

- **Single-node failure**: Forgejo, DB, dan runner berada di satu host Coolify — tidak ada HA. Rencana: backup volume harian + restore drill mingguan.
- **SSH port conflict**: `${SSH_PORT}` harus berbeda dari SSH host (22). Jika host sudah pakai 2222, pilih port lain dan update `SSH_PORT` di Compose.
- **Migrasi PR & Actions**: PR terbuka, review, dan GitHub Actions workflow **tidak** terbawa ke Forgejo. Butuh triase manual: daftarkan PR kritis, tulis ulang workflow ke Forgejo Actions (sintaks mirip tapi tidak identik).
- **Secret leakage**: jangan pernah commit nilai literal `${FORGEJO_ADMIN_PASSWORD}`, `${ACT_RUNNER_REGISTRATION_TOKEN}`, `${FORGEJO_WEBHOOK_SECRET}` — gunakan Coolify environment variables atau vault.
