# Change assurance lab

This is an **offline, advisory experiment**. It compares a caller-selected Git commit and tree, claim bindings, and hashes of explicitly supplied evidence files. It does not execute candidate code, start a runner, authenticate evidence, verify that a claim is true, or permit a release. It is not connected to CI or the existing promotion policy.

The packet, reference and file map are separate inputs. Supply the reference and file map independently of the packet: a reference copied from an untrusted packet cannot establish independent expectations. The file map is controlled by the operator, not selected by packet contents. Do not provide paths you do not intend to read.

## Run

```powershell
node tools\change-assurance-lab\verify.mjs --repo . --packet C:\path\packet.json --reference C:\path\reference.json --files C:\path\files.json
```

Paths in `files.json` are relative to that file's directory unless absolute. The final path component must be a regular file, not a symbolic link; parent directories may contain links. The result is JSON:

- `consistent`: the supplied values and bytes match; it is **not** an approval.
- `mismatch`: at least one compared value differs.
- `unknown`: evidence, a claim, Git object, or another necessary observation is unavailable or outside its declared time interval.

Mismatch takes precedence over unknown. The CLI exits 0 for consistency, 1 for mismatch or unknown, and 2 for invalid input or an execution error. `release_allowed` is always `false`; origin authentication and behavioral correctness are always `not_checked`.

The selected commit is checked against the local Git object database, not the current working tree or a merge result. Git replacement objects and lazy fetches are disabled; no network service is intentionally invoked. The checker is not a sandbox and does not protect against a hostile operating system, Git installation, filesystem or concurrently changing files.

## Input

Both subject IDs must be full lowercase Git object IDs. All `*_sha256` values are 64 lowercase hexadecimal characters. Claim and evidence IDs use ASCII letters, digits, `.`, `_` or `-` and start with a letter or digit.

Packet shape:

```json
{
  "format": "mw-assurance-packet/v1",
  "subject": {
    "commit": "0123456789012345678901234567890123456789",
    "tree": "0123456789012345678901234567890123456789"
  },
  "claims": [
    {
      "id": "C-1",
      "statement": "A bounded requirement holds.",
      "bindings": {
        "requirement_sha256": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        "oracle_sha256": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
        "policy_sha256": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
        "environment_sha256": "dddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd"
      },
      "evidence": [
        {
          "id": "E-1",
          "sha256": "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee",
          "issued_at": "2026-01-01T00:00:00.000Z",
          "expires_at": "2027-01-01T00:00:00.000Z"
        }
      ]
    }
  ]
}
```

The reference has format `mw-assurance-reference/v1`, the same subject and claim structure, but replaces each claim's `statement` with `statement_sha256`: the SHA-256 of that exact statement's UTF-8 bytes. Its bindings and evidence entries are independently supplied expected values. The sample values above are placeholders, not actual hashes.

`files.json` maps evidence IDs to files, for example `{"E-1":"evidence.txt"}`. Only evidence listed in both packet and reference is read. An expected claim or evidence item omitted from the packet remains unknown; an unreferenced item is also unknown. Evidence with no supplied file, a future issuance time, or an expiry at or before the local clock is unknown. An empty evidence list is unknown.

The four claim-binding hashes are compared against the reference; this tool does **not** independently hash the requirement, oracle, policy or environment. Evidence timestamps and file hashes are not signatures. Use a protected, separately maintained reference and a trusted clock if these checks are meaningful.

Inputs are limited to 512 KiB per JSON file, 32 claims, eight evidence entries per claim, 64 unique evidence IDs, and 4 MiB per evidence file. Duplicate IDs, unknown fields, unsupported versions and malformed values are rejected.

Run the focused tests with `bun test tools\change-assurance-lab\verify.test.mjs`.
