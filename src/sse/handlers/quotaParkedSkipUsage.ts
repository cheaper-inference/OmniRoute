/**
 * #14360: when quota parking skips a provider (every connection is parked /
 * rate-limited), `handleNoCredentials` synthesizes a 429/503 without ever
 * reaching an upstream — so the normal failure path never writes a call_logs
 * row and the refusal only exists in the client's terminal.
 *
 * This leaf records that synthesized response (and the pipeline-gate rejection)
 * through
 * `recordRejectedRequestUsage` with one shared attribution (api key, endpoint,
 * conversation, start time — `chatRejectionAttribution`), so the
 * `usage_history` row (success:false) is counted against the right key.
 *
 * Combo targets are NOT recorded here: a combo calls handleSingleModel once per
 * target, and the combo-exhausted path in `chat.ts` already writes one row for
 * the whole request — recording each parked target too would duplicate it.
 */
import * as log from "../utils/logger";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { resolveNoLogEnabled } from "@omniroute/open-sse/handlers/chatCore/headers.ts";
import { getComboFailureLogError } from "./comboFailureLogging";
import {
  comboRejectionFields,
  recordRejectedRequestUsage,
  resolveRejectedComboProvider,
  type RejectedRequestUsageInput,
} from "./rejectedRequestUsage";

/** The request-scoped values of handleSingleModelChat that attribute a rejection. */
export interface ChatRejectionScope {
  body?: { model?: string } | null;
  modelStr?: string | null;
  clientRawRequest?: {
    endpoint?: string | null;
    body?: unknown;
    headers?: Record<string, unknown> | Headers | null;
  } | null;
  apiKeyInfo?: { id?: string | null; name?: string | null; noLog?: unknown } | null;
  runtimeOptions?: {
    comboStepId?: string | null;
    comboExecutionKey?: string | null;
    correlationId?: string | null;
    conversationId?: string | null;
    emergencyFallbackTried?: boolean;
    comboNoLog?: boolean;
  } | null;
  telemetry?: { startTime?: number } | null;
  comboName?: string | null;
  isCombo?: boolean;
}

export interface QuotaParkedSkip {
  credentials: unknown;
  lastError: string | null;
  lastStatus: number | null;
  provider: string;
  model: string;
  /** Synthesized Response returned by handleNoCredentials (cloned, never consumed). */
  response?: Response | null;
}

/** Attribution fields shared by every pre-dispatch rejection recorded from chat.ts. */
export function chatRejectionAttribution(scope: ChatRejectionScope) {
  const opts = scope.runtimeOptions ?? null;
  const isCombo = scope.isCombo === true;
  return {
    requestedModel: scope.body?.model || scope.modelStr || undefined,
    endpoint: scope.clientRawRequest?.endpoint,
    comboName: isCombo ? (scope.comboName ?? null) : null,
    comboStepId: isCombo ? (opts?.comboStepId ?? null) : null,
    comboExecutionKey: isCombo ? (opts?.comboExecutionKey ?? null) : null,
    apiKeyId: scope.apiKeyInfo?.id ?? null,
    apiKeyName: scope.apiKeyInfo?.name ?? null,
    correlationId: opts?.correlationId ?? null,
    sessionTag: opts?.conversationId ?? null,
    startTime: scope.telemetry?.startTime,
    noLog:
      opts?.comboNoLog === true ||
      resolveNoLogEnabled(scope.apiKeyInfo, scope.clientRawRequest?.headers ?? null),
  };
}

async function recordSafely(input: RejectedRequestUsageInput, what: string): Promise<void> {
  try {
    await recordRejectedRequestUsage(input);
  } catch (err) {
    log.debug("CHAT", `[${input.provider}/${input.model}] ${what} log failed`, {
      error: err instanceof Error ? err.message : String(err),
    });
  }
}

/**
 * Pipeline-gate rejection (provider circuit breaker OPEN / model cooldown):
 * visible in /dashboard/logs AND counted per api key in usage_history
 * (success:false) — otherwise a key whose traffic is entirely gate-rejected
 * shows "zero requests" (support-mesh 2026-07-08).
 */
export async function recordGateRejection(
  status: number,
  provider: string,
  model: string,
  scope: ChatRejectionScope
): Promise<void> {
  await recordSafely(
    {
      status,
      model,
      provider,
      error: `[${status}] Pipeline gate rejected`,
      ...chatRejectionAttribution(scope),
    },
    "gate rejection"
  );
}

/** A combo that failed as a whole: one row for the request, with what the client sent. */
export async function recordComboRejection(
  response: Response,
  combo: { name: string; config?: unknown },
  scope: ChatRejectionScope
): Promise<void> {
  const model = scope.body?.model || scope.modelStr || "-";
  await recordSafely(
    {
      status: response.status,
      model,
      provider: resolveRejectedComboProvider(model, combo.name),
      error: await getComboFailureLogError(response, combo.name),
      ...chatRejectionAttribution({ ...scope, isCombo: true }),
      ...comboRejectionFields(combo, scope.apiKeyInfo, scope.clientRawRequest),
    },
    "combo rejection"
  );
}

type ParkedCredentials = {
  allRateLimited?: unknown;
  lastError?: unknown;
  lastErrorCode?: unknown;
  cooldownScope?: unknown;
};

/**
 * The status `handleNoCredentials` returns through `unavailableResponse` for a
 * quota-parked provider, or null when it takes another branch (no parked
 * credentials, or the model-scoped cooldown response, which is its own path).
 */
export function quotaParkedSkipStatus(credentials: unknown, lastStatus: number | null) {
  const creds = credentials as ParkedCredentials | null;
  if (!creds || !creds.allRateLimited) return null;
  const status = Number(
    lastStatus || Number(creds.lastErrorCode) || HTTP_STATUS.SERVICE_UNAVAILABLE
  );
  if (creds.cooldownScope === "model" && status === HTTP_STATUS.RATE_LIMITED) return null;
  return status;
}

export async function recordQuotaParkedSkip(
  skip: QuotaParkedSkip,
  scope: ChatRejectionScope
): Promise<boolean> {
  if (scope.isCombo) return false;
  const status = quotaParkedSkipStatus(skip.credentials, skip.lastStatus);
  if (status === null) return false;
  const creds = skip.credentials as ParkedCredentials;
  const errorMsg =
    skip.lastError || (typeof creds.lastError === "string" && creds.lastError) || "Unavailable";
  await recordSafely(
    {
      status,
      model: skip.model,
      provider: skip.provider,
      error: `[${skip.provider}/${skip.model}] ${errorMsg}`,
      ...chatRejectionAttribution(scope),
    },
    "quota-parked skip"
  );
  return true;
}

async function extractRejectionErrorMessage(response: Response, fallback: string): Promise<string> {
  try {
    const body = (await response.clone().json()) as { error?: { message?: unknown } } | null;
    const msg = typeof body?.error?.message === "string" ? body.error.message.trim() : "";
    if (msg) return msg;
  } catch {
    // Non-JSON or unreadable body — keep fallback.
  }
  return fallback;
}

/**
 * #14360, #24129: record synthesized pre-dispatch refusals returned by
 * `handleNoCredentials` on single-model traffic — quota-parked skips (429/503),
 * synthesized 401s (`provider_not_configured` / `allExpired`) and the 400 for a
 * refused client version (`client_version_unsupported`) — when no upstream
 * connection was attempted. Combo targets, internal emergency-fallback probes,
 * and post-attempt upstream errors are skipped (the combo-exhausted path or handleChatCore already owns their log row).
 */
export async function recordNoCredentialsRejection(
  skip: QuotaParkedSkip,
  scope: ChatRejectionScope,
  hadAttempt = false
): Promise<void> {
  if (scope.isCombo) return;
  if (await recordQuotaParkedSkip(skip, scope)) return;
  if (scope.runtimeOptions?.emergencyFallbackTried) return;
  if (hadAttempt || (skip.lastError && skip.lastStatus)) return;
  const versionRefused = Boolean(
    (skip.credentials as { clientVersionRefusal?: string } | null)?.clientVersionRefusal
  );
  const status = versionRefused ? HTTP_STATUS.BAD_REQUEST : HTTP_STATUS.UNAUTHORIZED;
  if (skip.response?.status !== status) return;

  const errorMsg = await extractRejectionErrorMessage(
    skip.response,
    `No active credentials for provider: ${skip.provider}.`
  );
  const attribution = chatRejectionAttribution(scope);
  await recordSafely(
    {
      status,
      model: skip.model,
      provider: skip.provider,
      error: errorMsg,
      requestBody: scope.clientRawRequest?.body ?? null,
      logOnly: !attribution.apiKeyId,
      ...attribution,
    },
    "no-credentials rejection"
  );
}
