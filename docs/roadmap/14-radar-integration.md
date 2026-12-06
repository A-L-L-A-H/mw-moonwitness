---
title: 'M13 — RADAR Network Analytics Integration'
description: 'Milestone untuk mengintegrasikan RADAR (MikroTik network analytics) ke dalam ekosistem MoonWitness sebagai telemetry collector dan network visibility layer. Radar membawa discovery DHCP/ARP/syslog, DNS classification, dan local analytics; MoonWitness menyediakan kontrak telemetry envelope, multi-tenant tenancy, dan pipeline enrichment.'
audience: 'developer'
status: 'active'
owner: 'roadmap'
lastVerified: '2026-12-06'
tags: ['roadmap', 'radar', 'network-analytics', 'telemetry', 'isp', 'integration']
generated: false
---

# M13 — RADAR Network Analytics Integration

Milestone M13 menambahkan **RADAR** (MikroTik-first network activity & usage analytics) sebagai komponen _network visibility_ di dalam platform MoonWitness ISP. RADAR menyediakan _passive discovery_ (DHCP, ARP, syslog, MikroTik accounting), DNS-based traffic classification, dan local SQLite state — MoonWitness menyediakan kontrak protobuf (`TelemetryEnvelope`), multi-tenant tenancy, enrichment pipeline (subscriber/NAS/ASN), dan query RPC.

**Sumber desain:** analisis komparatif kontrak RADAR (JSON ad-hoc) vs MoonWitness ISP telemetry (protobuf envelope + enrichment) — lihat `docs/architecture/ISP_INTEGRATION_BRAINSTORM.md`.

## Aturan eksekusi

1. Milestone ini **contract-first**: adapter telemetry harus menghasilkan valid `TelemetryEnvelope` sebelum runtime ditulis.
2. Setiap task atomik: satu file protobuf / satu adapter / satu conformance fixture.
3. Go toolchain & CI harus tersedia sebelum task implementasi adapter (lihat M13.02).
4. Secret/kredensial tidak boleh muncul di fixture; gunakan `SecretRef` / `CertificateRef`.
5. Generated code deterministik; `buf generate` output di-commit.

## Microtask

## M13.01 — RADAR integration manifest and milestone skeleton

- **Depends on:** M12.21 (contract generation CI), M12.23 (Go conformance runner skeleton).
- **Output:** `docs/roadmap/14-radar-integration.md`, `docs/roadmap/milestones/M13.json`, manifest entry, master roadmap section.
- **Acceptance:** roadmap validator mengenal M13 dan ≥12 task; tidak ada dependency cycle.

#### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

#### Verifikasi dan syarat selesai

- Jalankan `bun scripts/roadmap/validate-roadmap.mjs`.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

---

## M13.02 — Add Go toolchain and CI for radar adapter

- **Depends on:** M13.01.
- **Output:** `.github/workflows/radar-adapter.yml`, `go.work` (atau `go.mod` di `services/radar-adapter`), `buf.gen.yaml` extended untuk radar adapter package.
- **Acceptance:** `go build ./services/radar-adapter/...` lolos di CI; `buf lint` + `buf generate` hijau; `golangci-lint` configured.

#### Langkah pelaksanaan

1. Tambahkan Go 1.23+ ke CI matrix (ubuntu-latest + go:1.23).
2. Inisialisasi `services/radar-adapter/go.mod` module `github.com/A-L-L-A-H/mw-moonwitness/services/radar-adapter`.
3. Konfigurasi `buf.gen.yaml` generate Go ke `services/radar-adapter/internal/gen`.
4. Tambahkan `golangci-lint` config yang kompatibel dengan repo style.

#### Verifikasi dan syarat selesai

- Push ke branch `feature/radar-adapter-go-toolchain`; CI hijau.
- `buf lint` dan `buf generate` tanpa error.

---

## M13.03 — Define radar telemetry source type extension

- **Depends on:** M13.02.
- **Output:** `contracts/proto/moonwitness/isp/telemetry/v1/radar_extensions.proto`.
- **Acceptance:** `TelemetrySourceType` extended dengan `TELEMETRY_SOURCE_TYPE_RADAR_DISCOVERY`, `TELEMETRY_SOURCE_TYPE_RADAR_CLASSIFICATION`, `TELEMETRY_SOURCE_TYPE_RADAR_ACCOUNTING`; `RadarDiscoveryRecord`, `RadarClassificationRecord`, `RadarAccountingRecord` messages hadir; `buf lint` clean.

#### Langkah pelaksanaan

1. Tambahkan enum values ke `TelemetrySourceType` (lanjut dari M12 nilai 9).
2. Definisikan message `RadarDiscoveryRecord` (device DHCP/ARP/syslog fields).
3. Definisikan message `RadarClassificationRecord` (domain, category, matched_rule, confidence, source_version).
4. Definisikan message `RadarAccountingRecord` (traffic bytes, session, router_source).
5. Pastikan field numbering tidak bentrok dengan M12 payloads.

#### Verifikasi dan syarat selesai

- `buf lint` hijau; `buf breaking --against-input .git#main` tidak ada breaking change.

---

## M13.04 — Implement radar → TelemetryEnvelope adapter (discovery)

- **Depends on:** M13.03.
- **Output:** `services/radar-adapter/internal/adapter/discovery_adapter.go`, unit test `discovery_adapter_test.go`.
- **Acceptance:** Adapter mengonsumsi radar `model.Device` / `model.Observation` (signalType dhcp/arp/mikrotik-syslog) → menghasilkan `TelemetryEnvelope` dengan `payload = RadarDiscoveryRecord`, `source.type = RADAR_DISCOVERY`, enrichment kosong (diisi pipeline downstream).

#### Langkah pelaksanaan

1. Mapping radar `Device` → `RadarDiscoveryRecord` (ip, mac, hostname, interface, router_source, last_seen).
2. Mapping radar `Observation` (signalType dhcp/arp/mikrotik-syslog) → `RadarDiscoveryRecord`.
3. Set `TelemetrySource.source_id = "radar-<node>"`, `source_ref` ke collector resource.
4. `observed_at` dari radar timestamp; `received_at` = now; `emitted_at` = now.
5. Unit test: 3 positive cases (dhcp, arp, syslog), 1 negative (unknown signalType → error).

#### Verifikasi dan syarat selesai

- `go test ./services/radar-adapter/... -run TestDiscoveryAdapter` pass.
- Conformance runner (M12.23) memvalidasi fixture `contracts/conformance/telemetry/radar_discovery.json`.

---

## M13.05 — Implement radar → TelemetryEnvelope adapter (classification)

- **Depends on:** M13.03.
- **Output:** `services/radar-adapter/internal/adapter/classification_adapter.go`, unit test.
- **Acceptance:** Adapter mengonsumsi radar `model.ClassificationResult` → `TelemetryEnvelope` dengan `payload = RadarClassificationRecord`, `source.type = RADAR_CLASSIFICATION`, enrichment subscriber/NAS dari lookup.

#### Langkah pelaksanaan

1. Mapping `ClassificationResult` fields: domain, normalized, category, matched_rule, confidence, source, source_version, expires_at.
2. `TelemetrySource.labels["radar_source"] = result.Source`; `labels["radar_version"] = result.SourceVersion`.
3. Enrichment: `subscriber_id` dari device lookup; `nas_id` dari router_source.
4. Unit test: builtin rule match, configured rule override, expired source withheld.

#### Verifikasi dan syarat selesai

- `go test ./services/radar-adapter/... -run TestClassificationAdapter` pass.
- Fixture `contracts/conformance/telemetry/radar_classification.json` valid.

---

## M13.06 — Implement radar → TelemetryEnvelope adapter (accounting)

- **Depends on:** M13.03.
- **Output:** `services/radar-adapter/internal/adapter/accounting_adapter.go`, unit test.
- **Acceptance:** Adapter mengonsumsi radar traffic aggregates (per-device rx/tx bytes, query_count, top_category) → `TelemetryEnvelope` dengan `payload = RadarAccountingRecord`, `source.type = RADAR_ACCOUNTING`.

#### Langkah pelaksanaan

1. Aggregasi periodic (per 5 menit) dari radar `Device` state changes → accounting record.
2. Fields: `device_id`, `router_source`, `rx_bytes`, `tx_bytes`, `query_count`, `top_category`, `session_id` (synthetic dari device+window).
3. Enrichment: `subscriber_id` via device→subscriber mapping; `app_name` dari top_category.
4. Unit test: aggregation window boundary, multi-device, zero-traffic device.

#### Verifikasi dan syarat selesai

- `go test ./services/radar-adapter/... -run TestAccountingAdapter` pass.
- Fixture `contracts/conformance/telemetry/radar_accounting.json` valid.

---

## M13.07 — Create radar adapter conformance fixtures

- **Depends on:** M13.04, M13.05, M13.06.
- **Output:** `contracts/conformance/telemetry/radar_discovery.json`, `radar_classification.json`, `radar_accounting.json` + schema.
- **Acceptance:** Fixtures lolos `packages/cloud-contract` conformance runner (M12.22) dan Go runner (M12.23).

#### Langkah pelaksanaan

1. Buat schema `contracts/conformance/schemas/radar-discovery-fixture.schema.json` (JSON Schema draft-07).
2. Happy-path fixture per adapter: minimal 3 record setiap.
3. Negative fixture: malformed input, expired source, missing enrichment.
4. Update `packages/cloud-contract` test suite include radar fixtures.

#### Verifikasi dan syarat selesai

- `bun test packages/cloud-contract -run radar` pass.
- `go test ./services/radar-adapter/... -run Conformance` pass.

---

## M13.08 — Radar adapter as telemetry collector service

- **Depends on:** M13.07.
- **Output:** `services/radar-adapter/cmd/collector/main.go`, `docker-compose.radar.yml`, `services/radar-adapter/Dockerfile`.
- **Acceptance:** Collector startup → register ke control plane (M12 ACS/Telemetry) → emit `TelemetryEnvelope` ke pipeline (Kafka/NATS/gRPC stub) → health endpoint `/livez` `/readyz` hijau.

#### Langkah pelaksanaan

1. `main.go` load config (env: `RADAR_ADAPTER_ADDR`, `TELEMETRY_SINK_ADDR`, `COLLECTOR_ID`, `TENANT_ID`).
2. Start HTTP server: `/livez`, `/readyz`, `/metrics` (Prometheus).
3. Background goroutine: poll radar SQLite / HTTP API → adapter → sink.
4. Graceful shutdown: drain in-flight, cancel context.
5. Dockerfile multi-stage (build + distroless).
6. `docker-compose.radar.yml` untuk local dev (radar + adapter + mock sink).

#### Verifikasi dan syarat selesai

- `docker compose -f docker-compose.radar.yml up --build` → collector ready, emit sample envelope.
- `curl localhost:8080/livez` → 200.

---

## M13.09 — Radar desktop as MoonWitness client app (optional)

- **Depends on:** M13.08.
- **Output:** `apps/radar-desktop/` (update existing), build script `build:radar-desktop`.
- **Acceptance:** `radar-desktop` build Windows `.exe` dengan embedded radar adapter; auto-discover local MikroTik → emit ke MoonWitness telemetry.

#### Langkah pelaksanaan

1. Update `apps/radar-desktop/main.go` pakai adapter library (`services/radar-adapter/internal/adapter`).
2. Config via env: `MW_TELEMETRY_URL`, `MW_TENANT_ID`.
3. Build script `bun run build:radar-desktop` (Go + Wails/webview2).
4. Evidence: screenshot desktop app connected ke local radar + telemetry sink.

#### Verifikasi dan syarat selesai

- Build Windows `.exe` berhasil di CI (windows-latest runner).
- Manual test: app launch → radar daemon start → telemetry envelope received.

---

## M13.10 — Radar UI as MoonWitness Board addon (optional)

- **Depends on:** M9.01 (addon framework), M13.08.
- **Output:** `packages/radar-addon/` (Board addon), manifest, UI components.
- **Acceptance:** Board addon terinstall → tab "Network Analytics" tampil device list, classification, traffic charts dari telemetry query RPC (M12.17).

#### Langkah pelaksanaan

1. Addon manifest `packages/radar-addon/addon.json` (name, version, permissions: `telemetry:read`).
2. Components: `DeviceList`, `ClassificationChart`, `TrafficTimeline` pakai `@moonwitness/ui`.
3. Query ke `TelemetryQuery` RPC (M12.17) dengan filter `source.type=RADAR_*`.
4. Register di Board via addon registry.

#### Verifikasi dan syarat selesai

- `bun run board:addon:install radar` → tab muncul, data load.
- `bun run board:ui:check` pass.

---

## M13.11 — Documentation: radar integration guide

- **Depends on:** M13.08.
- **Output:** `docs/guide/how-to/radar-integration.md`, `docs/operations/radar-collector.md`.
- **Acceptance:** Guide lengkap: deploy collector, config radar source, verify envelope, query via Board. Operations runbook: start/stop, log location, common issues, upgrade.

#### Langkah pelaksanaan

1. `docs/guide/how-to/radar-integration.md`: tutorial end-to-end (docker compose → MikroTik config → verify).
2. `docs/operations/radar-collector.md`: runbook ops (config, health, scaling, troubleshooting).
3. Link dari `docs/README.md` dan `docs/operations/README.md`.

#### Verifikasi dan syarat selesai

- `bun run docs:links` hijau.
- `bun run docs:gate` hijau.

---

## M13.12 — Master checklist update and evidence reconciliation

- **Depends on:** M13.11.
- **Output:** `ROADMAP.md` updated (M13 section), all evidence files completed.
- **Acceptance:** `bun scripts/roadmap/validate-roadmap.mjs` pass; semua M13 task status `complete` di `tasks.json`; evidence di `docs/roadmap/evidence/M13.XX.md` terisi.

#### Langkah pelaksanaan

1. Tambahkan M13 ke `ROADMAP.md` checklist.
2. Update `docs/roadmap/tasks.json` register M13 tasks.
3. Isi evidence template per task.
4. Final validator run.

#### Verifikasi dan syarat selesai

- Validator hijau; checklist mencerminkan real status.

---

## Definisi selesai (Definition of Done)

Sama dengan prinsip non-negotiable roadmap:

1. Perubahan di-commit dan di-push ke `dev`.
2. CI hijau pada exact SHA (termasuk Go CI baru).
3. Bukti tercatat di `docs/roadmap/evidence/M13.XX.md`.
4. GitHub issue terkait tertutup (bila ada).
5. Adapter telemetry lolos conformance runner (TS + Go).
6. Documentation publik dan ops runbook tersedia.

---

## Risiko & mitigasi

| Risiko                                                 | Dampak | Mitigasi                                                                                      |
| ------------------------------------------------------ | ------ | --------------------------------------------------------------------------------------------- |
| Go toolchain menambah kompleksitas CI                  | Sedang | Isolate di workflow terpisah `radar-adapter.yml`; cache Go modules.                           |
| Schema telemetry evolusi breaking                      | Tinggi | `buf breaking` wajib di CI; versioning `v1` stabil, `v2` hanya major.                         |
| Radar SQLite coupling                                  | Sedang | Adapter baca via HTTP API radar (`/api/v1/devices`, `/api/v1/overview`), bukan direct SQLite. |
| Radar-desktop Windows-only build                       | Rendah | CI windows-latest hanya untuk build desktop; collector CI linux-only.                         |
| Resource contention (radar + moonwitness di satu host) | Sedang | Port contract (M13.01) alokasi port dedicated: radar 8787, adapter 8790, telemetry sink 8791. |

---

## Estimasi effort

| Task                 | Effort (orang-hari) | Prioritas     |
| -------------------- | ------------------- | ------------- |
| M13.01               | 0.5                 | P0            |
| M13.02               | 2                   | P0            |
| M13.03               | 1                   | P0            |
| M13.04               | 2                   | P0            |
| M13.05               | 2                   | P0            |
| M13.06               | 1.5                 | P0            |
| M13.07               | 1                   | P0            |
| M13.08               | 3                   | P0            |
| M13.09               | 2                   | P1 (optional) |
| M13.10               | 3                   | P1 (optional) |
| M13.11               | 1                   | P0            |
| M13.12               | 0.5                 | P0            |
| **Total core**       | **~15**             |               |
| **Total + optional** | **~20**             |               |

Core (M13.01–M13.08, M13.11–M13.12) ≈ 15 orang-hari. Optional desktop/UI addon ≈ 5 orang-hari tambahan.
