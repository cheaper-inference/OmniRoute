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

export function getFeatureFlagOverrideValue(key: string): string | undefined {
  if (overrideFn) return overrideFn(key);
  // Sync fallback for the cold-boot health gate: core.ts reads the deferred
  // flag during getDbInstance() init, before db/featureFlags has registered.
  // Read via the singleton leaf (no core import, no cycle). Storage errors
  // propagate (callers fail closed) instead of masquerading as "no override".
  const db = getExistingDbInstance();
  if (!db) return undefined;
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = ? AND key = ?")
    .get("feature_flags", key) as { value: string } | undefined;
  return row?.value;
}

export function hasFeatureFlagOverrideFn(): boolean {
  return overrideFn !== null;
}
