---
title: 'M12 — Universal Swarm Execution Packets'
description: 'Copy-paste execution packets for small autonomous agents working on M12 contract-first ISP infrastructure tasks.'
audience: 'developer'
status: 'active'
owner: 'roadmap'
lastVerified: '2026-12-05'
tags: ['roadmap', 'isp', 'swarm', 'contract']
generated: false
---

# M12 — Universal Swarm Execution Packets

This file is the execution surface for cheap autonomous agents. Each packet is intentionally narrow: one task ID, disjoint owner files, explicit dependencies, exact verification commands, and a definition of done.

## Shared rules

1. **Preflight before editing:** run `git status --short` and `git branch --show-current`; confirm the branch is `dev`. Record the starting status and `git rev-parse HEAD`. Inspect every listed owner file and its diff before changing it. Existing dirty files belong to the user: preserve their contents, do not reset, stash, clean, checkout, or overwrite them. If a listed owner file is already dirty or an intended edit overlaps existing work, stop and report the conflict before editing that file.
2. Work only on `dev`; never create or switch branches. Do not touch files outside the packet's **Owner files**. Keep each task's ownership disjoint; its evidence file is the only per-task shared reporting surface.
3. Do not add secrets, private keys, customer PII, or production identifiers to source or fixtures. Use `SecretRef` / `CertificateRef`.
4. In `.proto` files, every field line ends with `;`. The architecture brainstorm contains draft snippets with some `.` terminators; those are illustrative, not valid source.
5. Generated code from a task must be deterministic. Do not hand-edit generated output unless the task says so.
6. For each task, update the matching roadmap evidence file only when you can record actual commands, exit codes, and a source SHA. Never claim hosted CI success from local runs.
7. **Atomic handoff:** stage only that task's listed owner files, inspect `git diff --cached`, and create one commit per task. Do not combine tasks in a commit. Push only the task commit to `dev` when the task's normal workflow authorizes pushing; use a fast-forward push and never force-push. `main` receives changes only through the repository's `dev` → `main` promotion gate. Do not create releases, publish artifacts, or deploy; those actions require explicit authorization from a release batch/promotion gate.
8. Finish with the handoff format at the end of this document.

## Wave 0 — Roadmap and workspace bootstrap

### M12.01 — ISP contract manifest and milestone skeleton

- Depends on: none.
- Owner files: `docs/roadmap/13-isp-infrastructure.md`, `docs/roadmap/milestones/M12.json`, `docs/roadmap/tasks.json`, `ROADMAP.md`, `docs/roadmap/evidence/M12.01.md`.
- Prompt: Establish and verify the M12 contract task manifest and milestone skeleton across the listed roadmap files. Keep this bootstrap task's ownership limited to those files; do not edit contract source or another task's evidence. Preserve all pre-existing workspace changes using the shared preflight rules.
- Verify: `bun run automation:check:roadmap`; `bun run test:roadmap`.
- Definition of done: Both commands exit 0; M12.01–M12.24 are synchronized in the roadmap sources and every checked task has its required evidence.

### M12.02 — Create protobuf directory and Buf workspace files

- Depends on: M12.01.
- Owner files: `contracts/buf.yaml`, `contracts/buf.gen.yaml`, `contracts/buf.lock`, `contracts/package.json`, `docs/roadmap/evidence/M12.02.md`.
- Prompt: Create the Buf workspace with proto3 lint rules and deterministic Go, TypeScript ConnectRPC, and Python generators. Keep generated output outside source proto directories.
- Verify: `bunx buf lint contracts`; `bun run contract:check` when M12.21 adds it; `bun run automation:check:roadmap`.
- Definition of done: Buf lint passes; generator config is explicit and reproducible; no generated artifacts are committed by this task.

## Wave 1 — Base and cloud contracts

### M12.03 — Define base identity and revision contract

- Depends on: M12.02.
- Owner files: `contracts/proto/moonwitness/base/v1/base.proto`, `docs/roadmap/evidence/M12.03.md`.
- Prompt: Define `moonwitness.base.v1` with `NodeIdentity`, `TenantContext`, `Revision`, `FencingToken`, `CommandId`, `ResourceRef`, `SecretRef`, `CertificateRef`, `HealthStatus`, `HealthCheck`, `ResourceLimits`, and `EventEnvelope`. Secrets are references only.
- Verify: `bunx buf lint contracts`; search the file for `secret_value`, `private_key`, or `password` and justify any match.
- Definition of done: All required messages exist; no secret values or private keys are represented in the wire contract.

### M12.04 — Define cloud service contract extension

- Depends on: M12.03.
- Owner files: `contracts/proto/moonwitness/cloud/v1/isp_extensions.proto`, `docs/roadmap/evidence/M12.04.md`.
- Prompt: Add extension points to `ServiceSpec` and `ObservedState` for RADIUS, ACS, and telemetry collector configuration without renumbering existing fields.
- Verify: `bunx buf lint contracts`; inspect field numbers for collisions.
- Definition of done: Extension fields are additive and compatible; all required ISP service extensions are representable.

## Wave 2 — RADIUS contracts

### M12.05 — Define RADIUS protocol enum contract

- Depends on: M12.03.
- Owner files: `contracts/proto/moonwitness/isp/radius/v1/protocol.proto`, `docs/roadmap/evidence/M12.05.md`.
- Prompt: Define proto3 enums and messages for `RadiusCode`, `RadiusAttributeType`, `RadiusAttribute`, and `RadiusPacket`, covering Access, Accounting, CoA, Disconnect, EAP, and RadSec concerns.
- Verify: `bunx buf lint contracts`.
- Definition of done: All identifiers exist; enum values are explicit; no raw shared secret field is present.

### M12.06 — Define RADIUS desired-state contract

- Depends on: M12.05.
- Owner files: `contracts/proto/moonwitness/isp/radius/v1/desired.proto`, `docs/roadmap/evidence/M12.06.md`.
- Prompt: Define `RADIUSServerSpec` with clients, realms, policies, accounting, EAP/RadSec configuration, HA peers, and observability. Reference secrets through `SecretRef`.
- Verify: `bunx buf lint contracts`; grep for `secret_value` or `shared_secret` and confirm no plaintext value field.
- Definition of done: Desired state is complete enough for a Go agent to reconcile a RADIUS server without database access.

### M12.07 — Define RADIUS observed-state contract

- Depends on: M12.06.
- Owner files: `contracts/proto/moonwitness/isp/radius/v1/observed.proto`, `docs/roadmap/evidence/M12.07.md`.
- Prompt: Define `RADIUSServerStatus`, `ServerStatistics`, `ActiveSession`, and `PeerStatus` with applied revision, health, compact session data, and counters. Avoid mandatory PII.
- Verify: `bunx buf lint contracts`.
- Definition of done: Observed state can report health and reconciliation status without exposing customer identity by default.

### M12.08 — Define RADIUS control service

- Depends on: M12.07.
- Owner files: `contracts/proto/moonwitness/isp/radius/v1/control.proto`, `docs/roadmap/evidence/M12.08.md`.
- Prompt: Define `RADIUSControl` RPCs for handshake, desired-state watch, observed-state reporting, packet streaming, CoA, disconnect, and client registration. Every command carries `CommandId` and identity context.
- Verify: `bunx buf lint contracts`.
- Definition of done: The service is ConnectRPC-compatible and every mutating RPC is idempotency-keyed.

## Wave 3 — ACS / TR-069 contracts

### M12.09 — Define CWMP envelope contract

- Depends on: M12.03.
- Owner files: `contracts/proto/moonwitness/isp/acs/v1/cwmp.proto`, `docs/roadmap/evidence/M12.09.md`.
- Prompt: Define `CWMPMethod`, `ParameterValue`, `CWMPEnvelope`, and `CWMPFault` using proto3 `oneof` for request/response payloads.
- Verify: `bunx buf lint contracts`.
- Definition of done: Envelope can represent TR-069 Amendment 6 methods and faults without inline credentials.

### M12.10 — Define CWMP inform and parameter messages

- Depends on: M12.09.
- Owner files: `contracts/proto/moonwitness/isp/acs/v1/messages.proto`, `docs/roadmap/evidence/M12.10.md`.
- Prompt: Define Inform, Get/SetParameterValues, Add/DeleteObject, Reboot, Download, Upload, and DU-related messages. Credentials use `SecretRef`.
- Verify: `bunx buf lint contracts`; grep for `password` and confirm each use is a reference.
- Definition of done: Main CWMP operations are represented with structured parameter values.

### M12.11 — Define ACS desired-state contract

- Depends on: M12.10.
- Owner files: `contracts/proto/moonwitness/isp/acs/v1/desired.proto`, `docs/roadmap/evidence/M12.11.md`.
- Prompt: Define `ACSServerSpec`, provisioning profiles, firmware rules, inform handling, and HA configuration. Firmware operations require URL, checksum, and strategy without inline secrets.
- Verify: `bunx buf lint contracts`.
- Definition of done: A Go agent can reconcile ACS server and firmware rollout state from this contract.

### M12.12 — Define ACS observed-state contract

- Depends on: M12.11.
- Owner files: `contracts/proto/moonwitness/isp/acs/v1/observed.proto`, `docs/roadmap/evidence/M12.12.md`.
- Prompt: Define `ACSServerStatus`, `DeviceSummary`, `FirmwareStatus`, and statistics with applied revision and health.
- Verify: `bunx buf lint contracts`.
- Definition of done: Observed state reports device and rollout health without mandatory PII.

### M12.13 — Define ACS control service

- Depends on: M12.12.
- Owner files: `contracts/proto/moonwitness/isp/acs/v1/control.proto`, `docs/roadmap/evidence/M12.13.md`.
- Prompt: Define `ACSControl` RPCs for device management, firmware stage/promote/rollback, and event streaming. Mutating RPCs carry `CommandId` and fencing metadata.
- Verify: `bunx buf lint contracts`.
- Definition of done: Service is ConnectRPC-compatible and supports the full control loop.

## Wave 4 — Telemetry contracts

### M12.14 — Define telemetry envelope contract

- Depends on: M12.03.
- Owner files: `contracts/proto/moonwitness/isp/telemetry/v1/envelope.proto`, `docs/roadmap/evidence/M12.14.md`.
- Prompt: Define `TelemetrySource`, `TelemetryEnvelope`, `Enrichment`, and `ProcessingMeta` with `oneof` payloads.
- Verify: `bunx buf lint contracts`.
- Definition of done: Envelope supports all ISP telemetry sources without unstructured payloads.

### M12.15 — Define flow and protocol telemetry payloads

- Depends on: M12.14.
- Owner files: `contracts/proto/moonwitness/isp/telemetry/v1/payloads.proto`, `docs/roadmap/evidence/M12.15.md`.
- Prompt: Define `FlowRecord`, `RadiusAccountingRecord`, `CWMPEventRecord`, `SyslogRecord`, SNMP, DNS, DHCP, HTTP proxy, and firewall records.
- Verify: `bunx buf lint contracts`.
- Definition of done: Every ISP telemetry source has a typed payload; no arbitrary bytes-only payload.

### M12.16 — Define telemetry collector desired-state contract

- Depends on: M12.15.
- Owner files: `contracts/proto/moonwitness/isp/telemetry/v1/desired.proto`, `docs/roadmap/evidence/M12.16.md`.
- Prompt: Define `CollectorSpec`, listeners, pipeline stages, sinks, retry, observability, sampling, enrichment, filters, aggregation, and anomaly configuration.
- Verify: `bunx buf lint contracts`.
- Definition of done: Collector desired state is sufficient for a Go data-plane agent to reconcile.

### M12.17 — Define telemetry query service

- Depends on: M12.16.
- Owner files: `contracts/proto/moonwitness/isp/telemetry/v1/query.proto`, `docs/roadmap/evidence/M12.17.md`.
- Prompt: Define `TelemetryQuery` RPCs for flow search, top talkers, subscriber usage, anomalies, streaming, and export.
- Verify: `bunx buf lint contracts`.
- Definition of done: Query service is ConnectRPC-compatible and uses typed requests/responses.

## Wave 5 — Conformance fixtures

### M12.18 — Create RADIUS conformance fixture schema and happy path

- Depends on: M12.08.
- Owner files: `contracts/conformance/radius/access_accept.json`, `contracts/conformance/radius/access_accept.schema.json`, `docs/roadmap/evidence/M12.18.md`.
- Prompt: Create a synthetic Access-Accept fixture and JSON schema. Include expected response and redaction rules; no real secrets or customer data.
- Verify: `bun run contract:check` (after M12.21 is complete); inspect the fixture/schema diff for secret values and ensure only documentation-only/synthetic identities are used.
- Definition of done: The repository contract check validates the fixture and schema, and the synthetic fixture demonstrates the happy path without real secrets or customer data.

### M12.19 — Create ACS conformance fixture schema and bootstrap inform

- Depends on: M12.13.
- Owner files: `contracts/conformance/acs/bootstrap_inform.json`, `contracts/conformance/acs/bootstrap_inform.schema.json`, `docs/roadmap/evidence/M12.19.md`.
- Prompt: Create a synthetic CWMP bootstrap Inform fixture and schema that produces provisioning RPCs. Synthesize PII fields.
- Verify: `bun run contract:check` (after M12.21 is complete); inspect the fixture/schema diff for credentials and real device/customer identifiers.
- Definition of done: The repository contract check validates the fixture and schema, and the synthetic fixture shows ACS bootstrap behavior without real credentials or customer data.

### M12.20 — Create telemetry conformance fixture schema and enrichment

- Depends on: M12.17.
- Owner files: `contracts/conformance/telemetry/flow_enrichment.json`, `contracts/conformance/telemetry/flow_enrichment.schema.json`, `docs/roadmap/evidence/M12.20.md`.
- Prompt: Create a synthetic flow fixture where a subscriber IP is enriched with subscriber, NAS, ASN, and application metadata. Use documentation-only IP ranges.
- Verify: `bun run contract:check` (after M12.21 is complete); confirm fixture addresses use documentation-only IP ranges and identities are synthetic.
- Definition of done: The repository contract check validates the fixture and schema, and the synthetic fixture demonstrates enrichment without production IPs or customer identity.

## Wave 6 — CI and cross-language runners

### M12.21 — Add contract generation CI validation

- Depends on: M12.17.
- Owner files: `package.json`, `scripts/contract/check.mjs`, `.github/workflows/contract-check.yml`, `docs/roadmap/evidence/M12.21.md`.
- Prompt: Add a root `contract:check` script that runs `buf lint`, `buf breaking`, `buf generate`, JSON schema validation, and a clean diff check. Add a workflow only if allowed by repository governance.
- Verify: `bun run contract:check`; `bun run automation:check:roadmap`.
- Definition of done: The check is deterministic and fails on generated drift or invalid contracts.

### M12.22 — Add TS conformance runner

- Depends on: M12.18, M12.19, M12.20.
- Owner files: `packages/cloud-contract/package.json`, `packages/cloud-contract/src/*.ts`, `packages/cloud-contract/tests/*.ts`, `docs/roadmap/evidence/M12.22.md`.
- Prompt: Create a TypeScript conformance runner that reads all M12 fixtures, validates their schemas, and asserts expected values.
- Verify: `bun --filter @moonwitness/cloud-contract test`; `bun run test:roadmap`.
- Definition of done: All fixtures pass in TypeScript without network access.

### M12.23 — Add Go conformance runner skeleton

- Depends on: M12.18, M12.19, M12.20.
- Owner files: `services/cloud-agent/go.mod`, `services/cloud-agent/go.sum`, `services/cloud-agent/internal/conformance/*.go`, `docs/roadmap/evidence/M12.23.md`.
- Prompt: Create a Go conformance runner skeleton that reads all M12 fixtures and validates schema expectations without network access.
- Verify: `go test ./...` from `services/cloud-agent`.
- Definition of done: All fixtures pass in Go; the module is outside the Bun workspace.

### M12.24 — Create universal swarm execution packet

- Depends on: M12.01.
- Owner files: `docs/roadmap/ISP_SWARM_PACKETS.md`, `docs/roadmap/evidence/M12.24.md`, `docs/roadmap/milestones/M12.json`, `ROADMAP.md` (completion records only).
- Prompt: Maintain and validate packets for M12.01–M12.23 with concise prompts, mutually disjoint owner files, dependencies, runnable verification commands, and definitions of done. Record M12.24 complete only after checking every packet against those requirements. Preserve all pre-existing workspace changes.
- Verify: `bun run automation:check:roadmap`; `bun run test:roadmap`; `bunx prettier --check docs/roadmap/ISP_SWARM_PACKETS.md docs/roadmap/evidence/M12.24.md docs/roadmap/milestones/M12.json ROADMAP.md`.
- Definition of done: All 23 packets meet the required fields, preflight and atomic handoff rules are explicit, no prompt permits deployment, validation commands pass, and the milestone JSON and master roadmap record M12.24 complete.

## Handoff format

Each agent must end with:

- Task ID:
- Owner files changed:
- Commands run:
- Exit codes:
- Evidence file:
- Source SHA:
- Blocked or partial work:
