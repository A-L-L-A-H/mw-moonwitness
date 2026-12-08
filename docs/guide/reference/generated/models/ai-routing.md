# Addon `ai-routing`

Source fingerprint: `efae436bd9e5e09c9a79d9804651cef5f8737bd1ca3ad0210d5e249b92b0ea3f`. Seed values and field defaults are intentionally omitted.

Back to [generated model index](./index.md).

Version: `0.1.0`; dependencies: `base`.

Models: 1; declared views: 1; menu entries: 1; seed rows: 2.

| Model         | Table          | Field               | Kind      | Required | Optional | Default    | Relation       |
| ------------- | -------------- | ------------------- | --------- | -------- | -------- | ---------- | -------------- |
| `ai.provider` | `ai_providers` | `code`              | string    | Yes      | No       | No         | —              |
| `ai.provider` | `ai_providers` | `company`           | belongsTo | No       | Yes      | No         | `base.company` |
| `ai.provider` | `ai_providers` | `cost_per_request`  | integer   | No       | Yes      | [redacted] | —              |
| `ai.provider` | `ai_providers` | `dialect`           | enum      | No       | Yes      | [redacted] | —              |
| `ai.provider` | `ai_providers` | `enabled`           | boolean   | No       | Yes      | [redacted] | —              |
| `ai.provider` | `ai_providers` | `endpoint_host`     | string    | Yes      | No       | No         | —              |
| `ai.provider` | `ai_providers` | `endpoint_path`     | string    | No       | Yes      | [redacted] | —              |
| `ai.provider` | `ai_providers` | `endpoint_port`     | integer   | No       | Yes      | [redacted] | —              |
| `ai.provider` | `ai_providers` | `label`             | string    | Yes      | No       | No         | —              |
| `ai.provider` | `ai_providers` | `model`             | string    | No       | Yes      | No         | —              |
| `ai.provider` | `ai_providers` | `priority`          | integer   | No       | Yes      | [redacted] | —              |
| `ai.provider` | `ai_providers` | `response_limit`    | integer   | No       | Yes      | No         | —              |
| `ai.provider` | `ai_providers` | `retention`         | enum      | No       | Yes      | [redacted] | —              |
| `ai.provider` | `ai_providers` | `review_notes`      | text      | No       | Yes      | No         | —              |
| `ai.provider` | `ai_providers` | `secret_ref`        | string    | No       | Yes      | No         | —              |
| `ai.provider` | `ai_providers` | `secret_vault_path` | string    | No       | Yes      | No         | —              |

## Menus and seed coverage

| Menu model    | Label        | Group     | Sequence | Visibility       |
| ------------- | ------------ | --------- | -------: | ---------------- |
| `ai.provider` | AI Providers | Technical |      495 | Development mode |

- Seed coverage: `ai.provider` has 1 declared seed row(s); seed values are not included.
- Seed coverage: `base.model_access` has 1 declared seed row(s); seed values are not included.

## Seeded model access rules

| Group reference         | Model         | Read | Create | Write | Delete |
| ----------------------- | ------------- | ---- | ------ | ----- | ------ |
| `base.group_superadmin` | `ai.provider` | Yes  | Yes    | Yes   | Yes    |
