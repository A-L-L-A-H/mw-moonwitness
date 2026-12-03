import { defineAddon, installAppendOnlyTriggers, type Addon } from '@moonwitness/orm';
import { AiUsageEvent } from './models.js';

/**
 * Usage rows are append-only in the database itself. A model-level check would not survive a
 * migration, a direct SQL session, or a future caller that bypasses the model; a trigger does.
 */
const installUsageAppendOnlyGuards: NonNullable<Addon['setup']> = async (trx) => {
  await installAppendOnlyTriggers(trx, 'moonwitness_reject_ai_usage_mutation', [
    {
      table: AiUsageEvent.tableName,
      message: 'AI usage events are append-only',
    },
  ]);
};

/**
 * No seed rows and no menu. Usage data is recorded by the runtime and read through the generic
 * model routes; an AI operations dashboard is explicitly out of scope for this add-on.
 */
export const manifest = defineAddon({
  name: 'ai-usage',
  version: '0.1.0',
  depends: ['base', 'ai-gateway'],
  models: [AiUsageEvent],
  setup: installUsageAppendOnlyGuards,
});
