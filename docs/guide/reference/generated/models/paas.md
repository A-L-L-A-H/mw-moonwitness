# Addon `paas`

Source fingerprint: `352726872ae71fd8c0f55c33aaa3d993ef63f4d3524b57e5e85982ddced34a54`. Seed values and field defaults are intentionally omitted.

Back to [generated model index](./index.md).

Version: `1.0.0`; dependencies: `base`.

Models: 5; declared views: 5; menu entries: 5; seed rows: 10.

| Model                | Table                 | Field                  | Kind      | Required | Optional | Default    | Relation         |
| -------------------- | --------------------- | ---------------------- | --------- | -------- | -------- | ---------- | ---------------- |
| `paas.action_log`    | `paas_action_logs`    | `action`               | enum      | Yes      | No       | No         | —                |
| `paas.action_log`    | `paas_action_logs`    | `actor_login`          | string    | Yes      | No       | No         | —                |
| `paas.action_log`    | `paas_action_logs`    | `command_id`           | string    | Yes      | No       | No         | —                |
| `paas.action_log`    | `paas_action_logs`    | `company`              | belongsTo | No       | Yes      | No         | `base.company`   |
| `paas.action_log`    | `paas_action_logs`    | `connector`            | belongsTo | Yes      | No       | No         | `paas.connector` |
| `paas.action_log`    | `paas_action_logs`    | `executed_at`          | string    | No       | Yes      | No         | —                |
| `paas.action_log`    | `paas_action_logs`    | `external_ref`         | string    | No       | Yes      | No         | —                |
| `paas.action_log`    | `paas_action_logs`    | `outcome`              | enum      | Yes      | No       | No         | —                |
| `paas.action_log`    | `paas_action_logs`    | `summary`              | text      | No       | Yes      | No         | —                |
| `paas.action_log`    | `paas_action_logs`    | `workload`             | belongsTo | No       | Yes      | No         | `paas.workload`  |
| `paas.blueprint`     | `paas_blueprints`     | `capabilities`         | text      | No       | Yes      | [redacted] | —                |
| `paas.blueprint`     | `paas_blueprints`     | `category`             | enum      | Yes      | No       | No         | —                |
| `paas.blueprint`     | `paas_blueprints`     | `company`              | belongsTo | No       | Yes      | No         | `base.company`   |
| `paas.blueprint`     | `paas_blueprints`     | `default_port`         | integer   | No       | Yes      | No         | —                |
| `paas.blueprint`     | `paas_blueprints`     | `driver_compatibility` | enum      | No       | Yes      | [redacted] | —                |
| `paas.blueprint`     | `paas_blueprints`     | `enabled`              | boolean   | No       | Yes      | [redacted] | —                |
| `paas.blueprint`     | `paas_blueprints`     | `healthcheck`          | text      | No       | Yes      | [redacted] | —                |
| `paas.blueprint`     | `paas_blueprints`     | `label`                | string    | Yes      | No       | No         | —                |
| `paas.blueprint`     | `paas_blueprints`     | `notes`                | text      | No       | Yes      | No         | —                |
| `paas.blueprint`     | `paas_blueprints`     | `parameter_schema`     | text      | No       | Yes      | [redacted] | —                |
| `paas.blueprint`     | `paas_blueprints`     | `slug`                 | string    | Yes      | No       | No         | —                |
| `paas.blueprint`     | `paas_blueprints`     | `template_spec`        | text      | No       | Yes      | [redacted] | —                |
| `paas.connector`     | `paas_connectors`     | `code`                 | string    | Yes      | No       | No         | —                |
| `paas.connector`     | `paas_connectors`     | `company`              | belongsTo | No       | Yes      | No         | `base.company`   |
| `paas.connector`     | `paas_connectors`     | `connection_status`    | enum      | No       | Yes      | [redacted] | —                |
| `paas.connector`     | `paas_connectors`     | `driver`               | enum      | No       | Yes      | [redacted] | —                |
| `paas.connector`     | `paas_connectors`     | `driver_version`       | string    | No       | Yes      | No         | —                |
| `paas.connector`     | `paas_connectors`     | `enabled`              | boolean   | No       | Yes      | [redacted] | —                |
| `paas.connector`     | `paas_connectors`     | `endpoint_host`        | string    | Yes      | No       | No         | —                |
| `paas.connector`     | `paas_connectors`     | `endpoint_path`        | string    | No       | Yes      | [redacted] | —                |
| `paas.connector`     | `paas_connectors`     | `endpoint_port`        | integer   | No       | Yes      | [redacted] | —                |
| `paas.connector`     | `paas_connectors`     | `label`                | string    | Yes      | No       | No         | —                |
| `paas.connector`     | `paas_connectors`     | `last_connected_at`    | string    | No       | Yes      | No         | —                |
| `paas.connector`     | `paas_connectors`     | `last_error`           | text      | No       | Yes      | No         | —                |
| `paas.connector`     | `paas_connectors`     | `last_sync_at`         | string    | No       | Yes      | No         | —                |
| `paas.connector`     | `paas_connectors`     | `notes`                | text      | No       | Yes      | No         | —                |
| `paas.connector`     | `paas_connectors`     | `retention`            | enum      | No       | Yes      | [redacted] | —                |
| `paas.connector`     | `paas_connectors`     | `scheme`               | enum      | No       | Yes      | [redacted] | —                |
| `paas.connector`     | `paas_connectors`     | `secret_ref`           | string    | No       | Yes      | No         | —                |
| `paas.connector`     | `paas_connectors`     | `secret_vault_path`    | string    | No       | Yes      | No         | —                |
| `paas.provision_job` | `paas_provision_jobs` | `blueprint`            | belongsTo | Yes      | No       | No         | `paas.blueprint` |
| `paas.provision_job` | `paas_provision_jobs` | `command_id`           | string    | Yes      | No       | No         | —                |
| `paas.provision_job` | `paas_provision_jobs` | `company`              | belongsTo | No       | Yes      | No         | `base.company`   |
| `paas.provision_job` | `paas_provision_jobs` | `completed_at`         | string    | No       | Yes      | No         | —                |
| `paas.provision_job` | `paas_provision_jobs` | `connector`            | belongsTo | Yes      | No       | No         | `paas.connector` |
| `paas.provision_job` | `paas_provision_jobs` | `error_summary`        | text      | No       | Yes      | No         | —                |
| `paas.provision_job` | `paas_provision_jobs` | `notes`                | text      | No       | Yes      | No         | —                |
| `paas.provision_job` | `paas_provision_jobs` | `requested_by`         | string    | Yes      | No       | No         | —                |
| `paas.provision_job` | `paas_provision_jobs` | `started_at`           | string    | No       | Yes      | No         | —                |
| `paas.provision_job` | `paas_provision_jobs` | `status`               | enum      | No       | Yes      | [redacted] | —                |
| `paas.provision_job` | `paas_provision_jobs` | `target_environment`   | string    | No       | Yes      | No         | —                |
| `paas.provision_job` | `paas_provision_jobs` | `target_project`       | string    | No       | Yes      | No         | —                |
| `paas.provision_job` | `paas_provision_jobs` | `workload`             | belongsTo | No       | Yes      | No         | `paas.workload`  |
| `paas.workload`      | `paas_workloads`      | `capabilities_json`    | text      | No       | Yes      | [redacted] | —                |
| `paas.workload`      | `paas_workloads`      | `company`              | belongsTo | No       | Yes      | No         | `base.company`   |
| `paas.workload`      | `paas_workloads`      | `connector`            | belongsTo | Yes      | No       | No         | `paas.connector` |
| `paas.workload`      | `paas_workloads`      | `environment_name`     | string    | No       | Yes      | No         | —                |
| `paas.workload`      | `paas_workloads`      | `external_kind`        | enum      | Yes      | No       | No         | —                |
| `paas.workload`      | `paas_workloads`      | `external_uuid`        | string    | Yes      | No       | No         | —                |
| `paas.workload`      | `paas_workloads`      | `fqdn`                 | string    | No       | Yes      | No         | —                |
| `paas.workload`      | `paas_workloads`      | `last_synced_at`       | string    | No       | Yes      | No         | —                |
| `paas.workload`      | `paas_workloads`      | `metadata_json`        | text      | No       | Yes      | [redacted] | —                |
| `paas.workload`      | `paas_workloads`      | `name`                 | string    | Yes      | No       | No         | —                |
| `paas.workload`      | `paas_workloads`      | `project_name`         | string    | No       | Yes      | No         | —                |
| `paas.workload`      | `paas_workloads`      | `protected_self`       | boolean   | No       | Yes      | [redacted] | —                |
| `paas.workload`      | `paas_workloads`      | `runtime_status`       | string    | No       | Yes      | [redacted] | —                |

## Menus and seed coverage

| Menu model           | Label               | Group          | Sequence | Visibility |
| -------------------- | ------------------- | -------------- | -------: | ---------- |
| `paas.action_log`    | PaaS Action Logs    | Infrastructure |      630 | Standard   |
| `paas.blueprint`     | PaaS Blueprints     | Infrastructure |      640 | Standard   |
| `paas.connector`     | PaaS Connectors     | Infrastructure |      610 | Standard   |
| `paas.provision_job` | PaaS Provision Jobs | Infrastructure |      650 | Standard   |
| `paas.workload`      | PaaS Services       | Infrastructure |      620 | Standard   |

- Seed coverage: `base.model_access` has 5 declared seed row(s); seed values are not included.
- Seed coverage: `paas.blueprint` has 4 declared seed row(s); seed values are not included.
- Seed coverage: `paas.connector` has 1 declared seed row(s); seed values are not included.

## Seeded model access rules

| Group reference         | Model                | Read | Create | Write | Delete |
| ----------------------- | -------------------- | ---- | ------ | ----- | ------ |
| `base.group_superadmin` | `paas.action_log`    | Yes  | Yes    | Yes   | Yes    |
| `base.group_superadmin` | `paas.blueprint`     | Yes  | Yes    | Yes   | Yes    |
| `base.group_superadmin` | `paas.connector`     | Yes  | Yes    | Yes   | Yes    |
| `base.group_superadmin` | `paas.provision_job` | Yes  | Yes    | Yes   | Yes    |
| `base.group_superadmin` | `paas.workload`      | Yes  | Yes    | Yes   | Yes    |
