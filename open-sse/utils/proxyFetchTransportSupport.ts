import {
  Agent,
  type Dispatcher,
  FormData as UndiciFormData,
  RetryAgent,
  fetch as undiciFetch,
} from "undici";
import type { ConnectGuardMode } from "./connectGuardDispatcher.ts";
import tlsClient, { type TlsFetchOptions } from "./tlsClient.ts";
import { getDispatcherCache, setDispatcherCacheEntry } from "./proxyDispatcherCache.ts";
import {
  getDedicatedImageDispatcher,
  imageDispatcherTimeoutMs,
  isUpstreamHttp2Enabled,
} from "./proxyDispatcher.ts";
import { VERCEL_RELAY_MAX_MS } from "./relayProxyTypes.ts";
import { isRegisteredFeatureFlagEnabled } from "./registeredFeatureFlag.ts";
/**
 * Per-request opt-in to the strict POST replay policy: a transport error may be resent
 * only when it provably happened before any request byte was sent (see
 * canResendAfterTransportError). Set by the executor for custom OpenAI-compatible nodes
 * and by handlers whose POST starts a paid or otherwise non-replayable operation (for
 * example synchronous video generation).
 */
export const PROXY_FETCH_NO_REPLAY = Symbol.for("omniroute.proxyFetch.noReplay");
/**
 * Per-request minimum response timeout (headers + body, and the direct
 * response-start watchdog). Slow synchronous calls such as long video
 * generations set it so transport defaults cannot cut the request before its
 * caller-owned deadline; requests without it keep the shared defaults.
 */
export const PROXY_FETCH_RESPONSE_TIMEOUT_MS = Symbol.for("omniroute.proxyFetch.responseTimeoutMs");

// Classify once, before the direct-context shortcut or the relay URL rewrite.
export const MINIMAX_H3 = Symbol("minimaxH3");
export const MINIMAX_H3_TIMEOUT_MS = 610_000;
const H3_ORIGINS = new Set(["https://api.minimax.cn", "https://api.minimax.io"]);
const H3_PATHS = new Set(["/v1/images/generations", "/v1/images/edits"]);
export type FetchWithDispatcherOptions = RequestInit & {
  dispatcher?: unknown;
  connectGuard?: ConnectGuardMode;
  duplex?: "half";
  [MINIMAX_H3]?: true;
  [PROXY_FETCH_NO_REPLAY]?: boolean;
  [PROXY_FETCH_RESPONSE_TIMEOUT_MS]?: number;
};

export function getResponseTimeoutOverrideMs(
  options: FetchWithDispatcherOptions | RequestInit | null | undefined
): number {
  const value = (options as FetchWithDispatcherOptions | null | undefined)?.[
    PROXY_FETCH_RESPONSE_TIMEOUT_MS
  ];
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}
export type FetchWithDispatcher = (
  input: RequestInfo | URL,
  init?: FetchWithDispatcherOptions
) => Promise<Response>;

function isMinimaxH3Post(target: string, method: string | undefined): boolean {
  if (method?.toUpperCase() !== "POST") return false;
  try {
    const url = new URL(target);
    return (
      H3_ORIGINS.has(url.origin) && !url.username && !url.password && H3_PATHS.has(url.pathname)
    );
  } catch {
    return false;
  }
}

export function minimaxH3RequestOptions(
  input: RequestInfo | URL,
  target: string,
  options: FetchWithDispatcherOptions
): FetchWithDispatcherOptions | null {
  const request = typeof input === "string" || input instanceof URL ? undefined : input;
  if (!isMinimaxH3Post(target, options.method ?? request?.method)) return null;

  // Node's Request is not an installed Undici Request. Carry its stream once,
  // including when the actual fetch URL will be the relay's instead.
  return {
    ...options,
    [MINIMAX_H3]: true,
    method: "POST",
    headers: options.headers ?? request?.headers,
    body: options.body ?? request?.body,
    duplex: "half",
    signal: options.signal ?? request?.signal,
    redirect: (options.redirect ?? request?.redirect) === "error" ? "error" : "manual",
  };
}

// Undici fetch itself can re-dispatch a POST on HTTP 421 even with redirect: "manual".
// Guard the actual dispatch per fetch, never the shared Agent. Per-request timeouts
// also override short defaults on a caller-supplied or DNS-guarded dispatcher.
function singleH3Dispatcher(dispatcher: Dispatcher): Pick<Dispatcher, "dispatch"> {
  // RetryAgent replaces per-request retryOptions with its private policy.
  if (typeof RetryAgent === "function" && dispatcher instanceof RetryAgent) {
    throw new TypeError("MiniMax image requests cannot use a RetryAgent");
  }
  const timeout = imageDispatcherTimeoutMs(MINIMAX_H3_TIMEOUT_MS);
  let sent = false;
  return {
    dispatch(options, handler) {
      if (sent) throw new TypeError("MiniMax image request cannot be replayed");
      sent = true;
      const init = {
        ...options,
        idempotent: false,
        allowH2: false,
        // An explicit dispatcher can have Undici's retry interceptor installed.
        retryOptions: {
          retry: undefined,
          maxRetries: 0,
          methods: [],
          throwOnError: false,
          resume: false,
        },
        headersTimeout: timeout,
        bodyTimeout: timeout,
      };
      return dispatcher.dispatch(init, handler);
    },
  };
}

export function getUndiciFetch(
  send: FetchWithDispatcher = undiciFetch as unknown as FetchWithDispatcher
): FetchWithDispatcher {
  return (input, options) => {
    if (options?.[MINIMAX_H3]) {
      options = { ...options, dispatcher: singleH3Dispatcher(options.dispatcher as Dispatcher) };
    }
    const body = options?.body;
    if (
      typeof FormData === "undefined" ||
      !(body instanceof FormData) ||
      body instanceof UndiciFormData
    )
      return send(input, options);

    // Node's global FormData and the installed Undici use different brands.
    const multipart = new UndiciFormData();
    for (const [name, value] of body) multipart.append(name, value);
    return send(input, { ...options, body: multipart as unknown as FormData });
  };
}

// #9100: relay egress (Vercel / Deno / Cloudflare edge functions) used to go
// through bare `originalFetch` — NO connection pooling, NO timeout, NO retry.
// Every relay request opened a fresh TCP+TLS handshake and a throttled edge
// relay serialized concurrent requests behind ~30s stalls. This module-level
// singleton Agent gives the relay path the same pooling the HTTP-proxy path
// gets from createProxyDispatcher: reused TCP connections per relay host.
//
// `connections: 4` removes head-of-line blocking on h1-only relays: undici never
// pipelines POST (SSE is POST), so a single socket would serialize every
// concurrent stream; 4 sockets give 4 parallel streams. h2 relays are
// unaffected — streams multiplex over one socket, so the pool stays at a single
// connection while streams drain. HTTP/2 stays enabled by default for
// Vercel / Deno / Cloudflare; operators can opt out when needed.
// `pipelining: 1`: with more, a second POST is queued on a socket whose stream is still open.
export const RELAY_POOL_AGENT_OPTIONS = {
  keepAliveTimeout: 30_000,
  keepAliveMaxTimeout: 60_000,
  pipelining: 1,
  connections: 4,
  allowH2: isUpstreamHttp2Enabled(),
} as const;
export const RELAY_POOL_AGENT = new Agent(RELAY_POOL_AGENT_OPTIONS);

// Retry path for a relay that just failed with a transient socket error: a
// FRESH socket (keep-alive disabled) so a stale pooled connection is recovered
// instead of re-hitting the dead one (mirrors the proxy/direct retry paths).
const RELAY_RETRY_OPTIONS = {
  keepAliveTimeout: 1,
  keepAliveMaxTimeout: 1,
  pipelining: 0,
  connections: 1,
  allowH2: isUpstreamHttp2Enabled(),
} as const;

const defaultRelay = {
  streamCancellation: false,
  pooled: RELAY_POOL_AGENT,
  retry: new Agent(RELAY_RETRY_OPTIONS),
};
// Keep both sides of a quiet stream open past Undici's five-minute idle timeout.
const vercelTimeouts = { headersTimeout: VERCEL_RELAY_MAX_MS, bodyTimeout: VERCEL_RELAY_MAX_MS };
const longRelay = {
  streamCancellation: true,
  pooled: new Agent({ ...RELAY_POOL_AGENT_OPTIONS, ...vercelTimeouts }),
  retry: new Agent({ ...RELAY_RETRY_OPTIONS, ...vercelTimeouts }),
};

function readRelayFetchTimeoutMs(): number | undefined {
  const raw = process.env.OMNIROUTE_RELAY_FETCH_TIMEOUT_MS;
  if (raw == null || raw.trim() === "") return undefined;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < 1) {
    console.warn("[ProxyFetch] Invalid OMNIROUTE_RELAY_FETCH_TIMEOUT_MS. Using relay defaults.");
    return undefined;
  }
  return Math.floor(parsed);
}

const relayTimeoutOverride = readRelayFetchTimeoutMs();

function getRelayTimeoutAgent(timeoutMs: number, scope: "pooled" | "retry"): Agent {
  const key = `relay-response-timeout:${scope}:${timeoutMs}`;
  const dispatcherCache = getDispatcherCache();
  const cached = dispatcherCache.get(key);
  if (cached) return cached as Agent;
  const base = scope === "pooled" ? RELAY_POOL_AGENT_OPTIONS : RELAY_RETRY_OPTIONS;
  const agent = new Agent({
    ...base,
    headersTimeout: timeoutMs,
    bodyTimeout: timeoutMs,
  });
  const winner = dispatcherCache.get(key);
  if (winner) {
    void agent.close().catch(() => {});
    return winner as Agent;
  }
  setDispatcherCacheEntry(key, agent);
  return agent;
}

function requestRelayTransport(isVercelLong: boolean, requestTimeoutMs: number) {
  const timeoutMs = Math.max(
    1,
    Math.floor(isVercelLong ? Math.min(requestTimeoutMs, VERCEL_RELAY_MAX_MS) : requestTimeoutMs)
  );
  return {
    streamCancellation: isVercelLong,
    pooled: getRelayTimeoutAgent(timeoutMs, "pooled"),
    retry: getRelayTimeoutAgent(timeoutMs, "retry"),
    timeoutMs,
  };
}

// Preserve #9158's short failure window for probes and other relay backends.
// A Vercel model request can legitimately be silent while the model reasons.
// requestTimeoutMs is a scoped per-request deadline (e.g. a long synchronous
// video generation) and is never lowered to those short defaults.
export function relayTransport(
  type: string | undefined,
  method: string | undefined,
  headers: Headers,
  override = relayTimeoutOverride,
  requestTimeoutMs = 0
) {
  const isVercelLong =
    type === "vercel" &&
    (method?.toUpperCase() === "POST" ||
      headers.get("accept")?.includes("text/event-stream") === true);
  if (requestTimeoutMs > 0) return requestRelayTransport(isVercelLong, requestTimeoutMs);
  if (isVercelLong) {
    return {
      ...longRelay,
      timeoutMs: Math.min(override ?? VERCEL_RELAY_MAX_MS, VERCEL_RELAY_MAX_MS),
    };
  }
  return { ...defaultRelay, timeoutMs: Math.min(override ?? 25_000, 29_000) };
}

export function minimaxH3RelayTransport() {
  return {
    ...longRelay,
    pooled: getDedicatedImageDispatcher(MINIMAX_H3_TIMEOUT_MS),
    timeoutMs: MINIMAX_H3_TIMEOUT_MS,
  };
}

// Shared retry backoff for the direct / relay / proxy retry-once paths.
// Overridable via OMNIROUTE_RETRY_BACKOFF_MS (0 = retry immediately).
export const RETRY_BACKOFF_MS = Math.max(Number(process.env.OMNIROUTE_RETRY_BACKOFF_MS) || 10, 0);

export function isTlsFingerprintEnabled() {
  return process.env.ENABLE_TLS_FINGERPRINT === "true";
}

type TlsClientLike = {
  available: boolean;
  fetch: (url: string, options?: TlsFetchOptions) => Promise<Response>;
};
export let activeTlsClient: TlsClientLike = tlsClient;

/** Test seam for exercising wreq selection without replacing the module loader. */
export function setTlsClientForTest(client: TlsClientLike | null): void {
  activeTlsClient = client ?? tlsClient;
}

// #8376: transport-level connect-failure codes that mean "the configured upstream
// proxy (or the target itself, for direct egress) is unreachable" — as opposed to an
// ordinary upstream HTTP error. Read `.code` first (stable across undici/node
// versions); native fetch wraps the real socket error in `.cause`, so fall back to
// `.cause.code` when the top-level error is a bare "fetch failed" TypeError.
const PROXY_UNREACHABLE_ERROR_CODES = new Set([
  "ECONNREFUSED",
  "ECONNRESET",
  "ETIMEDOUT",
  "ENETUNREACH",
  "EHOSTUNREACH",
  "EPIPE",
  "UND_ERR_CONNECT_TIMEOUT",
  "UND_ERR_SOCKET",
]);

export function isProxyUnreachableError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const code = (err as { code?: unknown }).code;
  if (typeof code === "string" && PROXY_UNREACHABLE_ERROR_CODES.has(code)) return true;
  const cause = (err as { cause?: unknown }).cause;
  const causeCode =
    cause && typeof cause === "object" ? (cause as { code?: unknown }).code : undefined;
  if (typeof causeCode === "string" && PROXY_UNREACHABLE_ERROR_CODES.has(causeCode)) return true;
  const msg = (err as Error).message;
  return typeof msg === "string" && PROXY_UNREACHABLE_ERROR_CODES.has(msg);
}
/**
 * #8376: tag a connect-failure error with a stable `.code`/`.errorCode` BEFORE it is
 * rethrown, so chatCore's catch block (and, through the response body, the combo
 * provider-breaker predicate) can classify it as "proxy unreachable" instead of
 * falling through to a generic 502 that never trips the whole-provider breaker on a
 * homogeneous same-provider combo pool. No-op when the error isn't connect-shaped.
 */
export function tagProxyUnreachable<T>(err: T): T {
  if (isProxyUnreachableError(err)) {
    const e = err as Error & { code?: string; errorCode?: string };
    e.code = "PROXY_UNREACHABLE";
    e.errorCode = "proxy_unreachable";
  }
  return err;
}

/**
 * Flatten a fetch error's `cause` chain (and any Happy-Eyeballs `AggregateError`
 * sub-errors) into a single diagnostic line: code/syscall/errno/address:port + a
 * truncated message. undici/native both reject with a bare `TypeError: fetch failed`
 * whose real reason hides in `.cause`; surfacing it is what makes dispatcher-failure
 * bursts (#4252) diagnosable. Never includes a stack trace (Rule #12). Pure + testable.
 */
export function describeFetchCause(err: unknown): string {
  const parts: string[] = [];
  const seen = new Set<unknown>();
  let cur: unknown = err;
  for (let depth = 0; cur && depth < 5 && !seen.has(cur); depth++) {
    seen.add(cur);
    const e = cur as Record<string, unknown>;
    const seg = causeSegment(e);
    if (seg) parts.push(seg);
    parts.push(...aggregateSegments(e.errors));
    cur = e.cause;
  }
  return parts.join(" | ") || String(err);
}

function causeAddress(e: Record<string, unknown>): string | null {
  if (e.address == null) return null;
  return `address=${String(e.address)}${e.port != null ? `:${String(e.port)}` : ""}`;
}

function causeSegment(e: Record<string, unknown>): string {
  return [
    typeof e.name === "string" && e.name !== "Error" ? e.name : null,
    typeof e.message === "string" ? e.message.slice(0, 160) : null,
    e.code != null ? `code=${String(e.code)}` : null,
    e.syscall != null ? `syscall=${String(e.syscall)}` : null,
    e.errno != null ? `errno=${String(e.errno)}` : null,
    causeAddress(e),
  ]
    .filter(Boolean)
    .join(" ");
}

function aggregateSegments(errors: unknown): string[] {
  if (!Array.isArray(errors)) return [];
  const parts: string[] = [];
  for (const sub of errors.slice(0, 4)) {
    const e = (sub ?? {}) as Record<string, unknown>;
    const segment = [
      e.code != null ? `code=${String(e.code)}` : null,
      e.syscall != null ? `syscall=${String(e.syscall)}` : null,
      causeAddress(e),
    ]
      .filter(Boolean)
      .join(" ");
    if (segment) parts.push(`↳ ${segment}`);
    else if (typeof e.message === "string") parts.push(`↳ ${e.message.slice(0, 80)}`);
  }
  return parts;
}

function isStreamLikeBody(body: unknown): boolean {
  return (
    body !== null &&
    body !== undefined &&
    typeof body === "object" &&
    (typeof (body as Record<string, unknown>).getReader === "function" ||
      typeof (body as Record<string, unknown>).stream === "function")
  );
}

export function requestHasNonReplayableBody(
  input: RequestInfo | URL,
  options: FetchWithDispatcherOptions
): boolean {
  if (isStreamLikeBody(options.body as unknown)) return true;
  if (typeof Request !== "undefined" && input instanceof Request) {
    if (input.bodyUsed) return true;
    if (input.body !== null) return true;
  }
  return false;
}

const TLS_ALLOWED_OPTION_KEYS: Record<string, true> = {
  body: true,
  headers: true,
  method: true,
  redirect: true,
  signal: true,
  // Next.js cache/revalidation metadata. It is not forwarded to wreq.
  next: true,
};

function isWreqBodySupported(body: unknown): boolean {
  if (body == null || typeof body === "string") return true;
  if (body instanceof ArrayBuffer || ArrayBuffer.isView(body)) return true;
  if (body instanceof URLSearchParams) return true;
  if (typeof Blob !== "undefined" && body instanceof Blob) return true;
  if (typeof FormData !== "undefined" && body instanceof FormData) return true;
  return false;
}

export function isTlsRequestEligible(
  input: RequestInfo | URL,
  options: FetchWithDispatcherOptions
): boolean {
  if (typeof Request !== "undefined" && input instanceof Request) return false;
  if (!isWreqBodySupported(options.body)) return false;
  return Object.keys(options).every((key) => TLS_ALLOWED_OPTION_KEYS[key] === true);
}

export function isAmbiguousFailureReplaySafe(
  input: RequestInfo | URL,
  options: FetchWithDispatcherOptions
): boolean {
  const method = (
    options.method ??
    (typeof Request !== "undefined" && input instanceof Request ? input.method : "GET")
  ).toUpperCase();
  return (
    (method === "GET" || method === "HEAD" || method === "OPTIONS") &&
    !requestHasNonReplayableBody(input, options)
  );
}

// These connection failures prove no request byte was sent. ETIMEDOUT can happen after a write.
const PRE_SEND_ERROR_CODES = new Set([
  "ECONNREFUSED",
  "ENOTFOUND",
  "EAI_AGAIN",
  "ENETUNREACH",
  "EHOSTUNREACH",
  "UND_ERR_CONNECT_TIMEOUT",
]);

export function isPreSendConnectionError(error: unknown): boolean {
  let current = error;
  for (let depth = 0; depth < 4 && current && typeof current === "object"; depth++) {
    const { code, cause, preSend } = current as {
      code?: unknown;
      cause?: unknown;
      preSend?: unknown;
    };
    if (preSend === true) return true;
    if (typeof code === "string" && PRE_SEND_ERROR_CODES.has(code)) return true;
    current = cause;
  }
  return false;
}

/** Retain the upstream opt-in replay policy across each extracted transport. */
export function canResendAfterTransportError(
  input: RequestInfo | URL,
  options: FetchWithDispatcherOptions,
  error: unknown
): boolean {
  if (requestHasNonReplayableBody(input, options)) return false;
  // The POST may already have been accepted: only a failure before the first byte is safe.
  if (options[PROXY_FETCH_NO_REPLAY] === true) return isPreSendConnectionError(error);
  if (!isRegisteredFeatureFlagEnabled("PROXY_STRICT_POST_REPLAY_ENABLED")) return true;
  return isAmbiguousFailureReplaySafe(input, options) || isPreSendConnectionError(error);
}

export function getEffectiveSignal(
  input: RequestInfo | URL,
  options: FetchWithDispatcherOptions
): AbortSignal | null | undefined {
  return (
    options.signal ??
    (typeof Request !== "undefined" && input instanceof Request ? input.signal : undefined)
  );
}

export function isWreqProxySupported(proxyUrl: string): boolean {
  try {
    const parsed = new URL(proxyUrl);
    return (
      (parsed.protocol === "http:" || parsed.protocol === "https:") &&
      parsed.searchParams.get("family") === null
    );
  } catch {
    return false;
  }
}

/** Dedicated Codex Images calls are slow, chargeable, and must never be replayed. */
export function isDedicatedCodexImageRequest(
  input: RequestInfo | URL,
  targetUrl: string,
  options: FetchWithDispatcherOptions
): boolean {
  const method =
    options.method ??
    (typeof Request !== "undefined" && input instanceof Request ? input.method : "GET");
  if (method.toUpperCase() !== "POST") return false;
  try {
    const url = new URL(targetUrl);
    return (
      url.protocol === "https:" &&
      url.hostname === "chatgpt.com" &&
      /^\/backend-api\/codex\/images\/(?:generations|edits)\/?$/.test(url.pathname)
    );
  } catch {
    return false;
  }
}

export function codexImageResponseStartTimeoutMs(): number {
  const configured = Number(process.env.OMNIROUTE_CODEX_IMAGE_RESPONSE_START_TIMEOUT_MS);
  return Number.isFinite(configured) && configured > 0 ? Math.floor(configured) : 600_000;
}

/** A dedicated deadline also means one attempt, including for pre-send failures. */
export function dedicatedImageTimeoutMs(
  input: RequestInfo | URL,
  target: string,
  options: FetchWithDispatcherOptions
): number | undefined {
  if (options[MINIMAX_H3]) return MINIMAX_H3_TIMEOUT_MS;
  return isDedicatedCodexImageRequest(input, target, options)
    ? codexImageResponseStartTimeoutMs()
    : undefined;
}
