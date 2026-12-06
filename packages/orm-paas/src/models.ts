import { defineModel, fields } from '@moonwitness/orm';
import { Company } from '@moonwitness/orm-base';

/**
 * Operator-configured PaaS control-plane connector (`paas.connector`).
 *
 * Follows ADR 0005 strictly: no column stores an actual credential. Either `secret_ref`
 * points to a host environment variable (`MW_PAAS_SECRET_*`) or `secret_vault_path` points to an
 * AES-256-GCM encrypted vault file unlocked with `MW_VAULT_KEY`.
 */
export const PaasConnector = defineModel('paas.connector', {
  table: 'paas_connectors',
  order: 'code asc',
  unique: [['code', 'company']],
  fields: {
    code: fields.string({
      required: true,
      pattern: '^[a-z][a-z0-9_-]{1,39}$',
      label: 'Code',
      help: 'Stable connector identifier used in routes, audit logs, and vault entries.',
    }),
    label: fields.string({ required: true, label: 'Label' }),
    company: fields.belongsTo(Company, {
      label: 'Company',
      help: 'Optional tenant owner. Leave empty for a platform-wide connector.',
    }),
    driver: fields.enum(['coolify', 'cloud_agent', 'dokploy', 'portainer', 'custom'], {
      required: true,
      default: 'coolify',
      label: 'Connector driver',
      help: 'Adapter implementation handling API discovery and lifecycle actions.',
    }),
    scheme: fields.enum(['https', 'http'], {
      required: true,
      default: 'https',
      label: 'Protocol',
    }),
    endpoint_host: fields.string({
      required: true,
      pattern: '^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$',
      label: 'Host or IP',
      help: 'Bare hostname or IPv4 address only (no scheme, port, userinfo, or path).',
    }),
    endpoint_port: fields.integer({ required: true, default: 443, label: 'Port' }),
    endpoint_path: fields.string({
      required: true,
      default: '/api/v1',
      label: 'API base path',
    }),
    retention: fields.enum(['loopback', 'private_network', 'external'], {
      required: true,
      default: 'loopback',
      label: 'Network scope',
      help: 'loopback stays on localhost; private_network and external require explicit egress policy.',
    }),
    secret_ref: fields.string({
      pattern: '^MW_PAAS_SECRET_[A-Z0-9_]{1,80}$',
      label: 'Secret env reference',
      help: 'Environment variable name only; credential material is never stored in Postgres.',
    }),
    secret_vault_path: fields.string({
      label: 'Encrypted vault path',
      help: 'Absolute path to the AES-256-GCM vault file when the credential was sealed via UI/API.',
    }),
    enabled: fields.boolean({ required: true, default: false, label: 'Enabled' }),
    connection_status: fields.enum(['untested', 'connected', 'degraded', 'error'], {
      required: true,
      default: 'untested',
      label: 'Connection status',
    }),
    driver_version: fields.string({ label: 'Detected version' }),
    last_connected_at: fields.string({ label: 'Last connected' }),
    last_sync_at: fields.string({ label: 'Last synced' }),
    last_error: fields.text({ label: 'Last error' }),
    notes: fields.text({ label: 'Notes' }),
  },
});

/**
 * Discovered service, application, database, project, or server managed through a connector.
 *
 * Coolify / the underlying PaaS remains the runtime source of truth; MoonWitness stores the
 * governance identity, tenant mapping, anti-self-lockout guard (`protected_self`), and last
 * observed summary.
 */
export const PaasWorkload = defineModel('paas.workload', {
  table: 'paas_workloads',
  order: 'name asc, id asc',
  unique: [['connector', 'external_kind', 'external_uuid']],
  fields: {
    connector: fields.belongsTo(PaasConnector, { required: true, label: 'Connector' }),
    company: fields.belongsTo(Company, {
      label: 'Company',
      help: 'Tenant permitted to operate this synced resource when non-superadmin access is granted.',
    }),
    external_uuid: fields.string({ required: true, label: 'External UUID' }),
    external_kind: fields.enum(['server', 'project', 'application', 'service', 'database'], {
      required: true,
      label: 'Resource kind',
    }),
    name: fields.string({ required: true, label: 'Service name' }),
    project_name: fields.string({ label: 'Project' }),
    environment_name: fields.string({ label: 'Environment' }),
    fqdn: fields.string({ label: 'Domain / URL' }),
    runtime_status: fields.string({ required: true, default: 'unknown', label: 'Status' }),
    protected_self: fields.boolean({
      required: true,
      default: false,
      label: 'Protected (self-lockout guard)',
      help: 'When enabled, destructive stop operations are rejected to prevent self-lockout.',
    }),
    capabilities_json: fields.text({
      required: true,
      default: '[]',
      label: 'Capabilities',
    }),
    metadata_json: fields.text({
      required: true,
      default: '{}',
      label: 'Metadata',
    }),
    last_synced_at: fields.string({ label: 'Last synced' }),
  },
});

/**
 * Append-oriented audit record of PaaS connector checks, syncs, lifecycle actions, and env writes.
 */
export const PaasActionLog = defineModel('paas.action_log', {
  table: 'paas_action_logs',
  order: 'id desc',
  fields: {
    connector: fields.belongsTo(PaasConnector, { required: true, label: 'Connector' }),
    workload: fields.belongsTo(PaasWorkload, { label: 'Workload' }),
    company: fields.belongsTo(Company, { label: 'Company' }),
    command_id: fields.string({ required: true, unique: true, label: 'Command ID' }),
    actor_login: fields.string({ required: true, label: 'Actor' }),
    action: fields.enum(
      ['test_connection', 'sync', 'deploy', 'start', 'stop', 'restart', 'env_upsert', 'read_logs'],
      { required: true, label: 'Action' }
    ),
    outcome: fields.enum(['queued', 'succeeded', 'failed', 'rejected'], {
      required: true,
      label: 'Outcome',
    }),
    external_ref: fields.string({ label: 'External reference' }),
    summary: fields.text({ label: 'Summary' }),
    executed_at: fields.string({ required: true, label: 'Executed at' }),
  },
});
