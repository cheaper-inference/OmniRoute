/**
 * Model-scoped lockout for permanently retired models (#21882).
 *
 * A 410 (Gone) or a 404 matching `MODEL_PERMANENTLY_UNAVAILABLE_PATTERNS` indicates
 * that ONE model on the connection has been retired — the credential and every other
 * live model on the same connection remain healthy. Lock only that exact model for
 * ~24h and leave `provider_connections.rate_limited_until` / `test_status` untouched.
 */

import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import {
  getModelLockoutInfo,
  isModelPermanentlyUnavailable,
  lockExactModel,
} from "@omniroute/open-sse/services/accountFallback.ts";
import { updateProviderConnection } from "./accountStateWrites";

export const RETIRED_MODEL_COOLDOWN_MS = 24 * 60 * 60 * 1000;

export function isRetiredModelFailure(status: number, errorText: unknown): boolean {
  if (status === HTTP_STATUS.GONE) return true;
  if (status !== HTTP_STATUS.NOT_FOUND) return false;
  const text = typeof errorText === "string" ? errorText : JSON.stringify(errorText ?? "");
  return isModelPermanentlyUnavailable(text);
}

export async function applyRetiredModelLockout(input: {
  connectionId: string;
  provider: string | null | undefined;
  model: string | null | undefined;
  status: number;
  errorText: unknown;
  fallbackCooldownMs: number;
  suppressFallback?: boolean;
  logInfo?: (tag: string, message: string) => void;
}): Promise<{ shouldFallback: boolean; cooldownMs: number } | null> {
  const { connectionId, provider, model, status, errorText, fallbackCooldownMs, suppressFallback } =
    input;
  if (!provider || !model || !isRetiredModelFailure(status, errorText)) return null;

  const retiredCooldownMs =
    Number.isFinite(fallbackCooldownMs) && fallbackCooldownMs > 0
      ? fallbackCooldownMs
      : RETIRED_MODEL_COOLDOWN_MS;
  const existingLock = getModelLockoutInfo(provider, connectionId, model);
  if (existingLock && existingLock.reason === "not_found" && existingLock.remainingMs > 0) {
    const lockedAtMs = Date.parse(existingLock.lockedAt);
    const existingDurationMs = Number.isFinite(lockedAtMs)
      ? existingLock.remainingMs + Math.max(0, Date.now() - lockedAtMs)
      : existingLock.remainingMs;
    if (existingDurationMs >= retiredCooldownMs - 1000) {
      return {
        shouldFallback: suppressFallback ? false : true,
        cooldownMs: existingLock.remainingMs,
      };
    }
  }

  lockExactModel(provider, connectionId, model, "not_found", retiredCooldownMs, {
    errorCode: status,
  });
  await updateProviderConnection(connectionId, {
    lastErrorType: "not_found",
    lastError: `Model ${model} retired (${status})`,
    lastErrorAt: new Date().toISOString(),
    errorCode: status,
  });
  input.logInfo?.(
    "AUTH",
    `Model-only lockout for ${provider}:${model} — ${status} not_found ${Math.ceil(retiredCooldownMs / 1000)}s (retired model, connection stays active)`
  );
  return {
    shouldFallback: suppressFallback ? false : true,
    cooldownMs: retiredCooldownMs,
  };
}
