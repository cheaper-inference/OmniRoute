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

export function getFeatureFlagOverrideValue(key: string): string | undefined {
  return overrideFn ? overrideFn(key) : undefined;
}

export function hasFeatureFlagOverrideFn(): boolean {
  return overrideFn !== null;
}
