/**
 * concurrencyCaps.ts — Per-connection concurrency-cap resolution for combos.
 *
 * A provider connection (OAuth account / API key) can declare a `maxConcurrent`
 * ceiling (provider_connections.max_concurrent). Subscription accounts often
 * allow only ~1–3 concurrent requests; exceeding that triggers 429s and
 * cooldowns. These helpers resolve that ceiling from the DB so the routing layer
 * can honor it:
 *
 *   - resolveMaxConcurrentByConnection: batch-resolves a Map<connectionId, cap>
 *     for a set of targets (used by the quota-share strategy gating).
 *   - makeConnectionConcurrencyResolver: a cached per-target resolver returning
 *     the effective semaphore maxConcurrency (used by the round-robin loop).
 *
 * Both deduplicate DB reads per connectionId (the same connection can repeat
 * across combo steps) so at most one lookup happens per distinct connection, and
 * both fail open: an unset cap without a provider default or a lookup error
 * means "no per-connection limit". Extracted from combo.ts to keep that god-file
 * shrinking (Quality Gate / #3501).
 */

import { hasAccountQueue, resolveQueuedAccountCap } from "../accountQueuePolicy.ts";
import { buildAccountSemaphoreKey } from "../accountSemaphore.ts";
import { resolveConnectionConcurrencyCap } from "../adaptiveConnectionConcurrency.ts";
import { getCachedProviderConnectionById } from "../providerConnectionPool.ts";
import { getProviderDefaultConnectionConcurrency } from "../providerDefaultRateLimit.ts";
import { effectiveMaxConcurrency } from "./comboPredicates.ts";
import type { ResolvedComboTarget } from "./types.ts";

/** Read the effective per-connection cap, or null when uncapped or on lookup error. */
export async function lookupPositiveCap(connectionId: string): Promise<number | null> {
  try {
    const conn = await getCachedProviderConnectionById(connectionId);
    const raw = (conn as { maxConcurrent?: number | null } | null)?.maxConcurrent;
    if (typeof raw === "number" && Number.isFinite(raw) && raw > 0) return raw;
    const provider = (conn as { provider?: string } | null)?.provider;
    if (!provider) return null;
    if (hasAccountQueue(provider)) return resolveQueuedAccountCap(provider, connectionId, raw);
    return resolveConnectionConcurrencyCap(
      raw,
      getProviderDefaultConnectionConcurrency(provider),
      buildAccountSemaphoreKey({ provider, accountKey: connectionId })
    );
  } catch {
    return null; // fail-open: never block routing on a lookup error
  }
}

/**
 * Resolve each distinct target connection's `maxConcurrent` into a Map keyed by
 * connectionId. null entries mean "no limit". DB reads are deduplicated per
 * connectionId and issued in a single wave, so this adds at most one lookup per
 * distinct connection.
 */
export async function resolveMaxConcurrentByConnection(
  targets: ResolvedComboTarget[],
  lookupCap: (connectionId: string) => Promise<number | null> = lookupPositiveCap
): Promise<Map<string, number | null>> {
  const distinctIds = new Set<string>();
  for (const target of targets) {
    const connId = target.connectionId ?? "";
    if (connId) distinctIds.add(connId);
  }
  const ids = [...distinctIds];
  const resolved = await Promise.all(ids.map((connId) => lookupCap(connId)));
  const caps = new Map<string, number | null>();
  ids.forEach((connId, index) => caps.set(connId, resolved[index]));
  return caps;
}

/**
 * Build a cached resolver that maps a target's connectionId to the effective
 * semaphore `maxConcurrency`: the connection's own positive `maxConcurrent` when
 * set, else `fallbackConcurrency`. The cache lives for the resolver's lifetime
 * (one combo dispatch) so a repeated connection costs a single DB read.
 */
export function makeConnectionConcurrencyResolver(
  fallbackConcurrency: number
): (connectionId: string | null) => Promise<number> {
  const cache = new Map<string, number | null>();
  return async (connectionId: string | null): Promise<number> => {
    if (!connectionId) return fallbackConcurrency;
    let cap = cache.get(connectionId);
    if (cap === undefined) {
      cap = await lookupPositiveCap(connectionId);
      cache.set(connectionId, cap);
    }
    return effectiveMaxConcurrency(cap, fallbackConcurrency);
  };
}
