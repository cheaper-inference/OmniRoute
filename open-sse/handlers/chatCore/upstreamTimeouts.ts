import type { HttpAttemptSelection } from "../../utils/providerHttpAttempts.ts";
import {
  DEFAULT_STREAM_ACTIVE_TIMEOUT_MS,
  EXECUTOR_CONTRACT_VIOLATION_CODE,
  ANTIGRAVITY_PRE_RESPONSE_TIMEOUT_CODE,
  REQUEST_SCOPED_UPSTREAM_TIMEOUT_CODE,
  FETCH_TIMEOUT_MS,
  HTTP_STATUS,
  MAX_REGISTERED_MODEL_TIMEOUT_MARGIN_MS,
  MAX_TIMER_TIMEOUT_MS,
} from "../../config/constants.ts";
import { getModelTimeoutMs } from "../../config/providerModels.ts";
import { getRegistryEntry } from "../../config/providerRegistry.ts";
import {
  getLoggedInputTokens,
  getLoggedOutputTokens,
  getReasoningTokens,
} from "@/lib/usage/tokenAccounting";
import { MAX_PROVIDER_SPECIFIC_TIMEOUT_MS } from "@/shared/validation/providerSpecificData";

export function createBodyTimeoutError(timeoutMs: number): Error {
  const err = new Error(`Response body read timeout after ${timeoutMs}ms`);
  err.name = "BodyTimeoutError";
  return err;
}

export function readStreamChunkWithTimeout(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  timeoutMs: number
): Promise<{ done: boolean; value?: Uint8Array }> {
  if (timeoutMs <= 0) return reader.read();

  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(createBodyTimeoutError(timeoutMs)), timeoutMs);
    reader.read().then(
      (value) => {
        clearTimeout(timeout);
        resolve(value);
      },
      (error) => {
        clearTimeout(timeout);
        reject(error);
      }
    );
  });
}

export function createUpstreamStartTimeoutError(
  timeoutMs: number,
  provider: string,
  model: string
): Error {
  const err = new Error(
    `Upstream request did not return response headers after ${timeoutMs}ms (${provider}/${model})`
  );
  err.name = "TimeoutError";
  // The outer response-start watchdog and Antigravity executor readiness
  // watchdog describe the same confirmed pre-response failure. Preserve its
  // private marker so the non-streaming leg can route away from this account.
  if (provider === "antigravity" || provider === "agy") {
    (err as Error & { code?: string }).code = ANTIGRAVITY_PRE_RESPONSE_TIMEOUT_CODE;
  }
  return err;
}

export function createAbortError(signal: AbortSignal): Error {
  const reason = signal.reason;
  if (reason instanceof Error) return reason;
  const err = new Error(typeof reason === "string" ? reason : "The operation was aborted");
  err.name = "AbortError";
  return err;
}

/** Billable token total — mirrors the columns persisted by saveRequestUsage so the
 *  live token-limit counter stays consistent with usage_history seed-on-miss. */
export function computeBillableTokens(usage: unknown): number {
  // Cache read/creation tokens are a BREAKDOWN already contained inside
  // getLoggedInputTokens (prompt_tokens / input_tokens). Adding them here would
  // double-count. Reasoning tokens are a SUBSET of completion tokens for every shape the
  // usage extractors fold (usageExtractor.ts, usageTracking.ts), so they are not added again.
  // A reasoning count above completion can only be a provider that reports separate buckets;
  // then both are billed - the same rule costCalculator.ts applies (#15496).
  // Keep in sync with seedWindowUsageFromHistory (services/tokenLimitCounter.ts).
  const output = getLoggedOutputTokens(usage);
  const reasoning = getReasoningTokens(usage);
  return getLoggedInputTokens(usage) + (reasoning > output ? output + reasoning : output);
}

/** Resolves the model-level `timeoutMs` registry override, when both
 *  `provider` and `model` are known and the model registers one (#6354). */
function resolveModelTimeoutOverride(provider?: string, model?: string): number | undefined {
  if (!provider || !model) return undefined;
  const override = getModelTimeoutMs(provider, model);
  if (typeof override !== "number" || !Number.isFinite(override)) return undefined;
  return Math.max(0, Math.floor(override));
}

function resolveProviderTimeoutMs(executor: unknown): number {
  const getTimeoutMs = (executor as { getTimeoutMs?: () => unknown } | null)?.getTimeoutMs;
  if (typeof getTimeoutMs !== "function") return FETCH_TIMEOUT_MS;

  try {
    const timeoutMs = getTimeoutMs.call(executor);
    if (typeof timeoutMs !== "number" || !Number.isFinite(timeoutMs)) return FETCH_TIMEOUT_MS;
    return Math.max(0, Math.floor(timeoutMs));
  } catch {
    return FETCH_TIMEOUT_MS;
  }
}

/** Per-connection operator timeout tier: reads
 *  `providerSpecificData.timeoutMs`, bounded to 1..86_400_000 ms.
 *  Returns undefined when absent or invalid so the chain falls through. */
export function resolveConnectionTimeoutMs(psd: unknown): number | undefined {
  const timeoutMs = (psd as Record<string, unknown> | null | undefined)?.timeoutMs;
  if (typeof timeoutMs !== "number" || !Number.isFinite(timeoutMs)) return undefined;
  const floored = Math.floor(timeoutMs);
  if (floored < 1 || floored > MAX_PROVIDER_SPECIFIC_TIMEOUT_MS) return undefined;
  return floored;
}

function boundedTimeoutMs(value: unknown): number | undefined {
  if (typeof value !== "number" || !Number.isInteger(value)) return undefined;
  if (value < 1 || value > MAX_PROVIDER_SPECIFIC_TIMEOUT_MS) return undefined;
  return value;
}

/** Per-connection first-event (readiness) window: reads
 *  `providerSpecificData.streamReadinessTimeoutMs`, either one integer for every
 *  model on the connection or a map keyed by `provider/model`, `model` or `*`
 *  (checked in that order). Undefined when absent, unmatched or out of range, so
 *  the adaptive policy keeps its STREAM_READINESS_TIMEOUT_MS base. */
export function resolveConnectionStreamReadinessTimeoutMs(
  psd: unknown,
  provider?: string | null,
  model?: string | null
): number | undefined {
  const value = (psd as Record<string, unknown> | null | undefined)?.streamReadinessTimeoutMs;
  if (typeof value === "number") return boundedTimeoutMs(value);
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const byModel = value as Record<string, unknown>;
  const keys = [provider && model ? `${provider}/${model}` : null, model || null, "*"];
  for (const key of keys) {
    if (key && Object.hasOwn(byModel, key)) return boundedTimeoutMs(byModel[key]);
  }
  return undefined;
}

/**
 * Resolves the upstream header-response timeout in precedence order:
 * connection-level override (`providerSpecificData.timeoutMs`) →
 * model-level override (registry `RegistryModel.timeoutMs`) → provider-level
 * override (`executor.getTimeoutMs()`) → global `FETCH_TIMEOUT_MS` default.
 * `provider`/`model` are optional so existing single-argument call sites
 * keep resolving to the provider/global chain unchanged (#6354).
 */
export function getExecutorTimeoutMs(
  executor: unknown,
  provider?: string,
  model?: string,
  connectionTimeoutMs?: number
): number {
  if (
    typeof connectionTimeoutMs === "number" &&
    Number.isFinite(connectionTimeoutMs) &&
    connectionTimeoutMs > 0
  ) {
    // Defensive backstop for direct callers: resolveConnectionTimeoutMs is the
    // gate (it rejects out-of-range values so the chain falls through); this
    // clamp only caps values a future caller could pass unvetted.
    return Math.min(Math.max(0, Math.floor(connectionTimeoutMs)), MAX_PROVIDER_SPECIFIC_TIMEOUT_MS);
  }
  const modelOverride = resolveModelTimeoutOverride(provider, model);
  if (modelOverride !== undefined) return modelOverride;
  return resolveProviderTimeoutMs(executor);
}

/**
 * The budget a target itself declared, in getExecutorTimeoutMs's order: connection
 * `providerSpecificData.timeoutMs` → registry per-model `timeoutMs` → registry
 * provider-level `timeoutMs` (e.g. GLM's 50 min). Unlike getExecutorTimeoutMs it
 * never falls back to FETCH_TIMEOUT_MS: a global default is not a promise about
 * how long an answer may take. Undefined when nothing is declared.
 */
export function resolveDeclaredTargetTimeoutMs(
  provider: string | null | undefined,
  model: string | null | undefined,
  connectionTimeoutMs?: number
): number | undefined {
  if (connectionTimeoutMs !== undefined && connectionTimeoutMs > 0) return connectionTimeoutMs;
  const modelOverride = resolveModelTimeoutOverride(provider ?? undefined, model ?? undefined);
  if (modelOverride !== undefined && modelOverride > 0) return modelOverride;
  const providerTimeoutMs = provider ? getRegistryEntry(provider)?.timeoutMs : undefined;
  if (typeof providerTimeoutMs !== "number" || !Number.isFinite(providerTimeoutMs))
    return undefined;
  return providerTimeoutMs > 0 ? Math.floor(providerTimeoutMs) : undefined;
}

/**
 * Total-lifetime cap for one stream (#12913). `operatorMs` is the operator's own
 * STREAM_ACTIVE_TIMEOUT_MS (undefined when unset):
 * - unset: the default cap, raised for a target that declares a longer budget to
 *   that budget plus MAX_REGISTERED_MODEL_TIMEOUT_MARGIN_MS (never lowered);
 * - positive: a hard cap for every target; a declared budget cannot raise it;
 * - 0: the watchdog is off.
 * Clamped to the timer range, since a larger setTimeout delay wraps and fires at once.
 */
export function resolveStreamActiveTimeoutMs(
  operatorMs: number | undefined,
  declaredTimeoutMs: number | undefined
): number {
  if (operatorMs !== undefined) {
    if (!Number.isFinite(operatorMs) || operatorMs <= 0) return 0;
    return Math.min(Math.floor(operatorMs), MAX_TIMER_TIMEOUT_MS);
  }
  const declaredCapMs =
    typeof declaredTimeoutMs === "number" &&
    Number.isFinite(declaredTimeoutMs) &&
    declaredTimeoutMs > 0
      ? Math.floor(declaredTimeoutMs) + MAX_REGISTERED_MODEL_TIMEOUT_MARGIN_MS
      : 0;
  return Math.min(Math.max(DEFAULT_STREAM_ACTIVE_TIMEOUT_MS, declaredCapMs), MAX_TIMER_TIMEOUT_MS);
}

/**
 * The active cap for the stream a connection is about to serve: the declared
 * budget comes from the connection's `providerSpecificData.timeoutMs`, then the
 * model, then the provider (resolveDeclaredTargetTimeoutMs).
 */
export function resolveTargetStreamActiveTimeoutMs(
  operatorMs: number | undefined,
  provider: string | null | undefined,
  model: string | null | undefined,
  credentials: { providerSpecificData?: unknown } | null | undefined
): number {
  return resolveStreamActiveTimeoutMs(
    operatorMs,
    resolveDeclaredTargetTimeoutMs(
      provider,
      model,
      resolveConnectionTimeoutMs(credentials?.providerSpecificData)
    )
  );
}

/**
 * Cross-realm Response detection (#10360).
 *
 * `instanceof Response` is a NOMINAL check against `globalThis.Response`, and
 * OmniRoute's default egress does not use the global one: `proxyFetch.ts`
 * dispatches through the npm `undici` package's `fetch`, whose `Response` is a
 * different class from the Node built-in. A bare `instanceof` therefore
 * rejected virtually every real upstream response as a "contract violation".
 *
 * Accept the built-in fast path first, then fall back to a structural probe:
 * the `Symbol.toStringTag` brand plus the members the pipeline actually reads
 * (`status`/`ok`/`headers.get`/`text`/`clone`). A plain `{ status, ok }` bag
 * still fails, so the guard keeps its value.
 */
export function isResponseLike(value: unknown): value is Response {
  if (value instanceof Response) return true;
  if (!value || typeof value !== "object") return false;
  const candidate = value as {
    status?: unknown;
    ok?: unknown;
    headers?: { get?: unknown } | null;
    text?: unknown;
    clone?: unknown;
  };
  return (
    Object.prototype.toString.call(value) === "[object Response]" &&
    typeof candidate.status === "number" &&
    typeof candidate.ok === "boolean" &&
    !!candidate.headers &&
    typeof candidate.headers.get === "function" &&
    typeof candidate.text === "function" &&
    typeof candidate.clone === "function"
  );
}

/**
 * Builds the terminal error thrown on a genuine contract violation (#10360).
 *
 * Carries `status = 500` and `code = EXECUTOR_CONTRACT_VIOLATION_CODE` so the
 * failure is classified as an INTERNAL, non-retryable defect instead of falling
 * through chatCore's `BAD_GATEWAY` default. A 502 made every layer treat our own
 * bug as a flaky provider: the connection was cooled down as "rate limited", the
 * provider breaker counted it, and the batch runner (which retries 429/502/504)
 * span for its full 24h window on an error that can never resolve itself.
 */
export function createExecutorContractError(): Error & { status: number; code: string } {
  const err = new TypeError("Executor result must contain a Response") as TypeError & {
    status: number;
    code: string;
  };
  err.name = "ExecutorContractError";
  err.status = HTTP_STATUS.SERVER_ERROR;
  err.code = EXECUTOR_CONTRACT_VIOLATION_CODE;
  return err;
}

export function normalizeExecutorResult(result: unknown): {
  response: Response;
  url: string;
  headers: Record<string, string>;
  transformedBody: unknown;
  transport?: string;
  selectedApiKeySlot?: string;
  /** Wire model id the executor actually sent upstream (undefined if unknown). */
  model?: unknown;
  upstreamDiagnostic?: Record<string, unknown>;
  upstreamHttpSelection?: HttpAttemptSelection | null;
} {
  if (isResponseLike(result)) {
    return { response: result, url: "", headers: {}, transformedBody: null };
  }
  if (
    !result ||
    typeof result !== "object" ||
    !("response" in result) ||
    !isResponseLike(result.response)
  ) {
    throw createExecutorContractError();
  }
  const normalized = result as {
    response: Response;
    url?: string;
    headers?: Record<string, string>;
    transformedBody?: unknown;
    transport?: string;
    selectedApiKeySlot?: unknown;
    model?: unknown;
    upstreamDiagnostic?: Record<string, unknown>;
    upstreamHttpSelection?: HttpAttemptSelection | null;
  };
  return {
    response: normalized.response,
    url: normalized.url || "",
    headers: normalized.headers || {},
    transformedBody: normalized.transformedBody ?? null,
    transport: normalized.transport,
    selectedApiKeySlot:
      typeof normalized.selectedApiKeySlot === "string" ? normalized.selectedApiKeySlot : undefined,
    model: normalized.model,
    // Internal-only failure classification (#3229). Travels with the response it
    // describes so a later retry/recovery/fallback that replaces the response also
    // replaces (or clears) the diagnostic instead of mislabelling the new one.
    upstreamDiagnostic: normalized.upstreamDiagnostic,
    upstreamHttpSelection: normalized.upstreamHttpSelection ?? null,
  };
}

/**
 * True when a settled executor result still carries a response body that is
 * going to stream on the combined signal (a bare Response or the executor's
 * `{ response }` wrapper). Only such a result needs the client-abort link to
 * outlive the start-timeout race (#14342); anything else must release it (#12406).
 */
function settledResultHasLiveBody(result: unknown): boolean {
  let response: unknown = null;
  if (isResponseLike(result)) {
    response = result;
  } else if (result && typeof result === "object" && "response" in result) {
    response = (result as { response?: unknown }).response;
  }
  if (!isResponseLike(response)) return false;
  const { body, bodyUsed } = response as { body?: unknown; bodyUsed?: unknown };
  return body != null && bodyUsed !== true;
}

/**
 * A trusted caller may only shorten the provider's configured header deadline.
 * Keep the provenance separate so a local 504 does not cool shared accounts.
 */
function resolveEffectiveResponseStartBudget(
  executor: unknown,
  provider: string,
  model: string,
  connectionTimeoutMs?: number,
  requestTimeoutMs?: number
): { timeoutMs: number; requestScoped: boolean } {
  const configuredMs = getExecutorTimeoutMs(executor, provider, model, connectionTimeoutMs);
  const validCap =
    typeof requestTimeoutMs === "number" &&
    Number.isFinite(requestTimeoutMs) &&
    requestTimeoutMs > 0;
  if (!validCap) return { timeoutMs: configuredMs, requestScoped: false };
  const capMs = Math.max(1, Math.floor(requestTimeoutMs!));
  return {
    timeoutMs: configuredMs > 0 ? Math.min(configuredMs, capMs) : capMs,
    requestScoped: configuredMs <= 0 || capMs < configuredMs,
  };
}

function createResponseStartDeadlineError(
  timeoutMs: number,
  provider: string,
  model: string,
  requestScoped: boolean
): Error {
  const error = createUpstreamStartTimeoutError(timeoutMs, provider, model);
  if (requestScoped) {
    (error as Error & { code?: string }).code = REQUEST_SCOPED_UPSTREAM_TIMEOUT_CODE;
  }
  return error;
}

export async function executeWithUpstreamStartTimeout<T>({
  executor,
  provider,
  model,
  connectionTimeoutMs,
  requestTimeoutMs,
  signal,
  log,
  execute,
}: {
  executor: unknown;
  provider: string;
  model: string;
  connectionTimeoutMs?: number;
  requestTimeoutMs?: number;
  signal: AbortSignal;
  log?: { warn?: (tag: string, message: string) => void } | null;
  execute: (signal: AbortSignal) => Promise<T>;
}): Promise<T> {
  const budget = resolveEffectiveResponseStartBudget(
    executor,
    provider,
    model,
    connectionTimeoutMs,
    requestTimeoutMs
  );
  const { requestScoped } = budget;
  // A delay above 2^31-1 ms makes setTimeout fire after ~1 ms, so clamp it.
  const timeoutMs = Math.min(budget.timeoutMs, MAX_TIMER_TIMEOUT_MS);
  if (timeoutMs <= 0) return execute(signal);
  if (signal.aborted) throw createAbortError(signal);

  const timeoutController = new AbortController();
  const combinedController = new AbortController();
  const timeoutError = createResponseStartDeadlineError(timeoutMs, provider, model, requestScoped);

  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  let abortListener: (() => void) | null = null;
  let timeoutAbortListener: (() => void) | null = null;

  const abortCombined = (source: AbortSignal) => {
    if (combinedController.signal.aborted) return;
    const reason = source.reason instanceof Error ? source.reason : createAbortError(source);
    combinedController.abort(reason);
  };

  abortListener = () => abortCombined(signal);
  timeoutAbortListener = () => abortCombined(timeoutController.signal);
  signal.addEventListener("abort", abortListener, { once: true });
  timeoutController.signal.addEventListener("abort", timeoutAbortListener, { once: true });

  const timeoutPromise = new Promise<never>((_, reject) => {
    timeoutId = setTimeout(() => {
      log?.warn?.("TIMEOUT", timeoutError.message);
      timeoutController.abort(timeoutError);
      reject(timeoutError);
    }, timeoutMs);
  });

  let abortPromiseListener: (() => void) | null = null;
  const abortPromise = new Promise<never>((_, reject) => {
    abortPromiseListener = () => reject(createAbortError(signal));
    signal.addEventListener("abort", abortPromiseListener, { once: true });
  });
  // Promise.race only subscribes to timeoutPromise/abortPromise once the array
  // literal below has been evaluated. If execute() throws synchronously the race
  // never runs, both promises are orphaned, and a later abort of the long-lived
  // client signal surfaces as an unhandledRejection. That was the 2026-08-31
  // production exit: a hedge sibling won after a client disconnect, the leaked
  // listener below rebuilt the string reason as an AbortError, and nothing was
  // awaiting the promise it rejected. Marking them handled keeps the race
  // semantics (it still observes the rejections) while closing that path.
  abortPromise.catch(() => {});
  timeoutPromise.catch(() => {});

  let keepClientAbortLink = false;
  try {
    const result = await Promise.race([
      execute(combinedController.signal),
      timeoutPromise,
      abortPromise,
    ]);
    keepClientAbortLink = settledResultHasLiveBody(result);
    return result;
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
    // The timeout only bounds time-to-headers, but the client-abort link must
    // outlive it: once execute() resolves, the response body is still streaming
    // on combinedController.signal, and a later client disconnect has to reach
    // the upstream fetch or the provider keeps generating for nobody (#14342).
    // Keep the link ONLY when the settled result carries such a live body; drop it
    // when the attempt failed or resolved without a streaming body, so nothing
    // stays registered on the client signal for a finished race (#12406).
    // The listener is `once` and the client signal is per-request, so keeping it
    // for a live body is bounded.
    if (abortListener && !keepClientAbortLink) {
      signal.removeEventListener("abort", abortListener);
    }
    // Never removed before this fix: one listener leaked onto the client signal
    // per call (chatCore.ts invokes this once per executor attempt, plus retries).
    if (abortPromiseListener) signal.removeEventListener("abort", abortPromiseListener);
    if (timeoutAbortListener) {
      timeoutController.signal.removeEventListener("abort", timeoutAbortListener);
    }
  }
}
