import { getFeatureFlagOverride } from "@/lib/db/featureFlags";

export type InjectionMode = "block" | "warn" | "log";

/** The prompt-injection mode the operator chose; `mode` is an explicit choice of the caller. */
export function resolveInjectionMode(mode?: InjectionMode): InjectionMode {
  // A dashboard-set DB override for INJECTION_GUARD_MODE wins over env vars, so the
  // Feature Flags UI actually controls this guard (DB > ENV > default, matching
  // resolveFeatureFlag). Read DB-only here to preserve the existing env fallback
  // chain and "warn" default when no override is set — i.e. behavior is unchanged
  // for every deployment that has not explicitly set the flag. Fail-safe: any DB
  // read error falls back to the env-based behavior.
  let dbOverride: string | undefined;
  try {
    dbOverride = getFeatureFlagOverride("INJECTION_GUARD_MODE");
  } catch {
    dbOverride = undefined;
  }
  return (mode ||
    dbOverride ||
    process.env.INJECTION_GUARD_MODE ||
    process.env.INPUT_SANITIZER_MODE ||
    "warn") as InjectionMode;
}
