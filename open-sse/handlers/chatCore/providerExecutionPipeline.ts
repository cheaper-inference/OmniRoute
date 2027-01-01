import type {
  HttpAttemptSelection,
  HttpAttemptRejectionSlot,
} from "../../utils/providerHttpAttempts.ts";
import { isPassiveCodex, recordRejectedToken } from "../../services/tokenRefresh/passiveCodex.ts";
import type { ChatCoreErrorResult, ProviderLegUsage } from "@/lib/skills/toolLoopTypes.ts";
import type {
  getProviderCredentials,
  getProviderCredentialsWithQuotaPreflight,
} from "@/sse/services/auth.ts";
import type { updateFromHeaders, updateFromResponseBody } from "../../services/rateLimitManager.ts";
import type { writeTerminalStatus } from "@/shared/utils/terminalStatus.ts";
import type { updateProviderConnection } from "@/lib/db/providers.ts";
import type {
  lockModel,
  recordCoreOwnedAntigravityQuotaState,
} from "../../services/accountFallback.ts";
import { createErrorResult, parseUpstreamError } from "../../utils/error.ts";
import { applyStatusRestatement } from "../../config/upstreamStatusRestatement.ts";
import { appendGoogleDailyQuotaViolation } from "../../services/googleDailyQuota.ts";
import { recoverAnthropicThinkingSignature } from "./thinkingSignatureRecovery.ts";
import { isCloudCodeModelNotAvailable } from "../../services/accountFallback/modelScopedAccessDenial.ts";
import {
  isAnthropicThinkingSignatureError,
  isAnthropicThinkingModifiedError,
} from "./passthroughHelpers.ts";
import {
  isModelUnavailableError,
  isContextOverflowError,
  getNextEligibleFamilyFallback,
  isFamilyFallbackEligible,
} from "../../services/modelFamilyFallback.ts";
import { COOLDOWN_MS } from "../../config/errorConfig.ts";
import { normalizeHeaders } from "../../utils/headers.ts";
import { shouldSkipCredentialRefresh } from "./skipCredentialRefresh.ts";
import { isCodeBuddyProviderFamily } from "../../config/providerErrorRules.ts";
import {
  bindCodexResponseCallbacks,
  runWithCodexResponseFence,
  isCodexResponseCurrent,
} from "../../services/codexAccount/fences.ts";
import { normalizeKimiConcurrency } from "../../services/kimiConcurrency.ts";
import { isTransientCodexCapacity429 } from "../../services/codexAccount/capacity429.ts";
import {
  getMaxNonStreamingResponseBytes,
  readResponseTextWithinCap,
} from "../../utils/responseBodyCap.ts";
import { readCappedUpstreamRetryAfterMs } from "../../services/upstreamRetryAfter.ts";
import { stripUndecryptableReasoning } from "../../executors/codex/reasoningReplayRejection.ts";

export interface ChatCoreExecutorResult {
  response: Response;
  upstreamHttpSelection?: HttpAttemptSelection | null;
  url: string;
  headers: Record<string, string>;
  transformedBody: unknown;
  transport?: string;
  upstreamDiagnostic?: Record<string, unknown>;
  _executionCredentials?: Record<string, unknown>;
  _accountSemaphoreRelease?: () => void;
}

export interface ProviderExecutionPolicy {
  allowAccountRotation: boolean;
  allowModelFallback: boolean;
  expectedConnectionId?: string;
}

export type ProviderExecutionOutcome =
  | {
      kind: "response";
      upstreamHttpSelection?: HttpAttemptSelection | null;
      response: Response;
      url: string;
      headers: Record<string, string>;
      transformedBody: unknown;
      upstreamDiagnostic?: Record<string, unknown>;
      model: string;
      connectionId: string;
      authRefreshAttempted?: boolean;
    }
  | {
      kind: "error";
      upstreamHttpSelection?: HttpAttemptSelection | null;
      result: ChatCoreErrorResult;
      providerUsage: ProviderLegUsage | null;
      upstreamDiagnostic?: Record<string, unknown>;
      model: string;
      connectionId: string;
      authRefreshAttempted?: boolean;
    };

export interface PipelineTargetContext {
  provider: string;
  /** B12: per-provider ceiling (ms) for a wait taken from the upstream Retry-After header. */
  retryAfterHeaderMaxMs?: number;
  requestedModel: string;
  sourceFormat: string;
  targetFormat: string;
  stream: boolean;
}

export interface PipelineConnectionContext {
  initialConnectionId: string;
  getCurrentConnectionId: () => string | undefined;
  getCredentials: () => Record<string, unknown>;
  replaceCredentials: (next: Record<string, unknown>) => void;
  onCredentialsRefreshed: (next: Record<string, unknown>) => void | Promise<void>;
  assertManagedLeaseFence: (connectionId: string) => void;
  getProviderCredentials: typeof getProviderCredentials;
  /**
   * Quota-preflight-aware selector used for the Codex 429 in-request rotation (#18425),
   * so the replacement account is chosen with the same quota cutoff as primary selection.
   * Falls back to `getProviderCredentials` when not wired.
   */
  getProviderCredentialsWithQuotaPreflight?: typeof getProviderCredentialsWithQuotaPreflight;
  /**
   * Connection allowlist the request was routed under (API key allowlist ∩ combo
   * step allowlist ∩ quota pool). Account rotation must stay inside it; null means
   * the request carried no constraint.
   */
  allowedConnections?: string[] | null;
  /**
   * Called with the connection the pipeline is about to rotate to. Returning false keeps the
   * current upstream error instead of rotating (e.g. the key's Quota Share cap for that
   * connection's pool is used up). Absent: every rotation is admitted.
   */
  admitRotation?: (nextConnectionId: string) => Promise<boolean>;
  refreshCredentials?: (
    credentials: Record<string, unknown>
  ) => Promise<Record<string, unknown> | null>;
}

export interface PipelineWireState {
  body: Record<string, unknown>;
  currentModel: string;
  triedModels: Set<string>;
  setBodyAndModel: (body: Record<string, unknown>, model: string) => void;
}

export interface PipelineStateHooks {
  updatePendingStage: (stage: string, data?: Record<string, unknown>) => void;
  recordRateLimitHeaders: typeof updateFromHeaders;
  recordRateLimitBody: typeof updateFromResponseBody;
  writeTerminalStatus: typeof writeTerminalStatus;
  persistConnectionPatch: typeof updateProviderConnection;
  setConnectionRateLimitedUntil: (
    connectionId: string,
    untilMs: number | null
  ) => void | Promise<void>;
  lockModel: typeof lockModel;
  recordAntigravityQuotaState: typeof recordCoreOwnedAntigravityQuotaState;
  markAccountSemaphoreBlocked: (connectionId: string) => void;
  isolateProbeFailures: () => boolean | Promise<boolean>;
  onCodexScopeRateLimited?: (params: {
    failedConnectionId: string;
    model: string | null;
    rateLimitedUntil: string;
    credentials?: Record<string, unknown> | null;
  }) => void | Promise<void>;
  onClearSessionAffinity?: (params: { failedConnectionId: string }) => void | Promise<void>;
  onAuditAccountRotation?: (params: {
    action: "codex.account_rotation";
    failedConnectionId: string;
    newConnectionId: string;
    attempt: number;
    retryAfterMs: number | null;
  }) => void | Promise<void>;
}

export interface ProviderExecutionPipelineInput {
  policy: Readonly<ProviderExecutionPolicy>;
  target: PipelineTargetContext;
  connection: PipelineConnectionContext;
  wire: PipelineWireState;
  state: PipelineStateHooks;
  upstreamHttpRejection?: HttpAttemptRejectionSlot;
  sendProviderAttempt: (
    model: string,
    allowDedup: boolean,
    rejection?: HttpAttemptRejectionSlot
  ) => Promise<ChatCoreExecutorResult>;
  getLastOutboundBody?: (attempt: ChatCoreExecutorResult) => unknown;
  onSignatureFailure?: (failure: {
    status: number;
    message: string;
    outboundBody: unknown;
    outboundBodyCaptured: boolean;
    model: string;
    recoveryAttempted: boolean;
    recoverySucceeded: boolean;
  }) => void;
  getNextFamilyFallback?: (
    currentModel: string,
    triedModels: Set<string>,
    providerHint?: string | null
  ) => string | null | Promise<string | null>;
  /** Larger-context family model to resend on after a context-overflow 400, or null. */
  getContextOverflowFallback?: (
    currentModel: string,
    triedModels: Set<string>
  ) => string | null | Promise<string | null>;
}

const MAX_RETRY_AFTER_MS = 24 * 60 * 60 * 1000;
const LEASE_MISMATCH_STATUS = 409;
const LEASE_MISMATCH_CODE = "LEASE_CONNECTION_MISMATCH";

function currentConnectionId(connection: PipelineConnectionContext): string {
  return connection.getCurrentConnectionId() ?? connection.initialConnectionId;
}

function parseRotationRetryAfterMs(raw: string | undefined): number | null {
  if (raw == null || raw === "") return null;
  // RFC 9110: delta-seconds or an HTTP-date. Cap at 24 h so the cooldown date stays valid.
  const text = String(raw).trim();
  const seconds = Number.parseFloat(text);
  const ms = /^\d+(\.\d+)?$/.test(text) ? seconds * 1000 : Date.parse(text) - Date.now();
  if (!Number.isFinite(ms)) return null;
  return Math.min(Math.max(ms, 0), MAX_RETRY_AFTER_MS);
}

function retryAfterMsFrom(
  attempt: ChatCoreExecutorResult,
  retryAfterHeaderMaxMs?: number
): number | null {
  // attempt.headers is the outbound request bag (BaseExecutor finalHeaders).
  // Retry-After lives on the upstream Response — same source as the parent
  // chatCore rotate path. normalizeHeaders lower-cases keys, so "Retry-After"
  // is looked up as "retry-after"; it does not drop the field.
  if (retryAfterHeaderMaxMs !== undefined) {
    return readCappedUpstreamRetryAfterMs(
      attempt.response?.headers,
      retryAfterHeaderMaxMs,
      Date.now()
    );
  }
  return parseRotationRetryAfterMs(normalizeHeaders(attempt.response?.headers)["retry-after"]);
}

/**
 * Feed the runtime rate limiter from a non-2xx upstream attempt.
 *
 * Order matters and mirrors the chatCore error path: headers FIRST (a 429 evicts
 * the cached limiter so the body can materialize a fresh one), body SECOND (the
 * body-embedded retry-after drains that fresh reservoir). Inverting them throws
 * the drain away.
 *
 * The body is read through `response.clone()` — never the original stream. This
 * is a shared streaming path, so consuming `attempt.response` here would silently
 * break passthrough and SSE; `toOutcome` below drains the same way.
 *
 * Both hooks are best-effort: rate-limit learning must never fail the request.
 */
async function recordUpstreamRateLimit(
  state: PipelineStateHooks,
  provider: string,
  connectionId: string,
  model: string,
  attempt: ChatCoreExecutorResult
): Promise<boolean> {
  if (!connectionId) return false;
  const status = attempt.response.status;
  try {
    state.recordRateLimitHeaders(provider, connectionId, attempt.response.headers, status, model);
  } catch {
    // best-effort
  }
  let capacity429 = false;
  try {
    const text = await readResponseTextWithinCap(attempt.response.clone());
    capacity429 =
      provider === "codex" && isTransientCodexCapacity429(status, text, attempt.response.headers);
    // parseRetryAfterFromBody JSON.parses a string and falls back to "unknown"
    // on non-JSON, so the raw text is the safest thing to hand over.
    // Do not turn one Codex model-capacity response into a shared quota pause.
    if (text && !capacity429) {
      state.recordRateLimitBody(provider, connectionId, text, status, model);
    }
  } catch {
    // Body already consumed/unreadable — the header signal above still applied.
  }
  return capacity429;
}

function leaseMismatch(
  model: string,
  connectionId: string,
  authRefreshAttempted = false
): ProviderExecutionOutcome {
  const result = createErrorResult(
    LEASE_MISMATCH_STATUS,
    "Managed lease connection mismatch",
    null,
    LEASE_MISMATCH_CODE,
    "lease_error"
  );
  return {
    kind: "error",
    result: {
      success: false,
      status: result.status,
      response: result.response,
      error: result.error,
      errorCode: LEASE_MISMATCH_CODE,
      errorType: "lease_error",
    },
    providerUsage: null,
    model,
    connectionId,
    authRefreshAttempted,
  };
}

function readUpstreamErrorFields(details: Awaited<ReturnType<typeof parseUpstreamError>> | null) {
  return {
    code: typeof details?.errorCode === "string" ? details.errorCode : undefined,
    type: typeof details?.errorType === "string" ? details.errorType : undefined,
  };
}

/** The error body as the upstream sent it, or `null` when it sent none (no text, `{}` or `[]`). */
function sentErrorBody(body: unknown): unknown {
  if (typeof body === "string") return body.trim() ? body : null;
  if (body === null || typeof body !== "object") return body ?? null;
  return Object.keys(body).length > 0 ? body : null;
}

/**
 * Read a non-2xx attempt with the streaming leg's parser, so both legs get the same message,
 * code, type and retry hint from one upstream response (array bodies, flat/detail/string
 * errors, header and body retry hints). clone() is the drain: sendProviderAttempt must not
 * cancel() a streaming non-2xx body before we get here (BYOP 422 / Codex 429 Retry-After). A
 * non-JSON body stays the message; buildErrorBody()/sanitizeErrorMessage() still sanitize and
 * truncate it before it reaches any response body (Hard Rule #12). This leg keeps its own,
 * larger body cap.
 */
async function readUpstreamError(
  attempt: ChatCoreExecutorResult,
  { provider, retryAfterHeaderMaxMs }: PipelineTargetContext
) {
  let details: Awaited<ReturnType<typeof parseUpstreamError>> | null = null;
  try {
    details = await parseUpstreamError(attempt.response.clone(), provider, retryAfterHeaderMaxMs, {
      maxBodyBytes: getMaxNonStreamingResponseBytes(),
    });
  } catch {
    // Body unreadable (already consumed) — keep statusText.
  }
  return {
    message: details?.message.trim()
      ? details.message
      : attempt.response.statusText || "upstream error",
    body: sentErrorBody(details?.responseBody),
    fields: readUpstreamErrorFields(details),
    retryAfterMs: details?.retryAfterMs ?? null,
    internalRetryAfterMs:
      retryAfterHeaderMaxMs === undefined ? undefined : details?.internalRetryAfterMs,
  };
}

async function readModelFallbackMessages(response: Response) {
  let fallbackMessage = response.statusText || "upstream error";
  // Context overflow can also be reported in plain text. Model unavailability uses the JSON error.
  let overflowMessage = fallbackMessage;
  try {
    const text = await readResponseTextWithinCap(response.clone());
    try {
      const parsed = JSON.parse(text) as { error?: { message?: unknown } };
      if (typeof parsed?.error?.message === "string" && parsed.error.message) {
        fallbackMessage = parsed.error.message;
      }
      overflowMessage = fallbackMessage;
    } catch {
      if (text.trim()) overflowMessage = text;
    }
  } catch {
    // keep statusText
  }
  return { fallbackMessage, overflowMessage };
}

/** Another effort tier of a model this account may not use is refused too. */
async function isFinalModelRefusal(provider: string, response: Response): Promise<boolean> {
  const body = await readResponseTextWithinCap(response.clone()).catch(() => "");
  return isCloudCodeModelNotAvailable(provider, response.status, body);
}

async function toOutcome(
  attempt: ChatCoreExecutorResult,
  model: string,
  connectionId: string,
  target: PipelineTargetContext,
  authRefreshAttempted = false
): Promise<ProviderExecutionOutcome> {
  const status = attempt.response.status;
  if (status >= 200 && status < 300) {
    return {
      kind: "response",
      response: attempt.response,
      url: attempt.url,
      headers: attempt.headers,
      transformedBody: attempt.transformedBody,
      upstreamDiagnostic: attempt.upstreamDiagnostic,
      upstreamHttpSelection: attempt.upstreamHttpSelection ?? null,
      model,
      connectionId,
      authRefreshAttempted,
    };
  }
  const { message, body, fields, retryAfterMs, internalRetryAfterMs } = await readUpstreamError(
    attempt,
    target
  );
  const failure = { provider: target.provider, status, message, body };
  const restatement = applyStatusRestatement({ ...failure, retryAfterMs });
  const internalWait =
    restatement.ruleId && internalRetryAfterMs !== undefined
      ? applyStatusRestatement({ ...failure, retryAfterMs: internalRetryAfterMs }).retryAfterMs
      : internalRetryAfterMs;
  const result = createErrorResult(
    restatement.status,
    message,
    restatement.retryAfterMs,
    fields.code,
    fields.type
  );
  return {
    kind: "error",
    result: {
      success: false,
      status: result.status,
      response: attempt.response,
      error: result.error,
      errorCode: result.errorCode,
      errorType: result.errorType,
      retryAfterMs: result.retryAfterMs,
      internalRetryAfterMs: internalWait,
      rawMessage: appendGoogleDailyQuotaViolation(message, body),
      upstreamErrorBody: body,
      upstreamHeaders: attempt.response.headers,
    },
    providerUsage: null,
    upstreamDiagnostic: attempt.upstreamDiagnostic,
    upstreamHttpSelection: attempt.upstreamHttpSelection ?? null,
    model,
    connectionId,
    authRefreshAttempted,
  };
}

function assertLease(
  policy: Readonly<ProviderExecutionPolicy>,
  connection: PipelineConnectionContext,
  model: string,
  authRefreshAttempted = false
): ProviderExecutionOutcome | null {
  const expected = policy.expectedConnectionId;
  if (!expected) return null;
  const current = connection.getCurrentConnectionId();
  if (current && current !== expected) {
    return leaseMismatch(model, current, authRefreshAttempted);
  }
  return null;
}

function maxAttemptsFor(provider: string): number {
  return provider === "codex" ? 3 : 1;
}

/**
 * Shared first-send + provider recovery. Does not read a successful body.
 * Account/model retries live here; sendProviderAttempt is one wire send.
 */
export async function runProviderExecutionPipeline(
  input: ProviderExecutionPipelineInput
): Promise<ProviderExecutionOutcome> {
  const { policy, target, connection, wire, state: baseState } = input;
  const sendProviderAttempt = async (model: string, allowDedup: boolean) => {
    const rejection: HttpAttemptRejectionSlot = { selection: null };
    if (input.upstreamHttpRejection) input.upstreamHttpRejection.selection = null;
    try {
      return await input.sendProviderAttempt(model, allowDedup, rejection);
    } catch (error) {
      if (input.upstreamHttpRejection) input.upstreamHttpRejection.selection = rejection.selection;
      throw error;
    }
  };
  const maxAttempts = maxAttemptsFor(target.provider);
  const allowedConnections = connection.allowedConnections ?? null;
  const excludedIds: string[] = [];
  let attempts = 0;
  // Only the very first wire send may join an in-flight identical request: its dedup hash was
  // built for the original model and credentials, so a resend (refresh, fallback) must not.
  let firstSend = true;
  let lastAttempt: ChatCoreExecutorResult | null = null;
  let antigravityByopRotationPending = false;
  let authRefreshPending = false;
  let authRefreshed = false;
  let authRefreshAttempted = false;
  // #22504: CodeBuddy refreshes at most once per request. Other providers keep today's path,
  // where a refresh that returned no token can be tried again.
  const singleAuthRefresh = isCodeBuddyProviderFamily(target.provider);
  let modelFallbackPending = false;
  let overflowResent = false;
  const resolveFamilyFallback = async (
    currentModel: string,
    triedModels: Set<string>,
    providerHint?: string | null
  ) => {
    const connectionId = currentConnectionId(connection);
    if (!input.getNextFamilyFallback) {
      return getNextEligibleFamilyFallback(
        currentModel,
        triedModels,
        providerHint ?? target.provider,
        connectionId
      );
    }

    const excluded = new Set(triedModels);
    while (true) {
      const candidate = await input.getNextFamilyFallback(currentModel, excluded, providerHint);
      if (!candidate || excluded.has(candidate)) return null;
      if (isFamilyFallbackEligible(candidate, target.provider, connectionId)) return candidate;
      excluded.add(candidate);
    }
  };

  const tryAuthenticationRefresh = async (response: Response): Promise<boolean> => {
    if (
      (singleAuthRefresh && authRefreshAttempted) ||
      authRefreshed ||
      (response.status !== 401 && response.status !== 403) ||
      typeof connection.refreshCredentials !== "function" ||
      (await shouldSkipCredentialRefresh(target.provider, response))
    )
      return false;
    authRefreshAttempted = true;
    if (isPassiveCodex(target.provider)) recordRejectedToken(connection.getCredentials());
    const refreshed = await runWithCodexResponseFence(response, () =>
      connection.refreshCredentials!(connection.getCredentials())
    );
    if (!refreshed || (!refreshed.accessToken && !refreshed.copilotToken)) return false;
    connection.replaceCredentials({ ...connection.getCredentials(), ...refreshed });
    await connection.onCredentialsRefreshed(refreshed);
    authRefreshed = true;
    authRefreshPending = true;
    return true;
  };

  while (
    attempts < maxAttempts ||
    antigravityByopRotationPending ||
    authRefreshPending ||
    modelFallbackPending
  ) {
    antigravityByopRotationPending = false;
    authRefreshPending = false;
    modelFallbackPending = false;
    const before = assertLease(policy, connection, wire.currentModel, authRefreshAttempted);
    if (before) return before;

    const attempt = await sendProviderAttempt(wire.currentModel, firstSend);
    firstSend = false;
    lastAttempt = attempt;
    const state = bindCodexResponseCallbacks(attempt.response, baseState);
    if (!isCodexResponseCurrent(attempt.response)) {
      // A passive replica may reread a newer token for the same owner. The
      // refresh adapter validates that adoption; the stale response still
      // cannot run rate-limit, health or other mutation callbacks.
      if (isPassiveCodex(target.provider) && (await tryAuthenticationRefresh(attempt.response))) {
        continue;
      }
      return toOutcome(
        attempt,
        wire.currentModel,
        currentConnectionId(connection),
        target,
        authRefreshAttempted
      );
    }

    const after = assertLease(policy, connection, wire.currentModel, authRefreshAttempted);
    if (after) return after;

    const status = attempt.response.status;
    if (status >= 200 && status < 300) {
      return toOutcome(
        attempt,
        wire.currentModel,
        currentConnectionId(connection),
        target,
        authRefreshAttempted
      );
    }

    const logicalResponse = await normalizeKimiConcurrency(target.provider, attempt.response);
    if (logicalResponse !== attempt.response) {
      return toOutcome(
        { ...attempt, response: logicalResponse },
        wire.currentModel,
        currentConnectionId(connection),
        target
      );
    }

    // Teach the runtime limiter BEFORE any recovery branch rotates or retries:
    // the 429 belongs to the connection that just took it. chatCore's own
    // updateFromHeaders/updateFromResponseBody pair only runs on the streaming
    // leg — the non-streaming leg returns this pipeline's error outcome straight
    // to the caller, so without this the reservoir was never drained (#12945).
    const codexCapacity429 = await recordUpstreamRateLimit(
      state,
      target.provider,
      currentConnectionId(connection),
      wire.currentModel,
      attempt
    );

    const isolateProbe = await state.isolateProbeFailures();
    const canRotateAccount = policy.allowAccountRotation && !isolateProbe;

    if (
      canRotateAccount &&
      target.provider === "codex" &&
      status === 429 &&
      attempts < maxAttempts - 1
    ) {
      const failedId = currentConnectionId(connection);
      const retryAfterMs = retryAfterMsFrom(attempt, target.retryAfterHeaderMaxMs);
      if (failedId && !excludedIds.includes(failedId)) excludedIds.push(failedId);
      if (failedId) {
        if (!codexCapacity429) {
          await state.onCodexScopeRateLimited?.({
            failedConnectionId: failedId,
            model: wire.currentModel || target.requestedModel || null,
            rateLimitedUntil: new Date(Date.now() + (retryAfterMs ?? 60_000)).toISOString(),
            credentials: connection.getCredentials(),
          });
        }
        await state.onClearSessionAffinity?.({ failedConnectionId: failedId });
      }
      // Both arms stay direct `connection.*` calls so the hard-lease credential
      // inventory (tests/unit/hard-session-lease-bypass-inventory.test.ts) keeps
      // seeing this rotation site; an aliased selector would hide it.
      const codexFailoverOptions = { excludeConnectionIds: [...excludedIds] };
      const nextCreds = await (
        connection.getProviderCredentialsWithQuotaPreflight
          ? connection.getProviderCredentialsWithQuotaPreflight(
              "codex",
              null,
              allowedConnections,
              wire.currentModel,
              codexFailoverOptions
            )
          : connection.getProviderCredentials(
              "codex",
              null,
              allowedConnections,
              wire.currentModel,
              codexFailoverOptions
            )
      ).catch(() => null);
      if (
        nextCreds &&
        !nextCreds.allRateLimited &&
        nextCreds.connectionId &&
        (await connection.admitRotation?.(String(nextCreds.connectionId))) !== false
      ) {
        await state.onAuditAccountRotation?.({
          action: "codex.account_rotation",
          failedConnectionId: failedId,
          newConnectionId: String(nextCreds.connectionId),
          attempt: attempts + 1,
          retryAfterMs,
        });
        connection.replaceCredentials(nextCreds as Record<string, unknown>);
        // Reasoning ciphertext is bound to the account that made it: the new account would
        // answer 400 invalid_encrypted_content. The per-account 400 retry stays as a backstop.
        const moved = stripUndecryptableReasoning(wire.body);
        if (moved.removed > 0) {
          wire.body = moved.body as Record<string, unknown>;
          wire.setBodyAndModel(wire.body, wire.currentModel);
        }
        attempts += 1;
        continue;
      }
    }

    if (canRotateAccount && target.provider === "antigravity" && status === 422) {
      // Same drain as toOutcome: clone the Response. A prior body.cancel()
      // makes this throw "Body has already been consumed" and skips rotate.
      const byopBody = await readResponseTextWithinCap(attempt.response.clone()).catch(() => "");
      if (byopBody.includes("gcp_project_required")) {
        const failedId = currentConnectionId(connection);
        if (failedId && !excludedIds.includes(failedId)) excludedIds.push(failedId);
        if (failedId) {
          await state.setConnectionRateLimitedUntil(
            failedId,
            Date.now() + (COOLDOWN_MS.gcpProjectRequired ?? 24 * 60 * 60 * 1000)
          );
        }
        const nextCreds = await connection
          .getProviderCredentials("antigravity", null, allowedConnections, wire.currentModel, {
            excludeConnectionIds: [...excludedIds],
          })
          .catch(() => null);
        if (
          nextCreds &&
          !nextCreds.allRateLimited &&
          nextCreds.connectionId &&
          (await connection.admitRotation?.(String(nextCreds.connectionId))) !== false
        ) {
          connection.replaceCredentials(nextCreds as Record<string, unknown>);
          antigravityByopRotationPending = true;
          continue;
        }
      }
    }

    if (await tryAuthenticationRefresh(attempt.response)) continue;

    {
      let signatureMessage = attempt.response.statusText || "upstream error";
      try {
        const parsed = JSON.parse(await readResponseTextWithinCap(attempt.response.clone())) as {
          error?: { message?: unknown };
        };
        if (typeof parsed?.error?.message === "string" && parsed.error.message) {
          signatureMessage = parsed.error.message;
        }
      } catch {
        // keep statusText
      }
      // Snapshot the first failed wire body before recovery sends a second request.
      // The caller receives it only for the two thinking-block validation 400s
      // recoverAnthropicThinkingSignature understands (signature rejection, #17324
      // "cannot be modified").
      const signatureFailure =
        isAnthropicThinkingSignatureError({
          provider: target.provider,
          model: wire.currentModel,
          status,
          message: signatureMessage,
        }) ||
        isAnthropicThinkingModifiedError({
          provider: target.provider,
          status,
          message: signatureMessage,
        });
      const capturedOutboundBody = signatureFailure
        ? input.getLastOutboundBody?.(attempt)
        : undefined;
      const failedOutboundBody = capturedOutboundBody ?? attempt.transformedBody;
      const outboundBodyCaptured = capturedOutboundBody !== undefined;
      const failedModel = wire.currentModel;
      let recoveryDispatchStarted = false;
      let signatureRecovery;
      try {
        signatureRecovery = await recoverAnthropicThinkingSignature({
          provider: target.provider,
          model: wire.currentModel,
          statusCode: status,
          message: signatureMessage,
          body: wire.body,
          execute: async (recoveryBody) => {
            recoveryDispatchStarted = true;
            if (recoveryBody && typeof recoveryBody === "object" && !Array.isArray(recoveryBody)) {
              wire.setBodyAndModel(recoveryBody as Record<string, unknown>, wire.currentModel);
            }
            return sendProviderAttempt(wire.currentModel, false);
          },
          parseError: async (response) => {
            let message = response.statusText || "upstream error";
            let responseBody: unknown = null;
            try {
              responseBody = JSON.parse(await readResponseTextWithinCap(response.clone()));
              const err = (responseBody as { error?: { message?: unknown } } | null)?.error;
              if (typeof err?.message === "string" && err.message) message = err.message;
            } catch {
              // keep statusText
            }
            return {
              statusCode: response.status,
              message,
              retryAfterMs: null,
              responseBody,
            };
          },
        });
      } catch (error) {
        const rejectedSelection = input.upstreamHttpRejection?.selection ?? null;
        if (input.upstreamHttpRejection) input.upstreamHttpRejection.selection = null;
        if (signatureFailure) {
          input.onSignatureFailure?.({
            status,
            message: signatureMessage,
            outboundBody: failedOutboundBody,
            outboundBodyCaptured,
            model: failedModel,
            recoveryAttempted: recoveryDispatchStarted,
            recoverySucceeded: false,
          });
        }
        if (input.upstreamHttpRejection) input.upstreamHttpRejection.selection = rejectedSelection;
        throw error;
      }
      if (input.upstreamHttpRejection) input.upstreamHttpRejection.selection = null;
      if (signatureFailure) {
        input.onSignatureFailure?.({
          status,
          message: signatureMessage,
          outboundBody: failedOutboundBody,
          outboundBodyCaptured,
          model: failedModel,
          recoveryAttempted: signatureRecovery.attempted,
          recoverySucceeded: signatureRecovery.succeeded,
        });
      }
      if (
        signatureRecovery.attempted &&
        signatureRecovery.succeeded &&
        signatureRecovery.execution
      ) {
        lastAttempt = {
          response: signatureRecovery.execution.response,
          url: signatureRecovery.execution.url ?? attempt.url,
          headers:
            (signatureRecovery.execution.headers as Record<string, string>) ?? attempt.headers,
          transformedBody: signatureRecovery.execution.transformedBody ?? attempt.transformedBody,
          upstreamDiagnostic: signatureRecovery.execution.upstreamDiagnostic,
          upstreamHttpSelection: signatureRecovery.execution.upstreamHttpSelection ?? null,
        };
        return toOutcome(
          lastAttempt,
          wire.currentModel,
          currentConnectionId(connection),
          target,
          authRefreshAttempted
        );
      }
    }

    if (policy.allowModelFallback) {
      const { fallbackMessage, overflowMessage } = await readModelFallbackMessages(
        attempt.response
      );
      if (
        isModelUnavailableError(status, fallbackMessage, target.provider) &&
        !(await isFinalModelRefusal(target.provider, attempt.response))
      ) {
        const nextModel = await resolveFamilyFallback(
          wire.currentModel,
          wire.triedModels,
          target.provider
        );
        if (nextModel) {
          wire.body = { ...wire.body, model: nextModel };
          wire.currentModel = nextModel;
          wire.triedModels.add(nextModel);
          wire.setBodyAndModel(wire.body, nextModel);
          modelFallbackPending = true;
          continue;
        }
      }
      // A 400 context overflow is recoverable on a larger-context sibling. The streaming path and
      // the leg's own branch already do this; the pipeline outcome skipped the leg branch. Like them,
      // it resends once; the sibling with the largest known window is the first choice.
      if (
        !overflowResent &&
        isContextOverflowError(status, overflowMessage) &&
        input.getContextOverflowFallback
      ) {
        overflowResent = true;
        const nextModel = await input.getContextOverflowFallback(
          wire.currentModel,
          wire.triedModels
        );
        if (nextModel) {
          wire.body = { ...wire.body, model: nextModel };
          wire.currentModel = nextModel;
          wire.triedModels.add(nextModel);
          wire.setBodyAndModel(wire.body, nextModel);
          modelFallbackPending = true;
          continue;
        }
      }
    }

    return toOutcome(
      attempt,
      wire.currentModel,
      currentConnectionId(connection),
      target,
      authRefreshAttempted
    );
  }

  if (lastAttempt) {
    return toOutcome(
      lastAttempt,
      wire.currentModel,
      currentConnectionId(connection),
      target,
      authRefreshAttempted
    );
  }
  return leaseMismatch(wire.currentModel, currentConnectionId(connection));
}
