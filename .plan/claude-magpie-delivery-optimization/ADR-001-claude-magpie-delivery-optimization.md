# ADR-001 - Claude+Magpie Delivery Optimization

- **Plan ID:** `claude-magpie-delivery-optimization`
- **Status:** PROPOSED - menunggu persetujuan ROCKSOUL
- **Date:** 2026-12-06
- **Repo:** `mw-moonwitness` (branch `feature/port-contract-reconciliation`)
- **Scope:** Agent harness configuration + delivery protocol. Tidak menyentuh kode produk mw-moonwitness.

---

## 1. Summary

Empat tindakan (B1-B4) untuk membuat Claude + Magpie lebih kuat, cepat, dan konsisten
saat mengerjakan mw-moonwitness, dengan `plan-taskos` Observatory (:4550) sebagai
control plane tunggal dan Magpie Router (:3425) sebagai LLM gateway:

| #   | Action                                                            | Evidence                                                                                                             | Risk  |
| --- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ----- |
| B1  | Repoint `plan-taskos` MCP `--repo` ke root workspace sebenarnya   | `~/.claude.json` menunjuk `--repo C:\Users\bjo16\AppData\Local\Temp\taskos-obs-routes-h7cgJS` (temp dir, bukan repo) | R2    |
| B2  | Triase baseline `mw-moonwitness` jadi 3 bucket sebelum kerja baru | Working tree berisi 40+ file modified + 200+ untracked tanpa klasifikasi                                             | R3    |
| B3  | Potong hook latency: 16 ke 2 registrasi `orca-agent-hook`         | `grep -c orca-agent-hook ~/.claude/settings.json` = **16**                                                           | R2    |
| B4  | Terapkan satu delivery loop (Magpie + plan-taskos + Paperclip)    | 3 tool database tidak sinkron; Paperclip belum boot (`~/.paperclip` tidak ada)                                       | R2/R3 |

---

## 2. Context - apa yang ditemukan (MEASURED, 2026-12-06)

### 2.1 Control plane salah alamat (F1 - CONFIRMED)

```
C:\Users\bjo16\.claude.json
  mcpServers["plan-taskos"] = {
    command: "plan-taskos",
    args: ["mcp","--allow-write","--repo","C:\\Users\\bjo16\\AppData\\Local\\Temp\\taskos-obs-routes-h7cgJS"]
  }
```

Direktori temp tersebut bukan git repo. Akibatnya semua operasi `plan_*` / `swarm_*`
yang dijalankan lewat MCP menulis WorkGraph ke brain yang tidak terhubung ke
`mw-moonwitness`. CLI langsung (`plan-taskos --repo <root>`) tetap benar - jadi
yang rusak hanya jalur MCP.

### 2.2 Hook latency (F2 - CONFIRMED)

`C:\Users\bjo16\.claude\settings.json` mendaftarkan `orca-agent-hook.exe` **16 kali**
di Across 16 event hook. Setiap pemanggilan tool memicu 16 proses executable.
Target: 2 (PreToolUse + SessionStart) - event yang benar-benar butuh context injection.

Hook `rtk` (PreToolUse Bash) dipertahankan; ia memang memangkas output.

### 2.3 Baseline repo berantakan (F6 - CONFIRMED)

`git status` pada `mw-moonwitness` branch `feature/port-contract-reconciliation`:

- 20 file **modified** (`.github/workflows/ci.yml`, `.gitignore`, `contracts/generated/ts/...`, `packages/ai-routing/src/*`, 8 file `docs/*/INDEX.md`, ...)
- 200+ file **untracked**, termasuk `apps/web-avatar/**` (app baru ~40 file),
  `docs/roadmap/evidence/M6-DOCS-SYNC.md`, `.github/workflows/*` (10 workflow baru),
  `.githooks/pre-commit`
- `apps/web-avatar/.next/**` (384 file) adalah build artifact

Tidak ada yang tahu mana yang mau di-commit, mana yang cukup di-archive, mana yang
buang. Hook `.githooks/pre-commit` di repo juga mereferensikan script yang tidak ada
(`verify:fast`, `arch:check`).

### 2.4 Delivery tool terfragmentasi (F7/F8)

Tiga lapisan kontrol-plane yang belum disatukan:

| Tool                    | Port  | Status     | Peran                                                 |
| ----------------------- | ----- | ---------- | ----------------------------------------------------- |
| Magpie Router           | :3425 | UP         | LLM gateway + runner (`group/never-stuck`, 90+ model) |
| plan-taskos Observatory | :4550 | UP         | WorkGraph + mesh blackboard                           |
| Paperclip               | -     | NOT BOOTED | agent control plane (checkout, heartbeat, budget)     |

Paperclip source ada di `Z:\RZ\repository\ecosystem\A-L-L-A-H\paperclip` tapi
16 commit di belakang origin, dan `~/.paperclip` tidak ada.

### 2.5 Refuted findings (F3/F4 - TIDAK DITERIMA)

- **F3** "Magpie model free-throttled" - review independen membantah: throttle
  bersifat per-window, bukan fatal. Tidak ada tindakan mitigasi khusus.
- **F4** "Copilot quota habis" - SETENGAH SALAH: quota global memang ada batas,
  tapi `group/never-stuck` punya 90+ model. Dampak: routing harus punya fallback,
  bukan "matikan Copilot".

---

## 3. Decision drivers

1. **Correctness** - MCP harus menulis ke repo yang benar; tidak ada state yang hilang.
2. **Idempotensi** - restart Claude boleh diulang, tidak merusak state.
3. **Reversibilitas** - tiap aksi punya jalan kembali (backup file sebelum edit).
4. **Ownership** - working tree milik user; tidak boleh di-commit tanpa izin.
5. **Scope discipline** - jangan tambah dependency/tool baru yang belum perlu.

---

## 4. Opsi yang dipertimbangkan

### Opsi A - PROVEN / LOW-RISK: perbaiki config host, lalu backfill baseline

Edit `~/.claude.json` (1 baris), edit `~/.claude/settings.json` (hapus 14 blok hook),
lalu tulis satu dokumen evidence berisi klasifikasi baseline.

- **Nilai:** menutup 2 dari 4 temuan dengan perubahan paling kecil.
- **Risiko:** rendah, semua dapat dibalik (backup file sebelum edit).
- **Biaya:** ~30 menit kerja aktif.
- **Kekurangan:** Paperclip tetap mati; loop delivery belum jadi satu jalur.

### Opsi B - ANTI-MAINSTREAM: jadikan plan-taskos Observatory sebagai satu-satunya control plane, matikan Paperclip

Semua agent (Claude, Codex, Gemini, CLI) report ke `:4550`. Paperclip tidak dipakai
sama sekali; heartbeat/lease diambil dari WorkGraph lease manager.

- **Nilai:** satu brain, satu DAG, satu proof chain. Tidak ada state duplikat.
- **Risiko:** `plan-taskos` binary yang terpasang (v1.2.0) lebih tua dari source
  (`mw-taskos` v1.3.0) sehingga sebagian fitur lease/swarm mungkin belum ada di binary.
- **Kekurangan:** Paperclip sudah punya fitur budget/token yang belum ada di plan-taskos.

### Opsi C - NO-BUILD / MINIMAL: hanya B1 + B3, tanpa baseline triage, tanpa Paperclip

Perbaiki dua bug config yang jelas, hentikan di situ.

- **Nilai:** cepat, nol risiko pada repo.
- **Kekurangan:** baseline `mw-moonwitness` tetap berantakan; setiap sesi berikutnya
  akan encounters ambiguitas yang sama. Bukan solusi, hanya penundaan.

### Opsi D - Integrasi penuh: B1+B2+B3+B4 dengan Paperclip sebagai runner

Semua B1-B4, termasuk boot Paperclip dan integrasinya ke loop delivery.

- **Nilai:** hasil paling lengkap.
- **Risiko:** Paperclip belum boot, 16 commit tertinggal, integrasi lintas repo
  (paperclip bukan mw-moonwitness) - butuh sinkronisasi upstream dulu.

---

## 5. Keputusan

**REKOMENDASI: Opsi A sekarang (W1 ke W3), Opsi D bertahap (W4) setelah gate B2.**

Alasan: Opsi A menutup temuan dengan bukti dan effort paling kecil, dan
menghasilkan dokumen baseline yang dibutuhkan gate berikutnya. Opsi B lebih menarik
secara arsitektur tapi binary plan-taskos yang terpasang tertinggal dari source -
membuatnya control plane tunggal sekarang berarti menghapus fitur yang belum ada.
Opsi D ditunda ke W4 hanya setelah T10 mendefinisikan loop-nya.

Keputusan Paperclip (W4/T11) di-tier `human` - tidak dieksekusi otomatis.

**NO VALID ANTI-MAINSTREAM WINNER saat ini** untuk B1/B3 - konfigurasi Conventional
sudah menang karena kedua temuan adalah bug wiring, bukan pilihan arsitektur.
Opsi B tetap menang untuk B4 **jika** gap binary plan-taskos (v1.2.0 vs v1.3.0)
ditutup lebih dulu.

---

## 6. Verification gates

Setiap wave punya gate fail-closed. Wave berikutnya tidak mulai sebelum gate hijau.

| Gate          | Kondisi                               | Cara verifikasi                                                                         |
| ------------- | ------------------------------------- | --------------------------------------------------------------------------------------- |
| W1 ke W2      | MCP menulis ke root workspace         | `plan-taskos status --repo <root>` menampilkan plan `docs-sync-cloudflare`              |
| W2 ke W3      | Baseline terklasifikasi 3 bucket      | `docs/roadmap/evidence/M0.01.md` memuat bucket A/B/J + keputusan user untuk bucket B    |
| W3 ke W4      | Hook latency turun                    | `grep -c 'orca-agent-hook.exe' ~/.claude/settings.json` = 2, `rtk` hook utuh            |
| W4 (opsional) | Paperclip boot atau ditunda eksplisit | `ls -d ~/.paperclip` menghasilkan `EXISTS`, atau catatan penundaan tertulis di evidence |

### Perintah verifikasi per task

```
T01  node -e "const j=require(process.env.USERPROFILE+'/.claude.json');console.log(j.mcpServers['plan-taskos'].args.join(' '))"
T02  ToolSearch('+swarm) -> plan/swarm/mesh tool names muncul
T03  plan-taskos mesh who --repo <root>  -> exit 0
T04  cat docs/roadmap/evidence/M0.01.md | head -c 200
T05  cat docs/roadmap/evidence/M0.01.md | grep -c 'Bucket B'
T06  cat docs/roadmap/evidence/M0.01.md | grep -c 'Bucket J'
T07  grep -c 'orca-agent-hook.exe' C:/Users/bjo16/.claude/settings.json
T08  plan-taskos mesh who --repo <root>  -> exit 0
T10  cat docs/roadmap/evidence/M0.01.md | grep -c 'Delivery Loop'
T11  ls -d ~/.paperclip 2>/dev/null && echo EXISTS || echo NOT_BOOTED
```

---

## 7. Anti-goal / batasan keras

- Tidak ada `git push`, PR, merge, atau force-push tanpa instruksi eksplisit.
- Tidak ada `git add -A`, `git stash`, `git reset`, `git clean` pada working tree user.
- Tidak ada penghapusan file baseline user (bucket A/B/J - klasifikasi dulu).
- Tidak ada commit `.plan/.brain/`, `.leases.local.json`, atau binary hasil compile.
- Tidak ada boot Paperclip sebelum gate W2 hijau.
- Tidak ada perubahan pada kode produk `mw-moonwitness` dalam plan ini.

---

## 8. Residual risk setelah plan selesai

| Risiko                                             | Dampak                                         | Mitigasi                                                           |
| -------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------ |
| Working tree tetap dirty setelah B2                | Workspace kaku untuk agent berikutnya          | Bucket A dikommit (dengan izin), bucket J masuk `.gitignore`       |
| Binary plan-taskos v1.2.0 tertinggal source v1.3.0 | Fitur lease/swarm mungkin tidak tersedia       | Catat versi saat ini di evidence; update terpisah                  |
| Hook yang dihapus ternyata dibutuhkan              | SessionStart/PreToolUse mungkin kurang context | Simpan 14 blok hook di `~/.claude/settings.json.orphan-hooks.bak`  |
| `~/.claude.json` rusak saat diedit                 | MCP semua hilang                               | Backup ke `~/.claude.json.bak` sebelum edit, validasi JSON setelah |
| Paperclip tetap tertinggal 16 commit               | Integrasi W4 terhambat                         | T11 terminal bila upstream belum disinkronkan                      |
