# Addon `ai-gateway`

Source fingerprint: `3d9f1036ebb14018a134dce2ad495c12889d7013aa1ddcde003fd34dfe81f377`. Seed values and field defaults are intentionally omitted.

Back to [generated model index](./index.md).

Version: `0.1.0`; dependencies: `base`.

Models: 5; declared views: 0; menu entries: 0; seed rows: 0.

| Model                | Table                 | Field                  | Kind      | Required | Optional | Default    | Relation       |
| -------------------- | --------------------- | ---------------------- | --------- | -------- | -------- | ---------- | -------------- |
| `ai.api_key`         | `ai_api_keys`         | `company`              | belongsTo | Yes      | No       | No         | `base.company` |
| `ai.api_key`         | `ai_api_keys`         | `concurrency_limit`    | integer   | No       | Yes      | No         | —              |
| `ai.api_key`         | `ai_api_keys`         | `created_by`           | string    | No       | Yes      | No         | —              |
| `ai.api_key`         | `ai_api_keys`         | `expires_at`           | string    | No       | Yes      | No         | —              |
| `ai.api_key`         | `ai_api_keys`         | `hash`                 | string    | Yes      | No       | No         | —              |
| `ai.api_key`         | `ai_api_keys`         | `last_used_at`         | string    | No       | Yes      | No         | —              |
| `ai.api_key`         | `ai_api_keys`         | `name`                 | string    | Yes      | No       | No         | —              |
| `ai.api_key`         | `ai_api_keys`         | `prefix`               | string    | Yes      | No       | No         | —              |
| `ai.api_key`         | `ai_api_keys`         | `rate_limit_rpm`       | integer   | No       | Yes      | No         | —              |
| `ai.api_key`         | `ai_api_keys`         | `revoked_at`           | string    | No       | Yes      | No         | —              |
| `ai.api_key`         | `ai_api_keys`         | `scopes`               | text      | No       | Yes      | No         | —              |
| `ai.gateway_setting` | `ai_gateway_settings` | `company`              | belongsTo | Yes      | No       | No         | `base.company` |
| `ai.gateway_setting` | `ai_gateway_settings` | `request_logs_enabled` | boolean   | No       | Yes      | [redacted] | —              |
| `ai.gateway_setting` | `ai_gateway_settings` | `retention_days`       | integer   | No       | Yes      | [redacted] | —              |
| `ai.model_price`     | `ai_model_prices`     | `effective_from`       | string    | Yes      | No       | No         | —              |
| `ai.model_price`     | `ai_model_prices`     | `input_micros_per_1k`  | integer   | No       | Yes      | [redacted] | —              |
| `ai.model_price`     | `ai_model_prices`     | `markup_bps`           | integer   | No       | Yes      | [redacted] | —              |
| `ai.model_price`     | `ai_model_prices`     | `model`                | string    | Yes      | No       | No         | —              |
| `ai.model_price`     | `ai_model_prices`     | `output_micros_per_1k` | integer   | No       | Yes      | [redacted] | —              |
| `ai.model_price`     | `ai_model_prices`     | `provider_code`        | string    | Yes      | No       | No         | —              |
| `ai.quota_period`    | `ai_quota_periods`    | `company`              | belongsTo | Yes      | No       | No         | `base.company` |
| `ai.quota_period`    | `ai_quota_periods`    | `limit_micros`         | integer   | No       | Yes      | [redacted] | —              |
| `ai.quota_period`    | `ai_quota_periods`    | `period_end`           | string    | Yes      | No       | No         | —              |
| `ai.quota_period`    | `ai_quota_periods`    | `period_start`         | string    | Yes      | No       | No         | —              |
| `ai.quota_period`    | `ai_quota_periods`    | `reserved_micros`      | integer   | No       | Yes      | [redacted] | —              |
| `ai.quota_period`    | `ai_quota_periods`    | `state`                | enum      | No       | Yes      | [redacted] | —              |
| `ai.quota_period`    | `ai_quota_periods`    | `used_micros`          | integer   | No       | Yes      | [redacted] | —              |
| `ai.request_log`     | `ai_request_logs`     | `attempt`              | integer   | No       | Yes      | [redacted] | —              |
| `ai.request_log`     | `ai_request_logs`     | `company`              | belongsTo | Yes      | No       | No         | `base.company` |
| `ai.request_log`     | `ai_request_logs`     | `error_class`          | enum      | No       | Yes      | No         | —              |
| `ai.request_log`     | `ai_request_logs`     | `latency_ms`           | integer   | No       | Yes      | [redacted] | —              |
| `ai.request_log`     | `ai_request_logs`     | `outcome`              | enum      | Yes      | No       | No         | —              |
| `ai.request_log`     | `ai_request_logs`     | `provider_code`        | string    | Yes      | No       | No         | —              |
| `ai.request_log`     | `ai_request_logs`     | `request_digest`       | string    | Yes      | No       | No         | —              |
| `ai.request_log`     | `ai_request_logs`     | `request_id`           | string    | No       | Yes      | No         | —              |
| `ai.request_log`     | `ai_request_logs`     | `status`               | integer   | No       | Yes      | No         | —              |

## Menus and seed coverage

| Menu model | Label | Group | Sequence | Visibility |
| ---------- | ----- | ----- | -------: | ---------- |
