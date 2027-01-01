import { getFeatureFlagOverrideValue } from "@/shared/utils/featureFlagOverrideBridge";
import { parseEnvBoolean, readEnvSwitch } from "@/shared/utils/envBoolean";
import {
  FEATURE_FLAG_DEFINITIONS,
  type FeatureFlagDefinition,
} from "@/shared/constants/featureFlagDefinitions";
import { registerFeatureFlagResolver } from "@/shared/utils/featureFlagResolverBridge";
import { isRequireApiKeyValueEnabled } from "@/shared/utils/requireApiKeyValue.mjs";

/**
 * Resolve the effective value of a feature flag.
 * Priority: DB override > process.env > definition.defaultValue
 */
export function resolveFeatureFlag(key: string): string {
  const definition = FEATURE_FLAG_DEFINITIONS.find((d) => d.key === key);
  // Env-only flags are read straight from the environment by their consumers,
  // so honouring a dashboard override here would report a value the runtime
  // never uses (#20778).
  if (!definition?.envOnly) {
    const dbOverride = getFeatureFlagOverrideValue(key);
    if (dbOverride !== undefined) return dbOverride;
  }

  const envValue = process.env[key];
  if (envValue !== undefined && envValue !== "") return readEnvSwitch(key, envValue) ?? envValue;

  return definition?.defaultValue ?? "false";
}

/**
 * Check if a boolean feature flag is enabled.
 * Treats "true", "1", "yes" as enabled.
 */
export function isFeatureFlagEnabled(key: string): boolean {
  const value = resolveFeatureFlag(key);
  return value === "true" || value === "1" || value === "yes";
}

/** The environment half of the credential redaction switch; a saved setting is the other half. */
export function isCredentialRedactionEnvEnabled(): boolean {
  return parseEnvBoolean(process.env.CREDENTIAL_REDACTION_ENABLED, false);
}

// Expose the DB-aware resolver to client-reachable pure-data registries
// (imageRegistry) without them importing this server-only module (#10692).
registerFeatureFlagResolver(isFeatureFlagEnabled);

/**
 * Resolve all feature flags with their effective values and sources.
 */
export function resolveAllFeatureFlags(): Array<{
  key: string;
  effectiveValue: string;
  source: "db" | "env" | "default";
  configuredSource?: "db" | "env" | "default";
  sourceKey?: string;
  definition: FeatureFlagDefinition;
}> {
  return FEATURE_FLAG_DEFINITIONS.map((definition) => {
    if (definition.key === "UNPRICED_USAGE_BUDGET_POLICY") {
      return { key: definition.key, ...resolveUnpricedUsageBudgetPolicy(), definition };
    }
    const dbOverride = definition.envOnly ? undefined : getFeatureFlagOverrideValue(definition.key);
    if (dbOverride !== undefined) {
      return { key: definition.key, effectiveValue: dbOverride, source: "db", definition };
    }
    const envValue = process.env[definition.key];
    if (envValue !== undefined && envValue !== "") {
      const effectiveValue = readEnvSwitch(definition.key, envValue) ?? envValue;
      return { key: definition.key, effectiveValue, source: "env", definition };
    }
    return {
      key: definition.key,
      effectiveValue: definition.defaultValue,
      source: "default",
      definition,
    };
  });
}

let lastWarnedRequireApiKeyDbOverride: string | null = null;

// Backward-compatible wrappers
/**
 * REQUIRE_API_KEY ignores case and surrounding whitespace, unlike the generic
 * `isFeatureFlagEnabled`, so the gate agrees with the startup exposure warnings
 * that read the same value (see requireApiKeyValue.mjs).
 *
 * #21014: if `process.env.REQUIRE_API_KEY` is enabled (e.g. Docker/K8s default)
 * while a DB feature-flag override disables it, emit a deduplicated `[SECURITY]`
 * warning so the silent downgrade is always observable in server logs.
 */
export function isRequireApiKeyEnabled(): boolean {
  try {
    const dbOverride = getFeatureFlagOverrideValue("REQUIRE_API_KEY");
    const enabled = isRequireApiKeyValueEnabled(resolveFeatureFlag("REQUIRE_API_KEY"));
    if (
      dbOverride !== undefined &&
      !enabled &&
      isRequireApiKeyValueEnabled(process.env.REQUIRE_API_KEY)
    ) {
      if (lastWarnedRequireApiKeyDbOverride !== dbOverride) {
        lastWarnedRequireApiKeyDbOverride = dbOverride;
        console.warn(
          `[SECURITY] REQUIRE_API_KEY is enabled in the environment, but a database feature-flag override (${JSON.stringify(dbOverride)}) has disabled API-key enforcement on /v1/* endpoints. Remove or re-enable the REQUIRE_API_KEY database override unless anonymous inference access is intentional.`
        );
      }
    } else {
      lastWarnedRequireApiKeyDbOverride = null;
    }
    return enabled;
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve REQUIRE_API_KEY, defaulting to required:",
      error instanceof Error ? error.message : error
    );
    return true;
  }
}

export function isCcCompatibleProviderEnabled(): boolean {
  return isFeatureFlagEnabled("ENABLE_CC_COMPATIBLE_PROVIDER");
}

/**
 * Context-window checks are fail-safe: an unavailable flag store must never
 * silently disable local request bounds.
 */
export function areContextWindowChecksDisabled(): boolean {
  try {
    return isFeatureFlagEnabled("DISABLE_CONTEXT_WINDOW_CHECKS");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve DISABLE_CONTEXT_WINDOW_CHECKS, keeping checks enabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

export function isApiKeyRevealEnabledFlag(): boolean {
  try {
    return isFeatureFlagEnabled("ALLOW_API_KEY_REVEAL");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve ALLOW_API_KEY_REVEAL, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

let lastResolvedMcpScopeEnforcement: boolean | undefined;

/**
 * MCP tool-call scope enforcement. Resolved per call so the Feature Flags toggle
 * (requiresRestart: false) applies without a restart. An unavailable flag store must never
 * silently drop the gate, so a failed read keeps the last value that did resolve, and falls
 * back to the environment variable the gate used before only if none ever did.
 */
export function isMcpScopeEnforcementEnabled(): boolean {
  try {
    lastResolvedMcpScopeEnforcement = isFeatureFlagEnabled("OMNIROUTE_MCP_ENFORCE_SCOPES");
    return lastResolvedMcpScopeEnforcement;
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve OMNIROUTE_MCP_ENFORCE_SCOPES, keeping the last known value:",
      error instanceof Error ? error.message : error
    );
    return lastResolvedMcpScopeEnforcement ?? process.env.OMNIROUTE_MCP_ENFORCE_SCOPES === "true";
  }
}

export function isModelCatalogNamesEnabled(): boolean {
  return isFeatureFlagEnabled("MODEL_CATALOG_INCLUDE_NAMES");
}

export type ModelsCatalogPrefixMode = "dual" | "alias" | "canonical";

export function getModelsCatalogPrefixMode(): ModelsCatalogPrefixMode {
  const value = resolveFeatureFlag("MODELS_CATALOG_PREFIX_MODE");
  if (value === "alias" || value === "canonical") return value;
  return "dual";
}

export type UnpricedUsageBudgetPolicy = "fail_closed" | "count_as_zero";

/** Runtime policy and provenance; inherited DB values are not enum overrides. */
export function resolveUnpricedUsageBudgetPolicy(): {
  effectiveValue: UnpricedUsageBudgetPolicy;
  source: "db" | "env" | "default";
  configuredSource: "db" | "env" | "default";
  sourceKey: string;
} {
  const key = "UNPRICED_USAGE_BUDGET_POLICY";
  const dbPolicy = getFeatureFlagOverrideValue(key);
  const explicitPolicy = dbPolicy ?? (process.env[key] || undefined);
  if (explicitPolicy !== undefined) {
    const source = dbPolicy !== undefined ? "db" : "env";
    return {
      effectiveValue: explicitPolicy === "count_as_zero" ? "count_as_zero" : "fail_closed",
      source,
      configuredSource: source,
      sourceKey: key,
    };
  }
  const sourceKey = "USAGE_LIMIT_IGNORE_UNPRICED";
  const effectiveValue = isFeatureFlagEnabled(sourceKey) ? "count_as_zero" : "fail_closed";
  const source =
    getFeatureFlagOverrideValue(sourceKey) !== undefined
      ? "db"
      : process.env[sourceKey]
        ? "env"
        : "default";
  return { effectiveValue, source, configuredSource: "default", sourceKey };
}

/**
 * How per-key USD limits treat usage that has no pricing row (#12341).
 *
 * Fail-safe closed: an unreadable flag store or an unknown value keeps the
 * default `fail_closed` behavior, so a hard budget cap is never silently
 * relaxed. An explicit enum (DB before env) takes precedence over the upstream
 * USAGE_LIMIT_IGNORE_UNPRICED opt-out; the boolean is consulted only when no
 * enum was configured. An invalid explicit enum must not fall through to it.
 */
export function getUnpricedUsageBudgetPolicy(): UnpricedUsageBudgetPolicy {
  try {
    return resolveUnpricedUsageBudgetPolicy().effectiveValue;
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve UNPRICED_USAGE_BUDGET_POLICY, defaulting to fail_closed:",
      error instanceof Error ? error.message : error
    );
    return "fail_closed";
  }
}

/**
 * No-thinking gateway alias master switch (`no-think/<provider>/<model>`).
 *
 * Fail-safe on: an unreadable flag store must not silently strip catalog
 * variants a client already has configured, nor stop suppressing reasoning for
 * a `no-think/…` id that was selected precisely to disable thinking. Matches the
 * definition default (`"true"`), so the only way the feature turns off is an
 * explicit operator override.
 */
export function isNoThinkingAliasEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("NO_THINKING_ALIAS_ENABLED");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve NO_THINKING_ALIAS_ENABLED, defaulting to enabled:",
      error instanceof Error ? error.message : error
    );
    return true;
  }
}

export function isDisableThinkingLevelVariantsEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("OMNIROUTE_DISABLE_THINKING_LEVEL_VARIANTS");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve OMNIROUTE_DISABLE_THINKING_LEVEL_VARIANTS, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * Catalog mirror refinements (claude/ discovery + functional-gateway mirrors).
 * Opt-in; an unreadable flag store keeps the historical mirror behavior (fail-safe off).
 */
export function isCatalogMirrorRefinementsEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("CATALOG_MIRROR_REFINEMENTS_ENABLED");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve CATALOG_MIRROR_REFINEMENTS_ENABLED, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * models.dev effort-tier fallback (#15944). Fail closed: an unreadable flag store keeps the
 * previous catalog/resolver behavior (no synced fallback, empty list = unknown).
 */
export function isModelsDevEffortTiersEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("MODELS_DEV_EFFORT_TIERS_ENABLED");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve MODELS_DEV_EFFORT_TIERS_ENABLED, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

export function isArenaEloSyncEnabled(): boolean {
  return isFeatureFlagEnabled("ARENA_ELO_SYNC_ENABLED");
}

export function isControlPlaneProxyDirectFallbackEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("OMNIROUTE_CONTROL_PLANE_PROXY_DIRECT_FALLBACK");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve OMNIROUTE_CONTROL_PLANE_PROXY_DIRECT_FALLBACK, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

export function isNetworkRotationSharedEgressGuardEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("NETWORK_ROTATION_SHARED_EGRESS_GUARD");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve NETWORK_ROTATION_SHARED_EGRESS_GUARD, defaulting to enabled:",
      error instanceof Error ? error.message : error
    );
    return true;
  }
}

/**
 * Proxy refusal memory (#13578): pools and account rotation skip a proxy that just failed.
 * On by default; an unreadable flag store keeps skipping (fail-safe on).
 * Opt-out: PROXY_SKIP_RECENTLY_FAILED=false restores the plain selection.
 */
export function isProxySkipRecentlyFailedEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("PROXY_SKIP_RECENTLY_FAILED");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve PROXY_SKIP_RECENTLY_FAILED, defaulting to enabled:",
      error instanceof Error ? error.message : error
    );
    return true;
  }
}

/**
 * Shared-egress pool ordering (opt-in, default off). Needs
 * PROXY_SKIP_RECENTLY_FAILED, which produces the refusal signal it reads.
 * Fail-closed: an unreadable flag store keeps the plain selection.
 */
export function isProxyPoolSharedEgressOrderEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("PROXY_POOL_SHARED_EGRESS_ORDER");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve PROXY_POOL_SHARED_EGRESS_ORDER, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * Model-scoped quota refusals on opencode (opt-in, default off): a quota 429 sets the egress aside
 * only for the model that hit it. Fail-closed: an unreadable flag store keeps the whole-egress
 * set-aside.
 */
export function isProxyRefusalModelScopeEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("PROXY_REFUSAL_MODEL_SCOPE");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve PROXY_REFUSAL_MODEL_SCOPE, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * Rotation attribution (skipped-account log lines, per-account rotation state,
 * masked serving-account id and request correlation on proxy log entries).
 * Opt-in; an unreadable flag store keeps it hidden (fail-safe off).
 */
export function isRotationAttributionEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("ROTATION_ATTRIBUTION");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve ROTATION_ATTRIBUTION, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * Pool egress observation panel (#13581): read-only dashboard line under a proxy pool.
 * Opt-in; an unreadable flag store keeps it hidden.
 */
export function isPoolEgressObservationEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("PROXY_POOL_EGRESS_OBSERVATION");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve PROXY_POOL_EGRESS_OBSERVATION, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * Operator-provided dated egress observations: opt-in push + merged reads.
 * Opt-in; an unreadable flag store keeps the push route at 404 and pool reads
 * on the journal-only behavior.
 */
export function isOperatorEgressEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("PROXY_OPERATOR_EGRESS_ENABLED");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve PROXY_OPERATOR_EGRESS_ENABLED, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * Proxy health sweep (#13608): a target-refused probe resets the consecutive-failure streak.
 * Opt-in; an unreadable flag store keeps the neutral policy (#10654).
 */
export function isProxyHealthBlockedResetsStreakEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("PROXY_HEALTH_BLOCKED_RESETS_STREAK");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve PROXY_HEALTH_BLOCKED_RESETS_STREAK, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * OpenCode user_blocked 403/451 bounded rotation (#13498). Opt-in: when off, the refusal is
 * returned unchanged exactly as before.
 * Fail closed: an unreadable flag store keeps the pre-flag behavior (disabled).
 */
export function isOpencodeUserBlockedRotationEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("OPENCODE_USER_BLOCKED_ROTATION");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve OPENCODE_USER_BLOCKED_ROTATION, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * OpenCode transient-failure failover pause (#13615). Opt-in: when off, failover to the next
 * account stays immediate exactly as before.
 * Fail closed: an unreadable flag store keeps the pre-flag behavior (disabled).
 */
export function isOpencodeTransientFailoverBackoffEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("OPENCODE_TRANSIENT_FAILOVER_BACKOFF");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve OPENCODE_TRANSIENT_FAILOVER_BACKOFF, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * OpenCode classified-429 early stop (#13657). Opt-in: when off, every 429 rotates to the
 * next account exactly as before.
 * Fail closed: an unreadable flag store keeps the pre-flag behavior (disabled).
 */
export function isOpencodeRateLimited429EarlyStopEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("OPENCODE_RATE_LIMITED_429_EARLY_STOP");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve OPENCODE_RATE_LIMITED_429_EARLY_STOP, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * Antigravity account lease (re-land of #10011). Opt-in: when off, Antigravity
 * account selection and the dispatch path behave exactly as before — no
 * reservation is taken and no POOL_BUSY response can be produced.
 * Fail closed: an unreadable flag store keeps the pre-flag behavior (disabled).
 */
export function isAntigravityAccountLeaseEnabled(
  reader: (key: string) => boolean = isFeatureFlagEnabled
): boolean {
  try {
    return reader("ANTIGRAVITY_ACCOUNT_LEASE_ENABLED");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve ANTIGRAVITY_ACCOUNT_LEASE_ENABLED, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * OpenCode 429 park-and-resume. Opt-in: when off, every 429 rotates to the
 * next account exactly as before.
 * Fail closed: an unreadable flag store keeps the pre-flag behavior (disabled).
 */
export function isOpencodeParkAndResumeEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("OPENCODE_PARK_AND_RESUME");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve OPENCODE_PARK_AND_RESUME, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * OpenCode 429 pool re-selection. Opt-in: when off, every 429 rotates to the
 * next account exactly as before. When on, a 429 from an egress-bucketed
 * provider on a proxy-less account under an ambient pool context asks the
 * pool for another member for the next attempt instead of retrying the same
 * egress address. Fail closed: an unreadable flag store keeps the pre-flag
 * behavior (disabled).
 */
export function isOpencodePoolReselectEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("OPENCODE_POOL_RESELECT");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve OPENCODE_POOL_RESELECT, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * PROXY_REEGRESS_ON_QUOTA_429 (default off): after a per-IP quota 429 through a pool member,
 * the chat loop re-sends the same request with the same account through another member.
 * Fail closed: an unreadable flag store keeps the pre-flag behavior (disabled).
 */
export function isProxyReEgressOnQuota429Enabled(): boolean {
  try {
    return isFeatureFlagEnabled("PROXY_REEGRESS_ON_QUOTA_429");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve PROXY_REEGRESS_ON_QUOTA_429, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * SYSTEMONE_CLOUDFLARE_BACKEND_ENABLED (#16676, default off): /v1/systemone serves the
 * cloudflare-ai/* decisions models. Fail-closed: an unreadable flag store keeps them refused.
 */
export function isSystemOneCloudflareBackendEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("SYSTEMONE_CLOUDFLARE_BACKEND_ENABLED");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve SYSTEMONE_CLOUDFLARE_BACKEND_ENABLED, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/** Default-off boolean flag that fails closed when the flag store cannot be read. */
function isDefaultOffFlagEnabled(key: string): boolean {
  try {
    return isFeatureFlagEnabled(key);
  } catch (error) {
    console.error(
      `[featureFlags] Failed to resolve ${key}, defaulting to disabled:`,
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/** SYSTEMONE_OLLAMA_LOCAL_BACKEND_ENABLED (#14667, default off): /v1/systemone serves ollama-local/*. */
export function isSystemOneOllamaLocalBackendEnabled(): boolean {
  return isDefaultOffFlagEnabled("SYSTEMONE_OLLAMA_LOCAL_BACKEND_ENABLED");
}

/** SYSTEMONE_GEMINI_BACKEND_ENABLED (default off): /v1/systemone serves gemini/gemini-decision-1|2. */
export function isSystemOneGeminiBackendEnabled(): boolean {
  return isDefaultOffFlagEnabled("SYSTEMONE_GEMINI_BACKEND_ENABLED");
}

/** OPENCODE_FREE_TIER_EGRESS_PROBE (default off): probe one other proxy after a FreeTierError. */
export function isOpencodeFreeTierEgressProbeEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("OPENCODE_FREE_TIER_EGRESS_PROBE");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve OPENCODE_FREE_TIER_EGRESS_PROBE, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * #16798 — OpenCode Zen/Go models without an explicit registry endpoint take their
 * request surface from the published models.opencode.ai catalog. Off by default; any
 * resolution error keeps the registry behavior.
 */
export function isOpencodePublishedCatalogRoutingEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("OPENCODE_PUBLISHED_CATALOG_ROUTING_ENABLED");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve OPENCODE_PUBLISHED_CATALOG_ROUTING_ENABLED, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * OpenCode v2 client fingerprint (#16571). Opt-in: when off, every OpenCode request keeps
 * the current identity headers and free-tier body byte for byte. Fail closed: an
 * unreadable flag store keeps the pre-flag behavior (disabled).
 */
export function isOpencodeV2ClientFingerprintEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("OPENCODE_V2_CLIENT_FINGERPRINT_ENABLED");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve OPENCODE_V2_CLIENT_FINGERPRINT_ENABLED, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

export function isServerOwnedToolLoopEnabled(
  reader: (key: string) => boolean = isFeatureFlagEnabled
): boolean {
  try {
    return reader("SERVER_OWNED_TOOL_LOOP_ENABLED");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve SERVER_OWNED_TOOL_LOOP_ENABLED, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * DB startup health check deferral (#13717). Opt-in: off keeps the pre-existing
 * behavior of blocking getDbInstance() on the startup integrity check, so a
 * corrupt database is still caught before the server serves its first request.
 * Fail closed: an unreadable flag store keeps the pre-flag (blocking) behavior.
 */
export function isDbHealthcheckStartupDeferredEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve DB_HEALTHCHECK_STARTUP_DEFERRED_ENABLED, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * Resolved-capability scoring inputs on the auto/* request path (#16419). Opt-in:
 * off keeps capabilities resolved on demand, so they never reach the snapshot
 * weights and candidate weights stay identical to the pre-flag behavior.
 * Fail closed: an unreadable flag store keeps the pre-flag behavior (disabled).
 */
export function isAutoRequestResolvedCapabilitiesEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("AUTO_REQUEST_RESOLVED_CAPABILITIES");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve AUTO_REQUEST_RESOLVED_CAPABILITIES, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}
/**
 * Quota window bounded park (#17000). Opt-in: off keeps the per-window threshold
 * blocking on the cached percentage until the window's own reset time.
 * Fail closed: an unreadable flag store keeps the pre-flag behavior (disabled).
 */
export function isQuotaWindowBoundedParkEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("QUOTA_WINDOW_BOUNDED_PARK");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve QUOTA_WINDOW_BOUNDED_PARK, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

export function isAntigravityFamilyAggregateAdvisoryEnabled(): boolean {
  return isDefaultOffFlagEnabled("ANTIGRAVITY_FAMILY_AGGREGATE_ADVISORY");
}

/** ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED (default off): a capacity 503 moves to another account. */
export function isAntigravityCapacityAccountFailoverEnabled(): boolean {
  return isDefaultOffFlagEnabled("ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED");
}

/**
 * Image generation long jobs (#16260). Opt-in: off keeps the fixed image fetch budget, no
 * caller cancellation (499) and no Playground SSE wrapping.
 * Fail closed: an unreadable flag store keeps the pre-flag behavior (disabled).
 */
export function isImageGenerationLongJobsEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("IMAGE_GENERATION_LONG_JOBS");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve IMAGE_GENERATION_LONG_JOBS, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * Fal native gateway (#18849). Opt-in: off keeps the /v1/fal routes unavailable and every Fal
 * compatibility request on its established shape.
 * Fail closed: an unreadable flag store keeps the pre-flag behavior (disabled).
 */
export function isFalNativeEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("FAL_NATIVE_ENABLED");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve FAL_NATIVE_ENABLED, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

/**
 * Opt-in Node.js permission model for plugin processes. Read when a plugin is activated.
 * Fail closed to the pre-flag behavior: an unreadable flag store keeps it disabled.
 */
export function isPluginPermissionModelEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("PLUGIN_PERMISSION_MODEL_ENABLED");
  } catch (error) {
    console.error(
      "[featureFlags] Failed to resolve PLUGIN_PERMISSION_MODEL_ENABLED, defaulting to disabled:",
      error instanceof Error ? error.message : error
    );
    return false;
  }
}

export function isAgentSessionMessagesEnabled(): boolean {
  try {
    return isFeatureFlagEnabled("AGENT_SESSION_MESSAGES_ENABLED");
  } catch {
    return false;
  }
}
