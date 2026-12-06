# Addon `orm-integration`

Source fingerprint: `7ee13073cb49047313d39a65bd40682977ce317bd118fba8d8b108b9fc09a930`. Seed values and field defaults are intentionally omitted.

Back to [generated model index](./index.md).

Version: `1.0.0`; dependencies: `base`, `jobs`.

Models: 2; declared views: 2; menu entries: 2; seed rows: 3.

| Model                          | Table                            | Field             | Kind      | Required | Optional | Default    | Relation                       |
| ------------------------------ | -------------------------------- | ----------------- | --------- | -------- | -------- | ---------- | ------------------------------ |
| `integration.webhook_delivery` | `integration_webhook_deliveries` | `attempts`        | integer   | No       | Yes      | [redacted] | —                              |
| `integration.webhook_delivery` | `integration_webhook_deliveries` | `company`         | belongsTo | Yes      | No       | No         | `base.company`                 |
| `integration.webhook_delivery` | `integration_webhook_deliveries` | `delivered_at`    | string    | No       | Yes      | No         | —                              |
| `integration.webhook_delivery` | `integration_webhook_deliveries` | `endpoint`        | belongsTo | Yes      | No       | No         | `integration.webhook_endpoint` |
| `integration.webhook_delivery` | `integration_webhook_deliveries` | `event_type`      | string    | Yes      | No       | No         | —                              |
| `integration.webhook_delivery` | `integration_webhook_deliveries` | `last_error_code` | string    | No       | Yes      | No         | —                              |
| `integration.webhook_delivery` | `integration_webhook_deliveries` | `outbox_event_id` | integer   | Yes      | No       | No         | —                              |
| `integration.webhook_delivery` | `integration_webhook_deliveries` | `response_status` | integer   | No       | Yes      | No         | —                              |
| `integration.webhook_delivery` | `integration_webhook_deliveries` | `status`          | enum      | Yes      | No       | No         | —                              |
| `integration.webhook_endpoint` | `integration_webhook_endpoints`  | `company`         | belongsTo | Yes      | No       | No         | `base.company`                 |
| `integration.webhook_endpoint` | `integration_webhook_endpoints`  | `enabled`         | boolean   | No       | Yes      | [redacted] | —                              |
| `integration.webhook_endpoint` | `integration_webhook_endpoints`  | `event_types`     | text      | No       | Yes      | [redacted] | —                              |
| `integration.webhook_endpoint` | `integration_webhook_endpoints`  | `name`            | string    | Yes      | No       | No         | —                              |
| `integration.webhook_endpoint` | `integration_webhook_endpoints`  | `secret_ref`      | string    | Yes      | No       | No         | —                              |
| `integration.webhook_endpoint` | `integration_webhook_endpoints`  | `url`             | string    | Yes      | No       | No         | —                              |

## Menus and seed coverage

| Menu model                     | Label              | Group     | Sequence | Visibility       |
| ------------------------------ | ------------------ | --------- | -------: | ---------------- |
| `integration.webhook_delivery` | Webhook Deliveries | Technical |      491 | Development mode |
| `integration.webhook_endpoint` | Webhook Endpoints  | Technical |      490 | Development mode |

- Seed coverage: `base.model_access` has 2 declared seed row(s); seed values are not included.
- Seed coverage: `integration.webhook_endpoint` has 1 declared seed row(s); seed values are not included.

## Seeded model access rules

| Group reference         | Model                          | Read | Create | Write | Delete |
| ----------------------- | ------------------------------ | ---- | ------ | ----- | ------ |
| `base.group_superadmin` | `integration.webhook_delivery` | Yes  | Yes    | Yes   | Yes    |
| `base.group_superadmin` | `integration.webhook_endpoint` | Yes  | Yes    | Yes   | Yes    |
