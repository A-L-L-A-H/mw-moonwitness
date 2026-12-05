---
title: 'M12 — ISP infrastructure card'
description: 'Microtask index untuk cloud-agent polyglot, RADIUS/AAA, ACS/TR-069 dan telemetry. Kontrak protobuf menjadi source of truth; detail arsitektur ada di docs/architecture/ISP_INTEGRATION_BRAINSTORM.md.'
audience: 'developer'
status: 'active'
owner: 'roadmap'
lastVerified: '2026-12-05'
tags: ['roadmap', 'isp', 'contract', 'radius', 'acs', 'telemetry']
generated: false
---

# M12 — ISP Infrastructure Contract & Swarm Execution

Milestone M12 membuka jalur baru di luar M-series/K-series untuk membangun fondasi **cloud-agent polyglot** yang kelak melayani:

- mini-Coolify / workload orchestration,
- RADIUS/AAA services (FreeRADIUS-compatible, RadSec, EAP, CoA, accounting),
- ACS/TR-069 device management (CWMP),
- unified telemetry (NetFlow/IPFIX/sFlow, RADIUS accounting, CWMP events, syslog, SNMP).

Sumber desain: [ISP_INTEGRATION_BRAINSTORM.md](../architecture/ISP_INTEGRATION_BRAINSTORM.md).

## Aturan eksekusi

1. Milestone ini **contract-first**. Jangan mengubah runtime, ORM, atau UI sebelum kontrak dan conformance fixture tervalidasi.
2. Setiap task harus bisa dikerjakan agen kecil: satu file atau satu kelompok file yang sangat sempit.
3. Agent tidak boleh menulis secret, kredensial nyata, atau data pelanggan ke fixture.
4. Semua pesan yang lewat boundary wajib membawa identitas, tenant, `Revision`, `FencingToken`, dan `CommandId` bila relevan.
5. Secret dan private key hanya boleh muncul sebagai referensi, bukan nilai.
6. Generated code dapat dibuat oleh CI, tetapi perubahan generated yang dikirim harus deterministik.
7. Task selesai hanya jika validator kontrak dan conformance runner minimal lolos.

## Microtask

## M12.01 — ISP contract manifest and milestone skeleton

- **Depends on:** none.
- **Output:** `docs/roadmap/13-isp-infrastructure.md`, `docs/roadmap/milestones/M12.json`, manifest entry, master roadmap section.
- **Acceptance:** roadmap validator mengenal M12 dan 24 task; tidak ada dependency cycle.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.02 — Create protobuf directory and Buf workspace files

- **Depends on:** M12.01.
- **Output:** `contracts/buf.yaml`, `contracts/buf.gen.yaml`, `contracts/buf.lock`, `contracts/package.json`.
- **Acceptance:** `buf lint` berjalan tanpa error; generator Go/TS/Python terkonfigurasi.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.03 — Define base identity and revision contract

- **Depends on:** M12.02.
- **Output:** `contracts/proto/moonwitness/base/v1/base.proto`.
- **Acceptance:** memuat `NodeIdentity`, `TenantContext`, `Revision`, `FencingToken`, `CommandId`, `ResourceRef`, `SecretRef`, `CertificateRef`, `HealthStatus`, `HealthCheck`, `ResourceLimits`, `EventEnvelope`; tidak ada field secret value.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.04 — Define cloud service contract extension

- **Depends on:** M12.03.
- **Output:** `contracts/proto/moonwitness/cloud/v1/isp_extensions.proto`.
- **Acceptance:** `ServiceSpec` dan `ObservedState` punya extension points untuk RADIUS, ACS, dan collector; nomor field baru tidak bertabrakan dengan field lama.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.05 — Define RADIUS protocol enum contract

- **Depends on:** M12.03.
- **Output:** `contracts/proto/moonwitness/isp/radius/v1/radius.proto` bagian enum dan packet.
- **Acceptance:** `RadiusCode`, `RadiusAttributeType`, `RadiusAttribute`, `RadiusPacket` hadir; kode CoA/Disconnect/EAP tercakup.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.06 — Define RADIUS desired-state contract

- **Depends on:** M12.05.
- **Output:** `RADIUSServerSpec`, `TransportConfig`, `AuthMethod`, `RADIUSClientRef`, `AccountingConfig`, `HAConfig`, `RealmSpec`, `AuthorizationRule`.
- **Acceptance:** tidak ada shared secret plaintext; secret hanya `SecretRef`; EAP/RadSec didukung.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.07 — Define RADIUS observed-state contract

- **Depends on:** M12.06.
- **Output:** `RADIUSServerStatus`, `ServerStatistics`, `ActiveSession`, `PeerStatus`.
- **Acceptance:** status memuat applied revision, health, stats, dan session ringkas; field PII tidak wajib.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.08 — Define RADIUS control service

- **Depends on:** M12.07.
- **Output:** `moonwitness.isp.radius.v1.RADIUSControl`.
- **Acceptance:** RPC handshake, watch desired, report observed, packet stream, CoA, disconnect, client register/unregister hadir; semua command memakai `CommandId`.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.09 — Define CWMP envelope contract

- **Depends on:** M12.03.
- **Output:** `contracts/proto/moonwitness/isp/acs/v1/cwmp.proto` bagian envelope.
- **Acceptance:** `CWMPMethod`, `ParameterValue`, `CWMPEnvelope`, `CWMPFault` hadir; request/response memakai `oneof`.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.10 — Define CWMP inform and parameter messages

- **Depends on:** M12.09.
- **Output:** seluruh message method CWMP: Inform, parameter get/set, object, reboot, transfer, DU, factory reset, connection request.
- **Acceptance:** method utama TR-069 Amendment 6 terwakili; password/download credential memakai `SecretRef`.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.11 — Define ACS desired-state contract

- **Depends on:** M12.10.
- **Output:** `ACSServerSpec`, provisioning profiles, firmware rules, inform config, data model config, HA config.
- **Acceptance:** firmware URL/checksum/strategy dan provisioning profile dapat direpresentasikan tanpa inline secret.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.12 — Define ACS observed-state contract

- **Depends on:** M12.11.
- **Output:** `ACSServerStatus`, `DeviceSummary`, `FirmwareStatus`, statistics.
- **Acceptance:** status devices, firmware rollout, health, dan revision hadir.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.13 — Define ACS control service

- **Depends on:** M12.12.
- **Output:** `moonwitness.isp.acs.v1.ACSControl`.
- **Acceptance:** RPC device management, firmware stage/promote/rollback, event streaming hadir.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.14 — Define telemetry envelope contract

- **Depends on:** M12.03.
- **Output:** `contracts/proto/moonwitness/isp/telemetry/v1/telemetry.proto` bagian envelope.
- **Acceptance:** `TelemetrySource`, `TelemetryEnvelope`, `Enrichment`, `ProcessingMeta` hadir; semua payload memakai `oneof`.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.15 — Define flow and protocol telemetry payloads

- **Depends on:** M12.14.
- **Output:** FlowRecord, RadiusAccountingRecord, CWMPEventRecord, Syslog, SNMP, DNS, DHCP, HTTP proxy, firewall.
- **Acceptance:** sumber telemetry utama ISP terwakili; tidak ada payload bebas tanpa struktur.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.16 — Define telemetry collector desired-state contract

- **Depends on:** M12.15.
- **Output:** `CollectorSpec`, listener, pipeline stages, sink, retry, observability config.
- **Acceptance:** sampling, enrichment, filter, aggregation, anomaly, dan sink dapat dikonfigurasi.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.17 — Define telemetry query service

- **Depends on:** M12.16.
- **Output:** `moonwitness.isp.telemetry.v1.TelemetryQuery`.
- **Acceptance:** search flows, top talkers, subscriber usage, anomalies, streaming, export hadir.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.18 — Create RADIUS conformance fixture schema and happy path

- **Depends on:** M12.08.
- **Output:** `contracts/conformance/radius/access_accept.json` + schema.
- **Acceptance:** fixture dapat divalidasi; tidak mengandung secret produksi; expected response dan redaction rules jelas.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.19 — Create ACS conformance fixture schema and bootstrap inform

- **Depends on:** M12.13.
- **Output:** `contracts/conformance/acs/bootstrap_inform.json` + schema.
- **Acceptance:** fixture bootstrap menghasilkan provisioning RPC; parameter PII disintesis.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.20 — Create telemetry conformance fixture schema and enrichment

- **Depends on:** M12.17.
- **Output:** `contracts/conformance/telemetry/flow_enrichment.json` + schema.
- **Acceptance:** flow dari IP subscriber terenrich ke subscriber/NAS/ASN/app tanpa data nyata.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.21 — Add contract generation CI validation

- **Depends on:** M12.17.
- **Output:** root script `contract:check` dan workflow check (jika diizinkan gate).
- **Acceptance:** menjalankan buf lint, buf breaking, buf generate, JSON schema validation, dan clean diff check.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.22 — Add TS conformance runner

- **Depends on:** M12.18, M12.19, M12.20.
- **Output:** `packages/cloud-contract` test runner.
- **Acceptance:** semua fixture M12 terbaca dan divalidasi di TypeScript.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.23 — Add Go conformance runner skeleton

- **Depends on:** M12.18, M12.19, M12.20.
- **Output:** `services/cloud-agent` Go test skeleton.
- **Acceptance:** semua fixture M12 terbaca dan divalidasi di Go; runner tidak butuh jaringan.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.

## M12.24 — Create universal swarm execution packet

- **Depends on:** M12.01.
- **Output:** `docs/roadmap/ISP_SWARM_PACKETS.md`.
- **Acceptance:** setiap microtask memiliki prompt pendek, owner file, dependency, command verifikasi, dan definition of done untuk agent murah.

### Langkah pelaksanaan

1. Tulis paket eksekusi ringkas untuk setiap task M12.01 sampai M12.23.
2. Sertakan owner file yang disjoint, dependency, command verifikasi, dan definition of done.

### Verifikasi dan syarat selesai

- Setiap microtask memiliki paket yang dapat disalin ke agent murah.
- Tidak ada instruksi yang mengizinkan secret plaintext atau perubahan file di luar owner.

## Definition of done milestone

M12 selesai jika:

1. ROADMAP, manifest, milestone file, dan validator sinkron.
2. Semua `.proto` lolos lint dan breaking check.
3. Generated TS/Go deterministik.
4. Tiga conformance fixture lolos di TS dan Go.
5. Tidak ada secret, kredensial nyata, atau PII pelanggan di fixture.
6. Evidence sudah ditulis untuk tiap task yang ditutup.

### Langkah pelaksanaan

1. Implementasikan sesuai output dan acceptance yang tercantum di atas.

### Verifikasi dan syarat selesai

- Jalankan validator roadmap dan conformance runner yang relevan.
- Pastikan output file terdaftar dan tidak ada secret plaintext di fixture.
