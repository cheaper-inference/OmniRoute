/**
 * rateLimitManager/rpdGate — enforces `rateLimitOverrides.rpd` before dispatch.
 *
 * Wraps the pure counter (rpdLimiter) with its side effects: the typed local refusal,
 * the pause that keeps routing away from a used-up connection, and the stored counters.
 *
 * @module services/rateLimitManager/rpdGate
 */

import { markLocalRateLimitError, RATE_LIMIT_RPD_EXCEEDED_CODE } from "./errors";
import { errorRateLimit } from "./log";
import { ConnectionRpdLimiter, type RpdOverrides } from "./rpdLimiter";
import { getRpdStore, type RpdStore } from "./rpdStore";

const SAVE_DEBOUNCE_MS = 15_000;

const rpdLimiter = new ConnectionRpdLimiter();
const unsavedConnections = new Set<string>();
let saveTimer: ReturnType<typeof setTimeout> | null = null;

/** Storage trouble must not fail a request: the in-memory count still enforces the cap. */
function withStore<T>(action: string, run: (store: RpdStore) => T): T | undefined {
  const store = getRpdStore();
  if (!store) return undefined;
  try {
    return run(store);
  } catch (err) {
    errorRateLimit(
      `[RATE-LIMIT] Failed to ${action}:`,
      err instanceof Error ? err.message : String(err)
    );
    return undefined;
  }
}

function clearSaveTimer(): void {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = null;
}

function scheduleSave(connectionId: string): void {
  unsavedConnections.add(connectionId);
  if (saveTimer) return;
  saveTimer = setTimeout(saveRpdCounters, SAVE_DEBOUNCE_MS);
  saveTimer.unref?.();
}

/** Write the pending counters now. Synchronous, so a shutdown handler can call it. */
export function saveRpdCounters(): void {
  clearSaveTimer();
  withStore("save the daily request counters", (store) => {
    for (const connectionId of unsavedConnections) {
      store.save(connectionId, rpdLimiter.snapshot(connectionId));
    }
    unsavedConnections.clear();
  });
}

/** Bring back the counters of the last 24 hours; entries older than that are removed. */
export function loadRpdCounters(): void {
  withStore("load the daily request counters", (store) => {
    for (const [connectionId, usage] of Object.entries(store.load())) {
      if (!rpdLimiter.restore(connectionId, usage)) store.save(connectionId, null);
    }
  });
}

function park(connectionId: string, untilMs: number): void {
  const parked = withStore("pause the connection until its daily reset", (store) =>
    store.park(connectionId, untilMs)
  );
  if (!parked) return;
  rpdLimiter.setParkedUntil(connectionId, untilMs);
  scheduleSave(connectionId);
}

function unpark(connectionId: string): void {
  const untilMs = rpdLimiter.takeParkedUntil(connectionId);
  if (untilMs === undefined) return;
  withStore("lift the daily-cap pause", (store) => store.unpark(connectionId, untilMs));
  scheduleSave(connectionId);
}

/**
 * Take one daily slot for a request about to be sent.
 *
 * @returns A function that gives the slot back when the request never reached the
 *   provider, or `null` when the connection has no daily cap.
 * @throws A trusted local 429 (`RATE_LIMIT_RPD_EXCEEDED`) when the cap is used up.
 */
export function takeRpdSlot(
  provider: string,
  connectionId: string,
  overrides: RpdOverrides | undefined
): (() => void) | null {
  const slot = rpdLimiter.tryConsume(connectionId, overrides);
  if (!slot) return null;
  if (slot.allowed === false) {
    park(connectionId, slot.untilMs);
    throw markLocalRateLimitError(
      new Error(
        `Daily request limit (RPD=${slot.limit}, mode=${slot.mode}) reached for ` +
          `${provider}:${connectionId.slice(0, 8)}; resets at ${new Date(slot.untilMs).toISOString()}`
      ),
      RATE_LIMIT_RPD_EXCEEDED_CODE
    );
  }
  scheduleSave(connectionId);
  return () => {
    slot.release();
    unpark(connectionId);
    scheduleSave(connectionId);
  };
}

/**
 * The operator saved the connection's limits again: lift the pause the old cap wrote
 * (the next request is checked against the new one) and, without a cap, forget the count.
 */
export function refreshRpdLimit(
  connectionId: string,
  overrides: RpdOverrides | null | undefined
): void {
  unpark(connectionId);
  if (typeof overrides?.rpd === "number" && overrides.rpd > 0) return;
  if (rpdLimiter.clear(connectionId)) scheduleSave(connectionId);
}

export function __resetRpdGateForTests(): void {
  clearSaveTimer();
  unsavedConnections.clear();
  rpdLimiter.clear();
}
