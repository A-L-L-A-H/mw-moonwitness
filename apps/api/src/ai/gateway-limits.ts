import type { Knex } from 'knex';

/**
 * Per-key concurrency slots.
 *
 * The counter is local to the process and keyed by database instance, so two isolated test apps
 * cannot borrow each other's capacity. A slot is held from authentication until the reply closes,
 * which covers a JSON response, a completed SSE stream and a client disconnect. Releasing on the
 * reply rather than on a route return matters: a streaming handler hijacks the reply and has no
 * normal return path to hang cleanup from.
 */
interface KeyState {
  active: number;
}

const states = new WeakMap<Knex, Map<number, KeyState>>();

function stateFor(db: Knex, keyId: number): KeyState {
  let byKey = states.get(db);
  if (!byKey) {
    byKey = new Map();
    states.set(db, byKey);
  }
  let state = byKey.get(keyId);
  if (!state) {
    state = { active: 0 };
    byKey.set(keyId, state);
  }
  return state;
}

/**
 * Returns a one-shot release function, or null when the key is at its ceiling.
 * A key without a configured limit returns a no-op release so callers have one code path.
 */
export function acquireKeySlot(db: Knex, keyId: number, limit: number | null): (() => void) | null {
  if (limit === null || !Number.isInteger(limit) || limit <= 0) return () => {};
  const state = stateFor(db, keyId);
  if (state.active >= limit) return null;
  state.active += 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    state.active = Math.max(0, state.active - 1);
  };
}
