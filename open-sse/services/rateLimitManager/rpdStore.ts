/**
 * rateLimitManager/rpdStore — where the daily request counters are kept.
 *
 * The engine must not import from src/ (quality:boundary), so the app injects the
 * storage (src/lib/db/rpdCounters.ts) the same way it registers the cooling opt-out
 * resolver. Without a registered store the counters live in memory only.
 *
 * @module services/rateLimitManager/rpdStore
 */

export interface RpdUsageSnapshot {
  /** `[time of the last request, requests]` per minute, oldest first. */
  minutes: Array<[at: number, count: number]>;
  /** The `rate_limited_until` the daily cap wrote on the connection. */
  parkedUntil?: number;
}

export interface RpdStore {
  /** Everything stored, by connection id. Entries are validated by the reader. */
  load(): Record<string, unknown>;
  /** Store one connection's state; `null` removes it. */
  save(connectionId: string, usage: RpdUsageSnapshot | null): void;
  /**
   * Keep the connection out of routing until `untilMs`. Returns false, and writes
   * nothing, when it already carries a cooldown that lasts at least as long.
   */
  park(connectionId: string, untilMs: number): boolean;
  /** Undo `park`, unless something else has written a cooldown since. */
  unpark(connectionId: string, untilMs: number): void;
}

let registeredStore: RpdStore | null = null;

export function registerRpdStore(store: RpdStore | null): void {
  registeredStore = store;
}

export function getRpdStore(): RpdStore | null {
  return registeredStore;
}
