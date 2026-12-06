# Addon `auth`

Source fingerprint: `6a7ce35d82bcea70c74f62fe28334df3d36ece196108c75fa8f2d7385d7a66e9`. Seed values and field defaults are intentionally omitted.

Back to [generated model index](./index.md).

Version: `1.0.0`; dependencies: `base`.

Models: 1; declared views: 0; menu entries: 0; seed rows: 0.

| Model                | Table                 | Field                  | Kind      | Required | Optional | Default    | Relation    |
| -------------------- | --------------------- | ---------------------- | --------- | -------- | -------- | ---------- | ----------- |
| `auth.refresh_token` | `auth_refresh_tokens` | `expires_at`           | string    | Yes      | No       | No         | —           |
| `auth.refresh_token` | `auth_refresh_tokens` | `family`               | string    | Yes      | No       | No         | —           |
| `auth.refresh_token` | `auth_refresh_tokens` | `revoked`              | boolean   | No       | Yes      | [redacted] | —           |
| `auth.refresh_token` | `auth_refresh_tokens` | `rotated_at`           | string    | No       | Yes      | No         | —           |
| `auth.refresh_token` | `auth_refresh_tokens` | `rotation_lease_until` | string    | No       | Yes      | No         | —           |
| `auth.refresh_token` | `auth_refresh_tokens` | `token_hash`           | string    | Yes      | No       | No         | —           |
| `auth.refresh_token` | `auth_refresh_tokens` | `user`                 | belongsTo | Yes      | No       | No         | `base.user` |
| `auth.refresh_token` | `auth_refresh_tokens` | `user_agent`           | string    | No       | Yes      | No         | —           |

## Menus and seed coverage

| Menu model | Label | Group | Sequence | Visibility |
| ---------- | ----- | ----- | -------: | ---------- |
