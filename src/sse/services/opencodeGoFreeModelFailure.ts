import {
  checkFallbackError,
  cooldownUntilMs,
  getRuntimeProviderProfile,
} from "@omniroute/open-sse/services/accountFallback.ts";
import type {
  ProviderProfile,
  recordModelLockoutFailure,
} from "@omniroute/open-sse/services/accountFallback.ts";
import { isOpencodeGoPlanLimitExemptForModel } from "@omniroute/open-sse/config/opencodeGoFreeModels.ts";
import { getCachedSettings } from "@/lib/db/readCache";
import { resolveModelLockoutSettings } from "@/lib/resilience/modelLockoutSettings";
import { shouldIsolateProbeFailures } from "@/shared/utils/probeOrigin";
import { isRequestScopedServerFailure } from "./syntheticEmptyStream";

interface PausedConnection {
  rateLimitedUntil?: string | number | null;
  lastErrorType?: string | null;
  lastError?: string | null;
}

interface ModelFailure {
  connectionId: string;
  provider: string | null;
  model: string | null;
  status: number;
  errorText: string;
  headers: Headers | Record<string, string> | null;
  structuredError: { code?: string | null; type?: string | null } | null;
  profile: ProviderProfile | null;
}

/** A model listed as free that gets the plan limit rests until the reset the upstream stated. */
function restOptions(verdict: ReturnType<typeof checkFallbackError>, maxCooldownMs: number) {
  const hitPlanLimit = verdict.ruleScope === "connection";
  const exact = hitPlanLimit || verdict.usedUpstreamRetryHint === true;
  return {
    exactCooldownMs: exact ? verdict.cooldownMs : null,
    maxCooldownMs: hitPlanLimit ? verdict.cooldownMs : maxCooldownMs,
    exactCooldownIsUpstreamReset: hitPlanLimit,
  };
}

/**
 * A free OpenCode Go model failed while the plan limit pauses its connection: the failure rests
 * that model alone, and the row keeps the pause the paid models wait for. Null when that is not
 * the case. A key refused with 401 or a disabled account never gets here, because chatCore has
 * already written it over the pause; a plain 403 does, and rests the model.
 */
export async function handleFreeGoModelFailure(
  connection: PausedConnection | null | undefined,
  failure: ModelFailure,
  recordFailure: (...args: Parameters<typeof recordModelLockoutFailure>) => { cooldownMs: number }
): Promise<{ shouldFallback: boolean; cooldownMs: number } | null> {
  const { connectionId, provider, model, status, errorText, headers, structuredError } = failure;
  if (!provider || !model || !connection) return null;
  if (!isOpencodeGoPlanLimitExemptForModel(connection, provider, model)) return null;
  if (!(cooldownUntilMs(connection.rateLimitedUntil) > Date.now())) return null;
  if (await shouldIsolateProbeFailures()) return { shouldFallback: true, cooldownMs: 0 };

  const profile = failure.profile ?? (await getRuntimeProviderProfile(provider));
  const verdict = checkFallbackError(
    status,
    errorText,
    0,
    model,
    provider,
    headers,
    profile,
    structuredError
  );
  if (!verdict.shouldFallback) return { shouldFallback: false, cooldownMs: 0 };
  if (verdict.cooldownMs <= 0 || isRequestScopedServerFailure(status, errorText)) {
    return { shouldFallback: true, cooldownMs: 0 };
  }

  const { maxCooldownMs } = resolveModelLockoutSettings(await getCachedSettings());
  const { cooldownMs } = recordFailure(
    provider,
    connectionId,
    model,
    status === 403 ? "forbidden" : verdict.reason || "unknown",
    status,
    verdict.baseCooldownMs ?? profile.baseCooldownMs,
    profile,
    restOptions(verdict, maxCooldownMs)
  );
  return { shouldFallback: true, cooldownMs };
}
