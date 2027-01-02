import type { AsyncLocalStorage } from "node:async_hooks";
import { withPayloadTraffic, type TrafficRecorderOverride } from "./proxyTrafficTransport.ts";
import {
  createProxyDispatcher,
  getResponseTimeoutProxyDispatcher,
  getDedicatedImageProxyDispatcher,
  getProxyRetryDispatcher,
  buildVercelRelayHeaders,
  isRelayType,
  proxyUrlForLogs,
} from "./proxyDispatcher.ts";
import { directFetchWithBoundedResponseStart } from "./directResponseStartTimeout.ts";
import { stampOwnListenerSelfHop } from "./selfHop.ts";
import { recordFinalTransportOutcome, recordProxiedSuccess } from "./proxyTransportOutcome.ts";
import {
  recordProxyDispatcherFailure,
  recordProxyDispatcherSuccess,
} from "./proxyDispatcherReap.ts";
import { sanitizeTransportError } from "./proxyTransportError.ts";
import { REDIRECT_STATUSES, nextRedirectHop } from "./redirectHop.ts";
import { redactProxyDetailsInMessage } from "./proxyFetchRedaction.ts";
import { dispatchDirectFetch } from "./proxyFetchDirectTransport.ts";
import { tryTlsSend, isTlsSendEligible } from "./proxyFetchTlsTransport.ts";
import { waitForRetry } from "./sleep.ts";
import {
  getEffectiveSignal,
  getResponseTimeoutOverrideMs,
  getUndiciFetch,
  dedicatedImageTimeoutMs,
  MINIMAX_H3,
  MINIMAX_H3_TIMEOUT_MS,
  minimaxH3RequestOptions,
  minimaxH3RelayTransport,
  canResendAfterTransportError,
  requestHasNonReplayableBody,
  tagProxyUnreachable,
  relayTransport,
  RETRY_BACKOFF_MS,
  type FetchWithDispatcher,
  type FetchWithDispatcherOptions,
} from "./proxyFetchTransportSupport.ts";

export type ProxyFetchDeps = {
  undiciFetch?: FetchWithDispatcher;
  nativeFetch?: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
  recordTraffic?: TrafficRecorderOverride;
  findWorkingProxy?: (hostname: string, targetUrl: string) => Promise<string | null>;
};
export type TlsFingerprintStore = {
  used: boolean;
  provider?: string | null;
  sessionScope?: string;
};
export type ProxyTransportRuntime = {
  originalFetch: typeof globalThis.fetch;
  originalFetchWithDispatcher: FetchWithDispatcher;
  proxyContext: AsyncLocalStorage<unknown>;
  tlsFingerprintContext: AsyncLocalStorage<TlsFingerprintStore>;
  resolveProxyForRequest: (url: string) => { source: string; proxyUrl: string | null };
};
export const DIRECT_PROXY_CONTEXT = Symbol.for("omniroute.proxyFetch.direct-context");

function isProxyTransportFailure(error: unknown): boolean {
  const msg = error instanceof Error ? error.message : String(error);
  const code = (error as { code?: unknown })?.code;
  return (
    msg.includes("fetch failed") ||
    code === "ECONNREFUSED" ||
    msg.includes("ECONNREFUSED") ||
    (typeof code === "string" && code.startsWith("UND_ERR")) ||
    msg.includes("UND_ERR")
  );
}

function resolveRoute(runtime: ProxyTransportRuntime, target: string) {
  try {
    return runtime.resolveProxyForRequest(target);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[ProxyFetch] Proxy configuration error: ${message}`);
    throw error;
  }
}

export async function dispatchProxyFetch(
  input: RequestInfo | URL,
  options: FetchWithDispatcherOptions = {},
  deps: ProxyFetchDeps,
  runtime: ProxyTransportRuntime
): Promise<Response> {
  const connectGuard = options?.connectGuard;
  if (connectGuard) {
    options = { ...options };
    delete options.connectGuard;
  }
  stampOwnListenerSelfHop(input, options);
  const context = runtime.proxyContext.getStore();
  const target = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  const h3 = minimaxH3RequestOptions(input, target, options);
  if (h3) {
    h3.signal?.throwIfAborted();
    input = target;
    options = h3;
  }
  if (context === DIRECT_PROXY_CONTEXT) {
    if (!h3)
      return withPayloadTraffic(runtime.originalFetch, null, deps.recordTraffic)(input, options);
    // Explicit direct egress must bypass proxy resolution, but native fetch has
    // a shorter timeout and can replay an image POST internally.
    if (!options.dispatcher)
      return dispatchDirectFetch(input, options, deps, runtime, target, "direct", connectGuard);
  }
  // Explicit dispatchers may not match the ambient context, so never guess their proxy identity.
  if (options.dispatcher) {
    const send = withPayloadTraffic(
      getUndiciFetch(deps.undiciFetch),
      undefined,
      deps.recordTraffic
    );
    return h3
      ? directFetchWithBoundedResponseStart(input, options, send, MINIMAX_H3_TIMEOUT_MS)
      : send(input, options);
  }
  const { source, proxyUrl } = resolveRoute(runtime, target);
  if (!proxyUrl)
    return dispatchDirectFetch(input, options, deps, runtime, target, source, connectGuard);
  return dispatchProxiedFetch(input, options, deps, runtime, {
    target,
    source,
    proxyUrl,
    context,
    isH3: !!h3,
  });
}

async function dispatchProxiedFetch(
  input: RequestInfo | URL,
  options: FetchWithDispatcherOptions,
  deps: ProxyFetchDeps,
  runtime: ProxyTransportRuntime,
  route: { target: string; source: string; proxyUrl: string; context: unknown; isH3: boolean }
): Promise<Response> {
  const { target, source, proxyUrl, context, isH3 } = route;
  const trafficProxy = source === "context" ? context : proxyUrl;
  if (context && typeof context === "object" && isRelayType((context as { type?: string }).type)) {
    const provider = relayProvider(runtime);
    return sendRelay(input, options, deps, context as RelayConfig, trafficProxy, target, provider);
  }
  const store = runtime.tlsFingerprintContext.getStore();
  if (!isH3 && isTlsSendEligible(input, options, target, store, proxyUrl)) {
    const response = await tryTlsSend(input, options, target, store, proxyUrl, trafficProxy, deps);
    if (response) return response;
  }
  return sendProxy(input, options, deps, proxyUrl, trafficProxy, target, source);
}

/** Provider of the current dispatch, for the SSRF guard on relay redirect hops. */
function relayProvider(runtime: ProxyTransportRuntime): string {
  return runtime.tlsFingerprintContext.getStore()?.provider ?? "";
}

type RelayConfig = { type?: string; host?: string; relayAuth?: string };
function relayRequest(config: RelayConfig, target: string, options: RequestInit) {
  if (!config.relayAuth) {
    const label = config.type === "vercel" ? "Vercel relay" : `${config.type || "Edge"} relay`;
    throw new Error(`${label} configuration error: missing relayAuth`);
  }
  const headers = new Headers(options.headers);
  for (const [key, value] of Object.entries(buildVercelRelayHeaders(target, config.relayAuth)))
    headers.set(key, value);
  // Tells the relay that sendRelay() follows redirects hop by hop; without it the relay follows
  // them itself. It travels as a fragment of the path because every relay deployed so far removes
  // that header and fetch never sends a fragment, so an older relay shows the provider nothing new.
  headers.set("x-relay-path", headers.get("x-relay-path") + "#relay-redirect=manual");
  if (process.env.OMNIROUTE_PROXY_FETCH_DEBUG === "true") {
    console.debug(
      `[ProxyFetch] Routing via ${config.type || "edge"} relay: ${proxyUrlForLogs(config.host ? `https://${config.host}` : "")}`
    );
  }
  return { url: `https://${config.host}`, headers };
}

function relayTimeout(url: string, timeoutMs: number): Error {
  const error = new Error(
    `[ProxyFetch] Relay timed out after ${timeoutMs}ms (${proxyUrlForLogs(url)})`
  ) as Error & { code: string; errorCode: string; statusCode: number };
  error.code = "RELAY_TIMEOUT";
  error.errorCode = "relay_timeout";
  error.statusCode = 504;
  return error;
}

// Stop the response-start timer at headers. Only a model stream needs
// the caller's signal to keep propagating while the response body is read.
function relayAttempt(
  caller: AbortSignal | null | undefined,
  transport: Pick<ReturnType<typeof relayTransport>, "timeoutMs" | "streamCancellation">
) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), transport.timeoutMs);
  const onAbort = () => controller.abort(caller?.reason);
  if (!transport.streamCancellation) caller?.addEventListener("abort", onAbort, { once: true });
  return {
    timeout: controller.signal,
    signal:
      transport.streamCancellation && caller
        ? AbortSignal.any([caller, controller.signal])
        : controller.signal,
    clear() {
      clearTimeout(timer);
      if (!transport.streamCancellation) caller?.removeEventListener("abort", onAbort);
    },
  };
}

const MAX_RELAY_REDIRECTS = 5;

/**
 * `relayRequest()` asks the relay to hand a 3xx back. undici must not follow that Location
 * itself: the hop would skip the relay and carry the x-relay-* headers to the redirect target.
 * So the relay fetch is always "manual"; a "follow" caller is followed hop by hop through the
 * relay, and every hop passes `nextRedirectHop` (SSRF guard, no https -> http, no body re-sent
 * to another origin on 307/308), the same check the direct dispatch loop uses.
 */
async function sendRelay(
  input: RequestInfo | URL,
  options: FetchWithDispatcherOptions,
  deps: ProxyFetchDeps,
  config: RelayConfig,
  trafficProxy: unknown,
  target: string,
  provider: string
): Promise<Response> {
  const mode = options.redirect ?? "follow";
  let url = target;
  let hopOptions: FetchWithDispatcherOptions = { ...options, redirect: "manual" };
  for (let hop = 0; ; hop++) {
    const response = await sendRelayOnce(input, hopOptions, deps, config, trafficProxy, url);
    const location = REDIRECT_STATUSES.has(response.status)
      ? response.headers.get("location")
      : null;
    if (!location || mode === "manual") return response;
    void response.body?.cancel().catch(() => {});
    if (mode === "error") throw new TypeError("fetch failed: redirect refused via relay");
    if (hop >= MAX_RELAY_REDIRECTS) {
      throw new TypeError(`fetch failed: relay stopped after ${MAX_RELAY_REDIRECTS} redirects`);
    }
    ({ url, options: hopOptions } = nextRedirectHop(
      provider,
      hopOptions,
      response.status,
      url,
      location
    ));
  }
}

async function sendRelayOnce(
  input: RequestInfo | URL,
  options: FetchWithDispatcherOptions,
  deps: ProxyFetchDeps,
  config: RelayConfig,
  trafficProxy: unknown,
  target: string
): Promise<Response> {
  const request = relayRequest(config, target, options);
  const responseTimeoutOverride = getResponseTimeoutOverrideMs(options);
  const transport = options[MINIMAX_H3]
    ? minimaxH3RelayTransport()
    : relayTransport(
        config.type,
        options.method,
        request.headers,
        undefined,
        responseTimeoutOverride > 0 ? responseTimeoutOverride : undefined
      );
  const signal = getEffectiveSignal(input, options);
  const send = withPayloadTraffic(
    getUndiciFetch(deps.undiciFetch),
    trafficProxy,
    deps.recordTraffic
  );
  const imageTimeout = dedicatedImageTimeoutMs(input, target, options);
  const max = requestHasNonReplayableBody(input, options) || imageTimeout !== undefined ? 1 : 2;
  let lastError: unknown;
  for (let attempt = 0; attempt < max; attempt++) {
    signal?.throwIfAborted();
    const deadline = relayAttempt(signal, transport);
    try {
      return await send(request.url, {
        ...options,
        headers: request.headers,
        duplex: "half",
        dispatcher: attempt === 0 ? transport.pooled : transport.retry,
        signal: deadline.signal,
      });
    } catch (error) {
      validateRelayRetry(
        error,
        deadline.timeout,
        signal,
        request.url,
        attempt,
        max,
        transport.timeoutMs
      );
      if (!canResendAfterTransportError(input, options, error)) throw error;
      lastError = error;
    } finally {
      deadline.clear();
    }
    await waitForRetry(RETRY_BACKOFF_MS, signal);
  }
  throw lastError;
}

function validateRelayRetry(
  error: unknown,
  signal: AbortSignal,
  caller: AbortSignal | null | undefined,
  url: string,
  attempt: number,
  max: number,
  timeoutMs: number
): void {
  if (signal.aborted && caller?.aborted !== true) throw relayTimeout(url, timeoutMs);
  if (caller?.aborted) throw error;
  if (attempt !== 0 || max <= 1 || !isProxyTransportFailure(error)) throw error;
}

function finalProxyError(error: unknown, proxyUrl: string, target: string, source: string): Error {
  tagProxyUnreachable(error);
  const message = redactProxyDetailsInMessage(
    error instanceof Error ? error.message : String(error)
  );
  const sanitized = sanitizeTransportError(
    error,
    message ? `Proxy request failed: ${message}` : "Proxy request failed",
    "PROXY_REQUEST_FAILED"
  );
  if (sanitized.errorCode === "proxy_unreachable") recordFinalTransportOutcome(proxyUrl, target);
  if (sanitized.causeCode) sanitized.message += ` (cause ${sanitized.causeCode})`;
  console.error(
    `[ProxyFetch] Proxy request failed (${source}, fail-closed; code=${sanitized.code}${sanitized.causeCode ? `; cause=${sanitized.causeCode}` : ""})`
  );
  return sanitized;
}

async function sendProxyAttempt(
  input: RequestInfo | URL,
  options: FetchWithDispatcherOptions,
  deps: ProxyFetchDeps,
  proxyUrl: string,
  trafficProxy: unknown,
  imageTimeout: number | undefined,
  attempt: number
): Promise<Response> {
  const meteredFetch = withPayloadTraffic(
    getUndiciFetch(deps.undiciFetch),
    trafficProxy,
    deps.recordTraffic
  );
  const responseTimeoutOverride = getResponseTimeoutOverrideMs(options);
  return imageTimeout !== undefined
    ? await directFetchWithBoundedResponseStart(
        input,
        {
          ...options,
          dispatcher: getDedicatedImageProxyDispatcher(proxyUrl, imageTimeout),
        },
        meteredFetch,
        imageTimeout
      )
    : await meteredFetch(input, {
        ...options,
        dispatcher:
          responseTimeoutOverride > 0
            ? getResponseTimeoutProxyDispatcher(proxyUrl, responseTimeoutOverride)
            : attempt === 0
              ? createProxyDispatcher(proxyUrl)
              : getProxyRetryDispatcher(proxyUrl),
      });
}

async function sendProxy(
  input: RequestInfo | URL,
  options: FetchWithDispatcherOptions,
  deps: ProxyFetchDeps,
  proxyUrl: string,
  trafficProxy: unknown,
  target: string,
  source: string
): Promise<Response> {
  const signal = getEffectiveSignal(input, options);
  const imageTimeout = dedicatedImageTimeoutMs(input, target, options);
  const max = requestHasNonReplayableBody(input, options) || imageTimeout !== undefined ? 1 : 2;
  let lastError: unknown;
  for (let attempt = 0; attempt < max; attempt++) {
    signal?.throwIfAborted();
    try {
      const response = await sendProxyAttempt(
        input,
        options,
        deps,
        proxyUrl,
        trafficProxy,
        imageTimeout,
        attempt
      );
      recordProxiedSuccess(proxyUrl, target);
      recordProxyDispatcherSuccess(proxyUrl);
      return response;
    } catch (error) {
      if (signal?.aborted) throw error;
      const proxyTransportFailure = isProxyTransportFailure(error);
      if (
        attempt !== 0 ||
        max <= 1 ||
        !proxyTransportFailure ||
        !canResendAfterTransportError(input, options, error)
      ) {
        if (proxyTransportFailure) {
          recordProxyDispatcherFailure(proxyUrl);
        }
        throw finalProxyError(error, proxyUrl, target, source);
      }
      lastError = error;
      await waitForRetry(RETRY_BACKOFF_MS, signal);
    }
  }
  throw lastError;
}
