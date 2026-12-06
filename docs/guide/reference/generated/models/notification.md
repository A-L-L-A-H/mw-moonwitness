# Addon `notification`

Source fingerprint: `7ee13073cb49047313d39a65bd40682977ce317bd118fba8d8b108b9fc09a930`. Seed values and field defaults are intentionally omitted.

Back to [generated model index](./index.md).

Version: `1.0.0`; dependencies: `base`, `jobs`.

Models: 3; declared views: 3; menu entries: 3; seed rows: 9.

| Model                       | Table                      | Field             | Kind      | Required | Optional | Default    | Relation                |
| --------------------------- | -------------------------- | ----------------- | --------- | -------- | -------- | ---------- | ----------------------- |
| `notification.notification` | `notifications`            | `body`            | text      | Yes      | No       | No         | —                       |
| `notification.notification` | `notifications`            | `channel`         | enum      | Yes      | No       | No         | —                       |
| `notification.notification` | `notifications`            | `company`         | belongsTo | Yes      | No       | No         | `base.company`          |
| `notification.notification` | `notifications`            | `delivered_at`    | string    | No       | Yes      | No         | —                       |
| `notification.notification` | `notifications`            | `delivery_status` | enum      | Yes      | No       | No         | —                       |
| `notification.notification` | `notifications`            | `idempotency_key` | string    | Yes      | No       | No         | —                       |
| `notification.notification` | `notifications`            | `read_at`         | string    | No       | Yes      | No         | —                       |
| `notification.notification` | `notifications`            | `recipient`       | belongsTo | Yes      | No       | No         | `base.user`             |
| `notification.notification` | `notifications`            | `resource_id`     | integer   | No       | Yes      | No         | —                       |
| `notification.notification` | `notifications`            | `resource_model`  | string    | No       | Yes      | No         | —                       |
| `notification.notification` | `notifications`            | `state`           | enum      | No       | Yes      | [redacted] | —                       |
| `notification.notification` | `notifications`            | `template`        | belongsTo | Yes      | No       | No         | `notification.template` |
| `notification.notification` | `notifications`            | `title`           | string    | Yes      | No       | No         | —                       |
| `notification.preference`   | `notification_preferences` | `channel`         | enum      | Yes      | No       | No         | —                       |
| `notification.preference`   | `notification_preferences` | `company`         | belongsTo | Yes      | No       | No         | `base.company`          |
| `notification.preference`   | `notification_preferences` | `enabled`         | boolean   | No       | Yes      | [redacted] | —                       |
| `notification.preference`   | `notification_preferences` | `user`            | belongsTo | Yes      | No       | No         | `base.user`             |
| `notification.template`     | `notification_templates`   | `body`            | text      | Yes      | No       | No         | —                       |
| `notification.template`     | `notification_templates`   | `channel`         | enum      | No       | Yes      | [redacted] | —                       |
| `notification.template`     | `notification_templates`   | `code`            | string    | Yes      | No       | No         | —                       |
| `notification.template`     | `notification_templates`   | `locale`          | string    | No       | Yes      | [redacted] | —                       |
| `notification.template`     | `notification_templates`   | `title`           | string    | Yes      | No       | No         | —                       |

## Menus and seed coverage

| Menu model                  | Label                    | Group     | Sequence | Visibility       |
| --------------------------- | ------------------------ | --------- | -------: | ---------------- |
| `notification.notification` | Notifications            | Workspace |       15 | Standard         |
| `notification.preference`   | Notification Preferences | Settings  |       80 | Standard         |
| `notification.template`     | Notification Templates   | Technical |      470 | Development mode |

- Seed coverage: `base.model_access` has 2 declared seed row(s); seed values are not included.
- Seed coverage: `notification.preference` has 4 declared seed row(s); seed values are not included.
- Seed coverage: `notification.template` has 3 declared seed row(s); seed values are not included.

## Seeded model access rules

| Group reference   | Model                       | Read | Create | Write | Delete |
| ----------------- | --------------------------- | ---- | ------ | ----- | ------ |
| `base.group_user` | `notification.notification` | Yes  | No     | No    | No     |
| `base.group_user` | `notification.preference`   | Yes  | No     | No    | No     |
