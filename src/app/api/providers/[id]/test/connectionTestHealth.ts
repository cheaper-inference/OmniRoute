import { PARKED_WITH_QUOTA_EXCEPT_DEACTIVATED as terminalTestStatuses } from "@/shared/utils/parkedStatus";
import { setCredentialHealth } from "@/lib/credentialHealth/cache";
import {
  prepareKeyHealthRecovery,
  syncHealthFromDB,
} from "@omniroute/open-sse/services/apiKeyRotator.ts";
import { PLAN_NOT_ACCEPTED } from "@omniroute/open-sse/services/planHarnessRefusal.ts";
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
  persist: (connectionId: string, update: Record<string, unknown>) => Promise<unknown>;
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
}: HealthUpdateOptions): Promise<void> {
  const isTerminalFailure =
    !result.valid &&
    terminalTestStatuses.has(String(diagnosis.code ?? diagnosis.type ?? "").toLowerCase());
  // The scheduler tests every connection every few minutes. A plan refused in chat is already
  // paused for longer than the short pause below, which would put it back in routing.
  const keepsPause = isTerminalFailure || diagnosis.type === PLAN_NOT_ACCEPTED;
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
        : keepsPause || result.valid
          ? connection.rateLimitedUntil || null
          : new Date(Date.now() + 30_000).toISOString(),
  };
  if (clearErrorState) updateData.backoffLevel = 0;
  const recovered =
    result.valid && (connection.apiKey || connection.accessToken)
      ? prepareKeyHealthRecovery("primary", latest.providerSpecificData, now)
      : undefined;
  if (recovered) updateData.providerSpecificData = recovered;
  applyDetectedControlUpdate(updateData, latest.providerSpecificData, result);
  // A passive Codex standby only adopts tokens from the active instance; it must never persist
  // tokens a connection test carries back, or it would overwrite the replicated credentials.
  if (result.refreshed && result.newTokens && !isPassiveCodex(provider)) {
    updateData.accessToken = result.newTokens.accessToken;
    if (result.newTokens.refreshToken) updateData.refreshToken = result.newTokens.refreshToken;
    if (result.newTokens.expiresIn)
      updateData.expiresAt = new Date(Date.now() + result.newTokens.expiresIn * 1000).toISOString();
  }
  const saved = await persist(connectionId, updateData);
  // A connection deleted mid-test (persist → null) keeps the release flow (no throw), but it
  // must not advertise recovered credentials.
  if (saved === null) return;
  if (recovered) syncHealthFromDB(connectionId, recovered.apiKeyHealth);
  if (result.valid) setCredentialHealth(connectionId, provider, "active");
}
