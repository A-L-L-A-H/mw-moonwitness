# Addon `ai-usage`

Source fingerprint: `84b7fc4798f30cd07afcb2ed9a447d1c70ba784de4c50005c89f499194c3dca5`. Seed values and field defaults are intentionally omitted.

Back to [generated model index](./index.md).

Version: `0.3.0`; dependencies: `ai-gateway`, `base`.

Models: 1; declared views: 0; menu entries: 0; seed rows: 0.

| Model            | Table             | Field               | Kind      | Required | Optional | Default    | Relation       |
| ---------------- | ----------------- | ------------------- | --------- | -------- | -------- | ---------- | -------------- |
| `ai.usage_event` | `ai_usage_events` | `api_key`           | belongsTo | No       | Yes      | No         | `ai.api_key`   |
| `ai.usage_event` | `ai_usage_events` | `company`           | belongsTo | Yes      | No       | No         | `base.company` |
| `ai.usage_event` | `ai_usage_events` | `completion_tokens` | integer   | No       | Yes      | No         | —              |
| `ai.usage_event` | `ai_usage_events` | `cost_micros`       | integer   | No       | Yes      | [redacted] | —              |
| `ai.usage_event` | `ai_usage_events` | `cost_unit`         | integer   | No       | Yes      | [redacted] | —              |
| `ai.usage_event` | `ai_usage_events` | `duration_ms`       | integer   | Yes      | No       | No         | —              |
| `ai.usage_event` | `ai_usage_events` | `model_key`         | string    | No       | Yes      | No         | —              |
| `ai.usage_event` | `ai_usage_events` | `outcome`           | enum      | Yes      | No       | No         | —              |
| `ai.usage_event` | `ai_usage_events` | `prompt_tokens`     | integer   | No       | Yes      | No         | —              |
| `ai.usage_event` | `ai_usage_events` | `provider_slug`     | string    | Yes      | No       | No         | —              |
| `ai.usage_event` | `ai_usage_events` | `request_digest`    | string    | No       | Yes      | No         | —              |
| `ai.usage_event` | `ai_usage_events` | `request_id`        | string    | No       | Yes      | No         | —              |
| `ai.usage_event` | `ai_usage_events` | `usage_missing`     | boolean   | No       | Yes      | [redacted] | —              |

## Menus and seed coverage

| Menu model | Label | Group | Sequence | Visibility |
| ---------- | ----- | ----- | -------: | ---------- |
