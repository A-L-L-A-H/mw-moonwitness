---
title: 'ISP Server Integration Brainstorm'
description: 'Deep architecture brainstorm for cloud-agent, RADIUS AAA, ACS TR-069, and Flow Telemetry polyglot contracts.'
audience: 'developer'
status: 'active'
owner: 'architecture'
lastVerified: '2026-12-05'
tags: ['architecture', 'isp', 'cloud-agent', 'radius', 'acs', 'telemetry', 'contract']
generated: false
---

# ISP Server Integration Brainstorm: Cloud-Agent + RADIUS + ACS + Telemetry

**Status**: Deep Architecture Brainstorm  
**Date**: 2026-12-05  
**Context**: Moonwitness monorepo — polyglot contract-driven architecture  
**Goal**: Universal mini-Coolify for ISP infrastructure (RADIUS/AAA, ACS/TR-069, Flow Telemetry)

---

## Executive Summary

This document extends the cloud-agent architecture to encompass **ISP-grade infrastructure services**:

| Service            | Protocol                                              | Role in Architecture                       |
| ------------------ | ----------------------------------------------------- | ------------------------------------------ |
| **Cloud-Agent**    | Docker, systemd, nginx, ACME                          | Generic workload orchestrator (data-plane) |
| **RADIUS/AAA**     | RADIUS, RadSec, CoA, EAP-TLS                          | Authentication, Authorization, Accounting  |
| **ACS/TR-069**     | CWMP (SOAP/HTTP), USP (MQTT/CoAP)                     | CPE/WAN device management                  |
| **Flow Telemetry** | NetFlow/IPFIX/sFlow, RADIUS Acct, CWMP Events, Syslog | Unified observability pipeline             |

**Core Principle**: All four domains share **one contract system** (protobuf + ConnectRPC), **one control-plane** (Moonwitness TS API), **one data-plane runtime** (Go cloud-agent with pluggable adapters), and **one observability stack** (OTel + Prometheus + Loki + ClickHouse).

---

## 1. Universal Contract Architecture (Protobuf Package Hierarchy)

### 1.1 Package Structure

```protobuf
// buf.yaml
version: v2
name: buf.build/moonwitness/isp-contracts
deps:
  - buf.build/connectrpc/eliza
  - buf.build/googleapis/googleapis
  - buf.build/opentelemetry/opentelemetry

breaking:
  use:
    - FILE
    - PACKAGE
    - WIRE_JSON
    - WIRE

lint:
  use:
    - DEFAULT
    - COMMENTS
    - PACKAGE_VERSION_SUFFIX
  except:
    - FIELD_NOT_REQUIRED
    - PACKAGE_AFFINITY
```

```protobuf
// buf.gen.yaml
version: v2
managed:
  enabled: true
  go_package_prefix:
    default: github.com/A-L-L-A-H/mw-moonwitness/contracts/generated/go
    except:
      - buf.build/googleapis/googleapis
      - buf.build/opentelemetry/opentelemetry
plugins:
  - plugin: buf.build/protocolbuffers/go
    out: contracts/generated/go
    opt: paths=source_relative
  - plugin: buf.build/connectrpc/go
    out: contracts/generated/go
    opt: paths=source_relative
  - plugin: buf.build/protocolbuffers/typescript
    out: contracts/generated/ts
    opt: paths=source_relative,esModuleInterop=true,forceLong=string
  - plugin: buf.build/connectrpc/typescript
    out: contracts/generated/ts
    opt: paths=source_relative
  - plugin: buf.build/protocolbuffers/python
    out: contracts/generated/python
    opt: paths=source_relative
  - plugin: buf.build/grpc-ecosystem/openapi/v2
    out: contracts/openapi
    opt: paths=source_relative,generate_unbound_methods=true
```

### 1.2 Package Hierarchy

```
moonwitness/
├── cloud.v1              # Generic workload orchestration (existing)
├── isp/
│   ├── radius.v1         # RADIUS/AAA protocol + management
│   ├── acs.v1            # TR-069/CWMP + USP device management
│   ├── telemetry.v1      # Unified flow/telemetry pipeline
│   └── common.v1         # Shared ISP types (Subscriber, NAS, Realm, etc.)
├── base.v1               # Cross-cutting: NodeIdentity, Revision, Fencing, Secrets, Certs
└── observability.v1      # Unified LogLine, MetricSample, TraceSpan, HealthStatus
```

### 1.3 Shared Base Types (`moonwitness.base.v1`)

```protobuf
// contracts/proto/moonwitness/base/v1/base.proto
syntax = "proto3";
package moonwitness.base.v1;

option go_package = "github.com/A-L-L-A-H/mw-moonwitness/contracts/generated/go/base/v1;basev1";

import "google/protobuf/timestamp.proto";
import "google/protobuf/duration.proto";
import "google/protobuf/struct.proto";

// ============================================================
// Identity & Authority
// ============================================================

message NodeIdentity {
  string node_id = 1;           // UUIDv7, immutable per agent process
  string node_type = 2;         // "cloud-agent", "radius-server", "acs-server", "telemetry-collector"
  string region = 3;            // "dc1", "edge-pop-12"
  string zone = 4;              // "rack-a", "vm-7"
  map<string, string> labels = 5;
  google.protobuf.Timestamp registered_at = 6;
  google.protobuf.Timestamp last_heartbeat = 7;
}

message TenantContext {
  string tenant_id = 1;         // ISP customer / reseller / enterprise
  string project_id = 2;        // Logical grouping within tenant
  string environment_id = 3;    // "prod", "staging", "lab"
  repeated string permission_scopes = 4;  // e.g., "radius:write", "acs:read"
}

// ============================================================
// State Synchronization Primitives
// ============================================================

message Revision {
  string value = 1;             // Monotonic: "rev_01HX7K9Z3N..."
  int64 sequence = 2;           // Numeric for ordering
  google.protobuf.Timestamp issued_at = 3;
  string issued_by = 4;         // Control-plane actor ID
}

message FencingToken {
  string token = 1;             // Opaque, rotates on leadership change
  int64 epoch = 2;              // Incremented on agent restart/failover
  google.protobuf.Timestamp expires_at = 3;
}

message CommandId {
  string value = 1;             // UUIDv7, idempotency key
  google.protobuf.Timestamp created_at = 2;
  string actor = 3;             // Human or automation ID
  string correlation_id = 4;    // For tracing across services
}

// ============================================================
// Resource References (No Inline Secrets/Values)
// ============================================================

message ResourceRef {
  string api_version = 1;       // "moonwitness.isp.radius.v1"
  string kind = 2;              // "RADIUSClient", "NAS", "Realm"
  string name = 3;
  string namespace = 4;         // tenant/project/env
  string uid = 5;               // Immutable UID
}

message SecretRef {
  string name = 1;              // Logical name: "radius-shared-secret", "eap-tls-cert"
  string namespace = 2;
  string version = 3;           // Specific version, empty = latest
  string key = 4;               // Key within secret (for multi-key secrets)
  // NEVER include actual secret value in contract messages
}

message CertificateRef {
  string name = 1;              // "radius-radsec-server", "acs-https-server"
  string namespace = 2;
  string ca_ref = 3;            // Reference to CA cert
  // Private key NEVER transmitted; agent generates CSR, control-plane signs
}

// ============================================================
// Health & Status
// ============================================================

enum HealthStatus {
  HEALTH_STATUS_UNSPECIFIED = 0;
  HEALTH_STATUS_HEALTHY = 1;
  HEALTH_STATUS_DEGRADED = 2;
  HEALTH_STATUS_UNHEALTHY = 3;
  HEALTH_STATUS_UNKNOWN = 4;
  HEALTH_STATUS_DRAINING = 5;   // Graceful shutdown
}

message HealthCheck {
  string name = 1;
  HealthStatus status = 2;
  string message = 3;
  google.protobuf.Timestamp checked_at = 4;
  map<string, string> details = 5;
}

message ResourceLimits {
  string cpu_limit = 1;         // "500m", "2"
  string memory_limit = 2;      // "512Mi", "2Gi"
  string cpu_request = 3;
  string memory_request = 4;
  map<string, string> extended = 5;  // GPU, hugepages, etc.
}

// ============================================================
// Event Envelope (CloudEvents-compatible)
// ============================================================

message EventEnvelope {
  string id = 1;                // UUIDv7
  string source = 2;            // "moonwitness.cloud-agent", "moonwitness.radius"
  string type = 3;              // "moonwitness.isp.radius.v1.AuthenticationSuccess"
  string spec_version = 4;      // "1.0"
  google.protobuf.Timestamp time = 5;
  string datacontent_type = 6;  // "application/protobuf"
  bytes data = 7;               // Serialized protobuf message
  map<string, string> extensions = 8;  // tenant_id, correlation_id, etc.
  TenantContext tenant = 9;
}
```

---

## 2. RADIUS/AAA Contract (`moonwitness.isp.radius.v1`)

### 2.1 Core Protocol Messages

```protobuf
// contracts/proto/moonwitness/isp/radius/v1/radius.proto
syntax = "proto3";
package moonwitness.isp.radius.v1;

option go_package = "github.com/A-L-L-A-H/mw-moonwitness/contracts/generated/go/isp/radius/v1;radiusv1";

import "moonwitness/base/v1/base.proto";
import "google/protobuf/timestamp.proto";
import "google/protobuf/any.proto";

// ============================================================
// RADIUS Protocol Mapping (RFC 2865, 2866, 3579, 5176)
// ============================================================

enum RadiusCode {
  RADIUS_CODE_UNSPECIFIED = 0;
  RADIUS_CODE_ACCESS_REQUEST = 1;
  RADIUS_CODE_ACCESS_ACCEPT = 2;
  RADIUS_CODE_ACCESS_REJECT = 3;
  RADIUS_CODE_ACCOUNTING_REQUEST = 4;
  RADIUS_CODE_ACCOUNTING_RESPONSE = 5;
  RADIUS_CODE_ACCESS_CHALLENGE = 11;
  RADIUS_CODE_COA_REQUEST = 43;        // RFC 5176
  RADIUS_CODE_COA_ACK = 44;
  RADIUS_CODE_COA_NAK = 45;
  RADIUS_CODE_DISCONNECT_REQUEST = 40;
  RADIUS_CODE_DISCONNECT_ACK = 41;
  RADIUS_CODE_DISCONNECT_NAK = 42;
}

enum RadiusAttributeType {
  RADIUS_ATTR_UNSPECIFIED = 0;
  RADIUS_ATTR_USER_NAME = 1;
  RADIUS_ATTR_USER_PASSWORD = 2;
  RADIUS_ATTR_CHAP_PASSWORD = 3;
  RADIUS_ATTR_NAS_IP_ADDRESS = 4;
  RADIUS_ATTR_NAS_PORT = 5;
  RADIUS_ATTR_SERVICE_TYPE = 6;
  RADIUS_ATTR_FRAMED_PROTOCOL = 7;
  RADIUS_ATTR_FRAMED_IP_ADDRESS = 8;
  RADIUS_ATTR_FRAMED_IP_NETMASK = 9;
  RADIUS_ATTR_FILTER_ID = 11;
  RADIUS_ATTR_CALLING_STATION_ID = 31;
  RADIUS_ATTR_CALLED_STATION_ID = 30;
  RADIUS_ATTR_NAS_IDENTIFIER = 32;
  RADIUS_ATTR_PROXY_STATE = 33;
  RADIUS_ATTR_ACCT_STATUS_TYPE = 40;
  RADIUS_ATTR_ACCT_DELAY_TIME = 41;
  RADIUS_ATTR_ACCT_INPUT_OCTETS = 42;
  RADIUS_ATTR_ACCT_OUTPUT_OCTETS = 43;
  RADIUS_ATTR_ACCT_SESSION_ID = 44;
  RADIUS_ATTR_ACCT_AUTHENTIC = 45;
  RADIUS_ATTR_ACCT_SESSION_TIME = 46;
  RADIUS_ATTR_ACCT_INPUT_PACKETS = 47;
  RADIUS_ATTR_ACCT_OUTPUT_PACKETS = 48;
  RADIUS_ATTR_ACCT_TERMINATE_CAUSE = 49;
  RADIUS_ATTR_ACCT_MULTI_SESSION_ID = 50;
  RADIUS_ATTR_ACCT_LINK_COUNT = 51;
  RADIUS_ATTR_CHAP_CHALLENGE = 60;
  RADIUS_ATTR_NAS_PORT_TYPE = 61;
  RADIUS_ATTR_PORT_LIMIT = 62;
  RADIUS_ATTR_LOGIN_LAT_PORT = 63;
  // EAP Attributes (RFC 3579)
  RADIUS_ATTR_EAP_MESSAGE = 79;
  RADIUS_ATTR_MESSAGE_AUTHENTICATOR = 80;
  RADIUS_ATTR_TUNNEL_TYPE = 64;
  RADIUS_ATTR_TUNNEL_MEDIUM_TYPE = 65;
  RADIUS_ATTR_TUNNEL_CLIENT_ENDPOINT = 66;
  RADIUS_ATTR_TUNNEL_SERVER_ENDPOINT = 67;
  RADIUS_ATTR_TUNNEL_PASSWORD = 69;
  RADIUS_ATTR_TUNNEL_PRIVATE_GROUP_ID = 81;
  RADIUS_ATTR_TUNNEL_ASSIGNMENT_ID = 82;
  RADIUS_ATTR_TUNNEL_PREFERENCE = 83;
  // Vendor-Specific
  RADIUS_ATTR_VENDOR_SPECIFIC = 26;
}

message RadiusAttribute {
  RadiusAttributeType type = 1;
  uint32 vendor_id = 2;         // 0 = standard, else IANA enterprise number
  uint32 vendor_type = 3;       // VSA sub-type
  bytes value = 4;              // Raw attribute value
  string display_value = 5;     // Human-readable for logging
}

message RadiusPacket {
  RadiusCode code = 1;
  uint32 identifier = 2;
  repeated RadiusAttribute attributes = 3;
  bytes authenticator = 4;      // 16-byte request/response authenticator
  google.protobuf.Timestamp received_at = 5;
  string src_ip = 6;
  uint32 src_port = 7;
  string dst_ip = 8;
  uint32 dst_port = 9;
}

// ============================================================
// RADIUS Server Configuration (Desired State)
// ============================================================

message RADIUSServerSpec {
  string server_id = 1;
  string name = 2;
  string listen_address = 3;        // "0.0.0.0:1812"
  string listen_address_acct = 4;   // "0.0.0.0:1813"
  string listen_address_coa = 5;    // "0.0.0.0:3799"

  // Transport
  TransportConfig transport = 6;

  // Authentication
  repeated AuthMethod auth_methods = 7;
  repeated string realm_names = 8;  // References to Realm resources

  // Clients (NAS)
  repeated RADIUSClientRef clients = 9;

  // Policies
  repeated PolicyRef policies = 10;

  // Accounting
  AccountingConfig accounting = 11;

  // High Availability
  HAConfig ha = 12;

  // Observability
  ObservabilityConfig observability = 13;
}

enum TransportType {
  TRANSPORT_UNSPECIFIED = 0;
  TRANSPORT_UDP = 1;
  TRANSPORT_TCP = 2;           // RadSec (RFC 6614)
  TRANSPORT_TLS = 3;           // RadSec with TLS
  TRANSPORT_DTLS = 4;          // DTLS for RADIUS/DTLS
}

message TransportConfig {
  TransportType type = 1;
  CertificateRef tls_cert = 2;      // For RadSec/TLS/DTLS
  CertificateRef ca_cert = 3;       // For client cert verification
  bool require_client_cert = 4;
  string cipher_suites = 5;         // Comma-separated
  uint32 mtu = 6;                   // For DTLS
}

enum AuthMethodType {
  AUTH_METHOD_UNSPECIFIED = 0;
  AUTH_METHOD_PAP = 1;
  AUTH_METHOD_CHAP = 2;
  AUTH_METHOD_MSCHAP = 3;
  AUTH_METHOD_MSCHAPV2 = 4;
  AUTH_METHOD_EAP_TLS = 5;
  AUTH_METHOD_EAP_TTLS = 6;
  AUTH_METHOD_EAP_PEAP = 7;
  AUTH_METHOD_EAP_SIM = 8;
  AUTH_METHOD_EAP_AKA = 9;
  AUTH_METHOD_EAP_AKA_PRIME = 10;
}

message AuthMethod {
  AuthMethodType type = 1;
  string name = 2;
  map<string, string> config = 3;   // Method-specific config
  CertificateRef cert_ref = 4;      // For EAP-TLS server cert
}

message RADIUSClientRef {
  string client_id = 1;
  string name = 2;
  string ip_address = 3;            // Or CIDR for dynamic clients
  SecretRef shared_secret = 4;
  string nas_identifier = 5;
  string realm_name = 6;            // Default realm for this client
  bool dynamic = 7;                 // Dynamic client (RFC 3576)
  map<string, string> attributes = 8;  // Vendor-specific
}

message AccountingConfig {
  bool enabled = 1;
  string listen_address = 2;
  AccountingMode mode = 3;          // "stream", "batch", "both"
  uint32 batch_size = 4;
  google.protobuf.Duration batch_timeout = 5;
  repeated string forward_targets = 6;  // External billing systems
  bool include_eap_attributes = 7;
  bool redact_pii = 8;              // Strip User-Password, CHAP-Password, etc.
}

enum AccountingMode {
  ACCOUNTING_MODE_UNSPECIFIED = 0;
  ACCOUNTING_MODE_STREAM = 1;       // Real-time to outbox/telemetry
  ACCOUNTING_MODE_BATCH = 2;        // Periodic flush
  ACCOUNTING_MODE_BOTH = 3;
}

message HAConfig {
  bool enabled = 1;
  string virtual_ip = 2;            // VRRP/keepalived VIP
  string peer_address = 3;          // Peer RADIUS server
  uint32 sync_port = 4;             // Session sync port
  google.protobuf.Duration session_timeout = 5;
  bool replicate_sessions = 6;
  string sync_secret_ref = 7;       // Secret for inter-node sync
}

message ObservabilityConfig {
  bool enable_metrics = 1;
  bool enable_tracing = 2;
  bool enable_access_log = 3;
  string metrics_path = 4;          // "/metrics"
  uint32 sample_rate = 5;           // Per-mille for tracing
}

// ============================================================
// Realm & Policy Configuration
// ============================================================

message RealmSpec {
  string realm_id = 1;
  string name = 2;                  // "isp.example.com", "enterprise.corp"
  string display_name = 3;

  // Authentication backend
  AuthBackend backend = 4;

  // Authorization
  repeated AuthorizationRule rules = 5;

  // Rate limiting
  RateLimitConfig rate_limit = 6;

  // Session limits
  SessionLimits session_limits = 7;

  // Roaming
  RoamingConfig roaming = 8;
}

enum AuthBackendType {
  AUTH_BACKEND_UNSPECIFIED = 0;
  AUTH_BACKEND_LDAP = 1;
  AUTH_BACKEND_SQL = 2;
  AUTH_BACKEND_REST = 3;            // Moonwitness API
  AUTH_BACKEND_INTERNAL = 4;        // Local user store
  AUTH_BACKEND_RADIUS_PROXY = 5;    // Proxy to upstream RADIUS
}

message AuthBackend {
  AuthBackendType type = 1;
  string config_ref = 2;            // Reference to backend-specific config
  map<string, string> parameters = 3;
}

message AuthorizationRule {
  string rule_id = 1;
  int32 priority = 2;
  string condition = 3;             // CEL expression
  repeated RadiusAttribute reply_attributes = 4;
  repeated string group_names = 5;  // Assign to groups
  bool stop_on_match = 6;
}

message RateLimitConfig {
  uint32 requests_per_second = 1;
  uint32 burst = 2;
  string key_attribute = 3;         // "User-Name", "Calling-Station-Id", "NAS-IP-Address"
}

message SessionLimits {
  uint32 max_sessions_per_user = 1;
  uint32 max_sessions_per_nas = 2;
  uint32 max_session_duration_sec = 3;
  uint32 idle_timeout_sec = 4;
  bool concurrent_session_control = 5;
}

message RoamingConfig {
  bool enabled = 1;
  repeated string upstream_realms = 2;
  repeated string downstream_realms = 3;
  string proxy_realm = 4;
}

// ============================================================
// CoA / Disconnect (Control-Plane Initiated)
// ============================================================

message CoARequest {
  base.CommandId command_id = 1;
  string target_nas = 2;            // NAS identifier or IP
  string session_id = 3;            // Acct-Session-Id
  repeated RadiusAttribute attributes = 4;  // Attributes to change
  google.protobuf.Duration timeout = 5;
}

message DisconnectRequest {
  base.CommandId command_id = 1;
  string target_nas = 2;
  string session_id = 3;
  uint32 terminate_cause = 4;       // RFC 2866 terminate cause
  google.protobuf.Duration timeout = 5;
}

// ============================================================
// Observed State (Agent Reports)
// ============================================================

message RADIUSServerStatus {
  string server_id = 1;
  base.Revision applied_revision = 2;
  base.HealthStatus health = 3;
  repeated base.HealthCheck checks = 4;

  // Statistics
  ServerStatistics stats = 5;

  // Active sessions (sampled)
  repeated ActiveSession sessions = 6;

  // Peer status (HA)
  repeated PeerStatus peers = 7;

  google.protobuf.Timestamp reported_at = 8;
}

message ServerStatistics {
  uint64 access_requests_total = 1;
  uint64 access_accepts_total = 2;
  uint64 access_rejects_total = 3;
  uint64 access_challenges_total = 4;
  uint64 accounting_requests_total = 5;
  uint64 accounting_responses_total = 6;
  uint64 coa_requests_total = 7;
  uint64 coa_acks_total = 8;
  uint64 coa_naks_total = 9;
  uint64 disconnect_requests_total = 10;
  uint64 errors_total = 11;
  uint64 auth_latency_p50_us = 12;
  uint64 auth_latency_p99_us = 13;
  uint64 active_sessions = 14;
}

message ActiveSession {
  string session_id = 1;
  string user_name = 2;
  string nas_ip = 3;
  string nas_port = 4;
  string framed_ip = 5;
  string calling_station_id = 6;
  google.protobuf.Timestamp started_at = 7;
  uint64 input_octets = 8;
  uint64 output_octets = 9;
  uint32 session_time_sec = 10;
  string realm = 11;
}

message PeerStatus {
  string peer_id = 1;
  string address = 2;
  bool synced = 3;
  google.protobuf.Timestamp last_sync = 4;
  uint64 sessions_replicated = 5;
}
```

### 2.2 RADIUS Service Definition

```protobuf
// contracts/proto/moonwitness/isp/radius/v1/service.proto
syntax = "proto3";
package moonwitness.isp.radius.v1;

import "moonwitness/base/v1/base.proto";
import "moonwitness/isp/radius/v1/radius.proto";

service RADIUSControl {
  // Agent handshake & capability negotiation
  rpc Handshake(HandshakeRequest) returns (HandshakeResponse);

  // Watch desired RADIUS server configurations
  rpc WatchServers(WatchServersRequest) returns (stream RADIUSServerSpec);

  // Report observed state
  rpc ReportServerStatus(ReportServerStatusRequest) returns (base.Ack);

  // Stream RADIUS packets (for debugging/tracing)
  rpc StreamPackets(StreamPacketsRequest) returns (stream RadiusPacket);

  // CoA/Disconnect initiated by control-plane
  rpc SendCoA(CoARequest) returns (CoAResponse);
  rpc SendDisconnect(DisconnectRequest) returns (DisconnectResponse);

  // Dynamic client registration
  rpc RegisterClient(RegisterClientRequest) returns (RegisterClientResponse);
  rpc UnregisterClient(UnregisterClientRequest) returns (base.Ack);
}

message HandshakeRequest {
  base.NodeIdentity identity = 1;
  repeated string supported_auth_methods = 2;
  repeated string supported_transport = 3;
  string min_control_version = 4;
}

message HandshakeResponse {
  bool accepted = 1;
  string control_version = 2;
  base.FencingToken fencing_token = 3;
  repeated string supported_features = 4;
  string message = 5;
}

message WatchServersRequest {
  string node_id = 1;
  repeated string server_ids = 2;  // Empty = all
}

message ReportServerStatusRequest {
  string node_id = 1;
  repeated RADIUSServerStatus statuses = 2;
}

message StreamPacketsRequest {
  string node_id = 1;
  repeated string server_ids = 2;
  uint32 sample_rate = 3;  // Per-mille
}

message CoAResponse {
  bool success = 1;
  string message = 2;
  RadiusCode result_code = 3;
}

message DisconnectResponse {
  bool success = 1;
  string message = 2;
  RadiusCode result_code = 3;
}

message RegisterClientRequest {
  base.CommandId command_id = 1;
  RADIUSClientRef client = 2;
}

message RegisterClientResponse {
  bool success = 1;
  string client_id = 2;
  string message = 3;
}

message UnregisterClientRequest {
  base.CommandId command_id = 1;
  string client_id = 2;
}
```

---

## 3. ACS/TR-069/CWMP Contract (`moonwitness.isp.acs.v1`)

### 3.1 CWMP Protocol Mapping

```protobuf
// contracts/proto/moonwitness/isp/acs/v1/cwmp.proto
syntax = "proto3";
package moonwitness.isp.acs.v1;

option go_package = "github.com/A-L-L-A-H/mw-moonwitness/contracts/generated/go/isp/acs/v1;acsv1";

import "moonwitness/base/v1/base.proto";
import "google/protobuf/timestamp.proto";
import "google/protobuf/struct.proto";

// ============================================================
// CWMP Method Mapping (TR-069 Amendment 6)
// ============================================================

enum CWMPMethod {
  CWMP_METHOD_UNSPECIFIED = 0;
  CWMP_METHOD_INFORM = 1;
  CWMP_METHOD_GET_PARAMETER_VALUES = 2;
  CWMP_METHOD_GET_PARAMETER_NAMES = 3;
  CWMP_METHOD_SET_PARAMETER_VALUES = 4;
  CWMP_METHOD_ADD_OBJECT = 5;
  CWMP_METHOD_DELETE_OBJECT = 6;
  CWMP_METHOD_REBOOT = 7;
  CWMP_METHOD_DOWNLOAD = 8;
  CWMP_METHOD_UPLOAD = 9;
  CWMP_METHOD_FACTORY_RESET = 10;
  CWMP_METHOD_TRANSFER_COMPLETE = 11;
  CWMP_METHOD_AUTONOMOUS_TRANSFER_COMPLETE = 12;
  CWMP_METHOD_DU_STATE_CHANGE_COMPLETE = 13;
  CWMP_METHOD_GET_RPC_METHODS = 14;
  CWMP_METHOD_SET_PARAMETER_ATTRIBUTES = 15;
  CWMP_METHOD_GET_PARAMETER_ATTRIBUTES = 16;
  CWMP_METHOD_SCHEDULE_INFORM = 17;
  CWMP_METHOD_GET_QUEUED_TRANSFERS = 18;
}

// ============================================================
// Device Data Model (TR-181 Issue 2 + TR-104 + TR-098)
// ============================================================

message ParameterValue {
  string name = 1;                    // Full path: "Device.WiFi.Radio.1.Enable"
  string type = 2;                    // "string", "int", "unsignedInt", "boolean", "dateTime", "base64"
  string value = 3;                   // String representation
  bool writable = 4;                  // From GetParameterAttributes
  uint32 notification = 5;            // 0=off, 1=passive, 2=active
  string access_list = 6;             // Comma-separated ACS URLs
}

message ParameterInfo {
  string name = 1;
  bool writable = 2;
  uint32 notification = 3;
  string access_list = 4;
}

message ObjectInstance {
  string object = 1;                  // "Device.WiFi.SSID"
  uint32 instance_number = 2;
  repeated ParameterValue parameters = 3;
}

// ============================================================
// CWMP Envelope (SOAP-free internal representation)
// ============================================================

message CWMPEnvelope {
  string id = 1;                      // UUIDv7
  string device_id = 2;               // Serial number / MAC
  CWMPMethod method = 3;
  google.protobuf.Timestamp timestamp = 4;
  string session_id = 5;              // CWMP session ID
  uint32 retry_count = 6;

  // Request payload (device -> ACS)
  oneof request {
    InformRequest inform = 10;
    GetParameterValuesRequest get_param_values = 11;
    GetParameterNamesRequest get_param_names = 12;
    TransferCompleteRequest transfer_complete = 13;
    AutonomousTransferCompleteRequest auto_transfer_complete = 14;
    DUStateChangeCompleteRequest du_state_change = 15;
  }

  // Response payload (ACS -> device)
  oneof response {
    InformResponse inform_response = 20;
    GetParameterValuesResponse get_param_values_response = 21;
    GetParameterNamesResponse get_param_names_response = 22;
    SetParameterValuesResponse set_param_values_response = 23;
    AddObjectResponse add_object_response = 24;
    DeleteObjectResponse delete_object_response = 25;
    RebootResponse reboot_response = 26;
    DownloadResponse download_response = 27;
    UploadResponse upload_response = 28;
    FactoryResetResponse factory_reset_response = 29;
    TransferCompleteResponse transfer_complete_response = 30;
    AutonomousTransferCompleteResponse auto_transfer_complete_response = 31.
    DUStateChangeCompleteResponse du_state_change_response = 32.
    GetRPCMethodsResponse get_rpc_methods_response = 33.
    SetParameterAttributesResponse set_param_attr_response = 34.
    GetParameterAttributesResponse get_param_attr_response = 35.
    ScheduleInformResponse schedule_inform_response = 36.
    GetQueuedTransfersResponse get_queued_transfers_response = 37.
  }

  // Fault
  CWMPFault fault = 40;
}

message CWMPFault {
  uint32 fault_code = 1;
  string fault_string = 2;
  map<string, string> detail = 3;
}

// ============================================================
// Inform (Device -> ACS)
// ============================================================

message InformRequest {
  string device_id = 1;               // SerialNumber
  string event_code = 2;              // "0 BOOTSTRAP", "1 BOOT", "2 PERIODIC", etc.
  uint32 max_envelopes = 3;
  google.protobuf.Timestamp current_time = 4;
  repeated ParameterValue parameter_list = 5;
  string retry_count = 6;
}

message InformResponse {
  uint32 max_envelopes = 1;
  string current_time = 2;            // ISO8601
}

// ============================================================
// Parameter Operations
// ============================================================

message GetParameterValuesRequest {
  repeated string parameter_names = 1;
}

message GetParameterValuesResponse {
  repeated ParameterValue parameter_list = 1;
}

message GetParameterNamesRequest {
  string parameter_path = 1;          // Partial path
  bool next_level = 2;
}

message GetParameterNamesResponse {
  repeated ParameterInfo parameter_list = 1;
}

message SetParameterValuesRequest {
  repeated ParameterValue parameter_list = 1;
  string parameter_key = 2;           // For session consistency
}

message SetParameterValuesResponse {
  uint32 status = 1;                  // 0=success, 1=error
  repeated ParameterValueFault faults = 2;
}

message ParameterValueFault {
  string name = 1;
  uint32 fault_code = 2;
  string fault_string = 3.
}

// ============================================================
// Object Management
// ============================================================

message AddObjectRequest {
  string object_name = 1;
  string parameter_key = 2;
}

message AddObjectResponse {
  uint32 instance_number = 1;
  string status = 2;
}

message DeleteObjectRequest {
  string object_name = 1;             // Full path with instance: "Device.WiFi.SSID.3"
  string parameter_key = 2.
}

message DeleteObjectResponse {
  uint32 status = 1;
}

// ============================================================
// Reboot
// ============================================================

message RebootRequest {
  string command_key = 1;
}

message RebootResponse {
  uint32 status = 1;
}

// ============================================================
// Firmware Management (Download/Upload)
// ============================================================

enum FileType {
  FILE_TYPE_UNSPECIFIED = 0;
  FILE_TYPE_FIRMWARE = 1;
  FILE_TYPE_CONFIGURATION = 2;
  FILE_TYPE_LOG = 3;
  FILE_TYPE_VENDOR_CONFIG = 4;
  FILE_TYPE_CERTIFICATE = 5;
  FILE_TYPE_CA_CERTIFICATE = 6;
}

message DownloadRequest {
  string command_key = 1.
  FileType file_type = 2.
  string url = 3.
  string username = 4.
  string password = 5.                // Reference to secret, not actual
  uint32 file_size = 6.
  string target_file_name = 7.
  google.protobuf.Timestamp delay_seconds = 8.
  string success_url = 9.
  string failure_url = 10.
}

message DownloadResponse {
  uint32 status = 1.
  google.protobuf.Timestamp start_time = 2.
  google.protobuf.Timestamp complete_time = 3.
}

message UploadRequest {
  string command_key = 1.
  FileType file_type = 2.
  string url = 3.
  string username = 4.
  string password = 5.
  google.protobuf.Timestamp delay_seconds = 6.
}

message UploadResponse {
  uint32 status = 1.
  google.protobuf.Timestamp start_time = 2.
  google.protobuf.Timestamp complete_time = 3.
}

message TransferCompleteRequest {
  string command_key = 1.
  uint32 fault_code = 2.
  string fault_string = 3.
  google.protobuf.Timestamp start_time = 4.
  google.protobuf.Timestamp complete_time = 5.
}

message TransferCompleteResponse {
  uint32 status = 1.
}

message AutonomousTransferCompleteRequest {
  string annc_file_type = 1.
  string annc_file_name = 2.
  string annc_file_version = 3.
  string annc_file_url = 4.
  google.protobuf.Timestamp annc_file_date = 5.
  uint32 annc_file_size = 6.
  string annc_file_target = 7.
  string annc_file_signature = 8.
  string annc_file_certificate = 9.
}

message AutonomousTransferCompleteResponse {
  uint32 status = 1.
}

message DUStateChangeCompleteRequest {
  repeated DUStateChangeOperation operations = 1.
}

message DUStateChangeOperation {
  string uuid = 1.
  uint32 state = 2.                   // 1=Installed, 2=Uninstalled, 3=Updated
  string version = 3.
  string execution_env_ref = 4.
  google.protobuf.Timestamp start_time = 5.
  google.protobuf.Timestamp complete_time = 6.
  uint32 fault_code = 7.
  string fault_string = 8.
}

message DUStateChangeCompleteResponse {
  uint32 status = 1.
}

// ============================================================
// Factory Reset
// ============================================================

message FactoryResetRequest {
  string command_key = 1.
}

message FactoryResetResponse {
  uint32 status = 1.
}

// ============================================================
// Connection Request (ACS -> Device)
// ============================================================

message ConnectionRequest {
  string device_id = 1.
  string username = 2.                // For HTTP Digest auth
  string password_ref = 3.            // SecretRef
  string url = 4.                     // ACS URL device should connect to
}
```

### 3.2 ACS Server Configuration

```protobuf
// contracts/proto/moonwitness/isp/acs/v1/server.proto
syntax = "proto3";
package moonwitness.isp.acs.v1;

import "moonwitness/base/v1/base.proto";
import "moonwitness/isp/acs/v1/cwmp.proto";
import "google/protobuf/duration.proto";

message ACSServerSpec {
  string server_id = 1.
  string name = 2.
  string listen_address = 3.          // "0.0.0.0:7547"
  string public_url = 4.              // "https://acs.isp.example.com:7547"

  // Transport
  TransportConfig transport = 5.

  // Authentication
  AuthConfig auth = 6.

  // Device provisioning
  ProvisioningConfig provisioning = 7.

  // Firmware management
  FirmwareConfig firmware = 8.

  // Periodic inform
  InformConfig inform = 9.

  // Data model
  DataModelConfig data_model = 10.

  // High availability
  HAConfig ha = 11.

  // Observability
  ObservabilityConfig observability = 12.
}

message TransportConfig {
  bool enable_http = 1.
  bool enable_https = 2.
  CertificateRef https_cert = 3.
  CertificateRef ca_cert = 4.         // For client cert auth
  bool require_client_cert = 5.
  uint32 max_request_size_mb = 6.
  google.protobuf.Duration request_timeout = 7.
  google.protobuf.Duration idle_timeout = 8.
}

message AuthConfig {
  enum AuthMode {
    AUTH_MODE_UNSPECIFIED = 0.
    AUTH_MODE_NONE = 1.
    AUTH_MODE_BASIC = 2.
    AUTH_MODE_DIGEST = 3.             // RFC 2617
    AUTH_MODE_CERT = 4.               // Mutual TLS
    AUTH_MODE_BOTH = 5.               // Digest + Cert
  }
  AuthMode mode = 1.
  string realm = 2.
  string nonce_secret_ref = 3.        // For digest nonce generation
}

message ProvisioningConfig {
  // Bootstrap: device first contact
  BootstrapConfig bootstrap = 1.

  // Provisioning profiles per device model
  repeated ProvisioningProfile profiles = 2.

  // Parameter templates
  repeated ParameterTemplate templates = 3.
}

message BootstrapConfig {
  bool enabled = 1.
  string default_profile = 2.
  map<string, string> oui_to_profile = 3.  // OUI -> profile mapping
}

message ProvisioningProfile {
  string profile_id = 1.
  string name = 2.
  string device_model = 3.            // Regex match on Device.DeviceInfo.ModelName
  string firmware_version = 4.        // Regex match
  repeated string parameter_templates = 5.  // References to ParameterTemplate
  repeated FirmwareRule firmware_rules = 6.
  repeated string tags = 7.
}

message ParameterTemplate {
  string template_id = 1.
  string name = 2.
  repeated ParameterValue parameters = 3.  // With CEL expressions for dynamic values
}

message FirmwareRule {
  string name = 1.
  string current_version_match = 2.   // Regex
  string target_version = 3.
  string firmware_url = 4.
  string checksum = 5.                // SHA256
  FileType file_type = 6.
  RolloutStrategy rollout = 7.
}

enum RolloutStrategy {
  ROLLOUT_UNSPECIFIED = 0.
  ROLLOUT_IMMEDIATE = 1.
  ROLLOUT_STAGED = 2.                 // Percentage per day
  ROLLOUT_SCHEDULED = 3.              // Specific time window
  ROLLOUT_MANUAL = 4.                 // Requires approval
}

message FirmwareConfig {
  string repository_url = 1.          // Base URL for firmware files
  string repository_auth_ref = 2.     // SecretRef for auth
  google.protobuf.Duration cache_ttl = 3.
  uint32 max_concurrent_downloads = 4.
}

message InformConfig {
  google.protobuf.Duration default_interval = 1.  // Default periodic inform
  google.protobuf.Duration min_interval = 2.      // Min allowed by ACS
  bool enable_randomization = 3.                  // Add jitter
  uint32 max_envelopes = 4.
  repeated ForcedInformRule forced_inform = 5.
}

message ForcedInformRule {
  string name = 1.
  string condition = 2.               // CEL expression on device state
  google.protobuf.Duration delay = 3.
}

message DataModelConfig {
  string supported_data_models = 1.   // Comma-separated: "TR-181i2,TR-104,TR-098"
  repeated string vendor_data_models = 2.
  bool strict_validation = 3.
  string schema_bundle_ref = 4.       // Reference to compiled schema
}

message HAConfig {
  bool enabled = 1.
  string virtual_ip = 2.
  string peer_address = 3.
  uint32 sync_port = 4.
  google.protobuf.Duration session_timeout = 5.
  bool replicate_device_sessions = 6.
}

message ObservabilityConfig {
  bool enable_metrics = 1.
  bool enable_tracing = 2.
  bool enable_access_log = 3.
  uint32 sample_rate = 4.
  bool log_parameter_values = 5.      // Warning: PII risk
}

// ============================================================
// Observed State
// ============================================================

message ACSServerStatus {
  string server_id = 1.
  base.Revision applied_revision = 2.
  base.HealthStatus health = 3.
  repeated base.HealthCheck checks = 4.

  ServerStatistics stats = 5.
  repeated DeviceSummary devices = 6.
  repeated FirmwareStatus firmware = 7.

  google.protobuf.Timestamp reported_at = 8.
}

message ServerStatistics {
  uint64 total_devices = 1.
  uint64 online_devices = 2.
  uint64 informs_received = 3.
  uint64 rpc_calls_sent = 4.
  uint64 faults_received = 5.
  uint64 downloads_initiated = 6.
  uint64 downloads_completed = 7.
  uint64 downloads_failed = 8.
  uint64 avg_inform_interval_sec = 9.
}

message DeviceSummary {
  string device_id = 1.
  string manufacturer = 2.
  string model = 3.
  string firmware_version = 4.
  string ip_address = 5.
  base.HealthStatus status = 6.
  google.protobuf.Timestamp last_inform = 7.
  google.protobuf.Timestamp last_contact = 8.
  uint32 pending_rpcs = 9.
}

message FirmwareStatus {
  string version = 1.
  uint32 target_devices = 2.
  uint32 updated_devices = 3.
  uint32 failed_devices = 4.
  uint32 pending_devices = 5.
  RolloutStrategy strategy = 6.
}
```

### 3.3 ACS Service Definition

```protobuf
// contracts/proto/moonwitness/isp/acs/v1/service.proto
syntax = "proto3";
package moonwitness.isp.acs.v1;

import "moonwitness/base/v1/base.proto";
import "moonwitness/isp/acs/v1/cwmp.proto";
import "moonwitness/isp/acs/v1/server.proto";

service ACSControl {
  rpc Handshake(HandshakeRequest) returns (HandshakeResponse);
  rpc WatchServers(WatchServersRequest) returns (stream ACSServerSpec);
  rpc ReportServerStatus(ReportServerStatusRequest) returns (base.Ack);

  // Device management
  rpc GetDevice(GetDeviceRequest) returns (DeviceDetail);
  rpc ListDevices(ListDevicesRequest) returns (stream DeviceSummary);
  rpc SendConnectionRequest(ConnectionRequest) returns (ConnectionRequestResponse);

  // Parameter operations (async via device session)
  rpc GetParameterValues(GetParameterValuesRequest) returns (GetParameterValuesResponse);
  rpc SetParameterValues(SetParameterValuesRequest) returns (SetParameterValuesResponse);
  rpc AddObject(AddObjectRequest) returns (AddObjectResponse);
  rpc DeleteObject(DeleteObjectRequest) returns (DeleteObjectResponse);
  rpc Reboot(RebootRequest) returns (RebootResponse);
  rpc Download(DownloadRequest) returns (DownloadResponse);
  rpc FactoryReset(FactoryResetRequest) returns (FactoryResetResponse);

  // Firmware management
  rpc StageFirmware(StageFirmwareRequest) returns (StageFirmwareResponse);
  rpc PromoteFirmware(PromoteFirmwareRequest) returns (PromoteFirmwareResponse);
  rpc RollbackFirmware(RollbackFirmwareRequest) returns (RollbackFirmwareResponse);

  // Event streaming
  rpc StreamEvents(StreamEventsRequest) returns (stream CWMPEnvelope);
}

message HandshakeRequest {
  base.NodeIdentity identity = 1.
  repeated string supported_data_models = 2.
  string min_control_version = 3.
}

message HandshakeResponse {
  bool accepted = 1.
  string control_version = 2.
  base.FencingToken fencing_token = 3.
  repeated string supported_features = 4.
}

message WatchServersRequest {
  string node_id = 1.
  repeated string server_ids = 2.
}

message ReportServerStatusRequest {
  string node_id = 1.
  repeated ACSServerStatus statuses = 2.
}

message GetDeviceRequest {
  string device_id = 1.
}

message DeviceDetail {
  string device_id = 1.
  string manufacturer = 2.
  string model = 3.
  string firmware_version = 4.
  string hardware_version = 5.
  string software_version = 6.
  string provisioning_code = 7.
  map<string, string> parameters = 8.  // Key parameter values
  base.HealthStatus status = 9.
  google.protobuf.Timestamp last_inform = 10.
  google.protobuf.Timestamp first_seen = 11.
  repeated FirmwareHistory firmware_history = 12.
}

message FirmwareHistory {
  string version = 1.
  google.protobuf.Timestamp installed_at = 2.
  bool success = 3.
  string fault_string = 4.
}

message ListDevicesRequest {
  string filter = 1.                  // CEL expression
  uint32 page_size = 2.
  string page_token = 3.
}

message ConnectionRequestResponse {
  bool success = 1.
  string message = 2.
}

message StageFirmwareRequest {
  string firmware_id = 1.
  string version = 2.
  string url = 3.
  string checksum = 4.
  repeated string target_profiles = 5.
  RolloutStrategy strategy = 6.
}

message StageFirmwareResponse {
  bool success = 1.
  string message = 2.
}

message PromoteFirmwareRequest {
  string firmware_id = 1.
  uint32 percentage = 2.              // 0-100
}

message PromoteFirmwareResponse {
  bool success = 1.
  string message = 2.
}

message RollbackFirmwareRequest {
  string firmware_id = 1.
  string target_version = 2.
}

message RollbackFirmwareResponse {
  bool success = 1.
  string message = 2.
}

message StreamEventsRequest {
  string node_id = 1.
  repeated string server_ids = 2.
  repeated string event_types = 3.    // Empty = all
}
```

---

## 4. Unified Telemetry Pipeline (`moonwitness.isp.telemetry.v1`)

### 4.1 Telemetry Envelope

```protobuf
// contracts/proto/moonwitness/isp/telemetry/v1/telemetry.proto
syntax = "proto3";
package moonwitness.isp.telemetry.v1;

option go_package = "github.com/A-L-L-A-H/mw-moonwitness/contracts/generated/go/isp/telemetry/v1;telemetryv1";

import "moonwitness/base/v1/base.proto";
import "google/protobuf/timestamp.proto";
import "google/protobuf/struct.proto";

// ============================================================
// Unified Telemetry Envelope (All Sources)
// ============================================================

enum TelemetrySource {
  TELEMETRY_SOURCE_UNSPECIFIED = 0;
  TELEMETRY_SOURCE_NETFLOW_V5 = 1;
  TELEMETRY_SOURCE_NETFLOW_V9 = 2;
  TELEMETRY_SOURCE_IPFIX = 3;
  TELEMETRY_SOURCE_SFLOW = 4;
  TELEMETRY_SOURCE_RADIUS_ACCOUNTING = 5;
  TELEMETRY_SOURCE_CWMP_EVENT = 6;
  TELEMETRY_SOURCE_SYSLOG = 7;
  TELEMETRY_SOURCE_SNMP_TRAP = 8;
  TELEMETRY_SOURCE_DNS_LOG = 9;
  TELEMETRY_SOURCE_DHCP_LOG = 10;
  TELEMETRY_SOURCE_HTTP_PROXY = 11;
  TELEMETRY_SOURCE_FIREWALL = 12;
}

message TelemetryEnvelope {
  string id = 1;                      // UUIDv7
  TelemetrySource source = 2;
  string collector_id = 3;            // Which collector received this
  google.protobuf.Timestamp timestamp = 4;  // Event time (not receive time)
  base.TenantContext tenant = 5.

  // Source-specific payload
  oneof payload {
    FlowRecord flow = 10;
    RadiusAccountingRecord radius_acct = 11;
    CWMPEventRecord cwmp_event = 12;
    SyslogRecord syslog = 13;
    SNMPTrapRecord snmp_trap = 14;
    DNSRecord dns = 15;
    DHCPRecord dhcp = 16.
    HTTPProxyRecord http_proxy = 17.
    FirewallRecord firewall = 18.
  }

  // Enrichment (added by pipeline)
  Enrichment enrichment = 20.

  // Processing metadata
  ProcessingMeta processing = 21.
}

message Enrichment {
  // Subscriber context
  string subscriber_id = 1.
  string subscriber_name = 2.
  string service_plan = 3.
  string nas_id = 4.
  string nas_ip = 5.
  string realm = 6.

  // Network context
  string src_asn = 7.
  string dst_asn = 8.
  string src_country = 9.
  string dst_country = 10.
  string src_geo = 11.                // "lat,lon"
  string dst_geo = 12.

  // Threat intelligence
  bool src_malicious = 13.
  bool dst_malicious = 14.
  repeated string threat_tags = 15.

  // Application identification
  string app_name = 16.
  string app_category = 17.
  uint32 app_confidence = 18.
}

message ProcessingMeta {
  google.protobuf.Timestamp received_at = 1.
  google.protobuf.Timestamp processed_at = 2.
  string pipeline_version = 3.
  repeated string applied_rules = 4.
  bool sampled = 5.
  uint32 sample_rate = 6.
}

// ============================================================
// Flow Records (NetFlow/IPFIX/sFlow)
// ============================================================

message FlowRecord {
  // Flow key
  string src_ip = 1.
  string dst_ip = 2.
  uint32 src_port = 3.
  uint32 dst_port = 4.
  uint32 protocol = 5.                // IANA protocol number
  uint32 tos = 6.
  uint32 vrf_id = 7.

  // Counters
  uint64 packets = 8.
  uint64 bytes = 9.
  uint64 start_ms = 10.               // Milliseconds since epoch
  uint64 end_ms = 11.

  // TCP flags
  uint32 tcp_flags = 12.

  // Interface
  uint32 input_ifindex = 13.
  uint32 output_ifindex = 14.

  // VLAN
  uint32 src_vlan = 15.
  uint32 dst_vlan = 16.

  // MPLS
  repeated uint32 mpls_labels = 17.

  // Extensions (IPFIX)
  map<string, string> extensions = 18.

  // Direction
  FlowDirection direction = 19.
}

enum FlowDirection {
  FLOW_DIRECTION_UNSPECIFIED = 0.
  FLOW_DIRECTION_INGRESS = 1.
  FLOW_DIRECTION_EGRESS = 2.
}

// ============================================================
// RADIUS Accounting Record
// ============================================================

message RadiusAccountingRecord {
  string session_id = 1.
  string user_name = 2.
  string nas_ip = 3.
  string nas_port = 4.
  string nas_id = 5.
  string calling_station_id = 6.
  string called_station_id = 7.
  string framed_ip = 8.
  string framed_ipv6_prefix = 9.

  AcctStatusType status_type = 10.
  uint32 auth_type = 11.
  uint64 session_time = 12.
  uint64 input_octets = 13.
  uint64 output_octets = 14.
  uint64 input_packets = 15.
  uint64 output_packets = 16.
  uint32 terminate_cause = 17.
  string acct_delay_time = 18.

  // EAP
  string eap_type = 19.
  string eap_identity = 20.

  // Multi-session
  string multi_session_id = 21.
  uint32 link_count = 22.

  // Vendor-specific
  map<string, string> vendor_attributes = 23.
}

enum AcctStatusType {
  ACCT_STATUS_UNSPECIFIED = 0.
  ACCT_STATUS_START = 1.
  ACCT_STATUS_STOP = 2.
  ACCT_STATUS_INTERIM = 3.
  ACCT_STATUS_ACCOUNTING_ON = 7.
  ACCT_STATUS_ACCOUNTING_OFF = 8.
}

// ============================================================
// CWMP Event Record
// ============================================================

message CWMPEventRecord {
  string device_id = 1.
  string event_code = 2.              // "0 BOOTSTRAP", "1 BOOT", "2 PERIODIC", etc.
  string event_description = 3.
  repeated ParameterValue changed_parameters = 4.
  google.protobuf.Timestamp device_time = 5.
}

// ============================================================
// Syslog Record (RFC 5424)
// ============================================================

message SyslogRecord {
  uint32 version = 1.
  uint32 facility = 2.
  uint32 severity = 3.
  string hostname = 4.
  string app_name = 5.
  string proc_id = 6.
  string msg_id = 7.
  google.protobuf.Timestamp timestamp = 8.
  string structured_data = 9.         // SD-ELEMENTs as JSON
  string message = 10.
}

// ============================================================
// SNMP Trap Record
// ============================================================

message SNMPTrapRecord {
  string enterprise_oid = 1.
  string agent_addr = 2.
  uint32 generic_trap = 3.
  uint32 specific_trap = 4.
  google.protobuf.Timestamp timestamp = 5.
  repeated VarBind varbinds = 6.
}

message VarBind {
  string oid = 1.
  string value = 2.
  string type = 3.                    // "Integer", "OctetString", "ObjectIdentifier", etc.
}

// ============================================================
// DNS Record
// ============================================================

message DNSRecord {
  string query_name = 1.
  uint16 query_type = 2.              // A=1, AAAA=28, MX=15, etc.
  uint16 query_class = 3.
  string response_code = 4.           // NOERROR, NXDOMAIN, SERVFAIL, etc.
  repeated string answers = 5.
  uint32 response_time_ms = 6.
  bool truncated = 7.
  bool dnssec_validated = 8.
}

// ============================================================
// DHCP Record
// ============================================================

message DHCPRecord {
  enum DHCPMessageType {
    DHCP_TYPE_UNSPECIFIED = 0.
    DHCP_DISCOVER = 1.
    DHCP_OFFER = 2.
    DHCP_REQUEST = 3.
    DHCP_ACK = 5.
    DHCP_NAK = 6.
    DHCP_RELEASE = 7.
    DHCP_INFORM = 8.
  }
  DHCPMessageType message_type = 1.
  string client_mac = 2.
  string client_id = 3.
  string assigned_ip = 4.
  string server_ip = 5.
  string relay_ip = 6.
  uint32 lease_time = 7.
  repeated Option options = 8.
}

message Option {
  uint32 code = 1.
  string value = 2.
}

// ============================================================
// HTTP Proxy Record
// ============================================================

message HTTPProxyRecord {
  string method = 1.
  string url = 2.
  string host = 3.
  string path = 4.
  uint32 status_code = 5.
  uint64 request_bytes = 6.
  uint64 response_bytes = 7.
  uint32 response_time_ms = 8.
  string user_agent = 9.
  string referer = 10.
  string mime_type = 11.
  string category = 12.               // Content category
  bool blocked = 13.
  string block_reason = 14.
}

// ============================================================
// Firewall Record
// ============================================================

message FirewallRecord {
  enum Action {
    ACTION_UNSPECIFIED = 0.
    ACTION_ALLOW = 1.
    ACTION_DENY = 2.
    ACTION_REJECT = 3.
    ACTION_DROP = 4.
    ACTION_LOG = 5.
  }
  Action action = 1.
  string rule_id = 2.
  string rule_name = 3.
  string src_ip = 4.
  string dst_ip = 5.
  uint32 src_port = 6.
  uint32 dst_port = 7.
  uint32 protocol = 8.
  uint64 bytes = 9.
  uint64 packets = 10.
  string interface_in = 11.
  string interface_out = 12.
  string direction = 13.              // "in", "out", "internal"
}
```

### 4.2 Collector & Pipeline Configuration

```protobuf
// contracts/proto/moonwitness/isp/telemetry/v1/collector.proto
syntax = "proto3";
package moonwitness.isp.telemetry.v1;

import "moonwitness/base/v1/base.proto";
import "moonwitness/isp/telemetry/v1/telemetry.proto";
import "google/protobuf/duration.proto";

message CollectorSpec {
  string collector_id = 1.
  string name = 2.
  string node_id = 3.                 // Where this collector runs

  // Input listeners
  repeated ListenerConfig listeners = 4.

  // Processing pipeline
  PipelineConfig pipeline = 5.

  // Output sinks
  repeated SinkConfig sinks = 6.

  // Observability
  ObservabilityConfig observability = 7.
}

message ListenerConfig {
  string listener_id = 1.
  string name = 2.
  TelemetrySource source = 3.
  string listen_address = 4.          // "0.0.0.0:2055", "0.0.0.0:6343"

  // NetFlow/IPFIX specific
  NetFlowConfig netflow = 5.

  // Syslog specific
  SyslogConfig syslog = 6.

  // SNMP specific
  SNMPConfig snmp = 7.

  // TLS
  CertificateRef tls_cert = 8.
  CertificateRef ca_cert = 9.
  bool require_client_cert = 10.
}

message NetFlowConfig {
  enum Version {
    NETFLOW_VERSION_UNSPECIFIED = 0.
    NETFLOW_V5 = 5.
    NETFLOW_V9 = 9.
    IPFIX = 10.
  }
  Version version = 1.
  uint32 template_refresh_timeout_sec = 2.
  bool require_template = 3.
  map<uint32, string> enterprise_templates = 4.  // Enterprise ID -> template ref
}

message SyslogConfig {
  enum Protocol {
    SYSLOG_PROTO_UNSPECIFIED = 0.
    SYSLOG_UDP = 1.
    SYSLOG_TCP = 2.
    SYSLOG_TLS = 3.                   // RFC 5425
    SYSLOG_RELP = 4.                  // RELP
  }
  Protocol protocol = 1.
  bool parse_structured_data = 2.
  string default_facility = 3.
}

message SNMPConfig {
  string community = 1.               // For v1/v2c
  string username = 2.                // For v3
  string auth_protocol = 3.           // "MD5", "SHA", "SHA256"
  string auth_password_ref = 4.       // SecretRef
  string priv_protocol = 5.           // "DES", "AES", "AES256"
  string priv_password_ref = 6.       // SecretRef
  string engine_id = 7.
}

message PipelineConfig {
  // Sampling
  SamplingConfig sampling = 1.

  // Enrichment
  repeated EnrichmentStage enrichment = 2.

  // Filtering
  repeated FilterRule filters = 3.

  // Aggregation
  repeated AggregationRule aggregations = 4.

  // Anomaly detection
  repeated AnomalyRule anomalies = 5.

  // Transformation
  repeated TransformRule transforms = 6.
}

message SamplingConfig {
  enum Strategy {
    SAMPLING_UNSPECIFIED = 0.
    SAMPLING_NONE = 1.
    SAMPLING_DETERMINISTIC = 2.       // Hash-based
    SAMPLING_PROBABILISTIC = 3.       // Random
    SAMPLING_ADAPTIVE = 4.            // Rate-based
  }
  Strategy strategy = 1.
  uint32 rate = 2.                    // Per-mille (0-1000)
  string key_fields = 3.              // Comma-separated fields for deterministic
}

message EnrichmentStage {
  string stage_id = 1.
  string name = 2.
  EnrichmentType type = 3.
  map<string, string> config = 4.
  google.protobuf.Duration cache_ttl = 5.
}

enum EnrichmentType {
  ENRICHMENT_UNSPECIFIED = 0.
  ENRICHMENT_SUBSCRIBER_LOOKUP = 1.   // RADIUS session -> subscriber
  ENRICHMENT_GEOIP = 2.               // MaxMind/DB-IP
  ENRICHMENT_ASN = 3.                 // IP -> ASN
  ENRICHMENT_THREAT_INTEL = 4.        // AbuseIPDB, AlienVault, etc.
  ENRICHMENT_APP_ID = 5.              // nDPI, L7 filter
  ENRICHMENT_CUSTOM = 6.              // Lua/WASM script
}

message FilterRule {
  string rule_id = 1.
  string name = 2.
  string condition = 3.               // CEL expression
  FilterAction action = 4.
  int32 priority = 5.
}

enum FilterAction {
  FILTER_ACTION_UNSPECIFIED = 0.
  FILTER_ACTION_DROP = 1.
  FILTER_ACTION_KEEP = 2.
  FILTER_ACTION_SAMPLE = 3.           // Override sampling rate
  FILTER_ACTION_TAG = 4.              // Add tags
}

message AggregationRule {
  string rule_id = 1.
  string name = 2.
  repeated string group_by = 3.       // Fields to group by
  repeated AggregationMetric metrics = 4.
  google.protobuf.Duration window = 5.
  google.protobuf.Duration emit_interval = 6.
}

message AggregationMetric {
  string name = 1.
  AggregationType type = 2.
  string field = 3.
  map<string, string> percentiles = 4.  // For histogram: "p50", "p95", "p99"
}

enum AggregationType {
  AGG_TYPE_UNSPECIFIED = 0.
  AGG_TYPE_COUNT = 1.
  AGG_TYPE_SUM = 2.
  AGG_TYPE_MIN = 3.
  AGG_TYPE_MAX = 4.
  AGG_TYPE_AVG = 5.
  AGG_TYPE_HISTOGRAM = 6.
  AGG_TYPE_UNIQUE_COUNT = 7.          // HyperLogLog
  AGG_TYPE_RATE = 8.                  // Per second
}

message AnomalyRule {
  string rule_id = 1.
  string name = 2.
  AnomalyType type = 3.
  map<string, string> config = 4.
  string notification_channel = 5.    // Reference to notification config
  Severity severity = 6.
}

enum AnomalyType {
  ANOMALY_UNSPECIFIED = 0.
  ANOMALY_THRESHOLD = 1.              // Value > threshold
  ANOMALY_RATE_OF_CHANGE = 2.         // Sudden spike/drop
  ANOMALY_CARDINALITY = 3.            // Unique count explosion
  ANOMALY_BEHAVIORAL = 4.             // ML-based baseline deviation
  ANOMALY_DDOS = 5.                   // DDoS pattern detection
  ANOMALY_SCAN = 6.                   // Port scan / host scan
  ANOMALY_DATA_EXFIL = 7.             // Large outbound transfers
}

enum Severity {
  SEVERITY_UNSPECIFIED = 0.
  SEVERITY_INFO = 1.
  SEVERITY_WARNING = 2.
  SEVERITY_CRITICAL = 3.
  SEVERITY_EMERGENCY = 4.
}

message TransformRule {
  string rule_id = 1.
  string name = 2.
  string script = 3.                  // Lua/WASM/CEL
  map<string, string> output_fields = 4.
}

message SinkConfig {
  string sink_id = 1.
  string name = 2.
  SinkType type = 3.
  map<string, string> config = 4.
  repeated string filter_tags = 5.    // Only events with these tags
  google.protobuf.Duration buffer_timeout = 6.
  uint32 buffer_size = 7.
  uint32 batch_size = 8.
  RetryConfig retry = 9.
}

enum SinkType {
  SINK_TYPE_UNSPECIFIED = 0.
  SINK_TYPE_CLICKHOUSE = 1.           // Hot storage (flows, metrics)
  SINK_TYPE_POSTGRESQL = 2.           // Warm storage (events, alerts)
  SINK_TYPE_S3_PARQUET = 3.           // Cold storage (archive)
  SINK_TYPE_KAFKA = 4.                // Stream processing
  SINK_TYPE_PROMETHEUS = 5.           // Metrics pushgateway
  SINK_TYPE_LOKI = 6.                 // Logs
  SINK_TYPE_OTLP = 7.                 // OTel collector
  SINK_TYPE_WEBHOOK = 8.              // Custom HTTP endpoint
  SINK_TYPE_MOONWITNESS_OUTBOX = 9.   // Moonwitness event outbox
}

message RetryConfig {
  uint32 max_retries = 1.
  google.protobuf.Duration initial_backoff = 2.
  google.protobuf.Duration max_backoff = 3.
  double backoff_multiplier = 4.
  uint32 max_elapsed_time_sec = 5.
}

message ObservabilityConfig {
  bool enable_metrics = 1.
  bool enable_tracing = 2.
  bool enable_profiling = 3.
  uint32 sample_rate = 4.
  string metrics_path = 5.
}
```

### 4.3 Query API for Board

```protobuf
// contracts/proto/moonwitness/isp/telemetry/v1/query.proto
syntax = "proto3";
package moonwitness.isp.telemetry.v1;

import "moonwitness/base/v1/base.proto";
import "google/protobuf/timestamp.proto";
import "google/protobuf/struct.proto";

service TelemetryQuery {
  // Flow search
  rpc SearchFlows(SearchFlowsRequest) returns (SearchFlowsResponse);
  rpc GetFlow(GetFlowRequest) returns (FlowRecord);
  rpc GetFlowAggregations(GetFlowAggregationsRequest) returns (GetFlowAggregationsResponse);

  // Top talkers / conversations
  rpc GetTopTalkers(GetTopTalkersRequest) returns (GetTopTalkersResponse);
  rpc GetTopConversations(GetTopConversationsRequest) returns (GetTopConversationsResponse);

  // Subscriber usage
  rpc GetSubscriberUsage(GetSubscriberUsageRequest) returns (GetSubscriberUsageResponse);
  rpc GetSubscriberFlows(GetSubscriberFlowsRequest) returns (stream FlowRecord);

  // DDoS / anomaly detection
  rpc GetAnomalies(GetAnomaliesRequest) returns (GetAnomaliesResponse);
  rpc GetDDoSAlerts(GetDDoSAlertsRequest) returns (GetDDoSAlertsResponse);

  // Real-time streaming (WebSocket/SSE)
  rpc StreamFlows(StreamFlowsRequest) returns (stream FlowRecord);
  rpc StreamAnomalies(StreamAnomaliesRequest) returns (stream AnomalyAlert);

  // Export
  rpc ExportFlows(ExportFlowsRequest) returns (ExportFlowsResponse);
}

message SearchFlowsRequest {
  base.TenantContext tenant = 1.
  google.protobuf.Timestamp start_time = 2.
  google.protobuf.Timestamp end_time = 3.
  string filter = 4.                  // CEL expression
  repeated string fields = 5.         // Fields to return
  uint32 limit = 6.
  uint32 offset = 7.
  string sort_by = 8.
  bool sort_desc = 9.
}

message SearchFlowsResponse {
  repeated FlowRecord flows = 1.
  uint64 total_count = 2.
  string next_page_token = 3.
  google.protobuf.Timestamp query_time = 4.
}

message GetTopTalkersRequest {
  base.TenantContext tenant = 1.
  google.protobuf.Timestamp start_time = 2.
  google.protobuf.Timestamp end_time = 3.
  TopTalkerDimension dimension = 4.   // SRC_IP, DST_IP, SRC_ASN, DST_ASN, SUBSCRIBER
  uint32 limit = 5.
  string filter = 6.
}

enum TopTalkerDimension {
  TOP_TALKER_UNSPECIFIED = 0.
  TOP_TALKER_SRC_IP = 1.
  TOP_TALKER_DST_IP = 2.
  TOP_TALKER_SRC_ASN = 3.
  TOP_TALKER_DST_ASN = 4.
  TOP_TALKER_SUBSCRIBER = 5.
  TOP_TALKER_APPLICATION = 6.
}

message TopTalkerEntry {
  string key = 1.
  string label = 2.
  uint64 bytes = 3.
  uint64 packets = 4.
  uint64 flows = 5.
  uint32 unique_dst_count = 6.
  uint32 unique_src_count = 7.
}

message GetTopTalkersResponse {
  repeated TopTalkerEntry entries = 1.
}

message AnomalyAlert {
  string alert_id = 1.
  string rule_id = 2.
  string rule_name = 3.
  Severity severity = 4.
  google.protobuf.Timestamp detected_at = 5.
  string description = 6.
  map<string, string> context = 7.
  base.TenantContext tenant = 8.
}

message GetAnomaliesRequest {
  base.TenantContext tenant = 1.
  google.protobuf.Timestamp start_time = 2.
  google.protobuf.Timestamp end_time = 3.
  repeated Severity severities = 4.
  repeated string rule_ids = 5.
  uint32 limit = 6.
}

message GetAnomaliesResponse {
  repeated AnomalyAlert alerts = 1.
  uint64 total_count = 2.
}
```

---

## 5. Cloud-Agent Extended for ISP Services

### 5.1 Unified Service Spec

```protobuf
// contracts/proto/moonwitness/cloud/v1/isp_extensions.proto
syntax = "proto3";
package moonwitness.cloud.v1;

import "moonwitness/base/v1/base.proto";
import "moonwitness/isp/radius/v1/radius.proto";
import "moonwitness/isp/acs/v1/server.proto";
import "moonwitness/isp/telemetry/v1/collector.proto";

message ServiceSpec {
  // ... existing fields ...

  // ISP service extensions (oneof)
  oneof isp_service {
    radiusv1.RADIUSServerSpec radius_server = 100;
    acsv1.ACSServerSpec acs_server = 101;
    telemetryv1.CollectorSpec telemetry_collector = 102;
  }
}

message ObservedState {
  // ... existing fields ...

  // ISP service status extensions (oneof)
  oneof isp_status {
    radiusv1.RADIUSServerStatus radius_status = 100;
    acsv1.ACSServerStatus acs_status = 101;
    telemetryv1.CollectorStatus telemetry_status = 102;
  }
}
```

### 5.2 Agent Runtime Adapters

```go
// services/cloud-agent/internal/runtime/adapter.go
package runtime

type Adapter interface {
    // Lifecycle
    Init(ctx context.Context, spec *cloudv1.ServiceSpec) error
    Start(ctx context.Context) error
    Stop(ctx context.Context) error
    Reload(ctx context.Context, spec *cloudv1.ServiceSpec) error

    // Health
    Health(ctx context.Context) *basev1.HealthStatus
    Statistics(ctx context.Context) *basev1.ServerStatistics

    // ISP-specific
    // RADIUS
    HandleCoA(ctx context.Context, req *radiusv1.CoARequest) (*radiusv1.CoAResponse, error)
    HandleDisconnect(ctx context.Context, req *radiusv1.DisconnectRequest) (*radiusv1.DisconnectResponse, error)
    RegisterClient(ctx context.Context, client *radiusv1.RADIUSClientRef) error
    UnregisterClient(ctx context.Context, clientID string) error

    // ACS
    SendConnectionRequest(ctx context.Context, req *acsv1.ConnectionRequest) (*acsv1.ConnectionRequestResponse, error)
    GetParameterValues(ctx context.Context, req *acsv1.GetParameterValuesRequest) (*acsv1.GetParameterValuesResponse, error)
    SetParameterValues(ctx context.Context, req *acsv1.SetParameterValuesRequest) (*acsv1.SetParameterValuesResponse, error)
    RebootDevice(ctx context.Context, req *acsv1.RebootRequest) (*acsv1.RebootResponse, error)
    DownloadFirmware(ctx context.Context, req *acsv1.DownloadRequest) (*acsv1.DownloadResponse, error)
    StageFirmware(ctx context.Context, req *acsv1.StageFirmwareRequest) (*acsv1.StageFirmwareResponse, error)

    // Telemetry
    GetFlowStats(ctx context.Context) (*telemetryv1.FlowStatistics, error)
    TriggerEnrichmentRefresh(ctx context.Context) error
}

// Adapter registry
var adapters = map[string]func() Adapter{
    "docker":        func() Adapter { return &DockerAdapter{} },
    "systemd":       func() Adapter { return &SystemdAdapter{} },
    "nginx":         func() Adapter { return &NginxAdapter{} },
    "radius":        func() Adapter { return &RADIUSAdapter{} },
    "acs":           func() Adapter { return &ACSAdapter{} },
    "telemetry":     func() Adapter { return &TelemetryAdapter{} },
}
```

### 5.3 RADIUS Adapter Implementation Strategy

```go
// services/cloud-agent/internal/runtime/radius_adapter.go
package runtime

import (
    "github.com/pion/dtls/v2"
    "github.com/pion/turn/v3"
    "layeh.com/radius"
    "layeh.com/radius/rfc2865"
    "layeh.com/radius/rfc2866"
    "layeh.com/radius/rfc3579"
    "layeh.com/radius/rfc5176"
)

type RADIUSAdapter struct {
    authServer    *radius.Server
    acctServer    *radius.Server
    coaServer     *radius.Server
    dtlsListener  *dtls.Listener
    sessionStore  SessionStore
    secretStore   SecretStore
    certManager   CertificateManager
    metrics       *prometheus.Registry
    tracer        trace.Tracer
}

func (a *RADIUSAdapter) Init(ctx context.Context, spec *cloudv1.ServiceSpec) error {
    radiusSpec := spec.GetRadiusServer()

    // Parse transport config
    switch radiusSpec.Transport.Type {
    case radiusv1.TransportType_TRANSPORT_UDP:
        a.initUDP(radiusSpec)
    case radiusv1.TransportType_TRANSPORT_TLS, radiusv1.TransportType_TRANSPORT_DTLS:
        a.initDTLS(radiusSpec)
    }

    // Load clients
    for _, client := range radiusSpec.Clients {
        secret, err := a.secretStore.Get(client.SharedSecret)
        if err != nil {
            return err
        }
        a.sessionStore.AddClient(client.IpAddress, secret, client)
    }

    // Load realms & policies
    a.loadRealms(radiusSpec.Realms)
    a.loadPolicies(radiusSpec.Policies)

    // Start servers
    go a.authServer.ListenAndServe()
    go a.acctServer.ListenAndServe()
    go a.coaServer.ListenAndServe()

    return nil
}

func (a *RADIUSAdapter) handleAccessRequest(w radius.ResponseWriter, r *radius.Request) {
    ctx, span := a.tracer.Start(r.Context(), "RADIUS.AccessRequest")
    defer span.End()

    // Extract attributes
    userName := rfc2865.UserName_GetString(r.Packet)
    nasIP := rfc2865.NASIPAddress_GetString(r.Packet)
    callingStation := rfc2865.CallingStationID_GetString(r.Packet)

    // Find client
    client, ok := a.sessionStore.GetClient(r.RemoteAddr().String())
    if !ok {
        a.sendReject(w, r, "Unknown NAS")
        return
    }

    // Verify Message-Authenticator
    if !rfc3579.MessageAuthenticator_Validate(r.Packet, client.SharedSecret) {
        a.sendReject(w, r, "Invalid Message-Authenticator")
        return
    }

    // Determine realm
    realm := a.resolveRealm(userName, client.DefaultRealm)

    // Apply authentication policy
    result := a.applyAuthPolicy(ctx, realm, r.Packet)

    // Build response
    switch result.Action {
    case AuthActionAccept:
        a.sendAccept(w, r, result.ReplyAttributes)
    case AuthActionReject:
        a.sendReject(w, r, result.Message)
    case AuthActionChallenge:
        a.sendChallenge(w, r, result.EAPData)
    }

    // Emit accounting start if accepted
    if result.Action == AuthActionAccept {
        a.emitAccountingStart(ctx, userName, nasIP, result.SessionID)
    }

    // Report to telemetry
    a.reportAuthEvent(ctx, AuthEvent{
        UserName: userName,
        NASIP: nasIP,
        Result: result.Action.String(),
        Latency: time.Since(start),
    })
}
```

### 5.4 ACS Adapter Implementation Strategy

```go
// services/cloud-agent/internal/runtime/acs_adapter.go
package runtime

import (
    "github.com/acs-go/acs"
    "github.com/acs-go/cwmp"
)

type ACSAdapter struct {
    server       *acs.Server
    deviceStore  DeviceStore
    firmwareStore FirmwareStore
    sessionMgr   *SessionManager
    provisioner  *Provisioner
    metrics      *prometheus.Registry
    tracer       trace.Tracer
}

func (a *ACSAdapter) Init(ctx context.Context, spec *cloudv1.ServiceSpec) error {
    acsSpec := spec.GetAcsServer()

    // Configure server
    a.server = acs.NewServer(acs.Config{
        ListenAddr: acsSpec.ListenAddress,
        PublicURL:  acsSpec.PublicURL,
        TLSConfig:  a.buildTLSConfig(acsSpec.Transport),
        AuthConfig: a.buildAuthConfig(acsSpec.Auth),
        DataModel:  a.loadDataModel(acsSpec.DataModel),
    })

    // Register handlers
    a.server.OnInform(a.handleInform)
    a.server.OnTransferComplete(a.handleTransferComplete)
    a.server.OnAutonomousTransferComplete(a.handleAutoTransferComplete)
    a.server.OnDUStateChangeComplete(a.handleDUStateChange)

    // Load provisioning profiles
    a.provisioner.LoadProfiles(acsSpec.Provisioning.Profiles)

    // Load firmware rules
    a.firmwareStore.LoadRules(acsSpec.Firmware)

    // Start server
    go a.server.ListenAndServe()

    // Start periodic inform scheduler
    go a.schedulePeriodicInforms(acsSpec.Inform)

    return nil
}

func (a *ACSAdapter) handleInform(ctx context.Context, req *cwmp.InformRequest) (*cwmp.InformResponse, error) {
    // Device bootstrap / periodic inform
    device := a.deviceStore.GetOrCreate(req.DeviceID)

    // Update device parameters
    device.UpdateParameters(req.ParameterList)

    // Check if provisioning needed
    if device.NeedsProvisioning() {
        profile := a.provisioner.MatchProfile(device)
        if profile != nil {
            a.applyProfile(ctx, device, profile)
        }
    }

    // Check firmware updates
    a.checkFirmwareUpdate(ctx, device)

    // Return response with any queued RPCs
    queuedRPCs := a.sessionMgr.GetQueuedRPCs(device.ID)
    return &cwmp.InformResponse{
        MaxEnvelopes: 1,
        RPCs:         queuedRPCs,
    }, nil
}

func (a *ACSAdapter) SendConnectionRequest(ctx context.Context, req *acsv1.ConnectionRequest) error {
    // Force device to connect (RFC 3046)
    return a.server.SendConnectionRequest(req.DeviceID, acs.ConnectionRequest{
        Username: req.Username,
        Password: a.secretStore.Get(req.PasswordRef),
        URL:      req.URL,
    })
}
```

### 5.5 Telemetry Adapter Implementation Strategy

```go
// services/cloud-agent/internal/runtime/telemetry_adapter.go
package runtime

import (
    "github.com/ClickHouse/clickhouse-go/v2"
    "github.com/prometheus/client_golang/prometheus"
    "go.opentelemetry.io/otel/exporters/otlp/otlpmetric/otlpmetricgrpc"
    "go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc"
)

type TelemetryAdapter struct {
    collectors    map[string]*Collector
    clickhouse    clickhouse.Conn
    kafka         *kafka.Writer
    otelMetrics   *metric.MeterProvider
    otelTraces    *trace.TracerProvider
    lokiClient    *loki.Client
    enrichers     []Enricher
    aggregators   []Aggregator
    anomalyEngine *AnomalyEngine
    metrics       *prometheus.Registry
}

func (a *TelemetryAdapter) Init(ctx context.Context, spec *cloudv1.ServiceSpec) error {
    telSpec := spec.GetTelemetryCollector()

    // Initialize ClickHouse for hot storage
    a.clickhouse = clickhouse.OpenDB(&clickhouse.Options{
        Addr: []string{telSpec.Sinks.ClickHouse.Address},
        Auth: clickhouse.Auth{
            Database: telSpec.Sinks.ClickHouse.Database,
            Username: telSpec.Sinks.ClickHouse.Username,
            Password: a.secretStore.Get(telSpec.Sinks.ClickHouse.PasswordRef),
        },
    })

    // Initialize enrichers
    a.enrichers = []Enricher{
        NewSubscriberEnricher(a.radiusSessionStore),
        NewGeoIPEnricher(telSpec.Enrichment.GeoIP.DatabasePath),
        NewASNEnricher(telSpec.Enrichment.ASN.DatabasePath),
        NewThreatIntelEnricher(telSpec.Enrichment.ThreatIntel.APIKeyRef),
        NewAppIDEnricher(telSpec.Enrichment.AppID.LibraryPath),
    }

    // Initialize aggregators
    a.aggregators = []Aggregator{
        NewFlowAggregator(a.clickhouse, telSpec.Aggregations),
        NewMetricAggregator(a.otelMetrics, telSpec.Aggregations),
    }

    // Initialize anomaly detection
    a.anomalyEngine = NewAnomalyEngine(telSpec.Anomalies)

    // Start listeners
    for _, listener := range telSpec.Listeners {
        collector := a.createCollector(listener)
        a.collectors[listener.ListenerID] = collector
        go collector.Run(ctx)
    }

    // Start pipeline
    go a.runPipeline(ctx)

    return nil
}

func (a *TelemetryAdapter) runPipeline(ctx context.Context) {
    for {
        select {
        case <-ctx.Done():
            return
        case envelope := <-a.inputChan:
            // Enrich
            for _, enricher := range a.enrichers {
                enricher.Enrich(ctx, envelope)
            }

            // Filter
            if a.shouldDrop(envelope) {
                continue
            }

            // Aggregate
            for _, agg := range a.aggregators {
                agg.Process(envelope)
            }

            // Anomaly detection
            alerts := a.anomalyEngine.Check(envelope)
            for _, alert := range alerts {
                a.emitAlert(ctx, alert)
            }

            // Sink
            for _, sink := range a.sinks {
                sink.Write(envelope)
            }
        }
    }
}
```

---

## 6. Conformance Test Framework

### 6.1 Shared Test Fixtures

```json
// contracts/conformance/radius/access_accept.json
{
  "case": "radius-access-accept-eap-tls",
  "description": "EAP-TLS authentication succeeds with valid client cert",
  "input": {
    "packet": {
      "code": "Access-Request",
      "identifier": 42,
      "attributes": [
        { "type": "User-Name", "value": "subscriber@example.com" },
        { "type": "NAS-IP-Address", "value": "10.0.1.1" },
        { "type": "Calling-Station-Id", "value": "00:11:22:33:44:55" },
        { "type": "EAP-Message", "value": "BASE64_EAP_TLS_START" },
        { "type": "Message-Authenticator", "value": "BASE64_AUTHENTICATOR" }
      ]
    },
    "client": {
      "ip": "10.0.1.1",
      "shared_secret": "testing123",
      "nas_identifier": "NAS-001"
    },
    "realm": {
      "name": "example.com",
      "backend": "internal",
      "eap_tls_ca": "ca-cert-ref"
    }
  },
  "expect": {
    "response_code": "Access-Accept",
    "reply_attributes": [
      { "type": "Service-Type", "value": "Framed-User" },
      { "type": "Framed-Protocol", "value": "PPP" },
      { "type": "Filter-Id", "value": "premium-plan" }
    ],
    "session_created": true,
    "accounting_start_emitted": true,
    "forbidden_in_logs": ["User-Password", "EAP-Message"]
  }
}
```

```json
// contracts/conformance/acs/bootstrap_inform.json
{
  "case": "acs-bootstrap-inform-provisioning",
  "description": "Device bootstrap inform triggers provisioning profile match",
  "input": {
    "inform": {
      "device_id": "CPE-ABC123",
      "event_code": "0 BOOTSTRAP",
      "parameters": [
        { "name": "Device.DeviceInfo.Manufacturer", "value": "VendorX" },
        { "name": "Device.DeviceInfo.ModelName", "value": "ModelY" },
        { "name": "Device.DeviceInfo.SoftwareVersion", "value": "1.0.0" },
        { "name": "Device.DeviceInfo.SerialNumber", "value": "CPE-ABC123" }
      ]
    },
    "profiles": [
      {
        "profile_id": "vendorx-modely",
        "device_model": "ModelY",
        "firmware_version": "1\\.0\\.0",
        "parameter_templates": ["template-wan-pppoe", "template-wifi-default"]
      }
    ]
  },
  "expect": {
    "inform_response": {
      "max_envelopes": 1,
      "queued_rcps": [
        {
          "method": "SetParameterValues",
          "parameters": ["Device.WAN.1.Username", "Device.WAN.1.Password"]
        },
        {
          "method": "SetParameterValues",
          "parameters": ["Device.WiFi.SSID.1.Enable", "Device.WiFi.SSID.1.SSID"]
        }
      ]
    },
    "device_provisioned": true,
    "firmware_check_triggered": true
  }
}
```

```json
// contracts/conformance/telemetry/flow_enrichment.json
{
  "case": "telemetry-flow-subscriber-enrichment",
  "description": "Flow record enriched with subscriber context from RADIUS session",
  "input": {
    "flow": {
      "src_ip": "100.64.1.50",
      "dst_ip": "8.8.8.8",
      "src_port": 54321,
      "dst_port": 53,
      "protocol": 17,
      "packets": 2,
      "bytes": 180,
      "start_ms": 1701782400000,
      "end_ms": 1701782400050
    },
    "radius_session": {
      "framed_ip": "100.64.1.50",
      "user_name": "subscriber@example.com",
      "nas_id": "BRAS-01",
      "calling_station_id": "00:11:22:33:44:55",
      "session_id": "ABCD1234",
      "service_plan": "premium-1g"
    }
  },
  "expect": {
    "enrichment": {
      "subscriber_id": "sub_123",
      "subscriber_name": "subscriber@example.com",
      "service_plan": "premium-1g",
      "nas_id": "BRAS-01",
      "nas_ip": "10.0.1.1",
      "realm": "example.com",
      "src_asn": "AS12345",
      "dst_asn": "AS15169",
      "src_country": "ID",
      "dst_country": "US",
      "app_name": "DNS",
      "app_category": "Network",
      "app_confidence": 100
    }
  }
}
```

### 6.2 Conformance Test Runner

```go
// services/cloud-agent/internal/conformance/runner.go
package conformance

import (
    "encoding/json"
    "testing"

    "github.com/google/go-cmp/cmp"
    "google.golang.org/protobuf/testing/protocmp"
    "google.golang.org/protobuf/proto"
)

func RunConformanceTests(t *testing.T, adapter Adapter) {
    fixtures, err := filepath.Glob("contracts/conformance/**/*.json")
    if err != nil {
        t.Fatal(err)
    }

    for _, fixture := range fixtures {
        t.Run(filepath.Base(fixture), func(t *testing.T) {
            data, _ := os.ReadFile(fixture)
            var tc TestCase
            json.Unmarshal(data, &tc)

            // Execute test case against adapter
            result := adapter.ExecuteTestCase(tc.Input)

            // Compare with expected
            if diff := cmp.Diff(tc.Expect, result, protocmp.Transform()); diff != "" {
                t.Errorf("Conformance mismatch (-want +got):\n%s", diff)
            }
        })
    }
}

// Run in both Go and TS (via vitest)
```

```typescript
// packages/cloud-contract/conformance/runner.ts
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { globSync } from 'glob';
import { RadiusAdapter } from '@moonwitness/cloud-agent-node'; // WASM or native binding

const adapter = new RadiusAdapter();

const fixtures = globSync('contracts/conformance/radius/*.json');

for (const fixture of fixtures) {
  const tc = JSON.parse(readFileSync(fixture, 'utf-8'));

  it(tc.case, async () => {
    const result = await adapter.executeTestCase(tc.input);
    expect(result).toMatchObject(tc.expect);
  });
}
```

---

## 7. Multi-Tenancy & Isolation

### 7.1 Tenant Model in Contracts

```protobuf
// All ISP resources include tenant context
message RADIUSServerSpec {
  string server_id = 1;
  base.TenantContext tenant = 2;      // REQUIRED
  // ...
}

message ACSServerSpec {
  string server_id = 1;
  base.TenantContext tenant = 2;      // REQUIRED
  // ...
}

message CollectorSpec {
  string collector_id = 1;
  base.TenantContext tenant = 2;      // REQUIRED
  // ...
}
```

### 7.2 Isolation Enforcement

| Layer             | Mechanism                                                         |
| ----------------- | ----------------------------------------------------------------- |
| **Control-plane** | Row-level security in PostgreSQL (RLS policies on `tenant_id`)    |
| **Contract**      | `TenantContext` required in all requests; validated by middleware |
| **Data-plane**    | Agent enforces tenant isolation per listener/collector            |
| **Runtime**       | Network namespaces / cgroups per tenant (future)                  |
| **Secrets**       | Per-tenant secret namespaces in Vault                             |
| **Certificates**  | Per-tenant CA hierarchies                                         |
| **Metrics**       | Tenant labels on all Prometheus metrics                           |
| **Logs**          | Tenant ID in structured log fields                                |
| **Traces**        | Tenant ID as baggage                                              |

---

## 8. High Availability Design

### 8.1 RADIUS HA

```
┌─────────────────────────────────────────────────────────────┐
                    VRRP / Keepalived VIP
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
   ┌─────────┐           ┌─────────┐           ┌─────────┐
   │RADIUS 1 │◄──Sync──►│RADIUS 2 │◄──Sync──►│RADIUS 3 │
   │(Active) │  Sessions │(Standby)│  Sessions │(Standby)│
   └────┬────┘           └────┬────┘           └────┬────┘
        │                     │                     │
        └─────────────────────┼─────────────────────┘
                              ▼
                    ┌─────────────────┐
                    │  Shared Secret  │
                    │  (Vault/Etcd)   │
                    └─────────────────┘
```

- **Session replication**: Custom protocol over dedicated sync port
- **State**: Active sessions, rate-limit counters, CoA pending
- **Failover**: < 100ms (VRRP) + session sync
- **Split-brain prevention**: Fencing token in contract

### 8.2 ACS HA

```
┌─────────────────────────────────────────────────────────────┐
                    Load Balancer (L4/L7)
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
   ┌─────────┐           ┌─────────┐           ┌─────────┐
   │ ACS 1   │◄──Sync──►│ ACS 2   │◄──Sync──►│ ACS 3   │
   │         │  Device  │         │  Device  │         │
   │         │  Sessions│         │  Sessions│         │
   └────┬────┘           └────┬────┘           └────┬────┘
        │                     │                     │
        └─────────────────────┼─────────────────────┘
                              ▼
                    ┌─────────────────┐
                    │  Shared State   │
                    │  (Redis Cluster)│
                    └─────────────────┘
```

- **Session state**: Device sessions, pending RPCs, firmware jobs in Redis
- **Sticky sessions**: By device ID (consistent hashing)
- **Firmware staging**: Shared object storage (S3/MinIO)

### 8.3 Telemetry HA

```
┌─────────────────────────────────────────────────────────────┐
                    Anycast / Load Balancer
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
   ┌─────────┐           ┌─────────┐           ┌─────────┐
   │Collector│           │Collector│           │Collector│
   │   1     │           │   2     │           │   3     │
   └────┬────┘           └────┬────┘           └────┬────┘
        │                     │                     │
        └─────────────────────┼─────────────────────┘
                              ▼
                    ┌─────────────────┐
                    │  Kafka /        │
                    │  ClickHouse     │
                    │  Cluster        │
                    └─────────────────┘
```

- **Collectors**: Stateless, horizontally scalable
- **Kafka**: Partitioned by tenant + source
- **ClickHouse**: ReplicatedMergeTree for HA
- **Deduplication**: Event ID based (UUIDv7)

---

## 9. Security Hardening

### 9.1 RADIUS Security

| Threat                    | Mitigation                                              |
| ------------------------- | ------------------------------------------------------- |
| Shared secret brute force | Enforce 256-bit secrets, rate-limit failed auth         |
| RADIUS spoofing           | Message-Authenticator mandatory, RadSec (TLS) preferred |
| EAP downgrade             | Disable PAP/CHAP, require EAP-TLS/TTLS/PEAP             |
| CoA abuse                 | mTLS + scoped tokens, audit all CoA                     |
| Session hijacking         | Short session timeouts, re-auth on IP change            |
| VSA injection             | Strict attribute dictionary, reject unknown VSA         |

### 9.2 ACS Security

| Threat               | Mitigation                                  |
| -------------------- | ------------------------------------------- |
| Device impersonation | Mutual TLS + certificate pinning            |
| Credential theft     | HTTP Digest (not Basic), short-lived nonces |
| Firmware tampering   | Signed firmware, checksum verification      |
| Parameter injection  | Schema validation, CEL policy engine        |
| DoS via Inform flood | Rate-limit per device, per subnet           |
| Queue exhaustion     | Max queued RPCs per device                  |

### 9.3 Telemetry Security

| Threat               | Mitigation                                          |
| -------------------- | --------------------------------------------------- |
| PII in flows         | Automatic redaction (IP masking, payload stripping) |
| Data exfiltration    | Egress controls, tenant isolation                   |
| Injection attacks    | Schema validation, size limits                      |
| Collector compromise | Read-only collectors, signed pipeline config        |
| Retention abuse      | Automated TTL enforcement, audit logs               |

---

## 10. Migration & Versioning Strategy

### 10.1 Contract Versioning

```
moonwitness.cloud.v1           → v2 (breaking)
moonwitness.isp.radius.v1      → v2 (breaking)
moonwitness.isp.acs.v1         → v2 (breaking)
moonwitness.isp.telemetry.v1   → v2 (breaking)
moonwitness.base.v1            → v2 (breaking, rare)
moonwitness.observability.v1   → v2 (breaking, rare)
```

**Rules**:

- Major version in package name (`v1`, `v2`)
- Minor versions additive only (new fields, new enums values)
- `buf breaking` enforced in CI against last release tag
- Deprecation period: 2 minor versions before removal
- Migration guide per major version

### 10.2 Agent Upgrade Protocol

```protobuf
message HandshakeRequest {
  // ...
  string agent_version = 2;
  string min_control_version = 3;
  repeated string supported_contract_versions = 4;  // ["v1", "v2"]
}

message HandshakeResponse {
  // ...
  string control_version = 2;
  repeated string supported_contract_versions = 3;
  UpgradeDirective upgrade = 4;
}

message UpgradeDirective {
  bool required = 1;
  string target_version = 2;
  string download_url = 3;
  string checksum = 4;
  google.protobuf.Duration grace_period = 5;
}
```

---

## 11. Implementation Roadmap

### Phase 0: Contract Foundation (Week 1-2)

- [ ] Define all protobuf packages
- [ ] Set up buf.yaml, buf.gen.yaml
- [ ] Generate Go + TS + Python
- [ ] CI: buf lint, buf breaking, conformance runner
- [ ] Commit generated code

### Phase 1: RADIUS Adapter (Week 2-4)

- [ ] RADIUS adapter skeleton with layeh/radius
- [ ] UDP + RadSec (DTLS) transport
- [ ] EAP-TLS, EAP-TTLS, EAP-PEAP
- [ ] CoA/Disconnect handling
- [ ] Session replication (HA)
- [ ] Conformance: 20+ test cases

### Phase 2: ACS Adapter (Week 4-6)

- [ ] ACS adapter with acs-go/cwmp
- [ ] CWMP method handlers
- [ ] Provisioning engine (CEL templates)
- [ ] Firmware management (staged rollout)
- [ ] Connection Request (force inform)
- [ ] HA with Redis session store
- [ ] Conformance: 15+ test cases

### Phase 3: Telemetry Pipeline (Week 6-8)

- [ ] Collector listeners (NetFlow, IPFIX, sFlow, Syslog, SNMP)
- [ ] Enrichment pipeline (GeoIP, ASN, Subscriber, Threat Intel, AppID)
- [ ] Aggregation engine (ClickHouse)
- [ ] Anomaly detection (threshold, behavioral, DDoS)
- [ ] Query API for Board
- [ ] Sinks: ClickHouse, PostgreSQL, S3, Kafka, OTLP, Loki
- [ ] Conformance: 10+ test cases

### Phase 4: Control-Plane Integration (Week 8-10)

- [ ] ORM addons: `orm-isp-radius`, `orm-isp-acs`, `orm-isp-telemetry`
- [ ] API routes for desired state management
- [ ] Board UI: RADIUS servers, ACS servers, Collectors, Devices, Flows
- [ ] Approval workflows for firmware, CoA, config changes
- [ ] Audit logging for all ISP actions

### Phase 5: Observability & Hardening (Week 10-12)

- [ ] OTel tracing across all adapters
- [ ] Prometheus metrics (RED + USE)
- [ ] Loki log aggregation with redaction
- [ ] Security audit (penetration test)
- [ ] Chaos engineering (failover, partition)
- [ ] Performance benchmarks
- [ ] SBOM + provenance for all binaries

### Phase 6: Production Readiness (Week 12-14)

- [ ] Disaster recovery drills
- [ ] Backup/restore for all state
- [ ] Capacity planning guide
- [ ] Runbooks for common operations
- [ ] Documentation (generated from contracts)
- [ ] Release: `cloud-agent/v1.0.0`, contracts `v1.0.0`

---

## 12. Decision Log (ADR Style)

| ADR     | Decision                                            | Rationale                                                |
| ------- | --------------------------------------------------- | -------------------------------------------------------- |
| ADR-001 | Protobuf + ConnectRPC for all contracts             | Polyglot, streaming, HTTP/1.1 compatible, mature tooling |
| ADR-002 | Control-plane owns desired, agent owns observed     | Prevents split-brain, enables reconciliation             |
| ADR-003 | No direct DB access for agents                      | Security, schema evolution, audit trail                  |
| ADR-004 | Generated code committed                            | Reproducible builds, no toolchain required for consumers |
| ADR-005 | Conformance tests in both languages                 | Catches drift, ensures behavioral parity                 |
| ADR-006 | RADIUS via layeh/radius + pion/dtls                 | Pure Go, no CGO, active maintenance                      |
| ADR-007 | ACS via acs-go/cwmp                                 | Pure Go, TR-069 Amendment 6 support                      |
| ADR-008 | Telemetry: ClickHouse hot, PostgreSQL warm, S3 cold | Cost/performance tiering, SQL compatibility              |
| ADR-009 | Enrichment via pluggable stages (Lua/WASM/CEL)      | Extensible without recompile                             |
| ADR-010 | Tenant context in every message                     | Zero-trust, multi-tenant from day 1                      |
| ADR-011 | Fencing tokens for agent leadership                 | Prevents split-brain during failover                     |
| ADR-012 | SecretRef never contains values                     | Least privilege, auditability                            |
| ADR-013 | CertificateRef + CSR flow for TLS                   | Private keys never leave agent                           |
| ADR-014 | VRRP for RADIUS, Redis for ACS, Kafka for Telemetry | Best-fit HA per protocol characteristics                 |

---

## 13. Open Questions & Risks

| #   | Question                                        | Risk Level | Mitigation                             |
| --- | ----------------------------------------------- | ---------- | -------------------------------------- |
| 1   | RADIUS session sync protocol design             | High       | Prototype early, test failover         |
| 2   | ACS device session persistence at scale         | High       | Redis Cluster benchmarking             |
| 3   | Telemetry enrichment performance (1M flows/sec) | High       | ClickHouse local tables, vectorized    |
| 4   | CEL expression sandboxing for templates         | Medium     | Go CEL library, resource limits        |
| 5   | Firmware signing key management                 | High       | HSM integration, key rotation          |
| 6   | Multi-tenant ClickHouse row-level security      | Medium     | ClickHouse RLS policies                |
| 7   | Agent binary size with all adapters             | Low        | Build tags, plugin architecture        |
| 8   | IPv6-only deployments                           | Medium     | Test dual-stack, pure IPv6             |
| 9   | Regulatory data residency (GDPR, PDPA)          | High       | Tenant-level storage region config     |
| 10  | Legacy NAS/CPE interoperability                 | Medium     | Vendor-specific attribute dictionaries |

---

## 14. Appendix: File Tree After Implementation

```
mw-moonwitness/
├── contracts/
│   ├── proto/
│   │   ├── moonwitness/
│   │   │   ├── base/v1/base.proto
│   │   │   ├── cloud/v1/
│   │   │   │   ├── service.proto
│   │   │   │   └── isp_extensions.proto
│   │   │   ├── isp/
│   │   │   │   ├── radius/v1/
│   │   │   │   │   ├── radius.proto
│   │   │   │   │   └── service.proto
│   │   │   │   ├── acs/v1/
│   │   │   │   │   ├── cwmp.proto
│   │   │   │   │   ├── server.proto
│   │   │   │   │   └── service.proto
│   │   │   │   ├── telemetry/v1/
│   │   │   │   │   ├── telemetry.proto
│   │   │   │   │   ├── collector.proto
│   │   │   │   │   └── query.proto
│   │   │   │   └── common/v1/common.proto
│   │   │   └── observability/v1/observability.proto
│   │   └── google/... (well-known types)
│   ├── generated/
│   │   ├── go/
│   │   ├── ts/
│   │   └── python/
│   ├── openapi/
│   ├── jsonschema/
│   ├── conformance/
│   │   ├── radius/*.json
│   │   ├── acs/*.json
│   │   └── telemetry/*.json
│   ├── buf.yaml
│   ├── buf.lock
│   ├── buf.gen.yaml
│   └── package.json
├── packages/
│   ├── orm-isp-radius/
│   ├── orm-isp-acs/
│   ├── orm-isp-telemetry/
│   ├── cloud-contract/          # Re-exports generated TS
│   ├── cloud-client/            # Typed ConnectRPC client
│   └── isp-types/               # Shared TS types
├── apps/api/src/routes/isp/
│   ├── radius.ts
│   ├── acs.ts
│   └── telemetry.ts
├── services/
│   └── cloud-agent/
│       ├── cmd/cloud-agent/main.go
│       ├── internal/
│       │   ├── connect/
│       │   ├── reconciler/
│       │   ├── runtime/
│       │   │   ├── adapter.go
│       │   │   ├── docker/
│       │   │   ├── systemd/
│       │   │   ├── nginx/
│       │   │   ├── radius/
│       │   │   │   ├── adapter.go
│       │   │   │   ├── server.go
│       │   │   │   ├── eap.go
│       │   │   │   ├── coa.go
│       │   │   │   └── session.go
│       │   │   ├── acs/
│       │   │   │   ├── adapter.go
│       │   │   │   ├── server.go
│       │   │   │   ├── provisioner.go
│       │   │   │   ├── firmware.go
│       │   │   │   └── session.go
│       │   │   └── telemetry/
│       │   │       ├── adapter.go
│       │   │       ├── collector.go
│       │   │       ├── enricher.go
│       │   │       ├── aggregator.go
│       │   │       ├── anomaly.go
│       │   │       └── sinks/
│       │   ├── secrets/
│       │   ├── certificates/
│       │   ├── telemetry/
│       │   └── state/
│       ├── conformance/
│       │   └── runner.go
│       ├── go.mod
│       ├── go.sum
│       ├── Makefile
│       └── Dockerfile
├── docker-compose.isp.yml
└── docs/architecture/ISP_INTEGRATION_BRAINSTORM.md  (this file)
```

---

_This brainstorm represents a mature, production-ready architecture for integrating ISP-grade services into the Moonwitness cloud-agent ecosystem. All designs follow the established polyglot contract principles, governance rules, and ORM-first philosophy of the repository._
