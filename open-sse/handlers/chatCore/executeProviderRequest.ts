import { inheritModelAvailabilityEvidence } from "../../services/modelAvailabilityEvidence.ts";
import type { ModelAvailabilityObserver } from "../../utils/modelAvailabilityTypes.ts";
import {
  inheritNoSameConnectionReplayResponse,
  isNoSameConnectionReplayResponse,
  markErrorAfterUpstreamResponse,
} from "../../utils/noReplayResponse.ts";
import type {
  HttpAttemptSelection,
  HttpAttemptRejectionSlot,
} from "../../utils/providerHttpAttempts.ts";
/**
 * One provider send. Lifted out of handleChatCore. The body is the tip
 * implementation; the only change is that closed-over request state arrives
 * through deps.
 */
import { markEmptyTurnExecution, inheritEmptyTurnPolicy } from "../../utils/emptyTurnPolicy.ts";
import { canDispatchQueuedAccount } from "../../services/combo/accountQueue.ts";
import { noteUpstreamDispatch } from "../../utils/proxyFetch.ts";

import type { BaseExecutor } from "../../executors/base.ts";
import type { AgentGoalPolicy } from "../../utils/agentGoalPolicy.ts";
import { prepareUpstreamBody } from "./upstreamBody.ts";
import { getExecutionConnectionId } from "./executionCredentials.ts";
import {
  resolveAccountSemaphoreKey,
  resolveAccountSemaphoreMaxConcurrency,
  resolveCappedTrackedAccountConcurrency,
  resolveModelSemaphore,
} from "./executorHelpers.ts";
import {
  materializeDeduplicatedExecutionResult,
  stripNextMiddlewareControlHeaders,
  stripStaleForwardingHeaders,
} from "./responseHeaders.ts";
import {
  readNonStreamingResponseBody,
  readResponseTextWithinCap,
} from "./nonStreamingResponseBody.ts";
import { guardAbandonedBody } from "./abandonedBodyGuard.ts";
import { isModelCapabilityFailure } from "./keyHealth.ts";
import {
  normalizeExecutorResult,
  executeWithUpstreamStartTimeout,
  resolveConnectionTimeoutMs,
} from "./upstreamTimeouts.ts";
import { getCodexClientSessionId } from "../../config/codexIdentity.ts";
import {
  noteCodexTurnStateProvenance,
  readCodexTurnStateHeader,
} from "../../config/codexTurnState.ts";
import { HTTP_STATUS, STREAM_RECOVERY } from "../../config/constants.ts";
import { getRegistryEntry } from "../../config/providerRegistry.ts";
import { parseRetryAfterMs } from "../../services/apiKeyRotator.ts";
import { readCappedUpstreamRetryAfterMs } from "../../services/upstreamRetryAfter.ts";
import { createRecoverableStream, makeContinuationBody } from "../../services/streamRecovery.ts";
import { maybeWrapLengthContinuation } from "../../services/streamLengthContinuation.ts";
import { persistCodexChildQuotaResponse } from "../../services/codexAccount/index.ts";
import {
  captureCodexConnectionFence,
  runWithCodexConnectionFence,
  bindCodexResponseFence,
  inheritCodexResponseFence,
  isCodexConnectionFenceCurrent,
  isCodexResponseCurrent,
  runWithCodexResponseFence,
  StaleCodexOperationError,
  type CodexConnectionFence,
} from "../../services/codexAccount/fences.ts";
import { invalidateQuotaCacheOnStatus } from "../../services/genericQuotaFetcher.ts";
import {
  isRateLimitEnabled,
  withRateLimit,
  resolveRequestQueueMaxWaitMs,
  resolveExecutionMaxWaitMs,
  computeNonStreamExecutionExpirationMs,
} from "../../services/rateLimitManager.ts";
import { acquireAccountQueueGates as acquireConcurrencyGates } from "../../services/combo/accountQueueTurn.ts";
import { getAccountQueuePolicy } from "../../services/accountQueuePolicy.ts";
import {
  resolveConnectionConcurrencyCap,
  recordAdaptiveConnectionResponse,
} from "../../services/adaptiveConnectionConcurrency.ts";
import { rethrowAdmissionError, remainingQueueBudgetMs } from "./queueBudget.ts";
import { deduplicate } from "../../services/requestDedup.ts";
import { isLocalStreamLifecycleError } from "@/shared/utils/circuitBreaker";
import {
  classifyModelScope429,
  getModelScopeRetryDelayMs,
} from "../../services/modelscopePolicy.ts";
import { incrementRequestCount } from "../../services/geminiRateLimitTracker.ts";
import { normalizeHeaders } from "../../utils/headers.ts";
import { runWithCapture } from "../../utils/providerRequestLogging.ts";
import type { Capture } from "../../utils/providerRequestLogging.ts";
import {
  isStreamRecoveryExplicitlyConfigured,
  resolveResilienceSettings,
  type ResilienceSettings,
} from "@/lib/resilience/settings";
import { updatePendingScope, type PendingRequestScope } from "@/lib/usage/pendingRequestScope";
import { shouldIsolateProbeFailures } from "@/shared/utils/probeOrigin";
import { resolveProviderId } from "@/shared/constants/providers";
import { buildContinuationLogHooks } from "./recoveryTraceLogging.ts";
import { formatStreamRecoveryRetryWarning } from "./streamErrorResult.ts";
import { injectSystemPromptPostTranslation } from "../../services/systemPrompt.ts";
import { moveResponsesInstructionsToDeveloper } from "../../utils/responsesInstructionsAsDeveloper.ts";
import type { ToolDisclosureConfig } from "../../utils/toolDisclosure.ts";
import {
  joinSharedFirstOutput,
  observeUpstreamFirstOutput,
} from "../../services/combo/nonStreamFirstOutput.ts";
import type { ModelServiceTierSelection } from "../../utils/modelServiceTier.ts";
import {
  bindDispatchedApiKeyFailure,
  captureApiKeyDispatch,
  markApiKeyDispatch,
  recordDispatchedKeyHealth,
  type ApiKeyDispatch,
} from "./keyHealth.ts";
import { readComboDispatchFlags } from "../../services/combo/reasoningCheckpoint.ts";

import { inheritApiKeyFailureFence } from "./apiKeyFailureFence.ts";

export type ChatCoreExecutorResult = {
  upstreamHttpSelection?: HttpAttemptSelection | null;
  response: Response;
  url?: string;
  transport?: string;
  headers?: Record<string, string>;
  body?: unknown;
  _accountSemaphoreRelease?: () => void;
  _executionCredentials?: Record<string, unknown>;
  selectedApiKeySlot?: string;
  _dedupSnapshot?: {
    status: number;
    statusText: string;
    headers: [string, string][];
    payload: string;
  };
  [key: string]: unknown;
};

export type TrustedEffortContext = {
  modelRequestDefaultsOutputLimit?: number;
  requestedUnavailableGeminiWebEffort?: "xhigh" | "max" | null;
  modelRequestDefaultsById?: Parameters<typeof prepareUpstreamBody>[0]["modelRequestDefaultsById"];
  originModel?: string;
  resolvedThinkingEffort?: string | null;
  defaultThinkingEffort?: string | null;
  modelServiceTier?: ModelServiceTierSelection;
};

type ChatLog =
  | {
      debug?: (...args: unknown[]) => void;
      info?: (...args: unknown[]) => void;
      warn?: (...args: unknown[]) => void;
      error?: (...args: unknown[]) => void;
    }
  | null
  | undefined;

export type ExecuteProviderRequestDeps = {
  isOpenAIResponsesStoreEnabled: (providerSpecificData: unknown) => boolean;
  trustedComboLiveTest?: boolean;
  cachePrincipalId?: string | null;
  agentGoalPolicy: AgentGoalPolicy;
  assertManagedLeaseFence: (attemptConnectionId: string | null | undefined) => void;
  buildUpstreamHeadersForExecute: (modelToCall: string) => Record<string, string>;
  clientRawRequest: {
    endpoint?: unknown;
    headers?: Headers | Record<string, unknown> | null;
    signal?: AbortSignal | null;
  };
  clientResponseFormat: string | null | undefined;
  connectionId: string | null | undefined;
  contextEditingEnabled?: boolean;
  correlationId: string | null | undefined;
  credentials:
    | (Record<string, unknown> & { createModelAvailabilityObserver?: ModelAvailabilityObserver })
    | null
    | undefined;
  dedupEnabled: boolean;
  dedupHash: string | null;
  effectiveModel: string;
  executor: Pick<BaseExecutor, "execute">;
  extendedContext?: boolean;
  getExecutionCredentials: () => Record<string, unknown>;
  getExecutorClientHeaders: () => Record<string, string>;
  isModelScope: () => boolean;
  isOpencodeClient: boolean;
  log: ChatLog;
  model: string;
  onCredentialsRefreshed:
    ((next: Record<string, unknown>) => void | Promise<void>) | null | undefined;
  pendingScope: PendingRequestScope;
  provider: string;
  providerRequestCapture: Capture;
  rawBody: Record<string, unknown>;
  recordKeyHealthStatus: (
    status: number,
    creds: Record<string, unknown> | null | undefined,
    transport?: string,
    failureDetail?: string,
    retryAfterMs?: number | null
  ) => void;
  requestedModel: string;
  resilienceSettings: ResilienceSettings;
  /** B12: per-provider ceiling (ms) for a wait taken from the upstream Retry-After header. */
  retryAfterHeaderMaxMs?: number;
  settings: Record<string, unknown> | null | undefined;
  toolDisclosure?: ToolDisclosureConfig | null;
  skipUpstreamRetry: boolean;
  skipSameUrl429Retry?: boolean;
  nonReplayableRequest?: boolean;
  requestUpstreamStartTimeoutMs?: number;
  /** Antigravity: another account can take this request (see ExecuteInput). */
  accountFailoverAvailable?: boolean;
  stream: boolean;
  streamController: { signal: AbortSignal };
  targetFormat: string;
  automaticOpenAIResponses?: boolean;
  trace: (label: string, extra?: Record<string, unknown>) => void;
  traceId: string;
  translatedBody: Record<string, unknown>;
  trustedEffortContext: TrustedEffortContext;
  preparedAttempt?: {
    model: string;
    translatedBody: Record<string, unknown>;
    body: Record<string, unknown>;
  };
  upstreamStream: boolean;
  userAgent: string | undefined;
  /** Combo per-target timer hook: called once when a non-streamed answer starts arriving. */
  onUpstreamFirstOutput?: (() => void) | null;
};

type PrepareAttemptDeps = Pick<
  ExecuteProviderRequestDeps,
  | "translatedBody"
  | "trustedEffortContext"
  | "provider"
  | "targetFormat"
  | "getExecutionCredentials"
  | "log"
  | "isOpencodeClient"
  | "rawBody"
  | "clientRawRequest"
  | "cachePrincipalId"
  | "toolDisclosure"
>;

function prepareProviderAttemptBody(deps: PrepareAttemptDeps, modelToCall: string) {
  return prepareUpstreamBody({
    translatedBody: deps.translatedBody,
    modelToCall,
    ...deps.trustedEffortContext,
    provider: deps.provider,
    targetFormat: deps.targetFormat,
    credentials: deps.getExecutionCredentials(),
    log: deps.log,
    bypassDefaultToolLimit: deps.isOpencodeClient,
    isOpencodeClient: deps.isOpencodeClient,
    rawBody: deps.rawBody,
    clientRawRequest: deps.clientRawRequest,
    cachePrincipalId: deps.cachePrincipalId,
    toolDisclosure: deps.toolDisclosure,
  });
}

/** Prepare the first attempt ahead of its dispatch, with credentials that skip the attempt hook. */
export async function prepareFirstAttempt(
  deps: PrepareAttemptDeps,
  modelToCall: string,
  getExecutionCredentials: PrepareAttemptDeps["getExecutionCredentials"]
) {
  return {
    model: modelToCall,
    translatedBody: deps.translatedBody,
    body: await prepareProviderAttemptBody({ ...deps, getExecutionCredentials }, modelToCall),
  };
}

// Resolve early (the loop's own signal checks then end the request) when the client leaves.
function sleepUnlessAborted(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    if (signal.aborted) return resolve();
    const done = () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", done);
      resolve();
    };
    const timer = setTimeout(done, ms);
    signal.addEventListener("abort", done, { once: true });
  });
}

// Chat retries and combo targets share the ingress header snapshot even when their
// core executions (and trace IDs) are separate. Each ingress builds its own snapshot.
const modelAvailabilityRequestIds = new WeakMap<object, string>();

function getModelAvailabilityRequestId(ingress: object | null | undefined, traceId: string) {
  if (!ingress) return traceId;
  const original = modelAvailabilityRequestIds.get(ingress);
  if (original) return original;
  modelAvailabilityRequestIds.set(ingress, traceId);
  return traceId;
}

function resolvePreparedAttemptBody(
  deps: ExecuteProviderRequestDeps,
  modelToCall: string,
  preparedAttempt: ExecuteProviderRequestDeps["preparedAttempt"],
  translatedBody: Record<string, unknown>
) {
  if (preparedAttempt?.model === modelToCall && preparedAttempt.translatedBody === translatedBody) {
    return preparedAttempt.body;
  }
  return prepareProviderAttemptBody(deps, modelToCall);
}

// Failed retry bodies are discarded, so read them directly without teeing. Keep error
// classification bounded independently of the normal response-body budget.
const RETRY_HEALTH_ERROR_MAX_BYTES = 64 * 1024;
const RETRY_HEALTH_ERROR_TIMEOUT_MS = 1_000;

/**
 * Read the provider's error detail within the retry classification limits.
 * @param response - Failed retry response whose body can be consumed.
 * @param signal - Abort signal for the upstream request.
 * @returns The whole body for a model refusal, plain-text detail or the message from a
 * JSON error, or null on read or parse failure or when the JSON has no string detail.
 */
async function readStreamRetryFailureDetail(
  response: Response,
  signal: AbortSignal
): Promise<string | null> {
  try {
    const raw = await readResponseTextWithinCap(
      response,
      RETRY_HEALTH_ERROR_MAX_BYTES,
      AbortSignal.any([signal, AbortSignal.timeout(RETRY_HEALTH_ERROR_TIMEOUT_MS)])
    );
    // Like the first attempt, look for a model refusal in every field (code, type, param).
    if (isModelCapabilityFailure(response.status, raw)) return raw;
    // Classify provider wording, not unrelated hints or codes elsewhere in an error envelope.
    const trimmed = raw.trimStart();
    if (!trimmed.startsWith("{") && !trimmed.startsWith("[")) return raw;
    const body = JSON.parse(raw);
    const detail = body?.error?.message ?? body?.message ?? body?.error;
    return typeof detail === "string" ? detail : null;
  } catch {
    // Incomplete/oversized bodies are not enough to rule out a model-scoped error.
    return null;
  }
}

/**
 * Check whether the retry status and credential type warrant OAuth failure classification.
 * @param response - The upstream retry response.
 * @param creds - The credentials used on that retry.
 * @returns True for a 401 or 403 sent with an OAuth token and no API key.
 */
function isUnambiguousOAuthRetryFailure(
  response: Response,
  creds: Record<string, unknown>
): boolean {
  return Boolean(
    creds.accessToken &&
    !creds.apiKey &&
    (response.status === HTTP_STATUS.UNAUTHORIZED || response.status === HTTP_STATUS.FORBIDDEN)
  );
}

/**
 * Record a classified retry failure only while its owner and lease are current.
 * @param options - Retry response, owner fence, credentials, abort signal, lease
 * assertion and health recorder.
 * @returns A promise that resolves after recording the failure or skipping it.
 * @throws If the lease assertion or health recorder throws, the promise rejects.
 */
async function recordFencedStreamRetryFailure({
  response,
  fence,
  creds,
  signal,
  assertLease,
  record,
}: {
  response: Response;
  fence: CodexConnectionFence | null;
  creds: Record<string, unknown>;
  signal: AbortSignal;
  assertLease: () => void;
  record: (detail: string) => void;
}): Promise<void> {
  // Only the Codex OAuth credential has a durable owner fence in this path.
  if (!fence || !isUnambiguousOAuthRetryFailure(response, creds)) return;
  if ((await shouldIsolateProbeFailures()) || !isCodexConnectionFenceCurrent(fence)) return;
  const detail = await readStreamRetryFailureDetail(response, signal);
  if (detail === null || signal.aborted || !isCodexConnectionFenceCurrent(fence)) return;
  assertLease();
  bindCodexResponseFence(response, fence);
  record(detail);
}

export async function executeProviderRequest(
  deps: ExecuteProviderRequestDeps,
  modelToCall: string = deps.effectiveModel,
  allowDedup: boolean = false,
  rejection?: HttpAttemptRejectionSlot
): Promise<ChatCoreExecutorResult> {
  const {
    agentGoalPolicy,
    assertManagedLeaseFence,
    buildUpstreamHeadersForExecute,
    clientRawRequest,
    clientResponseFormat,
    connectionId,
    contextEditingEnabled,
    correlationId,
    credentials,
    dedupEnabled,
    dedupHash,
    executor,
    extendedContext,
    getExecutionCredentials,
    getExecutorClientHeaders,
    isModelScope,
    log,
    model,
    onCredentialsRefreshed,
    pendingScope,
    provider,
    providerRequestCapture,
    rawBody,
    recordKeyHealthStatus,
    requestedModel,
    resilienceSettings,
    retryAfterHeaderMaxMs,
    settings,
    skipUpstreamRetry,
    skipSameUrl429Retry,
    nonReplayableRequest = false,
    requestUpstreamStartTimeoutMs,
    accountFailoverAvailable = false,
    stream,
    streamController,
    targetFormat,
    trace,
    traceId,
    translatedBody,
    upstreamStream,
    userAgent: _userAgent,
    onUpstreamFirstOutput,
  } = deps;
  const body = rawBody;
  // The combo marked this attempt: it resumes a cut at its next target, so the same-target
  // continuation after commitment stays out of the way (a pre-content retry is unaffected).
  // The replacement dispatch of a resumed stream is one budgeted request: no same-target reopen.
  const comboDispatch = readComboDispatchFlags(body);
  const recordResponseKeyHealth = (
    response: Response,
    creds: Record<string, unknown>,
    transport?: string,
    failureDetail = "",
    dispatch?: ApiKeyDispatch,
    selectedApiKeySlot?: string
  ) => {
    if (dispatch)
      bindDispatchedApiKeyFailure(
        response,
        dispatch,
        creds,
        transport,
        selectedApiKeySlot,
        failureDetail
      );
    if (!isCodexResponseCurrent(response, response.ok)) return;
    runWithCodexResponseFence(
      response,
      () => {
        const retryAfterMs =
          response.status === HTTP_STATUS.RATE_LIMITED
            ? retryAfterHeaderMaxMs === undefined
              ? parseRetryAfterMs(response.headers.get("retry-after"))
              : readCappedUpstreamRetryAfterMs(response.headers, retryAfterHeaderMaxMs, Date.now())
            : null;
        if (dispatch) {
          recordDispatchedKeyHealth(
            dispatch,
            response.status,
            creds,
            log,
            transport,
            failureDetail,
            retryAfterMs,
            selectedApiKeySlot
          );
        } else {
          recordKeyHealthStatus(response.status, creds, transport, failureDetail, retryAfterMs);
        }
      },
      response.ok
    );
  };
  const preparedAttempt = deps.preparedAttempt;
  deps.preparedAttempt = undefined;
  // `firstOutput` hears this execution's first output: the caller's own hook, or the fan-out of
  // a shared (deduplicated) execution.
  const execute = async (firstOutput: (() => void) | null = onUpstreamFirstOutput ?? null) => {
    let bodyToSend = await resolvePreparedAttemptBody(
      deps,
      modelToCall,
      preparedAttempt,
      translatedBody
    );

    // Global System Prompt — SINGLE injection point (post-translation) for
    // carrier-ful targets. The old unconditional pre-translation pass
    // (former chatCore injectSystemPrompt call) was removed: it chained
    // with this pass to inject prefix/suffix 2-3x and dual-wrote
    // body.system + messages[] on the claude path, which strict upstreams
    // (HCP-Vision vLLM: "System message must be at the beginning") reject
    // with 400. Format-aware via targetFormat: messages[] (openai/codex —
    // prefix FIRST system, suffix LAST), claude `system` field, gemini
    // `systemInstruction`, responses `instructions`. Carrier-less targets
    // (kiro user-fold, antigravity Cloud Code envelope) are covered by the
    // gated PRE-translation pass before translateRequest instead.
    bodyToSend = injectSystemPromptPostTranslation(bodyToSend, { targetFormat, provider });
    // After the wrap above, so a global prefix/suffix travels with the system prompt (GPT-6.2 caches
    // the leading developer message of `input`, not `instructions`).
    bodyToSend = moveResponsesInstructionsToDeveloper(bodyToSend, {
      provider,
      model: modelToCall,
      targetFormat,
      endpoint: clientRawRequest?.endpoint,
    });

    updatePendingScope(pendingScope, {
      providerRequest: bodyToSend,
      stage: "payload_prepared",
    });

    let releaseRawResultAccountSemaphore = () => {};
    let resultKeyHealthDispatch: ApiKeyDispatch | undefined;
    try {
      const rawResult: ChatCoreExecutorResult = await (async () => {
        let attempts = 0;
        const isModelScopeForRequest = isModelScope();
        const maxAttempts = isModelScopeForRequest ? 3 : provider === "codex" ? 3 : 1;

        while (attempts < maxAttempts) {
          trace("pre_executor", { attempt: attempts });
          updatePendingScope(pendingScope, {
            stage: "sending_to_provider",
          });
          const execCreds = getExecutionCredentials();
          let keyHealthDispatch: ApiKeyDispatch | undefined;
          if (
            deps.automaticOpenAIResponses &&
            !deps.isOpenAIResponsesStoreEnabled(execCreds.providerSpecificData)
          ) {
            bodyToSend.store = false;
          }
          const executionConnectionId = getExecutionConnectionId(execCreds);
          const attemptConnectionId = executionConnectionId || connectionId;
          const ownerFence =
            provider === "codex"
              ? captureCodexConnectionFence(execCreds ?? {}, String(attemptConnectionId || ""))
              : null;
          const fencedCredentialsRefreshed: typeof onCredentialsRefreshed = onCredentialsRefreshed
            ? (next) => runWithCodexConnectionFence(ownerFence, () => onCredentialsRefreshed(next))
            : undefined;
          const rateLimitProtectionEnabled =
            typeof attemptConnectionId === "string" && isRateLimitEnabled(attemptConnectionId);
          const configuredAccountConcurrency = resolveAccountSemaphoreMaxConcurrency(
            execCreds,
            rateLimitProtectionEnabled,
            provider
          );
          const accountSemaphoreKey = resolveAccountSemaphoreKey({
            provider,
            model: modelToCall,
            connectionId: attemptConnectionId,
            credentials: execCreds,
          });
          // Opt-in per-model ceiling; joins the composite gate below.
          const modelGate = resolveModelSemaphore({
            provider,
            model: modelToCall,
            connectionId: attemptConnectionId,
            credentials: execCreds,
          });
          const canonicalProviderKey = resolveProviderId(String(provider).trim().toLowerCase());
          const providerDefaultConcurrency =
            resilienceSettings.providerQuotaOverrides[canonicalProviderKey]
              ?.defaultConnectionConcurrency;
          // The resolved cap wins; an uncapped account with a fresh-session threshold stays counted.
          const accountSemaphoreMaxConcurrency = resolveCappedTrackedAccountConcurrency(
            accountSemaphoreKey
              ? resolveConnectionConcurrencyCap(
                  configuredAccountConcurrency,
                  providerDefaultConcurrency,
                  accountSemaphoreKey
                )
              : configuredAccountConcurrency,
            execCreds,
            rateLimitProtectionEnabled
          );
          const providerConcurrency =
            resilienceSettings.providerQuotaOverrides[canonicalProviderKey]?.providerConcurrency ??
            0;

          trace("pre_semaphore", {
            semaphoreKey: accountSemaphoreKey,
            max: accountSemaphoreMaxConcurrency,
            modelSemaphoreKey: modelGate.key,
            modelMax: modelGate.maxConcurrency,
          });
          if (accountSemaphoreKey && accountSemaphoreMaxConcurrency != null) {
            updatePendingScope(pendingScope, {
              stage: "waiting_account_slot",
            });
          }
          const configuredWait = resolveRequestQueueMaxWaitMs(
            provider,
            undefined,
            attemptConnectionId ?? undefined
          );
          const accountQueuePolicy = getAccountQueuePolicy(provider);
          const maxWaitMs =
            accountQueuePolicy && configuredWait === 0
              ? accountQueuePolicy.maxWaitMs
              : configuredWait;
          const accountDispatchQueue = (startedAt: number, onDispatch = noteUpstreamDispatch) => {
            if (!accountQueuePolicy || typeof attemptConnectionId !== "string") {
              return undefined;
            }
            return {
              deadline: startedAt + (maxWaitMs || accountQueuePolicy.maxWaitMs),
              maxQueueSize:
                resilienceSettings.requestQueue.maxQueueDepth || accountQueuePolicy.maxDepth,
              onDispatch,
              canDispatch: () => {
                assertManagedLeaseFence(attemptConnectionId);
                return canDispatchQueuedAccount(
                  attemptConnectionId,
                  modelToCall,
                  deps.trustedComboLiveTest === true
                );
              },
            };
          };
          const gateStartedAt = Date.now();
          const releaseAccountSemaphore = await acquireConcurrencyGates(
            [
              {
                key: "global",
                maxConcurrency: resilienceSettings.requestQueue.globalConcurrentRequests,
              },
              {
                key: `provider:${canonicalProviderKey}`,
                maxConcurrency: providerConcurrency,
              },
              {
                key: accountSemaphoreKey || "",
                maxConcurrency: accountSemaphoreKey ? accountSemaphoreMaxConcurrency : null,
              },
              {
                key: modelGate.key || "",
                maxConcurrency: modelGate.key ? modelGate.maxConcurrency : null,
              },
            ],
            {
              timeoutMs: maxWaitMs,
              maxQueueSize:
                resilienceSettings.requestQueue.maxQueueDepth ||
                (accountQueuePolicy?.maxDepth ?? 0),
              signal: streamController.signal,
            },
            accountSemaphoreKey
          ).catch(rethrowAdmissionError);
          const remainingAfterGate = remainingQueueBudgetMs(maxWaitMs, gateStartedAt);
          trace("post_semaphore", { maxWaitMs, remainingAfterGate });
          updatePendingScope(pendingScope, {
            stage: "waiting_rate_limit",
          });

          try {
            trace("pre_rate_limit", { connectionId: attemptConnectionId });
            const rawExecutorResult = await withRateLimit(
              provider,
              attemptConnectionId,
              modelToCall,
              async () => {
                trace("inside_rate_limit", { connectionId: attemptConnectionId });
                updatePendingScope(pendingScope, {
                  stage: "rate_limit_slot_acquired",
                });
                assertManagedLeaseFence(attemptConnectionId);
                if (ownerFence && !isCodexConnectionFenceCurrent(ownerFence))
                  throw new StaleCodexOperationError();
                return executeWithUpstreamStartTimeout({
                  executor,
                  provider,
                  model: modelToCall,
                  connectionTimeoutMs: resolveConnectionTimeoutMs(execCreds?.providerSpecificData),
                  requestTimeoutMs: requestUpstreamStartTimeoutMs,
                  signal: streamController.signal,
                  log,
                  execute: (signal) =>
                    runWithCapture(providerRequestCapture, () => {
                      keyHealthDispatch = captureApiKeyDispatch(execCreds);
                      const onDispatch = () => {
                        noteUpstreamDispatch();
                        markApiKeyDispatch(keyHealthDispatch);
                      };
                      const accountQueue = accountDispatchQueue(gateStartedAt, onDispatch);
                      if (!accountQueue) onDispatch();
                      return executor.execute({
                        ...(accountQueue && { accountQueue }),
                        model: modelToCall,
                        body: bodyToSend,
                        stream: upstreamStream,
                        credentials: execCreds,
                        signal,
                        log,
                        extendedContext,
                        upstreamExtraHeaders: buildUpstreamHeadersForExecute(modelToCall),
                        clientHeaders: getExecutorClientHeaders(),
                        clientResponseFormat,
                        observeModelAvailability: credentials?.createModelAvailabilityObserver?.(
                          provider,
                          getModelAvailabilityRequestId(clientRawRequest?.headers, traceId),
                          credentials,
                          execCreds
                        ),
                        onCredentialsRefreshed: fencedCredentialsRefreshed,
                        skipUpstreamRetry,
                        skipSameUrl429Retry,
                        accountFailoverAvailable,
                        nonReplayableRequest,
                        contextEditing: { enabled: contextEditingEnabled },
                        correlationId,
                        apiKeyId: deps.cachePrincipalId,
                      });
                    }),
                });
              },
              streamController.signal,
              remainingAfterGate,
              correlationId ?? undefined,
              {
                executor: executor as unknown as { getTimeoutMs?: () => unknown },
                providerSpecificData: execCreds?.providerSpecificData,
                // Opt-in (OMNIROUTE_EXECUTION_EXPIRATION_MS=auto): raise the
                // execution deadline for large non-streaming generations so a
                // legitimately long decode is not killed at the base deadline.
                executionExpirationMs:
                  upstreamStream === true
                    ? undefined
                    : computeNonStreamExecutionExpirationMs(
                        resolveExecutionMaxWaitMs(attemptConnectionId ?? undefined),
                        // #1961 normalization renames max_tokens to
                        // max_completion_tokens (and sanitization maps it to
                        // max_output_tokens) before this point, so look up the
                        // whole normalized field family.
                        Number(
                          bodyToSend?.max_tokens ??
                            bodyToSend?.max_completion_tokens ??
                            bodyToSend?.max_output_tokens ??
                            0
                        )
                      ),
              }
            );
            const res = normalizeExecutorResult(rawExecutorResult);
            if (configuredAccountConcurrency === -1 && accountSemaphoreKey) {
              recordAdaptiveConnectionResponse(accountSemaphoreKey, res.response.status);
            }
            bindCodexResponseFence(res.response, ownerFence);
            res.response = inheritModelAvailabilityEvidence(
              res.response,
              inheritCodexResponseFence(
                res.response,
                markEmptyTurnExecution(res.response, res.url, execCreds)
              )
            );
            trace("post_executor", { status: res?.response?.status });

            // When a payload override rewrote body.model (custom-model alias →
            // real upstream id, e.g. `gemini-3.7-flash-high` → `gemini-3.7-flash`),
            // log and track the WIRE model so dashboards/telemetry reflect what
            // actually shipped and Gemini rate-limit accounting uses the real id
            // (the executor already built its URL from the same rewritten model).
            const wireModel = typeof res.model === "string" && res.model ? res.model : modelToCall;
            if (wireModel !== modelToCall) {
              log?.debug?.(
                "PAYLOAD_RULES",
                `Payload rules rewrote model for URL: requested=${modelToCall} wire=${wireModel}`
              );
            }

            if (
              provider === "codex" &&
              attemptConnectionId &&
              !(await shouldIsolateProbeFailures())
            ) {
              try {
                const persistedQuota = await runWithCodexConnectionFence(
                  ownerFence,
                  () =>
                    persistCodexChildQuotaResponse({
                      connectionId: String(attemptConnectionId),
                      model: modelToCall || model || requestedModel || "",
                      headers: normalizeHeaders(res.response.headers),
                      status: res.response.status,
                    }),
                  res.response.status >= 200 && res.response.status < 300
                );
                if (persistedQuota) {
                  execCreds.providerSpecificData = persistedQuota.providerSpecificData;
                  if (persistedQuota.exhaustionLog) {
                    log?.debug?.("CODEX", persistedQuota.exhaustionLog);
                  }
                }
              } catch (err) {
                const errMessage = err instanceof Error ? err.message : String(err);
                log?.debug?.("CODEX", `Failed to persist codex quota state: ${errMessage}`);
              }
            }
            if (
              attemptConnectionId &&
              res.response.status === 429 &&
              (!ownerFence || isCodexConnectionFenceCurrent(ownerFence))
            ) {
              // Dropped generic quota cache after 429 — bespoke fetchers drop their
              // own cache through the registry; the generic wrapper is the fallback.
              invalidateQuotaCacheOnStatus({
                provider,
                connectionId: String(attemptConnectionId),
                status: res.response.status,
                isolateProbe: await shouldIsolateProbeFailures(),
              });
            }

            // Track Gemini RPM + RPD request counts for 429 classification
            if (provider === "gemini") {
              incrementRequestCount(wireModel);
            }

            updatePendingScope(pendingScope, {
              stage: "provider_response_started",
            });

            if (
              stream &&
              (res.response.ok ||
                res.response.status === HTTP_STATUS.UNAUTHORIZED ||
                res.response.status === HTTP_STATUS.FORBIDDEN ||
                res.response.status === HTTP_STATUS.RATE_LIMITED) &&
              executionConnectionId &&
              !(await shouldIsolateProbeFailures())
            ) {
              const failureDetail = res.response.ok
                ? ""
                : await readResponseTextWithinCap(res.response.clone()).catch(() => "");
              recordResponseKeyHealth(
                res.response,
                execCreds,
                res.transport,
                failureDetail,
                keyHealthDispatch,
                res.selectedApiKeySlot
              );
            }

            if (isModelScope() && res.response.status === 429 && attempts < maxAttempts - 1) {
              const bodyPeek = await readResponseTextWithinCap(res.response.clone()).catch(
                () => ""
              );
              const normalizedHeaders = normalizeHeaders(res.response.headers);
              const decision = classifyModelScope429(bodyPeek, normalizedHeaders);
              if (decision.retryable) {
                const delay = getModelScopeRetryDelayMs(normalizedHeaders, attempts);
                log?.warn?.(
                  "MODELSCOPE_RETRY",
                  `429 ${decision.kind}; retrying in ${delay}ms (model remaining: ${decision.snapshot.modelRemaining ?? "unknown"})`
                );
                releaseAccountSemaphore();
                await sleepUnlessAborted(delay, streamController.signal);
                attempts++;
                continue;
              }
            }

            // For streaming: release the semaphore when the client drains or cancels the stream.
            // Non-2xx streams must drop the slot before returning so the pipeline can rotate
            // accounts without holding the failed connection's concurrency gate. Do NOT
            // cancel() the body here — the pipeline clones it (BYOP 422 / toOutcome).
            if (stream) {
              const originalBody = res.response.body;
              const okStatus = res.response.status >= 200 && res.response.status < 300;
              if (!originalBody || !okStatus) {
                releaseAccountSemaphore();
                return {
                  ...res,
                  _executionCredentials: execCreds,
                };
              }

              // Opt-in transparent stream recovery (free-claude-code port, default OFF).
              // Only engages for a successful (2xx) stream — an error body must never be
              // held or replayed. Setting is read once here from the cached resolved
              // resilience settings; the default path is byte-for-byte unchanged.
              let streamRecoveryEnabled = false;
              let continueMidStreamEnabled = false;
              let throughputWatchdog =
                resolveResilienceSettings(null).streamRecovery.throughputWatchdog;
              if (okStatus) {
                try {
                  // Reuse the request-consolidated settings read (see line ~2076) — no
                  // second DB/cache hit. Default OFF when the setting is absent.
                  const sr = resolveResilienceSettings(settings).streamRecovery;
                  // Fail-closed: the agent-goal-policy heuristic may only ADD recovery
                  // when the operator has no explicit configuration. If the operator
                  // explicitly configured stream recovery (env var or DB/settings
                  // override), that value always wins — the goal policy must never
                  // re-enable recovery the operator explicitly turned off. It also never
                  // adds resends to a provider that bills per request.
                  const operatorExplicit = isStreamRecoveryExplicitlyConfigured(settings);
                  const goalOverride =
                    !operatorExplicit &&
                    agentGoalPolicy.streamRecoveryEnabled &&
                    !getRegistryEntry(provider)?.billsPerRequest;
                  streamRecoveryEnabled = sr.enabled || goalOverride;
                  continueMidStreamEnabled =
                    sr.continueMidStream === true && !comboDispatch.yieldsToCombo;
                  throughputWatchdog = sr.throughputWatchdog;
                  if (goalOverride && !sr.enabled) {
                    log?.info?.(
                      "AGENT_GOAL",
                      `agentGoalPolicy override: stream recovery enabled for goal request requestId=${traceId} model=${modelToCall || model || requestedModel || "unknown"}`
                    );
                  }
                } catch {
                  streamRecoveryEnabled = false;
                  continueMidStreamEnabled = false;
                  throughputWatchdog =
                    resolveResilienceSettings(null).streamRecovery.throughputWatchdog;
                }
              }

              // Run the SAME upstream (same account/creds) with a given body and return
              // its 2xx stream, or null. Used by the early-retry re-open (same body), the
              // mid-stream continuation (assistant-prefilled body) and the length continuation.
              const runUpstreamStream = async (
                body: unknown,
                continuation = false,
                upstreamSignal: AbortSignal = streamController.signal
              ): Promise<ReadableStream<Uint8Array> | null> => {
                try {
                  assertManagedLeaseFence(attemptConnectionId);
                  if (ownerFence && !isCodexConnectionFenceCurrent(ownerFence)) return null;
                  const retryRaw = await executeWithUpstreamStartTimeout({
                    executor,
                    provider,
                    model: modelToCall,
                    connectionTimeoutMs: resolveConnectionTimeoutMs(
                      execCreds?.providerSpecificData
                    ),
                    requestTimeoutMs: requestUpstreamStartTimeoutMs,
                    signal: upstreamSignal,
                    log,
                    execute: (signal) =>
                      runWithCapture(providerRequestCapture, () => {
                        const accountQueue = accountDispatchQueue(Date.now());
                        if (!accountQueue) noteUpstreamDispatch();
                        return executor.execute({
                          ...(accountQueue && { accountQueue }),
                          model: modelToCall,
                          body,
                          stream: upstreamStream,
                          credentials: execCreds,
                          signal,
                          log,
                          extendedContext,
                          upstreamExtraHeaders: buildUpstreamHeadersForExecute(modelToCall),
                          clientHeaders: getExecutorClientHeaders(),
                          clientResponseFormat,
                          onCredentialsRefreshed: fencedCredentialsRefreshed,
                          skipUpstreamRetry,
                          skipSameUrl429Retry,
                          nonReplayableRequest,
                          // Same-account recovery cannot switch accounts, so a 503 here keeps
                          // the executor's wait-and-retry instead of failing the reopen.
                          accountFailoverAvailable: false,
                          contextEditing: { enabled: contextEditingEnabled },
                          correlationId,
                          apiKeyId: deps.cachePrincipalId,
                        });
                      }),
                  });
                  const retryRes = normalizeExecutorResult(retryRaw);
                  const retryOk = retryRes.response.status >= 200 && retryRes.response.status < 300;
                  if (retryOk && retryRes.response.body) {
                    if (res.upstreamHttpSelection)
                      res.upstreamHttpSelection.current = continuation
                        ? null
                        : (retryRes.upstreamHttpSelection?.current ?? null);
                    return retryRes.response.body as ReadableStream<Uint8Array>;
                  }
                  await recordFencedStreamRetryFailure({
                    response: retryRes.response,
                    fence: executionConnectionId ? ownerFence : null,
                    creds: execCreds,
                    signal: upstreamSignal,
                    assertLease: () => assertManagedLeaseFence(attemptConnectionId),
                    record: (detail) =>
                      recordResponseKeyHealth(
                        retryRes.response,
                        execCreds,
                        retryRes.transport,
                        detail
                      ),
                  }).finally(() => retryRes.response.body?.cancel().catch(() => {}));
                  return null;
                } catch {
                  return null;
                }
              };

              // Opt-in bounded continuation after a genuine finish_reason "length" (default OFF;
              // returns the stream untouched when the flag is off or the turn is not eligible).
              const guardLength = (source: ReadableStream<Uint8Array>) =>
                maybeWrapLengthContinuation({
                  stream: source,
                  targetFormat,
                  clientBody: body,
                  upstreamBody: bodyToSend,
                  signal: streamController.signal,
                  reopen: (nextBody, signal) => runUpstreamStream(nextBody, true, signal),
                  log,
                });

              let clientBody: ReadableStream<Uint8Array>;
              // Recovery sends the request again, so a reply marked as not to be repeated has none.
              const mayRecover = !isNoSameConnectionReplayResponse(res.response);
              if (mayRecover && (streamRecoveryEnabled || throughputWatchdog.enabled)) {
                // Mid-stream continuation (Fase 4.4): re-request with the partial text as an
                // assistant prefill. Gated by its own setting and only for OpenAI-compatible
                // bodies (makeContinuationBody returns null otherwise).
                const continueStream = continueMidStreamEnabled
                  ? (assistantSoFar: string) => {
                      const continuationBody = makeContinuationBody(
                        bodyToSend as Record<string, unknown>,
                        assistantSoFar
                      );
                      return continuationBody
                        ? runUpstreamStream(continuationBody, true)
                        : Promise.resolve(null);
                    }
                  : undefined;

                clientBody = createRecoverableStream(
                  guardLength(originalBody as ReadableStream<Uint8Array>),
                  async () => {
                    const reopened = await runUpstreamStream(bodyToSend);
                    return reopened ? guardLength(reopened) : null;
                  },
                  {
                    finalize: releaseAccountSemaphore,
                    onRetry: (attempt, err) =>
                      log?.warn?.(
                        "STREAM_RECOVERY",
                        formatStreamRecoveryRetryWarning(
                          attempt,
                          STREAM_RECOVERY.EARLY_RETRY_MAX,
                          err
                        )
                      ),
                    continueStream,
                    ...comboDispatch.recoveryOptions,
                    ...buildContinuationLogHooks(log, correlationId),
                    throughputWatchdog,
                    onWatchdogAbort: () =>
                      log?.warn?.(
                        "STREAM_WATCHDOG",
                        "active upstream stream stayed below the configured useful-output rate"
                      ),
                  }
                );
              } else {
                clientBody = guardAbandonedBody(guardLength(originalBody), releaseAccountSemaphore);
              }

              return {
                ...res,
                _executionCredentials: execCreds,
                response: inheritModelAvailabilityEvidence(
                  res.response,
                  inheritCodexResponseFence(
                    res.response,
                    inheritNoSameConnectionReplayResponse(
                      res.response,
                      inheritEmptyTurnPolicy(
                        res.response,
                        new Response(clientBody, {
                          status: res.response.status,
                          statusText: res.response.statusText,
                          headers: new Headers(normalizeHeaders(res.response.headers)),
                        })
                      )
                    )
                  )
                ),
              };
            }

            resultKeyHealthDispatch = keyHealthDispatch;
            return {
              ...res,
              _executionCredentials: execCreds,
              _accountSemaphoreRelease: releaseAccountSemaphore,
            };
          } catch (error) {
            releaseAccountSemaphore();
            throw error;
          }
        }
      })();

      if (stream) {
        return rawResult;
      }

      // Non-stream: release semaphore immediately after reading full response body.
      const status = rawResult.response.status;

      releaseRawResultAccountSemaphore =
        typeof rawResult._accountSemaphoreRelease === "function"
          ? rawResult._accountSemaphoreRelease
          : () => {};

      const statusText = rawResult.response.statusText;
      const headersObj = normalizeHeaders(rawResult.response.headers);
      const responseHeaders = new Headers(headersObj);
      stripStaleForwardingHeaders(responseHeaders);
      stripNextMiddlewareControlHeaders(responseHeaders);
      // The upstream headers (turn-state included) are about to be committed
      // to the client — record which connection minted the blob so a later
      // cross-account echo can be stripped (Codex failover guard).
      if (provider === "codex" && readCodexTurnStateHeader(responseHeaders)) {
        noteCodexTurnStateProvenance(
          getCodexClientSessionId(clientRawRequest?.headers),
          rawResult._executionCredentials?.connectionId ?? credentials?.connectionId
        );
      }
      const contentType = (responseHeaders.get("content-type") || "").toLowerCase();
      let payload: string;
      try {
        payload = await readNonStreamingResponseBody(
          firstOutput
            ? observeUpstreamFirstOutput(rawResult.response, firstOutput)
            : rawResult.response,
          contentType,
          upstreamStream
        );
      } catch (error) {
        if (rejection) rejection.selection = rawResult.upstreamHttpSelection ?? null;
        // A response already arrived: after a 2xx, 408 or 504 a body read failure (cut reply,
        // body timeout, over-cap) is final, not a drop before any response (#23766).
        markErrorAfterUpstreamResponse(error, status);
        throw error;
      }
      // Use the exact execution credential selected for this request. Model capability
      // failures stay in routing telemetry; authoritative success only recovers this key.
      if (
        rawResult._executionCredentials?.connectionId &&
        (rawResult._executionCredentials.apiKey || rawResult._executionCredentials.accessToken) &&
        !(await shouldIsolateProbeFailures())
      ) {
        recordResponseKeyHealth(
          rawResult.response,
          rawResult._executionCredentials,
          rawResult.transport,
          status >= 400 ? payload : "",
          resultKeyHealthDispatch,
          rawResult.selectedApiKeySlot
        );
      }
      releaseRawResultAccountSemaphore();
      releaseRawResultAccountSemaphore = () => {};

      return {
        ...rawResult,
        response: inheritModelAvailabilityEvidence(
          rawResult.response,
          inheritCodexResponseFence(
            rawResult.response,
            inheritApiKeyFailureFence(
              rawResult.response,
              inheritNoSameConnectionReplayResponse(
                rawResult.response,
                inheritEmptyTurnPolicy(
                  rawResult.response,
                  new Response(payload, { status, statusText, headers: responseHeaders })
                )
              )
            )
          )
        ),
        _dedupSnapshot: {
          status,
          statusText,
          headers: (() => {
            const arr: [string, string][] = [];
            responseHeaders.forEach((v, k) => arr.push([k, v]));
            return arr;
          })(),
          payload,
        },
      };
    } catch (error) {
      releaseRawResultAccountSemaphore();
      throw error;
    }
  };

  if (allowDedup && dedupEnabled && dedupHash) {
    // The shared call is tied to the FIRST caller's client signal. When that client leaves, the
    // shared promise rejects with its abort. A joiner whose own client is still connected must
    // not inherit it: it runs its own call once, outside the dedup map.
    let dedupResult;
    // Every caller that shares this execution has its own combo timer; each one hears the
    // shared first output (nonStreamFirstOutput.ts SharedFirstOutput).
    const sharedFirstOutput = joinSharedFirstOutput(dedupHash, onUpstreamFirstOutput);
    try {
      dedupResult = await deduplicate(dedupHash, () =>
        execute(sharedFirstOutput.notify).finally(sharedFirstOutput.release)
      );
    } catch (error) {
      if (streamController.signal.aborted || !isLocalStreamLifecycleError(error)) throw error;
      return execute();
    } finally {
      sharedFirstOutput.release();
    }
    if (dedupResult.wasDeduplicated) {
      log?.debug?.("DEDUP", `Joined in-flight request hash=${dedupHash}`);
    }
    const result = materializeDeduplicatedExecutionResult(dedupResult.result);
    inheritApiKeyFailureFence(dedupResult.result.response, result.response);
    inheritNoSameConnectionReplayResponse(dedupResult.result.response, result.response);
    if (dedupResult.wasDeduplicated) return { ...result, upstreamHttpSelection: null };
    inheritModelAvailabilityEvidence(dedupResult.result.response, result.response);
    return result;
  }

  return execute();
}
