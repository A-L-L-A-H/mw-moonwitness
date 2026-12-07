# Addon `auth`

Source fingerprint: `c17819b6fdf03602dbb794c6b2d621391282139d7fbce439989adb4c4c6a2a2e`. Seed values and field defaults are intentionally omitted.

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
