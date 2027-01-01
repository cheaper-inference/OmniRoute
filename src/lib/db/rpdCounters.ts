/**
 * db/rpdCounters.ts — daily request counters (`rateLimitOverrides.rpd`), one
 * `key_value` row per connection, so a restart does not hand out a fresh day.
 *
 * Kept out of the settings row on purpose: a settings write bumps the revision the
 * dashboard saves against and drops the /v1/models cache, and counters change all day.
 * Injected into the engine by `./providers.ts`.
 */

import type { RpdStore } from "@omniroute/open-sse/services/rateLimitManager/rpdStore.ts";
import { getDbInstance } from "./core";
import {
  clearConnectionCooldownIfUnchanged,
  readConnectionCooldownUntil,
  setConnectionRateLimitUntil,
} from "./providers/rateLimit";

const RPD_COUNTERS_NAMESPACE = "rpdCounters";

/** A row that cannot be parsed reads as null; the engine then removes it. */
function parseUsage(value: string): unknown {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

export const rpdCounterStore: RpdStore = {
  load() {
    const rows = getDbInstance()
      .prepare("SELECT key, value FROM key_value WHERE namespace = ?")
      .all(RPD_COUNTERS_NAMESPACE) as Array<{ key: string; value: string }>;
    return Object.fromEntries(rows.map((row) => [row.key, parseUsage(row.value)]));
  },

  save(connectionId, usage) {
    const db = getDbInstance();
    if (!usage) {
      db.prepare("DELETE FROM key_value WHERE namespace = ? AND key = ?").run(
        RPD_COUNTERS_NAMESPACE,
        connectionId
      );
      return;
    }
    db.prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)").run(
      RPD_COUNTERS_NAMESPACE,
      connectionId,
      JSON.stringify(usage)
    );
  },

  park(connectionId, untilMs) {
    const current = readConnectionCooldownUntil(connectionId);
    if (current !== null && current >= untilMs) return false;
    setConnectionRateLimitUntil(connectionId, untilMs);
    // The setter is a no-op for a connection that opted out of cooling (#2997).
    return readConnectionCooldownUntil(connectionId) === untilMs;
  },

  unpark(connectionId, untilMs) {
    clearConnectionCooldownIfUnchanged(connectionId, untilMs);
  },
};
