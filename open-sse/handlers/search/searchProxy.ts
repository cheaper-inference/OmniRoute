/**
 * Per-attempt proxy binding for web search provider calls.
 *
 * Extracted from ../search.ts (tryProvider) to keep the provider-dispatch
 * chokepoint under the frozen file-size cap. Resolves the proxy for a given
 * connection/apiKey/provider triple, wraps a fetch in that proxy context,
 * and emits a sanitized proxy event for observability (never includes
 * query, API key, or proxy credentials).
 */

import { saveCallLog } from "@/lib/usageDb";
import { sanitizeErrorMessage } from "../../utils/error.ts";
import { readResponseTextWithinCap } from "../../utils/responseBodyCap.ts";
import { formatSearchProviderFailure } from "./providerFailure.ts";
import { envelopeErrorStatus, SearchEnvelopeError } from "./envelopeError.ts";
import { noteKeylessRefusal, remainingWaitMs } from "./keylessBackoff.ts";
import { requestedResults } from "./organicResults.ts";
import { validSearchResultUrl } from "./resultFilters.ts";
import { fetchWithCheckedRedirects, isRegistryEndpoint } from "./redirectGuard.ts";
import type { SearchUrlGuard } from "./baseUrl.ts";
import { HTTP_STATUS } from "../../config/constants.ts";
import { lockBorrowedSearchKey } from "./borrowedKeyLock.ts";
import { isSubscriptionQuotaForStatus } from "../../services/quotaTextCooldowns.ts";
import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import type { SearchResult } from "../search.ts";
import {
  computeSearchCostUsd,
  isReportedCostTrusted,
  recordReportedErrorCost,
  resolveSearchUsage,
  type SearchUsage,
} from "./reportedCost.ts";

export function saveSearchCallLog(entry: Record<string, unknown>): Promise<void> {
  return saveCallLog(entry);
}

/** A search page is small (SearXNG about 1 MiB); a larger body is a fault or an attack. */
const SEARCH_MAX_BODY_BYTES = 4 * 1024 * 1024;

export const SEARCH_COOLDOWN_STATUSES = new Set([
  HTTP_STATUS.PAYMENT_REQUIRED,
  HTTP_STATUS.REQUEST_TIMEOUT,
  HTTP_STATUS.RATE_LIMITED,
  HTTP_STATUS.PLAN_LIMIT_EXCEEDED,
  HTTP_STATUS.SERVER_ERROR,
  HTTP_STATUS.BAD_GATEWAY,
  HTTP_STATUS.SERVICE_UNAVAILABLE,
  HTTP_STATUS.GATEWAY_TIMEOUT,
]);

// Search-only credit-exhaustion wording (e.g. Exa answers 400 "Insufficient credits").
// Kept out of the shared isSubscriptionQuotaText() so LLM chat fallback is unaffected.
const SEARCH_CREDIT_EXHAUSTION_PHRASES = ["insufficient credits", "out of credits"];

export function shouldCoolDownSearchConnection(status: number, errorText: string): boolean {
  if (SEARCH_COOLDOWN_STATUSES.has(status)) return true;
  const lower = errorText.toLowerCase();
  if (SEARCH_CREDIT_EXHAUSTION_PHRASES.some((phrase) => lower.includes(phrase))) return true;
  // A 400 can quote the caller's query back: plan/usage-limit wording counts on 400
  // only with a structured quota code (same status contract as LLM fallback).
  return isSubscriptionQuotaForStatus(status, null, errorText);
}

/** Post-dispatch state cleanup shared by JSON and SSE search providers. */
export async function clearSearchConnectionError(connectionId?: string): Promise<void> {
  if (!connectionId) return;
  try {
    const current = await readConnection(connectionId);
    if (current) {
      const { clearAccountError } = await import("@/sse/services/auth.ts");
      await clearAccountError(connectionId, current as never);
    }
  } catch {
    /* non-critical - clearing stale error state must not break the search response */
  }
}

/** Resolved proxy binding for a single provider attempt. */
export interface ResolvedSearchProxy {
  proxy: unknown;
  proxyLevel: string;
}

/**
 * Resolve the proxy for the selected connection. Uses the existing
 * resolveProxyForConnection(connectionId, apiKeyId, providerId) precedence
 * chain so per-key, account, provider, combo, and global proxy rules apply
 * consistently with other data-plane routes.
 *
 * Never throws — proxy resolution failure must not block the search.
 */
export async function resolveSearchProxy(
  connectionId: string | undefined,
  apiKeyId: string | undefined,
  providerId: string
): Promise<ResolvedSearchProxy> {
  if (!connectionId) {
    return { proxy: null, proxyLevel: "direct" };
  }
  try {
    const { resolveProxyForConnection } = await import("@/lib/db/settings");
    const proxyInfo = await resolveProxyForConnection(connectionId, apiKeyId, providerId);
    return { proxy: proxyInfo.proxy, proxyLevel: proxyInfo.level || "direct" };
  } catch {
    return { proxy: null, proxyLevel: "direct" };
  }
}

/**
 * Run a fetch, routed through the resolved proxy context when one is set.
 * Wraps the patched globalThis.fetch so the upstream call egresses via the
 * configured proxy instead of directly.
 */
export async function fetchWithSearchProxy(
  proxy: unknown,
  doFetch: () => Promise<Response>
): Promise<Response> {
  if (!proxy) return doFetch();
  const { runWithProxyContext } = await import("../../utils/proxyFetch.ts");
  return runWithProxyContext(proxy, doFetch);
}

/**
 * Emit a sanitized proxy event for a search provider attempt.
 * Never includes query, API key, proxy username, or proxy password.
 *
 * `upstreamStatus` carries the HTTP status the provider actually returned for
 * this attempt (null when no response arrived). The other proxy-log writers
 * correctly keep null: the history websocket writer derives its status
 * post-hoc (fallbacks instead of a received response), and the provider-test
 * writer sometimes synthesizes its status code (network failure, refresh
 * failure) — copying either number would fabricate a status.
 */
export async function emitSearchProxyEvent(
  provider: string,
  connectionId: string | undefined,
  proxy: unknown,
  proxyLevel: string,
  targetUrl: string,
  startTime: number,
  status: string,
  upstreamStatus: number | null = null
): Promise<void> {
  try {
    const { logProxyEvent } = await import("@/lib/proxyLogger");
    let targetOrigin = "";
    let targetPath = "";
    try {
      const u = new URL(targetUrl);
      targetOrigin = u.origin;
      targetPath = u.pathname;
    } catch {
      targetOrigin = targetUrl.slice(0, 80);
    }
    const proxyRecord =
      proxy && typeof proxy === "object" ? (proxy as Record<string, unknown>) : null;
    const proxyInfo = proxyRecord
      ? {
          type: String(proxyRecord.type || "http"),
          host: String(proxyRecord.host || ""),
          port: Number(proxyRecord.port || 0),
        }
      : null;
    logProxyEvent({
      status,
      upstreamStatus,
      proxy: proxyInfo,
      level: proxyLevel,
      levelId: connectionId || null,
      provider: provider || null,
      targetUrl: `${targetOrigin}${targetPath}`,
      latencyMs: Date.now() - startTime,
      connectionId: connectionId || null,
      account: connectionId ? connectionId.slice(0, 8) : null,
    });
  } catch {
    // Non-critical — proxy logging must not block search response
  }
}

/** Loose result shape mirroring SearchHandlerResult in ../search.ts. */
export interface ProviderFetchResult {
  success: boolean;
  status?: number;
  error?: string;
  data?: {
    provider: string;
    query: string;
    results: SearchResult[];
    answer: null;
    usage: SearchUsage;
    metrics: {
      response_time_ms: number;
      upstream_latency_ms: number;
      total_results_available: number | null;
    };
    errors: [];
  };
}

/** Minimal logger shape used by the search handlers (pino-compatible). */
export interface SearchLog {
  info: (tag: string, message: string) => void;
  error: (tag: string, message: string) => void;
  warn?: (tag: string, message: string) => void;
}

export interface NormalizedSearchResponse {
  results: SearchResult[];
  totalResults: number | null;
  /** Results the provider charges for, when `results` leaves some of them out. */
  billedResults?: number;
  /** Cost field of the provider's own answer, unchecked. See resolveSearchUsage(). */
  reportedCostUsd?: unknown;
}

export interface ExecuteProviderFetchParams {
  config: SearchProviderConfig;
  url: string;
  init: RequestInit;
  /** `public-only` when the base URL came from the caller (searchBaseUrlGuard). */
  guard?: SearchUrlGuard;
  controller: AbortController;
  timer: ReturnType<typeof setTimeout>;
  query: string;
  searchType: string;
  maxResults: number;
  offset?: number;
  startTime: number;
  connectionId?: string;
  proxy: unknown;
  proxyLevel: string;
  log?: SearchLog;
  /**
   * Operator connection data + API key for provider-reported cost (see
   * ./reportedCost.ts). Absent or not opted in: usage is `costPerQuery`.
   */
  costContext?: { apiKeyId?: string; providerSpecificData?: Record<string, unknown> };
  normalize: (
    providerId: string,
    data: unknown,
    query: string,
    searchType: string
  ) => NormalizedSearchResponse;
}

/** The connection-row read in this file (post-dispatch state, never credential selection). */
async function readConnection(connectionId: string) {
  const { getProviderConnectionById } = await import("@/lib/db/providers");
  return getProviderConnectionById(connectionId);
}

/** Cools the connection down after a refusal that says it cannot serve the next search. */
async function coolDownSearchConnection(
  providerId: string,
  connectionId: string | undefined,
  status: number,
  errorText: string
): Promise<void> {
  if (!connectionId || !shouldCoolDownSearchConnection(status, errorText)) return;
  try {
    // A search provider can borrow a chat key (SEARCH_CREDENTIAL_FALLBACKS). A search
    // failure says nothing about that key's chat health, so only the provider's own
    // connections get the connection-wide cooldown.
    const owner = await readConnection(connectionId);
    if (owner?.provider === providerId) {
      const { markAccountUnavailable } = await import("@/sse/services/auth.ts");
      await markAccountUnavailable(connectionId, status, errorText, providerId, null);
    } else {
      // Search-scoped lock: the chat model lock map, a model only search asks for.
      lockBorrowedSearchKey(providerId, owner?.provider, connectionId, status);
    }
  } catch {
    /* non-critical - background cooldown mark must not break search response */
  }
}

const KEYLESS_WAIT_STATUSES: ReadonlySet<number> = new Set([
  HTTP_STATUS.RATE_LIMITED,
  HTTP_STATUS.SERVICE_UNAVAILABLE,
]);

/** A request that carries a key neither starts nor obeys the provider's keyless wait. */
function usesKeylessWait({ config, init }: ExecuteProviderFetchParams): boolean {
  return config.honorRetryAfter === true && !new Headers(init.headers).has("authorization");
}

/** Runs one provider call, unless the provider asked to be left alone for a while. */
export async function executeProviderFetch(
  params: ExecuteProviderFetchParams
): Promise<ProviderFetchResult> {
  const { config, timer } = params;
  const waitMs = usesKeylessWait(params) ? remainingWaitMs(config.id) : 0;
  if (waitMs <= 0) return callProvider(params);
  clearTimeout(timer);
  return {
    success: false,
    status: HTTP_STATUS.RATE_LIMITED,
    error: `Search provider ${config.id} is rate limited; retry in ${Math.ceil(waitMs / 1000)} s`,
  };
}

/**
 * Perform the upstream search HTTP call (through the resolved proxy, if any),
 * then handle the success/error/exception branches: call-log persistence,
 * sanitized proxy-event emission, and SearchHandlerResult construction.
 * This is the single chokepoint tryProvider() delegates to after building
 * the request and resolving the proxy — keeps search.ts to wiring only.
 */
async function callProvider(p: ExecuteProviderFetchParams): Promise<ProviderFetchResult> {
  const { config, url, init, controller, timer, query, searchType, maxResults, startTime } = p;
  const { connectionId, proxy, proxyLevel, log, normalize, costContext } = p;
  const costTrusted = isReportedCostTrusted(config, costContext?.providerSpecificData, url);
  const emitEvent = (status: string, upstreamStatus: number | null = null) =>
    emitSearchProxyEvent(
      config.id,
      connectionId,
      proxy,
      proxyLevel,
      url,
      startTime,
      status,
      upstreamStatus
    );
  const logCall = (fields: Record<string, unknown>) =>
    saveCallLog({
      method: config.method,
      path: "/v1/search",
      model: config.id,
      provider: config.id,
      connectionId: connectionId || null,
      requestType: "search",
      requestBody: { query: query.slice(0, 200), search_type: searchType, max_results: maxResults },
      ...fields,
    }).catch(() => {
      /* non-critical — logging must not block search response */
    });

  try {
    const response = await fetchWithSearchProxy(proxy, () =>
      fetchWithCheckedRedirects(
        url,
        { ...init, signal: controller.signal },
        config.id,
        // The fixed registry origin keeps the pooled dispatcher on the first hop.
        !isRegistryEndpoint(url, config.baseUrl),
        { guard: p.guard }
      )
    );
    // The timer also bounds the body read; the catch below clears it on failure.
    if (!response.ok) {
      const errorText = await readResponseTextWithinCap(response, SEARCH_MAX_BODY_BYTES);
      clearTimeout(timer);
      // An upstream may echo the key it rejected, so only the redacted text is logged or saved.
      // The cleanup keeps one line only, and a JSON body often has several.
      const reason = sanitizeErrorMessage(errorText.replace(/\s+/g, " "));
      if (log) {
        log.error("SEARCH", `${config.id} error ${response.status}: ${reason.slice(0, 200)}`);
      }
      if (usesKeylessWait(p) && KEYLESS_WAIT_STATUSES.has(response.status)) {
        noteKeylessRefusal(config.id, response.headers.get("Retry-After"), errorText);
      }
      await coolDownSearchConnection(config.id, connectionId, response.status, errorText);
      if (costTrusted) {
        recordReportedErrorCost(costContext?.apiKeyId, config.id, errorText, log);
      }
      void logCall({
        status: response.status,
        duration: Date.now() - startTime,
        error: reason.slice(0, 500),
      });
      await emitEvent("error", response.status);
      return {
        success: false,
        status: response.status,
        error: `Search provider ${config.id} returned ${response.status}`,
      };
    }

    const data = JSON.parse(await readResponseTextWithinCap(response, SEARCH_MAX_BODY_BYTES));
    clearTimeout(timer);
    const normalized = normalize(config.id, data, query, searchType);
    const results = requestedResults(
      normalized.results.filter((result) => validSearchResultUrl(result.url)),
      maxResults,
      p.offset,
      config.fixedPageSize
    );
    const duration = Date.now() - startTime;
    const usage = resolveSearchUsage(
      config,
      data,
      costTrusted,
      log,
      computeSearchCostUsd(
        config,
        init.body,
        normalized.billedResults ?? normalized.results.length
      ),
      normalized.reportedCostUsd
    );

    void logCall({
      status: 200,
      duration,
      costUsd: usage.search_cost_usd,
      tokens: { prompt_tokens: 0, completion_tokens: 0 },
      responseBody: { results_count: results.length, cached: false },
    });
    await emitEvent("success", response.status);

    // Mirror of the markAccountUnavailable() call above: a real success clears
    // any recorded error (stale failed test, elapsed cooldown) so the dashboard
    // stops painting a serving connection red. clearAccountError() is a no-op
    // when the row is already clean.
    await clearSearchConnectionError(connectionId);

    return {
      success: true,
      data: {
        provider: config.id,
        query,
        results,
        answer: null,
        usage,
        metrics: {
          response_time_ms: duration,
          upstream_latency_ms: duration,
          total_results_available: normalized.totalResults,
        },
        errors: [],
      },
    };
  } catch (err: unknown) {
    clearTimeout(timer);
    const error = err instanceof Error ? err : new Error(String(err));
    // Envelope-level provider failure surfaced by a normalizer (e.g. AnySearch
    // `{ code: -1 }`): not a transport fault.
    const status = envelopeErrorStatus(error);
    if (status !== null) {
      const safeMsg = sanitizeErrorMessage(error.message) || "provider envelope error";
      if (log) {
        log.error("SEARCH", `${config.id} envelope error: ${safeMsg}`);
      }
      if (error instanceof SearchEnvelopeError) {
        await coolDownSearchConnection(config.id, connectionId, status, safeMsg);
      }
      logCall({ status, duration: Date.now() - startTime, error: safeMsg });
      await emitEvent("error");
      return { success: false, status, error: `Search provider ${config.id}: ${safeMsg}` };
    }
    const isTimeout = error.name === "AbortError";
    const safeMsg = sanitizeErrorMessage(error.message) || "fetch failed";
    if (log) {
      log.error("SEARCH", `${config.id} ${isTimeout ? "timeout" : "fetch error"}: ${safeMsg}`);
    }
    logCall({ status: isTimeout ? 504 : 502, duration: Date.now() - startTime, error: safeMsg });
    await emitEvent(isTimeout ? "timeout" : "error");
    return formatSearchProviderFailure(config.id, error, isTimeout);
  }
}
