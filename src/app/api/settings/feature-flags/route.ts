import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isAuthenticated } from "@/shared/utils/apiAuth";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import {
  FEATURE_FLAG_DEFINITIONS,
  type FeatureFlagDefinition,
} from "@/shared/constants/featureFlagDefinitions";
import { isProtectedFeatureFlag } from "@/shared/constants/protectedFeatureFlags";
import {
  ADAPTIVE_VIRTUAL_LANES_FLAG_KEY,
  resolveAdaptiveVirtualLanesFlag,
} from "@/lib/admissionVirtualLanes";
import {
  getFeatureFlagOverrides,
  setFeatureFlagOverride,
  removeFeatureFlagOverride,
  clearAllFeatureFlagOverrides,
} from "@/lib/db/featureFlags";
import { resolveAllFeatureFlags } from "@/shared/utils/featureFlags";
import { isRequireApiKeyValueEnabled } from "@/shared/utils/requireApiKeyValue.mjs";
import { getCcAliasGlobalState } from "@/lib/db/ccDiscoveryAliases";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { getSettings } from "@/lib/db/settings";
import { resolveResilienceSettings } from "@/lib/resilience/settings";
import {
  getAutoEnableEnvOverride,
  isAutoEnableActive,
} from "@omniroute/open-sse/services/rateLimitManager/autoProtection.ts";

const ACTIVE_VALUES = new Set(["true", "1", "yes"]);
const CC_DISCOVERY_ALIASES_FLAG_KEY = "EXPOSE_CC_DISCOVERY_ALIASES";
const RATE_LIMIT_AUTO_ENABLE_FLAG_KEY = "RATE_LIMIT_AUTO_ENABLE";

function isActive(value: string): boolean {
  return ACTIVE_VALUES.has(value);
}

/**
 * Standard feature-flag payload shape for GET /api/settings/feature-flags.
 * Flags whose gate resolves differently from the generic db-wins-over-env
 * order pass their own effectiveValue/source (see the special cases below).
 */
function flagPayload(
  definition: FeatureFlagDefinition,
  effectiveValue: string,
  source: "db" | "env" | "default"
) {
  return {
    key: definition.key,
    label: definition.label,
    description: definition.description,
    category: definition.category,
    type: definition.type,
    enumValues: definition.enumValues ?? null,
    defaultValue: definition.defaultValue,
    effectiveValue,
    source,
    requiresRestart: definition.requiresRestart,
    warningLevel: definition.warningLevel,
    envOnly: definition.envOnly === true,
  };
}

/**
 * GET /api/settings/feature-flags
 * Returns all feature flags with their effective values and a summary.
 */
export async function GET(request: NextRequest) {
  if (!(await isAuthenticated(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const resolved = resolveAllFeatureFlags();
    // One read for the flag below: the limiter's auto-enable verdict lives in
    // the persisted request-queue settings, with the env variable as an
    // override. `source` still reports what the operator configured: a value
    // inherited from the shipped default is "default", not "db", or the
    // summary would count an override nobody stored.
    const settingsRecord = (await getSettings()) as unknown as {
      resilienceSettings?: { requestQueue?: { autoEnableApiKeyProviders?: unknown } };
    };
    const autoEnableActive = isAutoEnableActive(
      resolveResilienceSettings(settingsRecord as never).requestQueue
    );
    const autoEnableEnvOverride = getAutoEnableEnvOverride();
    const autoEnableConfigured =
      typeof settingsRecord?.resilienceSettings?.requestQueue?.autoEnableApiKeyProviders ===
      "boolean";

    const flags = resolved.map(({ key, effectiveValue, source, definition, ...provenance }) => {
      // Flags whose gate resolves with env-wins-over-db precedence (the
      // opposite of resolveAllFeatureFlags' generic db-wins-over-env order)
      // report the gate's own resolution so the dashboard never shows a source
      // that doesn't match actual gate behavior.
      if (key === CC_DISCOVERY_ALIASES_FLAG_KEY) {
        const gateState = getCcAliasGlobalState();
        return flagPayload(definition, gateState.enabled ? "true" : "false", gateState.source);
      }
      // #9654 U7: the adaptive virtual-lanes gate reads env at runtime
      // construction — env wins over any DB override, and a DB override gates
      // at next boot (see lib/admissionVirtualLanes.ts).
      if (key === ADAPTIVE_VIRTUAL_LANES_FLAG_KEY) {
        const state = resolveAdaptiveVirtualLanesFlag();
        return flagPayload(definition, state.enabled ? "true" : "false", state.source);
      }
      // RATE_LIMIT_AUTO_ENABLE is an env override on top of a dashboard
      // setting, not a pure env switch: the limiter falls back to
      // requestQueue.autoEnableApiKeyProviders when the variable is unset or
      // unrecognized. Report what the limiter actually does, including that fallback.
      if (key === RATE_LIMIT_AUTO_ENABLE_FLAG_KEY) {
        return flagPayload(
          definition,
          autoEnableActive ? "true" : "false",
          autoEnableEnvOverride !== undefined ? "env" : autoEnableConfigured ? "db" : "default"
        );
      }
      return { ...flagPayload(definition, effectiveValue, source), ...provenance };
    });

    const total = flags.length;
    const active = flags.filter((f) => isActive(f.effectiveValue)).length;
    const inactive = total - active;
    // Count this flag's configuration, not a dependency's inherited DB/env source twice.
    const overriddenByDb = resolved.filter(
      (f, i) => (f.configuredSource ?? flags[i].source) === "db"
    ).length;
    const overriddenByEnv = resolved.filter(
      (f, i) => (f.configuredSource ?? flags[i].source) === "env"
    ).length;

    return NextResponse.json({
      flags,
      summary: { total, active, inactive, overriddenByDb, overriddenByEnv },
    });
  } catch (error) {
    return NextResponse.json({ error: sanitizeErrorMessage(error) }, { status: 500 });
  }
}

const putFeatureFlagSchema = z.object({
  key: z.string().min(1),
  value: z.string().optional(),
});

/**
 * Protected flags keep needing a credential when login is disabled: isAuthenticated
 * is true for everyone then, and a DB override beats the env value immediately.
 * Returns the refusal response, or null when the caller may write.
 */
async function authorizeProtectedFeatureFlagWrite(
  request: NextRequest,
  keys: readonly string[]
): Promise<Response | null> {
  if (!keys.some((key) => isProtectedFeatureFlag(key))) return null;
  return requireManagementAuth(request, { alwaysRequireAuth: true });
}

/**
 * Rejects an out-of-range enum value. Split out of the handler so the write path
 * keeps one flat shape instead of nesting the type/enum checks.
 */
function rejectInvalidEnumValue(
  definition: FeatureFlagDefinition,
  key: string,
  value: string | undefined
): NextResponse | null {
  if (value === undefined || definition.type !== "enum" || !definition.enumValues) return null;
  if (definition.enumValues.includes(value)) return null;
  return NextResponse.json(
    {
      error: `Invalid value "${value}" for enum flag ${key}. Allowed: ${definition.enumValues.join(", ")}`,
    },
    { status: 400 }
  );
}

/**
 * Env-only flags are read with process.env by their consumers, so a stored
 * override would be reported by this API and ignored by the runtime (#20778).
 */
function rejectEnvOnlyFlagWrite(
  definition: FeatureFlagDefinition,
  key: string
): NextResponse | null {
  if (!definition.envOnly) return null;
  return NextResponse.json(
    {
      error: sanitizeErrorMessage(
        `${key} is an environment-only feature flag; set it in the process environment ` +
          `and restart. The dashboard cannot override it.`
      ),
    },
    { status: 400 }
  );
}

/**
 * Emits a [SECURITY] warning and response field when REQUIRE_API_KEY is turned off
 * via database override or downgraded from an active state.
 */
function buildRequireApiKeySecurityWarning(
  key: string,
  reportedEffectiveValue: string,
  reportedSource: string,
  previousValue: string
): { securityWarning?: string } {
  if (
    key !== "REQUIRE_API_KEY" ||
    isRequireApiKeyValueEnabled(reportedEffectiveValue) ||
    (reportedSource !== "db" && !isRequireApiKeyValueEnabled(previousValue))
  ) {
    return {};
  }
  const overrodeEnv = isRequireApiKeyValueEnabled(process.env.REQUIRE_API_KEY);
  const securityWarning = overrodeEnv
    ? "REQUIRE_API_KEY was disabled via database override while REQUIRE_API_KEY=true is set in the environment — /v1/* inference endpoints now accept unauthenticated requests."
    : "REQUIRE_API_KEY is now disabled — /v1/* inference endpoints accept unauthenticated requests on every interface this server binds.";
  console.warn(`[SECURITY] ${securityWarning}`);
  return { securityWarning };
}

/**
 * PUT /api/settings/feature-flags
 * Set or remove a feature flag override.
 * Body: { key: string; value?: string }
 * If value is omitted, the override is removed.
 */
export async function PUT(request: NextRequest) {
  if (!(await isAuthenticated(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const validation = validateBody(putFeatureFlagSchema, rawBody);
  if (isValidationFailure(validation)) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const { key, value } = validation.data;

  // Validate key against known definitions
  const definition = FEATURE_FLAG_DEFINITIONS.find((d) => d.key === key);
  if (!definition) {
    return NextResponse.json({ error: `Unknown feature flag key: ${key}` }, { status: 400 });
  }

  const authError = await authorizeProtectedFeatureFlagWrite(request, [key]);
  if (authError) return authError;

  const envOnlyError = rejectEnvOnlyFlagWrite(definition, key);
  if (envOnlyError) return envOnlyError;

  const enumError = rejectInvalidEnumValue(definition, key, value);
  if (enumError) return enumError;

  try {
    // Capture previous state before modifying
    const allFlagsBefore = resolveAllFeatureFlags();
    const prevFlag = allFlagsBefore.find((f) => f.key === key);
    const previousValue = prevFlag?.effectiveValue ?? definition.defaultValue;
    const previousSource = prevFlag?.source ?? "default";

    if (value === undefined) {
      removeFeatureFlagOverride(key);
    } else {
      setFeatureFlagOverride(key, value);
    }

    // After write — get new effective value
    const allFlagsAfter = resolveAllFeatureFlags();
    const updatedFlag = allFlagsAfter.find((f) => f.key === key);
    const newEffectiveValue = updatedFlag?.effectiveValue ?? definition.defaultValue;
    const newSource = updatedFlag?.source ?? "default";

    // Env-wins gates resolve with env > DB > default (the opposite of the
    // generic db-wins helper above), so report their true resolution here too —
    // the response must never tell an operator they enabled a gate that the env
    // var still overrides (#9654 U7).
    let reportedEffectiveValue = newEffectiveValue;
    let reportedSource = newSource;
    if (key === ADAPTIVE_VIRTUAL_LANES_FLAG_KEY) {
      const state = resolveAdaptiveVirtualLanesFlag();
      reportedEffectiveValue = state.enabled ? "true" : "false";
      reportedSource = state.source;
    }

    const securityWarningField = buildRequireApiKeySecurityWarning(
      key,
      reportedEffectiveValue,
      reportedSource,
      previousValue
    );

    return NextResponse.json({
      key,
      effectiveValue: reportedEffectiveValue,
      source: reportedSource,
      previousValue,
      previousSource,
      ...securityWarningField,
      ...(key === "UNPRICED_USAGE_BUDGET_POLICY"
        ? {
            configuredSource: updatedFlag.configuredSource,
            sourceKey: updatedFlag.sourceKey,
            previousConfiguredSource: prevFlag.configuredSource,
            previousSourceKey: prevFlag.sourceKey,
          }
        : {}),
      requiresRestart: definition.requiresRestart,
    });
  } catch (error) {
    return NextResponse.json({ error: sanitizeErrorMessage(error) }, { status: 500 });
  }
}

/**
 * DELETE /api/settings/feature-flags
 * Clear all feature flag overrides.
 */
export async function DELETE(request: NextRequest) {
  if (!(await isAuthenticated(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const overrides = getFeatureFlagOverrides();
    const count = Object.keys(overrides).length;

    // Clearing all overrides also drops any security flag the operator set here.
    const authError = await authorizeProtectedFeatureFlagWrite(request, Object.keys(overrides));
    if (authError) return authError;

    clearAllFeatureFlagOverrides();

    return NextResponse.json({
      cleared: count,
      message: `Cleared ${count} feature flag override${count !== 1 ? "s" : ""}`,
    });
  } catch (error) {
    return NextResponse.json({ error: sanitizeErrorMessage(error) }, { status: 500 });
  }
}
