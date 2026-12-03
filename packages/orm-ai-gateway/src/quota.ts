import type { Knex } from 'knex';
import { AiQuotaPeriod } from './models.js';

/**
 * Spend ceilings for a billing period.
 *
 * The counter is a row, not a SUM over `ai_usage_events`: summing the ledger on every request
 * would make the cheapest operation in the gateway the most expensive one, and the sum would
 * change while concurrent requests were in flight.
 *
 * The reserve/correct pair exists because a provider call happens outside the database
 * transaction. Holding a transaction open across a network call would exhaust the connection
 * pool under a few dozen concurrent users. Instead the estimated cost is reserved first — a
 * short transaction — and the difference is applied once the response is known. A process that
 * dies in between leaves the reserve charged. That asymmetry is deliberate: losing a fraction
 * of a cent is better than letting a customer exceed a cap because a process died.
 */

export interface QuotaInput {
  readonly companyId: number;
  /** ISO-8601 UTC period start. Defaults to the current calendar month. */
  readonly periodStart?: string;
  readonly periodEnd?: string;
}

export interface Reservation {
  readonly periodId: number;
  readonly reservedMicros: number;
  readonly remainingMicros: number;
}

function monthBounds(at: Date): { start: string; end: string } {
  const start = new Date(Date.UTC(at.getUTCFullYear(), at.getUTCMonth(), 1));
  const end = new Date(Date.UTC(at.getUTCFullYear(), at.getUTCMonth() + 1, 1));
  return { start: start.toISOString(), end: end.toISOString() };
}

/** Reads or creates the open period row. Callers must hold a write transaction. */
async function ensurePeriod(db: Knex, input: QuotaInput, now: Date): Promise<AiQuotaPeriodRow> {
  const bounds = monthBounds(now);
  const periodStart = input.periodStart ?? bounds.start;
  const periodEnd = input.periodEnd ?? bounds.end;
  const existing = await db('ai_quota_periods')
    .where({ company_id: input.companyId, period_start: periodStart })
    .first('*');
  if (existing) return existing as AiQuotaPeriodRow;
  const inserted = await AiQuotaPeriod.query(db).insertAndFetch({
    company_id: input.companyId,
    period_start: periodStart,
    period_end: periodEnd,
    limit_micros: 0,
    reserved_micros: 0,
    used_micros: 0,
    state: 'open',
  });
  return inserted as unknown as AiQuotaPeriodRow;
}

interface AiQuotaPeriodRow {
  readonly id: number;
  readonly company_id: number;
  readonly period_start: string;
  readonly period_end: string;
  readonly limit_micros: number;
  readonly reserved_micros: number;
  readonly used_micros: number;
  readonly state: 'open' | 'exhausted';
}

function remaining(row: AiQuotaPeriodRow): number {
  return Number(row.limit_micros) - Number(row.used_micros) - Number(row.reserved_micros);
}

/**
 * Raises `reserved_micros` by `amountMicros` inside one short transaction.
 *
 * Returns `null` when the requested amount exceeds what is left. A row with `limit_micros = 0`
 * therefore reserves nothing until an operator funds the period, which is the safe default for a
 * newly installed gateway.
 */
export async function reserve(
  db: Knex,
  input: QuotaInput,
  amountMicros: number,
  now: Date = new Date()
): Promise<Reservation | null> {
  if (!Number.isInteger(amountMicros) || amountMicros < 0) {
    throw new TypeError('amountMicros must be a non-negative integer');
  }
  const result = await db.transaction(async (trx) => {
    const row = await ensurePeriod(trx, input, now);
    if (row.state === 'exhausted') return null;
    const left = remaining(row);
    if (left < amountMicros) return null;
    const reserved = Number(row.reserved_micros) + amountMicros;
    await trx('ai_quota_periods').where({ id: row.id }).update({ reserved_micros: reserved });
    return { id: row.id, reserved, remaining: left - amountMicros };
  });
  if (!result) return null;
  return {
    periodId: result.id,
    reservedMicros: result.reserved,
    remainingMicros: result.remaining,
  };
}

/**
 * Moves `reserved - actual` out of the reserve and into `used`.
 *
 * If the actual cost is higher than the reserve, the overage comes out of what is left, so a
 * corrected price can still consume more than first estimated without exceeding the cap. An
 * exhausted period is never reopened by a correction.
 */
export async function correct(
  db: Knex,
  input: QuotaInput & { readonly periodId: number },
  reservedMicros: number,
  actualMicros: number,
  now: Date = new Date()
): Promise<void> {
  if (!Number.isInteger(reservedMicros) || reservedMicros < 0) {
    throw new TypeError('reservedMicros must be a non-negative integer');
  }
  if (!Number.isInteger(actualMicros) || actualMicros < 0) {
    throw new TypeError('actualMicros must be a non-negative integer');
  }
  await db.transaction(async (trx) => {
    const row = await ensurePeriod(trx, input, now);
    const currentReserved = Math.max(0, Number(row.reserved_micros) - reservedMicros);
    const used = Math.max(0, Number(row.used_micros) + actualMicros);
    const limit = Number(row.limit_micros);
    const state = row.state === 'exhausted' || (limit > 0 && used >= limit) ? 'exhausted' : 'open';
    await trx('ai_quota_periods').where({ id: row.id }).update({
      reserved_micros: currentReserved,
      used_micros: used,
      state,
    });
  });
}

/** Funds a period. An operator action, never called from the request path. */
export async function setLimit(
  db: Knex,
  input: QuotaInput,
  limitMicros: number,
  now: Date = new Date()
): Promise<void> {
  if (!Number.isInteger(limitMicros) || limitMicros < 0) {
    throw new TypeError('limitMicros must be a non-negative integer');
  }
  await db.transaction(async (trx) => {
    const row = await ensurePeriod(trx, input, now);
    await trx('ai_quota_periods')
      .where({ id: row.id })
      .update({ limit_micros: limitMicros, state: 'open' });
  });
}
