import { defineModel, fields } from '@moonwitness/orm';
import { Company } from '@moonwitness/orm-base';

/**
 * One settled routing attempt, recorded after the fact.
 *
 * This is a ledger, not mutable state. UPDATE and DELETE are rejected by triggers installed in
 * the addon's `setup`, so a bad actor with SQL access cannot rewrite history — the same guarantee
 * the knowledge add-on uses for witness records. Nothing here may become a credential: prompts
 * are represented only by a SHA-256 digest, and `request_digest` is hidden from model views.
 *
 * The outcome enum deliberately has more values than `LocalAiResult`: budget and breaker
 * short-circuits never open a socket, yet an operator still needs to see them. Keeping those in
 * the ledger is what makes "no requests" distinguishable from "requests that failed".
 */
export const AiUsageEvent = defineModel('ai.usage_event', {
  table: 'ai_usage_events',
  order: 'create_date desc, id desc',
  fields: {
    company: fields.belongsTo(Company, { required: true }),
    provider_slug: fields.string({ required: true, label: 'Provider' }),
    model_key: fields.string({ label: 'Model' }),
    outcome: fields.enum(
      [
        'generated',
        'timeout',
        'provider_unreachable',
        'invalid_response',
        'budget_exhausted',
        'breaker_open',
      ],
      { required: true, label: 'Outcome' }
    ),
    duration_ms: fields.integer({ required: true, label: 'Duration (ms)' }),
    // Integer units, not a floating-point amount: money that cannot be rounded identically on
    // two machines is not an amount an operator can reconcile.
    cost_unit: fields.integer({ required: true, default: 0, label: 'Cost unit' }),
    // SHA-256 of the prompt, never the prompt and never an HMAC: there is no key here that would
    // survive a database export, so pretending to have a secret MAC would be misleading.
    request_digest: fields.string({ pattern: '^[a-f0-9]{64}$', hidden: true }),

    // --- Gateway columns. All nullable, so rows written before the gateway existed stay valid.
    //
    // `api_key_id` is an integer without a foreign key on purpose. The ledger is append-only and
    // must survive the deletion of the key row it references: a billing record that disappears
    // because an operator revoked a key is worse than a dangling id, and revocation is modelled
    // as `revoked_at` anyway, never as a delete.
    api_key_id: fields.integer({ label: 'API key id' }),
    request_id: fields.string({ label: 'Request id' }),
    // Token counts come from the provider's `usage` block. They stay null when the provider does
    // not report them, so "not reported" is distinguishable from "reported zero".
    prompt_tokens: fields.integer({ label: 'Prompt tokens' }),
    completion_tokens: fields.integer({ label: 'Completion tokens' }),
    // The authoritative money column for gateway traffic, in integer micros (1e-6 currency unit).
    // `cost_unit` is left alone: it predates the gateway and is a coarse per-request counter.
    cost_micros: fields.integer({ default: 0, label: 'Cost (micros)' }),
  },
});
