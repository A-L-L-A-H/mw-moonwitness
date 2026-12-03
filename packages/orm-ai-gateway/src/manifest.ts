import { defineAddon } from '@moonwitness/orm';
import { AiApiKey, AiGatewaySetting, AiModelPrice, AiQuotaPeriod, AiRequestLog } from './models.js';

/**
 * Gateway billing state, installed before the usage ledger so a usage row can carry a key id.
 *
 * No seed rows and no generic model access on purpose. A price list and a spend ceiling are
 * operator data, and a key row is a credential: all three are written by the admin routes and read
 * by the gateway, never through the generic REST or JSON-RPC surface. That is also why this addon
 * declares no `ModelAccess` grants. A model that is not granted is denied by default, which is the
 * correct posture for a table whose hash column must never leave the process.
 */
export const manifest = defineAddon({
  name: 'ai-gateway',
  version: '0.1.0',
  depends: ['base'],
  models: [AiApiKey, AiQuotaPeriod, AiModelPrice, AiGatewaySetting, AiRequestLog],
});
