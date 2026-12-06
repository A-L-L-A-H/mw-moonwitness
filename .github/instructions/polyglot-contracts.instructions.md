---
applyTo: 'contracts/**,services/cloud-agent/**'
---

# Polyglot Contracts & Cloud Agent Instructions

When working with Protobuf contracts (`contracts/`) or the Go cloud-agent service (`services/cloud-agent/`):

1. **Protobuf Contract Rules**:
   - Every field declaration line in `.proto` files **must end with `;`**.
   - Use `SecretRef` / `CertificateRef` instead of embedding raw secrets or private keys in messages.
   - Run Buf lint and generation:
     ```bash
     cd contracts && bunx @bufbuild/buf lint
     ```
2. **Determinism**:
   - Generated code must be deterministic (byte-for-byte reproducible).
   - Do not hand-edit generated TypeScript (`packages/cloud-contract/`) or Go code unless the file explicitly permits manual extension.
3. **Go Service Isolation**:
   - `services/cloud-agent/` has its own `go.mod` and is outside the Bun workspace.
   - Verify Go code locally with `go vet ./...` and `go test ./...`.
