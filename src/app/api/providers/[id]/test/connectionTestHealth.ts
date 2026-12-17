import { setCredentialHealth } from "@/lib/credentialHealth/cache";
import { homeIdOfAuth } from "@omniroute/open-sse/services/agyCliPlatform.ts";
import { recoverKeyHealth } from "@omniroute/open-sse/services/apiKeyRotator.ts";
import { isPassiveCodex } from "@omniroute/open-sse/services/tokenRefresh.ts";
import { applyDetectedControlUpdate, type ApiKeyValidationResult } from "./apiKeyTestResult";

interface ConnectionHealthSnapshot {
  testStatus?: unknown;
  lastError?: unknown;
  lastErrorAt?: unknown;
  lastErrorType?: unknown;
  lastErrorSource?: unknown;
  errorCode?: unknown;
  rateLimitedUntil?: string | number | null;
  apiKey?: unknown;
  accessToken?: unknown;
  providerSpecificData?: unknown;
}

interface ConnectionProbeResult extends ApiKeyValidationResult {
  error?: string | null;
  refreshed?: boolean;
  newTokens?: {
    accessToken?: string;
    refreshToken?: string;
    expiresIn?: number;
  };
}

interface HealthUpdateOptions {
  connectionId: string;
  provider: string;
  connection: ConnectionHealthSnapshot;
  latest: ConnectionHealthSnapshot;
  result: ConnectionProbeResult;
  diagnosis: { type?: string; source?: string; code?: string | number | null };
  operatorDisabled: boolean;
  clearErrorState: boolean;
  now: string;
  persist: (
    connectionId: string,
    update: Record<string, unknown>,
    options?: { expectedProviderSpecificData: Record<string, unknown> }
  ) => Promise<unknown>;
}

/** Commit probe state before advertising recovered credentials; quota policy stays with the caller. */
export async function persistConnectionTestHealth({
  connectionId,
  provider,
  connection,
  latest,
  result,
  diagnosis,
  operatorDisabled,
  clearErrorState,
  now,
  persist,
}: HealthUpdateOptions): Promise<boolean> {
  const isAcp = provider === "agy-acp";
  if (isAcp && homeIdOfAuth(connection) !== homeIdOfAuth(latest)) return false;
  const terminalTestStatuses = new Set(["banned", "expired", "credits_exhausted"]);
  const isTerminalFailure =
    !result.valid &&
    terminalTestStatuses.has(String(diagnosis.code ?? diagnosis.type ?? "").toLowerCase());
  const updateData: Record<string, unknown> = {
    testStatus:
      provider === "chatgpt" && !result.valid && diagnosis.code === "expired"
        ? "expired"
        : clearErrorState
          ? "active"
          : result.valid
            ? connection.testStatus
            : "error",
    ...(result.valid && !operatorDisabled ? { isActive: true } : {}),
    lastError: clearErrorState ? null : result.valid ? connection.lastError : result.error,
    lastErrorAt: clearErrorState ? null : result.valid ? connection.lastErrorAt : now,
    lastTested: now,
    lastErrorType: clearErrorState
      ? null
      : result.valid
        ? connection.lastErrorType
        : diagnosis.type,
    lastErrorSource: clearErrorState
      ? null
      : result.valid
        ? connection.lastErrorSource
        : diagnosis.source,
    errorCode: clearErrorState
      ? null
      : result.valid
        ? connection.errorCode
        : diagnosis.code || result.statusCode || null,
    rateLimitedUntil:
      clearErrorState || (provider === "chatgpt" && !result.valid && diagnosis.code === "expired")
        ? null
        : isTerminalFailure || result.valid
          ? connection.rateLimitedUntil || null
          : new Date(Date.now() + 30_000).toISOString(),
  };
  if (clearErrorState) updateData.backoffLevel = 0;
  if (result.valid && (connection.apiKey || connection.accessToken)) {
    const recovered = recoverKeyHealth(connectionId, "primary", latest.providerSpecificData);
    if (recovered) updateData.providerSpecificData = recovered;
  }
  applyDetectedControlUpdate(updateData, latest.providerSpecificData, result);
  // A passive Codex standby only adopts tokens from the active instance; it must never persist
  // tokens a connection test carries back, or it would overwrite the replicated credentials.
  if (result.refreshed && result.newTokens && !isPassiveCodex(provider)) {
    updateData.accessToken = result.newTokens.accessToken;
    if (result.newTokens.refreshToken) updateData.refreshToken = result.newTokens.refreshToken;
    if (result.newTokens.expiresIn)
      updateData.expiresAt = new Date(Date.now() + result.newTokens.expiresIn * 1000).toISOString();
  }
  const saved = isAcp
    ? await persist(connectionId, updateData, {
        expectedProviderSpecificData: (latest.providerSpecificData ?? {}) as Record<
          string,
          unknown
        >,
      })
    : await persist(connectionId, updateData);
  if (saved === null) return false;
  if (result.valid) setCredentialHealth(connectionId, provider, "active");
  return true;
}
