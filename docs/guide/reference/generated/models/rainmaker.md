# Addon `rainmaker`

Source fingerprint: `352726872ae71fd8c0f55c33aaa3d993ef63f4d3524b57e5e85982ddced34a54`. Seed values and field defaults are intentionally omitted.

Back to [generated model index](./index.md).

Version: `1.0.0`; dependencies: `base`.

Models: 6; declared views: 6; menu entries: 6; seed rows: 6.

| Model                   | Table                     | Field                | Kind      | Required | Optional | Default    | Relation                |
| ----------------------- | ------------------------- | -------------------- | --------- | -------- | -------- | ---------- | ----------------------- |
| `rainmaker.campaign`    | `rainmaker_campaigns`     | `budget_cap_usd`     | integer   | No       | Yes      | [redacted] | —                       |
| `rainmaker.campaign`    | `rainmaker_campaigns`     | `channel_ref`        | string    | Yes      | No       | No         | —                       |
| `rainmaker.campaign`    | `rainmaker_campaigns`     | `company`            | belongsTo | Yes      | No       | No         | `base.company`          |
| `rainmaker.campaign`    | `rainmaker_campaigns`     | `goal`               | enum      | No       | Yes      | [redacted] | —                       |
| `rainmaker.campaign`    | `rainmaker_campaigns`     | `name`               | string    | Yes      | No       | No         | —                       |
| `rainmaker.campaign`    | `rainmaker_campaigns`     | `opportunity`        | belongsTo | No       | Yes      | No         | `rainmaker.opportunity` |
| `rainmaker.campaign`    | `rainmaker_campaigns`     | `state`              | enum      | No       | Yes      | [redacted] | —                       |
| `rainmaker.opportunity` | `rainmaker_opportunities` | `angle`              | text      | Yes      | No       | No         | —                       |
| `rainmaker.opportunity` | `rainmaker_opportunities` | `company`            | belongsTo | Yes      | No       | No         | `base.company`          |
| `rainmaker.opportunity` | `rainmaker_opportunities` | `estimated_cost_usd` | integer   | No       | Yes      | [redacted] | —                       |
| `rainmaker.opportunity` | `rainmaker_opportunities` | `reasons`            | text      | No       | Yes      | [redacted] | —                       |
| `rainmaker.opportunity` | `rainmaker_opportunities` | `score`              | integer   | No       | Yes      | [redacted] | —                       |
| `rainmaker.opportunity` | `rainmaker_opportunities` | `signal`             | belongsTo | Yes      | No       | No         | `rainmaker.signal`      |
| `rainmaker.opportunity` | `rainmaker_opportunities` | `state`              | enum      | No       | Yes      | [redacted] | —                       |
| `rainmaker.opportunity` | `rainmaker_opportunities` | `title`              | string    | Yes      | No       | No         | —                       |
| `rainmaker.ops_event`   | `rainmaker_ops_events`    | `company`            | belongsTo | Yes      | No       | No         | `base.company`          |
| `rainmaker.ops_event`   | `rainmaker_ops_events`    | `entity_ref`         | string    | Yes      | No       | No         | —                       |
| `rainmaker.ops_event`   | `rainmaker_ops_events`    | `event_type`         | string    | Yes      | No       | No         | —                       |
| `rainmaker.ops_event`   | `rainmaker_ops_events`    | `occurred_at`        | string    | Yes      | No       | No         | —                       |
| `rainmaker.ops_event`   | `rainmaker_ops_events`    | `payload`            | text      | No       | Yes      | [redacted] | —                       |
| `rainmaker.ops_event`   | `rainmaker_ops_events`    | `service`            | enum      | Yes      | No       | No         | —                       |
| `rainmaker.ops_event`   | `rainmaker_ops_events`    | `severity`           | enum      | No       | Yes      | [redacted] | —                       |
| `rainmaker.ops_event`   | `rainmaker_ops_events`    | `trace_id`           | string    | Yes      | No       | No         | —                       |
| `rainmaker.publish_job` | `rainmaker_publish_jobs`  | `account_ref`        | string    | Yes      | No       | No         | —                       |
| `rainmaker.publish_job` | `rainmaker_publish_jobs`  | `approval`           | enum      | No       | Yes      | [redacted] | —                       |
| `rainmaker.publish_job` | `rainmaker_publish_jobs`  | `company`            | belongsTo | Yes      | No       | No         | `base.company`          |
| `rainmaker.publish_job` | `rainmaker_publish_jobs`  | `external_ref`       | string    | No       | Yes      | No         | —                       |
| `rainmaker.publish_job` | `rainmaker_publish_jobs`  | `platform`           | string    | Yes      | No       | No         | —                       |
| `rainmaker.publish_job` | `rainmaker_publish_jobs`  | `render_job`         | belongsTo | Yes      | No       | No         | `rainmaker.render_job`  |
| `rainmaker.publish_job` | `rainmaker_publish_jobs`  | `scheduled_at`       | string    | Yes      | No       | No         | —                       |
| `rainmaker.publish_job` | `rainmaker_publish_jobs`  | `secret_ref`         | string    | No       | Yes      | No         | —                       |
| `rainmaker.publish_job` | `rainmaker_publish_jobs`  | `state`              | enum      | No       | Yes      | [redacted] | —                       |
| `rainmaker.render_job`  | `rainmaker_render_jobs`   | `asset_refs`         | text      | No       | Yes      | [redacted] | —                       |
| `rainmaker.render_job`  | `rainmaker_render_jobs`   | `campaign`           | belongsTo | Yes      | No       | No         | `rainmaker.campaign`    |
| `rainmaker.render_job`  | `rainmaker_render_jobs`   | `company`            | belongsTo | Yes      | No       | No         | `base.company`          |
| `rainmaker.render_job`  | `rainmaker_render_jobs`   | `cost_usd`           | integer   | No       | Yes      | [redacted] | —                       |
| `rainmaker.render_job`  | `rainmaker_render_jobs`   | `error`              | text      | No       | Yes      | No         | —                       |
| `rainmaker.render_job`  | `rainmaker_render_jobs`   | `ref`                | string    | Yes      | No       | No         | —                       |
| `rainmaker.render_job`  | `rainmaker_render_jobs`   | `renderer`           | string    | Yes      | No       | No         | —                       |
| `rainmaker.render_job`  | `rainmaker_render_jobs`   | `status`             | enum      | No       | Yes      | [redacted] | —                       |
| `rainmaker.signal`      | `rainmaker_signals`       | `company`            | belongsTo | Yes      | No       | No         | `base.company`          |
| `rainmaker.signal`      | `rainmaker_signals`       | `detected_at`        | string    | Yes      | No       | No         | —                       |
| `rainmaker.signal`      | `rainmaker_signals`       | `evidence`           | text      | No       | Yes      | [redacted] | —                       |
| `rainmaker.signal`      | `rainmaker_signals`       | `expires_at`         | string    | No       | Yes      | No         | —                       |
| `rainmaker.signal`      | `rainmaker_signals`       | `external_ref`       | string    | Yes      | No       | No         | —                       |
| `rainmaker.signal`      | `rainmaker_signals`       | `language`           | string    | No       | Yes      | [redacted] | —                       |
| `rainmaker.signal`      | `rainmaker_signals`       | `region`             | string    | No       | Yes      | [redacted] | —                       |
| `rainmaker.signal`      | `rainmaker_signals`       | `score`              | integer   | No       | Yes      | [redacted] | —                       |
| `rainmaker.signal`      | `rainmaker_signals`       | `secret_ref`         | string    | No       | Yes      | No         | —                       |
| `rainmaker.signal`      | `rainmaker_signals`       | `source`             | string    | Yes      | No       | No         | —                       |
| `rainmaker.signal`      | `rainmaker_signals`       | `state`              | enum      | No       | Yes      | [redacted] | —                       |
| `rainmaker.signal`      | `rainmaker_signals`       | `topic`              | string    | Yes      | No       | No         | —                       |
| `rainmaker.signal`      | `rainmaker_signals`       | `url`                | string    | Yes      | No       | No         | —                       |

## Menus and seed coverage

| Menu model              | Label         | Group     | Sequence | Visibility |
| ----------------------- | ------------- | --------- | -------: | ---------- |
| `rainmaker.campaign`    | Campaigns     | Rainmaker |      502 | Standard   |
| `rainmaker.opportunity` | Opportunities | Rainmaker |      501 | Standard   |
| `rainmaker.ops_event`   | Ops Events    | Rainmaker |      505 | Standard   |
| `rainmaker.publish_job` | Publish Jobs  | Rainmaker |      504 | Standard   |
| `rainmaker.render_job`  | Render Jobs   | Rainmaker |      503 | Standard   |
| `rainmaker.signal`      | Jizz Signals  | Rainmaker |      500 | Standard   |

- Seed coverage: `base.model_access` has 6 declared seed row(s); seed values are not included.

## Seeded model access rules

| Group reference         | Model                   | Read | Create | Write | Delete |
| ----------------------- | ----------------------- | ---- | ------ | ----- | ------ |
| `base.group_superadmin` | `rainmaker.campaign`    | Yes  | Yes    | Yes   | Yes    |
| `base.group_superadmin` | `rainmaker.opportunity` | Yes  | Yes    | Yes   | Yes    |
| `base.group_superadmin` | `rainmaker.ops_event`   | Yes  | Yes    | Yes   | Yes    |
| `base.group_superadmin` | `rainmaker.publish_job` | Yes  | Yes    | Yes   | Yes    |
| `base.group_superadmin` | `rainmaker.render_job`  | Yes  | Yes    | Yes   | Yes    |
| `base.group_superadmin` | `rainmaker.signal`      | Yes  | Yes    | Yes   | Yes    |
