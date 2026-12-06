import { defineView } from '@moonwitness/orm';
import { PaasActionLog, PaasConnector, PaasWorkload } from './models.js';

export const views = [
  defineView(PaasConnector, {
    title: 'PaaS Connectors',
    list: {
      columns: [
        'code',
        'label',
        'driver',
        'scheme',
        'endpoint_host',
        'endpoint_port',
        'connection_status',
        'enabled',
      ],
      order: 'code asc',
    },
    form: {
      sections: [
        { title: 'Identity', fields: ['code', 'label', 'company', 'driver', 'enabled'] },
        {
          title: 'Endpoint',
          fields: ['scheme', 'endpoint_host', 'endpoint_port', 'endpoint_path', 'retention'],
        },
        { title: 'Credentials', fields: ['secret_ref', 'secret_vault_path'] },
        {
          title: 'Telemetry',
          fields: [
            'connection_status',
            'driver_version',
            'last_connected_at',
            'last_sync_at',
            'last_error',
            'notes',
          ],
        },
      ],
    },
    search: {
      fields: ['code', 'label', 'endpoint_host'],
      filters: [
        { label: 'Enabled', domain: [['enabled', '=', true]] },
        { label: 'Coolify', domain: [['driver', '=', 'coolify']] },
      ],
    },
  }),
  defineView(PaasWorkload, {
    title: 'PaaS Services',
    list: {
      columns: [
        'name',
        'external_kind',
        'connector',
        'company',
        'runtime_status',
        'fqdn',
        'protected_self',
      ],
      order: 'name asc, id asc',
    },
    form: {
      sections: [
        {
          title: 'Resource',
          fields: ['connector', 'company', 'external_kind', 'external_uuid', 'name'],
        },
        {
          title: 'Deployment',
          fields: ['project_name', 'environment_name', 'fqdn', 'runtime_status', 'protected_self'],
        },
        { title: 'Metadata', fields: ['capabilities_json', 'metadata_json', 'last_synced_at'] },
      ],
    },
    search: {
      fields: ['name', 'external_uuid', 'fqdn', 'project_name'],
      filters: [
        { label: 'Protected', domain: [['protected_self', '=', true]] },
        { label: 'Applications', domain: [['external_kind', '=', 'application']] },
      ],
    },
  }),
  defineView(PaasActionLog, {
    title: 'PaaS Action Logs',
    list: {
      columns: [
        'executed_at',
        'actor_login',
        'action',
        'outcome',
        'connector',
        'workload',
        'external_ref',
      ],
      order: 'id desc',
    },
    form: {
      sections: [
        {
          title: 'Execution',
          fields: ['command_id', 'executed_at', 'actor_login', 'action', 'outcome'],
        },
        {
          title: 'Target',
          fields: ['connector', 'workload', 'company', 'external_ref', 'summary'],
        },
      ],
    },
    search: {
      fields: ['command_id', 'actor_login', 'external_ref', 'summary'],
      filters: [{ label: 'Failed or Rejected', domain: [['outcome', '=', 'rejected']] }],
    },
  }),
];
