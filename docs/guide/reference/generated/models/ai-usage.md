# Addon `ai-usage`

Source fingerprint: `5ffe848ba2b4b7141945b6b43a72e5e2e9b1ab5a474c089ccf36275c53f4f237`. Seed values and field defaults are intentionally omitted.

Back to [generated model index](./index.md).

Version: `0.1.0`; dependencies: `base`.

Models: 1; declared views: 0; menu entries: 0; seed rows: 0.

| Model            | Table             | Field            | Kind      | Required | Optional | Default    | Relation       |
| ---------------- | ----------------- | ---------------- | --------- | -------- | -------- | ---------- | -------------- |
| `ai.usage_event` | `ai_usage_events` | `company`        | belongsTo | Yes      | No       | No         | `base.company` |
| `ai.usage_event` | `ai_usage_events` | `cost_unit`      | integer   | No       | Yes      | [redacted] | —              |
| `ai.usage_event` | `ai_usage_events` | `duration_ms`    | integer   | Yes      | No       | No         | —              |
| `ai.usage_event` | `ai_usage_events` | `model_key`      | string    | No       | Yes      | No         | —              |
| `ai.usage_event` | `ai_usage_events` | `outcome`        | enum      | Yes      | No       | No         | —              |
| `ai.usage_event` | `ai_usage_events` | `provider_slug`  | string    | Yes      | No       | No         | —              |
| `ai.usage_event` | `ai_usage_events` | `request_digest` | string    | No       | Yes      | No         | —              |

## Menus and seed coverage

| Menu model | Label | Group | Sequence | Visibility |
| ---------- | ----- | ----- | -------: | ---------- |
