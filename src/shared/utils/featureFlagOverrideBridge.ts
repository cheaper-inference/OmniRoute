/**
 * Feature-flag override bridge. shared/utils/featureFlags resolves DB
 * overrides via db/featureFlags; db/featureFlags reads core (which reads
 * shared feature flags for the healthcheck gate). Registering the override
 * reader here keeps shared pure; db/featureFlags registers at init.
 * Unregistered reads return undefined (env/default fallback).
 */
export type FeatureFlagOverrideFn = (key: string) => string | undefined;

let overrideFn: FeatureFlagOverrideFn | null = null;

export function registerFeatureFlagOverrideFn(fn: FeatureFlagOverrideFn): void {
  overrideFn = fn;
}

import { getExistingDbInstance } from "@/lib/db/singleton";

// Mirror db/featureFlags.ts's 1s cache for the cold-boot fallback (before
// db/featureFlags registers), so hot paths like sanitizePII and the PII masker
// guardrail don't issue a synchronous SELECT per flag read. Keyed by the DB
// handle so a reopened store starts clean.
const OVERRIDE_CACHE_TTL_MS = 1000;
type OverrideCacheEntry = { value: string | undefined; expiresAt: number };
const overrideCaches = new WeakMap<object, Map<string, OverrideCacheEntry>>();

function overrideCacheFor(db: object): Map<string, OverrideCacheEntry> {
  let cache = overrideCaches.get(db);
  if (!cache) {
    cache = new Map();
    overrideCaches.set(db, cache);
  }
  return cache;
}

export function getFeatureFlagOverrideValue(key: string): string | undefined {
  if (overrideFn) return overrideFn(key);
  // Sync fallback for the cold-boot health gate: core.ts reads the deferred
  // flag during getDbInstance() init, before db/featureFlags has registered.
  // Read via the singleton leaf (no core import, no cycle). Storage errors
  // propagate (callers fail closed) instead of masquerading as "no override".
  const db = getExistingDbInstance();
  if (!db) return undefined;
  const cache = overrideCacheFor(db);
  const now = Date.now();
  const cached = cache.get(key);
  if (cached && cached.expiresAt > now) return cached.value;
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = ? AND key = ?")
    .get("feature_flags", key) as { value: string } | undefined;
  const value = row?.value;
  cache.set(key, { value, expiresAt: now + OVERRIDE_CACHE_TTL_MS });
  return value;
}
