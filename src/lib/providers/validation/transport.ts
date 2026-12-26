// Outbound fetch wrappers for provider validation: proxy-fallback, SSRF-aware proxy targeting, and
// error→result mapping. Extracted from validation.ts (god-file decomposition) and kept as the
// common boundary for sanitizing validation failures.
import { AsyncLocalStorage } from "node:async_hooks";
import { acquire, waitForAccountSlot } from "@omniroute/open-sse/services/accountSemaphore.ts";
import {
  hasKimiAuthDenial,
  isKimiConcurrencyEnvelope,
  kimiWireSlotKey,
} from "@omniroute/open-sse/services/kimiConcurrency.ts";
import { resolveQueuedAccountCap } from "@omniroute/open-sse/services/accountQueuePolicy.ts";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/errorSanitization.ts";
import {
  SAFE_OUTBOUND_FETCH_PRESETS,
  SafeOutboundFetchError,
  getSafeOutboundFetchErrorStatus,
  safeOutboundFetch,
} from "@/shared/network/safeOutboundFetch";
import { FetchTimeoutError } from "@/shared/utils/fetchTimeout";
import { isPrivateHost } from "@/shared/network/outboundUrlGuard";
import { getProviderValidationGuard } from "@/shared/network/outboundUrlGuardPolicy";
import { selectProxyForValidation } from "@omniroute/open-sse/services/proxyAutoSelector.ts";
import { recordValidationResponse } from "./upstreamRejection";

export type ProjectedProviderValidationResult<T> = {
  [K in keyof T]: K extends "error" | "warning" ? string | null : T[K];
} & {
  error?: string | null;
  warning?: string | null;
};

export function projectProviderValidationResultForPublicResponse<
  T extends { error?: unknown; warning?: unknown },
>(result: T): ProjectedProviderValidationResult<T>;
export function projectProviderValidationResultForPublicResponse(
  result: Record<string, unknown>
): Record<string, unknown> {
  const projected: Record<string, unknown> = { ...result };
  for (const field of ["error", "warning"] as const) {
    if (!Object.prototype.hasOwnProperty.call(result, field)) continue;
    const value = result[field];
    projected[field] = value === null || value === undefined ? null : sanitizeErrorMessage(value);
  }
  return projected;
}

export class DeferredKimiValidation extends Error {
  constructor(
    readonly code: "connection_busy" | "connection_changed" | "probe_incomplete" | "provider_busy"
  ) {
    super(
      {
        connection_changed: "This connection changed or became unavailable for validation.",
        connection_busy: "This Kimi connection is serving another request.",
        probe_incomplete: "The Kimi validation request did not complete.",
        provider_busy: "Kimi temporarily declined the validation request.",
      }[code]
    );
  }
}

type StoredValidation = {
  check: () => Promise<void>;
  provider: string;
  deferred?: DeferredKimiValidation;
  guardFailure?: unknown;
};
const storedConnectionGuard = new AsyncLocalStorage<StoredValidation>();

export function validatingStoredKimiAccount(): boolean {
  return storedConnectionGuard.getStore() !== undefined;
}

export async function withStoredConnectionValidationGuard<T>(
  account: { id: string; provider: string; maxConcurrent?: number | null },
  check: () => Promise<void>,
  work: () => Promise<T>
) {
  // Background/manual credential checks share the physical send limit. A diagnostic
  // yields to queued user traffic and a skipped diagnostic must never change health.
  let release: () => void;
  const slotKey = kimiWireSlotKey(account.id);
  const cap = resolveQueuedAccountCap(account.provider, account.id, account.maxConcurrent);
  try {
    // The cap was read before the probe started: it must never raise the limit that live
    // traffic set, or the semaphore would admit queued sends above the operator's cap.
    release = await (cap == null
      ? acquire(slotKey, { maxConcurrency: cap, failFast: true })
      : waitForAccountSlot(slotKey, cap, { failFast: true }));
  } catch (error) {
    if ((error as { code?: string })?.code === "SEMAPHORE_QUEUE_FULL") {
      throw new DeferredKimiValidation("connection_busy");
    }
    throw error;
  }
  const state: StoredValidation = {
    provider: account.provider,
    async check() {
      try {
        await check();
      } catch (error) {
        state.guardFailure = error;
        throw error;
      }
    },
  };
  try {
    await state.check();
    const result = await storedConnectionGuard.run(state, work);
    // Generic validators may convert transport errors into invalid-credential results.
    if (state.guardFailure) throw state.guardFailure;
    await state.check();
    if (state.deferred) throw state.deferred;
    return result;
  } finally {
    release();
  }
}

function isRetryableValidationFailure(error: unknown): boolean {
  const failure = error as SafeOutboundFetchError;
  return (
    (failure?.code === "NETWORK_ERROR" || failure?.code === "TIMEOUT") &&
    failure.isRetryable !== false
  );
}

/**
 * Wrapped fetch call that auto-retries with a proxy when the direct connection
 * fails.  This happens transparently so individual validators don't need to
 * think about proxy fallback.
 */
export async function fetchWithProxyFallback(
  url: string,
  init: RequestInit,
  presets: typeof SAFE_OUTBOUND_FETCH_PRESETS.validationRead,
  isLocal: boolean
): Promise<Response> {
  const response = await fetchDirectOrViaProxy(url, init, presets, isLocal);
  // Evidence for validateProviderApiKey's verdict refinement + sanitized log line.
  await recordValidationResponse(url, response);
  return response;
}

async function fetchDirectOrViaProxy(
  url: string,
  init: RequestInit,
  presets: typeof SAFE_OUTBOUND_FETCH_PRESETS.validationRead,
  isLocal: boolean
): Promise<Response> {
  const check = storedConnectionGuard.getStore()?.check;
  // The validation transport retries network failures internally. A stored account must be
  // re-evaluated before a subsequent request, including the explicit proxy fallback below.
  if (check) await check();
  const options = {
    ...presets,
    ...(check && { retry: false as const }),
    guard: isLocal ? ("none" as const) : getProviderValidationGuard(),
    ...init,
  };
  try {
    return await safeOutboundFetch(url, options);
  } catch (err: unknown) {
    // A timed-out generation may already have been received by the provider.
    if (check && init.method?.toUpperCase() === "POST") throw err;
    if (isLocal || !isRetryableValidationFailure(err) || !isRetryableProxyTarget(url)) throw err;

    const proxyUrl = await selectProxyForValidation(url);
    if (!proxyUrl) throw err;
    if (check) await check();

    return safeOutboundFetch(url, { ...options, proxyConfig: proxyUrl });
  }
}

export function isRetryableProxyTarget(url: string): boolean {
  try {
    const hostname = new URL(url).hostname.toLowerCase();
    // Never proxy-fallback to a private/link-local/metadata host. Delegates to
    // the canonical SSRF guard (covers 169.254, 0.0.0.0, 172.16/12, CGNAT,
    // IPv6 fc/fd/fe80, .internal — gaps the previous inline check missed).
    return !isPrivateHost(hostname);
  } catch {
    return false;
  }
}

export async function validationRead(url: string, init: RequestInit, isLocal: boolean = false) {
  return fetchWithProxyFallback(url, init, SAFE_OUTBOUND_FETCH_PRESETS.validationRead, isLocal);
}

/**
 * A validation read with its JSON body, which is null when the body is not JSON. The preset times
 * each attempt up to its headers, so the body has a limit of its own.
 */
export async function validationReadJson(
  url: string,
  init: RequestInit,
  isLocal: boolean = false
): Promise<{ status: number; data: Record<string, unknown> | null }> {
  const timeoutMs = SAFE_OUTBOUND_FETCH_PRESETS.validationRead.timeoutMs as number;
  const body = new AbortController();
  const response = await validationRead(url, { ...init, signal: body.signal }, isLocal);
  const bodyTimer = setTimeout(() => body.abort(), timeoutMs);
  const data = await response
    .json()
    .catch((error: Error) => {
      if (error.name !== "AbortError") return null;
      const message = `Request to ${url} timed out after ${timeoutMs}ms`;
      throw new FetchTimeoutError(message, timeoutMs, url);
    })
    .finally(() => clearTimeout(bodyTimer));
  return { status: response.status, data };
}

const MAX_KIMI_VALIDATION_BODY_BYTES = 64 * 1024;

async function readBoundedKimiValidationBody(
  response: Response,
  signal: AbortSignal
): Promise<Buffer> {
  if (!response.body) return Buffer.alloc(0);
  const chunks: Uint8Array[] = [];
  let length = 0;
  await response.body.pipeTo(
    new WritableStream<Uint8Array>({
      write(chunk) {
        length += chunk.byteLength;
        if (length > MAX_KIMI_VALIDATION_BODY_BYTES) {
          throw new Error("Kimi validation reply exceeded 64 KiB");
        }
        chunks.push(chunk);
      },
    }),
    { signal }
  );
  return Buffer.concat(chunks, length);
}

function parseJsonSafely(body: Buffer): unknown {
  try {
    return JSON.parse(body.toString("utf8"));
  } catch {
    // Generic gateway errors and credential refusals may be plain text.
    return undefined;
  }
}

function isValidKimiAnthropicMessage(message: unknown): boolean {
  if (!message || typeof message !== "object") return false;
  const record = message as Record<string, unknown>;
  if (record.type !== "message" || record.role !== "assistant" || record.error) return false;
  if (!Array.isArray(record.content)) return false;
  return record.content.every(
    (block: unknown) =>
      typeof block === "object" &&
      block !== null &&
      "type" in block &&
      typeof (block as { type?: unknown }).type === "string" &&
      (block as { type: string }).type.length > 0
  );
}

async function validateKimiProbeResponse(
  response: Response,
  provider: string,
  signal: AbortSignal
): Promise<Response> {
  // These refusals are conclusive at headers, even when the error body is truncated.
  const explicitAuthDenial = response.status === 403 && hasKimiAuthDenial(response.headers);
  if (response.status === 401 || response.status === 402 || explicitAuthDenial) {
    await response.body?.cancel().catch(() => {});
    return new Response(null, response);
  }
  const body = await readBoundedKimiValidationBody(response, signal);
  const message = parseJsonSafely(body);
  if (
    response.status === 429 ||
    response.status >= 500 ||
    (response.status === 403 && isKimiConcurrencyEnvelope(provider, message))
  ) {
    throw new DeferredKimiValidation("provider_busy");
  }
  if (response.status !== 403 && (!response.ok || !isValidKimiAnthropicMessage(message))) {
    throw new DeferredKimiValidation("probe_incomplete");
  }
  return response.body ? new Response(new Uint8Array(body), response) : response;
}

export async function validationWrite(url: string, init: RequestInit, isLocal: boolean = false) {
  const preset = SAFE_OUTBOUND_FETCH_PRESETS.validationWrite;
  const state = storedConnectionGuard.getStore();
  if (!state) return fetchWithProxyFallback(url, init, preset, isLocal);

  // The generic validator can return immediately after receiving headers. Finish its
  // small non-streaming reply (or await cancellation) before releasing the wire slot.
  const deadline = AbortSignal.timeout(preset.timeoutMs ?? 15_000);
  const signal = init.signal ? AbortSignal.any([init.signal, deadline]) : deadline;
  try {
    const response = await fetchWithProxyFallback(url, { ...init, signal }, preset, isLocal);
    return await validateKimiProbeResponse(response, state.provider, signal);
  } catch (error) {
    // Retain genuine outbound-policy/SSRF guard failures for their existing audit path.
    if (isSecurityBlockError(error)) throw error;
    state.deferred =
      error instanceof DeferredKimiValidation
        ? error
        : new DeferredKimiValidation("probe_incomplete");
    throw state.deferred;
  }
}

// A validation failure should only be flagged `securityBlocked` (which the route
// surfaces as a `provider.validation.ssrf_blocked` audit event + a security warning in
// the UI) when it is a GENUINE SSRF/guard block — not for every outbound-guard 503.
// A blocked redirect (REDIRECT_BLOCKED) to a PUBLIC host is benign: the redirect was
// never followed, so no SSRF occurred. Some web-cookie providers answer their probe
// with a 307 to a public host, which used to be mislabeled as an SSRF block (#3288 /
// #3758). Only treat a blocked redirect as a security event when its target is a
// private/internal host.
export function isSecurityBlockError(error: unknown): boolean {
  if (!(error instanceof SafeOutboundFetchError)) return false;
  if (error.code === "URL_GUARD_BLOCKED" || error.code === "INVALID_URL") return true;
  if (error.code === "REDIRECT_BLOCKED") {
    if (!error.location) return false;
    try {
      return isPrivateHost(new URL(error.location, error.url).hostname);
    } catch {
      return false;
    }
  }
  return false;
}

// #7542 — web-cookie providers whose registry `baseUrl` is a POST-only streaming/completion
// endpoint (no real `/models` listing API), so the generic `/models` probe in
// validateWebCookieProvider() gets a redirect instead of a definitive 200/401/403. A blocked
// redirect there is not a session-expiry signal — the endpoint just isn't shaped for the probe
// — so it should degrade to "unsupported" the same way the discovery path already does for
// REDIRECT_BLOCKED (#6267's buildDiscoveryErrorFallbackResponse).
//
// Scoped to `lmarena` only: the other web-cookie providers sharing a POST-only baseUrl shape
// (doubao-web, huggingchat, yuanbao-web, zenmux-free, zai-web) have not been individually
// verified to actually redirect on this probe rather than 404/405 — do not add them here
// without a proven repro per provider (see #7542 plan-file, "Risks").
//
// lmarena's validation probe no longer targets `${baseUrl}/models` (it now reads the
// session-scoped `/api/me/pulse`, see resolveWebCookieProbe in webCookie.ts), so this entry
// is a defensive fallback: if that probe ever redirects, a blocked redirect is still not a
// session-expiry signal and should degrade to "unsupported" rather than "Invalid".
const WEB_COOKIE_PROVIDERS_WITH_UNRELIABLE_MODELS_PROBE = new Set(["lmarena"]);

// #7857 — web-cookie providers whose registry `baseUrl` is a conversation/completion
// endpoint, not a real API root (e.g. huggingchat's baseUrl is
// "https://huggingface.co/chat/conversation", not "https://huggingface.co"). Appending
// `/models` to these produces a path the upstream never served, so its status
// (200/404/405/429/redirect/login-HTML) carries no meaningful auth signal — it is NOT
// distinguishable from a genuinely valid session. A 401/403 from the same probe IS still
// treated as a real SESSION_EXPIRED signal (some of these hosts auth-gate every path,
// including nonexistent ones), so providers here still get probed; only the non-401/403
// branch is short-circuited to the honest "unsupported" result instead of `valid: true`.
// lmarena is deliberately NOT in this set — it already degrades via the
// WEB_COOKIE_PROVIDERS_WITH_UNRELIABLE_MODELS_PROBE/REDIRECT_BLOCKED path above (#7542).
// chatplayground baseUrl is https://app.chatplayground.ai/api/chat; appending /models
// yields https://app.chatplayground.ai/api/chat/models which 404s regardless of cookie
// (live auth signal is at GET /api/user or Clerk token endpoint).
export const WEB_COOKIE_PROVIDERS_WITHOUT_MODELS_API = new Set([
  "huggingchat",
  "grok-web",
  "notion-web",
  "t3-web",
  "yuanbao-web",
  "copilot-web",
  "copilot-m365-web",
  "chatplayground",
]);

// #12107 — web-cookie providers whose registry entry exists to publish a model catalog
// (so `/v1/models` and `/v1/providers/{id}/models` list something) but whose `baseUrl`
// is a browser console, not an API host, so there is no side-effect-free auth probe on
// the host. Unlike WEB_COOKIE_PROVIDERS_WITHOUT_MODELS_API these providers are therefore
// not probed at all: validation stays the honest "unsupported" it reported before the
// registry entry existed, decided BEFORE any network call.
// #14217: gemini-business (the previous sole member) was retired — see
// docs/reference/REMOVED_PROVIDERS.md — so this set is currently empty; keep it as the
// documented extension point for the next catalog-only, unprobeable web-cookie provider.
export const WEB_COOKIE_PROVIDERS_WITHOUT_AUTH_PROBE = new Set<string>([]);

export function toWebCookieValidationErrorResult(provider: string, error: unknown) {
  if (
    error instanceof SafeOutboundFetchError &&
    error.code === "REDIRECT_BLOCKED" &&
    WEB_COOKIE_PROVIDERS_WITH_UNRELIABLE_MODELS_PROBE.has(provider)
  ) {
    return {
      valid: false,
      error: "Provider validation not supported",
      unsupported: true as const,
    };
  }
  return toValidationErrorResult(error);
}

/**
 * proxyFetch.ts computes a detailed transport diagnosis (DNS/socket error
 * code, syscall, address) whenever a direct fetch fails on both the pooled
 * undici dispatcher and the native-fetch fallback, and attaches it to the
 * thrown error as `.proxyFetchDetail`. safeOutboundFetch's
 * normalizeFetchFailure() then wraps that error in a SafeOutboundFetchError
 * whose `.message` is copied from the generic "fetch failed" string and
 * whose `.cause` is the original error carrying `.proxyFetchDetail`. Without
 * this, the computed diagnosis never reaches the caller (#14309).
 */
function extractProxyFetchDetail(error: unknown): string | undefined {
  if (!(error instanceof Error)) return undefined;
  const cause = (error as Error & { cause?: unknown }).cause;
  if (!(cause instanceof Error)) return undefined;
  const detail = (cause as Error & { proxyFetchDetail?: unknown }).proxyFetchDetail;
  return typeof detail === "string" && detail.length > 0 ? detail : undefined;
}

const GENERIC_TRANSPORT_FAILURE_PATTERN = /^fetch failed$/i;

export function toValidationErrorResult(error: unknown) {
  let rawMessage: unknown = error || "Validation failed";
  try {
    if (error instanceof Error) rawMessage = error.message;
  } catch {
    rawMessage = "Validation failed";
  }
  try {
    if (
      typeof rawMessage === "string" &&
      GENERIC_TRANSPORT_FAILURE_PATTERN.test(rawMessage.trim())
    ) {
      const detail = extractProxyFetchDetail(error);
      if (detail) rawMessage = `Network error: ${detail}`;
    }
  } catch {
    // Diagnostic enrichment is advisory; never let it break error reporting.
  }
  const message = sanitizeErrorMessage(rawMessage);
  let statusCode: number | null = null;
  let timeout = false;
  let securityBlocked = false;
  try {
    statusCode = getSafeOutboundFetchErrorStatus(error);
    timeout =
      (error instanceof SafeOutboundFetchError && error.code === "TIMEOUT") ||
      error instanceof FetchTimeoutError;
    securityBlocked = isSecurityBlockError(error);
  } catch {
    // Classification is advisory; hostile accessors must not escape the safe error boundary.
  }

  return {
    valid: false,
    error: message || "Validation failed",
    unsupported: false as const,
    ...(statusCode ? { statusCode } : {}),
    ...(timeout ? { timeout: true } : {}),
    ...(securityBlocked ? { securityBlocked: true } : {}),
  };
}
