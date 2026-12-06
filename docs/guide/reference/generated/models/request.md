# Addon `request`

Source fingerprint: `611dfa343f658119c95c22ee1c7f0c073adea11573271943a018b7c010dfc2db`. Seed values and field defaults are intentionally omitted.

Back to [generated model index](./index.md).

Version: `1.0.0`; dependencies: `base`, `jobs`, `notification`, `workflow`.

Models: 1; declared views: 1; menu entries: 1; seed rows: 7.

| Model              | Table               | Field          | Kind      | Required | Optional | Default | Relation        |
| ------------------ | ------------------- | -------------- | --------- | -------- | -------- | ------- | --------------- |
| `request.purchase` | `purchase_requests` | `amount_minor` | integer   | Yes      | No       | No      | —               |
| `request.purchase` | `purchase_requests` | `company`      | belongsTo | Yes      | No       | No      | `base.company`  |
| `request.purchase` | `purchase_requests` | `currency`     | belongsTo | Yes      | No       | No      | `base.currency` |
| `request.purchase` | `purchase_requests` | `description`  | text      | Yes      | No       | No      | —               |
| `request.purchase` | `purchase_requests` | `title`        | string    | Yes      | No       | No      | —               |
| `request.purchase` | `purchase_requests` | `vendor`       | belongsTo | No       | Yes      | No      | `base.partner`  |

## Menus and seed coverage

| Menu model         | Label             | Group     | Sequence | Visibility |
| ------------------ | ----------------- | --------- | -------: | ---------- |
| `request.purchase` | Purchase Requests | Workspace |       24 | Standard   |

- Seed coverage: `base.model_access` has 1 declared seed row(s); seed values are not included.
- Seed coverage: `notification.template` has 3 declared seed row(s); seed values are not included.
- Seed coverage: `request.purchase` has 2 declared seed row(s); seed values are not included.
- Seed coverage: `workflow.definition` has 1 declared seed row(s); seed values are not included.

## Seeded model access rules

| Group reference   | Model              | Read | Create | Write | Delete |
| ----------------- | ------------------ | ---- | ------ | ----- | ------ |
| `base.group_user` | `request.purchase` | Yes  | Yes    | Yes   | No     |
