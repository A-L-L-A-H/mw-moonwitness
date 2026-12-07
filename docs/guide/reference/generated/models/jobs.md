# Addon `jobs`

Source fingerprint: `c17819b6fdf03602dbb794c6b2d621391282139d7fbce439989adb4c4c6a2a2e`. Seed values and field defaults are intentionally omitted.

Back to [generated model index](./index.md).

Version: `1.0.0`; dependencies: `base`.

Models: 4; declared views: 0; menu entries: 0; seed rows: 1.

| Model               | Table           | Field                | Kind      | Required | Optional | Default    | Relation       |
| ------------------- | --------------- | -------------------- | --------- | -------- | -------- | ---------- | -------------- |
| `base.cron`         | `crons`         | `code`               | string    | Yes      | No       | No         | —              |
| `base.cron`         | `crons`         | `company`            | belongsTo | No       | Yes      | No         | `base.company` |
| `base.cron`         | `crons`         | `concurrency_policy` | enum      | No       | Yes      | [redacted] | —              |
| `base.cron`         | `crons`         | `cron_expression`    | string    | Yes      | No       | No         | —              |
| `base.cron`         | `crons`         | `enabled`            | boolean   | No       | Yes      | [redacted] | —              |
| `base.cron`         | `crons`         | `handler`            | string    | Yes      | No       | No         | —              |
| `base.cron`         | `crons`         | `handler_version`    | integer   | No       | Yes      | [redacted] | —              |
| `base.cron`         | `crons`         | `max_catch_up`       | integer   | No       | Yes      | [redacted] | —              |
| `base.cron`         | `crons`         | `misfire_policy`     | enum      | No       | Yes      | [redacted] | —              |
| `base.cron`         | `crons`         | `name`               | string    | Yes      | No       | No         | —              |
| `base.cron`         | `crons`         | `next_run_at`        | string    | Yes      | No       | No         | —              |
| `base.cron`         | `crons`         | `payload`            | text      | No       | Yes      | [redacted] | —              |
| `base.cron`         | `crons`         | `requested_by`       | belongsTo | No       | Yes      | No         | `base.user`    |
| `base.cron`         | `crons`         | `timezone`           | string    | No       | Yes      | [redacted] | —              |
| `base.job`          | `jobs`          | `attempts`           | integer   | No       | Yes      | [redacted] | —              |
| `base.job`          | `jobs`          | `available_at`       | string    | Yes      | No       | No         | —              |
| `base.job`          | `jobs`          | `cancel_requested`   | boolean   | No       | Yes      | [redacted] | —              |
| `base.job`          | `jobs`          | `company`            | belongsTo | No       | Yes      | No         | `base.company` |
| `base.job`          | `jobs`          | `cron_id`            | integer   | No       | Yes      | No         | —              |
| `base.job`          | `jobs`          | `fencing_token`      | integer   | No       | Yes      | [redacted] | —              |
| `base.job`          | `jobs`          | `handler`            | string    | Yes      | No       | No         | —              |
| `base.job`          | `jobs`          | `handler_version`    | integer   | No       | Yes      | [redacted] | —              |
| `base.job`          | `jobs`          | `idempotency_key`    | string    | No       | Yes      | No         | —              |
| `base.job`          | `jobs`          | `lease_owner`        | string    | No       | Yes      | No         | —              |
| `base.job`          | `jobs`          | `lease_until`        | string    | No       | Yes      | No         | —              |
| `base.job`          | `jobs`          | `max_attempts`       | integer   | No       | Yes      | [redacted] | —              |
| `base.job`          | `jobs`          | `payload`            | text      | No       | Yes      | [redacted] | —              |
| `base.job`          | `jobs`          | `priority`           | integer   | No       | Yes      | [redacted] | —              |
| `base.job`          | `jobs`          | `requested_by`       | belongsTo | No       | Yes      | No         | `base.user`    |
| `base.job`          | `jobs`          | `schedule_key`       | string    | No       | Yes      | No         | —              |
| `base.job`          | `jobs`          | `status`             | enum      | No       | Yes      | [redacted] | —              |
| `base.job_run`      | `job_runs`      | `attempt`            | integer   | Yes      | No       | No         | —              |
| `base.job_run`      | `job_runs`      | `error_code`         | string    | No       | Yes      | No         | —              |
| `base.job_run`      | `job_runs`      | `error_message`      | text      | No       | Yes      | No         | —              |
| `base.job_run`      | `job_runs`      | `finished_at`        | string    | No       | Yes      | No         | —              |
| `base.job_run`      | `job_runs`      | `job`                | belongsTo | Yes      | No       | No         | `base.job`     |
| `base.job_run`      | `job_runs`      | `result`             | text      | No       | Yes      | No         | —              |
| `base.job_run`      | `job_runs`      | `started_at`         | string    | Yes      | No       | No         | —              |
| `base.job_run`      | `job_runs`      | `status`             | enum      | Yes      | No       | No         | —              |
| `base.job_run`      | `job_runs`      | `worker_id`          | string    | Yes      | No       | No         | —              |
| `base.outbox_event` | `outbox_events` | `actor`              | belongsTo | No       | Yes      | No         | `base.user`    |
| `base.outbox_event` | `outbox_events` | `aggregate_id`       | integer   | Yes      | No       | No         | —              |
| `base.outbox_event` | `outbox_events` | `aggregate_model`    | string    | Yes      | No       | No         | —              |
| `base.outbox_event` | `outbox_events` | `attempts`           | integer   | No       | Yes      | [redacted] | —              |
| `base.outbox_event` | `outbox_events` | `available_at`       | string    | Yes      | No       | No         | —              |
| `base.outbox_event` | `outbox_events` | `company`            | belongsTo | No       | Yes      | No         | `base.company` |
| `base.outbox_event` | `outbox_events` | `created_at`         | string    | No       | Yes      | [redacted] | —              |
| `base.outbox_event` | `outbox_events` | `event_type`         | string    | Yes      | No       | No         | —              |
| `base.outbox_event` | `outbox_events` | `fencing_token`      | integer   | No       | Yes      | [redacted] | —              |
| `base.outbox_event` | `outbox_events` | `last_error`         | text      | No       | Yes      | No         | —              |
| `base.outbox_event` | `outbox_events` | `lease_owner`        | string    | No       | Yes      | No         | —              |
| `base.outbox_event` | `outbox_events` | `lease_until`        | string    | No       | Yes      | No         | —              |
| `base.outbox_event` | `outbox_events` | `max_attempts`       | integer   | No       | Yes      | [redacted] | —              |
| `base.outbox_event` | `outbox_events` | `payload`            | text      | Yes      | No       | No         | —              |
| `base.outbox_event` | `outbox_events` | `published_at`       | string    | No       | Yes      | No         | —              |
| `base.outbox_event` | `outbox_events` | `status`             | enum      | No       | Yes      | [redacted] | —              |

## Menus and seed coverage

| Menu model | Label | Group | Sequence | Visibility |
| ---------- | ----- | ----- | -------: | ---------- |

- Seed coverage: `base.cron` has 1 declared seed row(s); seed values are not included.
