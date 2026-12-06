import { defineAddon, ref, seed, type Addon } from '@moonwitness/orm';
import { ModelAccess } from '@moonwitness/orm-base';
import { PaasActionLog, PaasConnector, PaasWorkload } from './models.js';
import { views } from './views.js';

/**
 * Guarantees at most one platform-global connector (`company_id IS NULL`) per `code`.
 * Matches SQLite and PostgreSQL partial-index semantics cleanly inside the install transaction.
 */
const installPaasIdentityIndexes: NonNullable<Addon['setup']> = async (trx) => {
  await trx.raw('CREATE UNIQUE INDEX IF NOT EXISTS ?? ON ?? (??) WHERE ?? IS NULL', [
    'mw_uq_paas_connector_global_code',
    PaasConnector.tableName,
    'code',
    'company_id',
  ]);
};

export const manifest = defineAddon({
  name: 'paas',
  version: '1.0.0',
  depends: ['base'],
  models: [PaasConnector, PaasWorkload, PaasActionLog],
  setup: installPaasIdentityIndexes,
  data: [
    seed(PaasConnector, 'paas.connector_local_coolify_example', {
      code: 'local_coolify',
      label: 'Local Coolify v4 (disabled example)',
      driver: 'coolify',
      scheme: 'http',
      endpoint_host: '127.0.0.1',
      endpoint_port: 8000,
      endpoint_path: '/api/v1',
      retention: 'loopback',
      enabled: false,
      connection_status: 'untested',
      notes:
        'Safe disabled example pointing to loopback. Operators configure a real host/IP and credential reference or encrypted vault entry before enabling.',
    }),
    seed(ModelAccess, 'paas.access_superadmin_paas_connector', {
      group: ref('base.group_superadmin'),
      model_name: PaasConnector.modelName,
      read: true,
      create: true,
      write: true,
      unlink: true,
    }),
    seed(ModelAccess, 'paas.access_superadmin_paas_workload', {
      group: ref('base.group_superadmin'),
      model_name: PaasWorkload.modelName,
      read: true,
      create: true,
      write: true,
      unlink: true,
    }),
    seed(ModelAccess, 'paas.access_superadmin_paas_action_log', {
      group: ref('base.group_superadmin'),
      model_name: PaasActionLog.modelName,
      read: true,
      create: true,
      write: true,
      unlink: true,
    }),
  ],
  views,
  menus: [
    {
      model: PaasConnector.modelName,
      label: 'PaaS Connectors',
      group: 'Infrastructure',
      sequence: 610,
    },
    {
      model: PaasWorkload.modelName,
      label: 'PaaS Services',
      group: 'Infrastructure',
      sequence: 620,
    },
    {
      model: PaasActionLog.modelName,
      label: 'PaaS Action Logs',
      group: 'Infrastructure',
      sequence: 630,
    },
  ],
});
