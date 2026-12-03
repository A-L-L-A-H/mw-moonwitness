import type { Knex } from 'knex';
import type { UnavailableReason } from '@moonwitness/ai-routing';

/** Router failure reasons plus the three that short-circuit before any request is sent. */
type RouteOutcomeReason =
  UnavailableReason | 'budget_exhausted' | 'breaker_open' | 'pricing_unavailable';

/**
 * Writes one ledger row per gateway completion.
 *
 * The wrapping matters for two reasons. First, the recorder is asynchronous and swallows its own
 * insert errors: a telemetry failure must never change an HTTP status that was already decided.
 * Second, this layer is the only place where the gateway's identifiers (key id, request id, micros)
 * are mapped onto the shared usage table, so a future column rename has one place to change.
 *
 * A provider that omits `usage` produces a row with null token counts and a bill of zero. That is
 * intentional: the row says "this request succeeded, but the amount could not be determined".
 * Faking token counts here would make an invoice look precise while being wrong.
 */

export interface GatewayUsageInput {
  readonly db: Knex;
  readonly companyId: number;
  /** Called with a description of a failed insert, never with the prompt or a credential. */
  readonly onError?: (error: unknown) => void;
}

export interface GatewayUsageEvent {
  readonly apiKeyId: number;
  readonly requestId: string;
  readonly providerCode: string;
  readonly model: string | null;
  readonly promptTokens: number | null;
  readonly completionTokens: number | null;
  readonly costMicros: number;
  readonly outcome: 'generated' | RouteOutcomeReason;
  readonly durationMs: number;
  readonly requestDigest: string;
}

export interface GatewayUsageRecorder {
  readonly record: (event: GatewayUsageEvent) => void;
  readonly flush: () => Promise<void>;
}

/**
 * Builds a recorder for one company.
 *
 * `promptDigest` is supplied by the router in `RouteEvent`; the gateway derives nothing from the
 * prompt itself, so there is no path by which prompt text could reach the ledger.
 */
export function createGatewayUsageRecorder(input: GatewayUsageInput): GatewayUsageRecorder {
  // A single serial chain preserves insertion order and lets one failed insert report through
  // `onError` without stopping the rows behind it. Awaiting the database inside the request
  // handler would either block the response on telemetry or race an unhandled rejection.
  const pending: GatewayUsageEvent[] = [];
  let chain: Promise<void> = Promise.resolve();

  const drain = (): void => {
    chain = chain.then(async () => {
      while (pending.length > 0) {
        const event = pending.shift();
        if (!event) break;
        try {
          await input.db('ai_usage_events').insert({
            company_id: input.companyId,
            provider_slug: event.providerCode,
            model_key: event.model,
            outcome: event.outcome,
            duration_ms: Math.max(0, Math.round(event.durationMs)),
            cost_unit: 0,
            api_key_id: event.apiKeyId,
            request_id: event.requestId,
            prompt_tokens: event.promptTokens,
            completion_tokens: event.completionTokens,
            cost_micros: event.costMicros,
            request_digest: event.requestDigest,
          });
        } catch (error) {
          input.onError?.(error);
        }
      }
    });
  };

  return {
    record(event) {
      pending.push(event);
      drain();
    },
    async flush() {
      drain();
      await chain;
    },
  };
}
