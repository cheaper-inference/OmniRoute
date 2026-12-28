import type { AntigravityClientProfile } from "../services/antigravityClientProfile.ts";
import { getAppliedProxyContext } from "./appliedProxyContext.ts";
import {
  ANTIGRAVITY_GO_TLS_FLAG,
  AntigravityGoBridgeError,
  hasAntigravityGoBridge,
  sendViaAntigravityGoBridge,
  type AntigravityGoBridgeLike,
  type AntigravityGoTargetMeta,
} from "./antigravityGoTlsClient.ts";
import { sanitizeHeaderValues } from "./headerSanitize.ts";
import { isRelayType } from "./proxyDispatcher.ts";
import {
  getActiveProxyContext,
  isDirectFetchContext,
  resolveProxyForRequest,
} from "./proxyFetch.ts";
import {
  getEffectiveSignal,
  isAmbiguousFailureReplaySafe,
  type FetchWithDispatcherOptions,
} from "./proxyFetchTransportSupport.ts";
import { meterTrafficSend } from "./proxyTrafficTransport.ts";
import { sanitizeTransportError } from "./proxyTransportError.ts";
import { isRegisteredFeatureFlagEnabled } from "./registeredFeatureFlag.ts";
import { withUpstreamStatusCapture } from "./upstreamStatusCapture.ts";

export { ANTIGRAVITY_GO_TLS_FLAG };

const SUPPORTED_GO_PROXY_PROTOCOLS = new Set(["http:", "https:", "socks5:", "socks5h:"]);
const ANTIGRAVITY_PROVIDERS = new Set(["antigravity", "agy"]);

export type AntigravityFetchLike = (
  input: RequestInfo | URL,
  init?: RequestInit
) => Promise<Response>;

export interface AntigravityGoFetchOptions {
  clientProfile?: AntigravityClientProfile | null;
  provider?: string | null;
  fallbackFetch?: AntigravityFetchLike;
  bridgeOverride?: AntigravityGoBridgeLike | null;
}

type AntigravityRequestInit = FetchWithDispatcherOptions & {
  bypassProxyPatch?: boolean;
  pinDns?: boolean;
};

function isStreamLikeBody(body: unknown): boolean {
  return (
    body !== null &&
    body !== undefined &&
    typeof body === "object" &&
    (typeof (body as Record<string, unknown>).getReader === "function" ||
      typeof (body as Record<string, unknown>).stream === "function")
  );
}

function isGoSupportedProxyUrl(proxyUrl: string): boolean {
  try {
    const parsed = new URL(proxyUrl);
    return SUPPORTED_GO_PROXY_PROTOCOLS.has(parsed.protocol.toLowerCase());
  } catch {
    return false;
  }
}

function isGoSupportedConnectGuard(guard: unknown): guard is "public-only" | "block-metadata" {
  return guard === "public-only" || guard === "block-metadata";
}

function shouldStripForGoAutoGzip(value: string): boolean {
  const normalized = value
    .split(",")
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean);
  if (normalized.length === 0) return false;
  // Go net/http automatically sets `Accept-Encoding: gzip` and transparently
  // gunzips when the caller leaves Accept-Encoding unset; stripping Node's
  // default `gzip, deflate, br` or `gzip` prevents double/unhandled compression
  // and keeps the wire header identical to the native Go CLI.
  return (
    (normalized.length === 1 && normalized[0] === "gzip") ||
    normalized.join(",") === "gzip,deflate,br"
  );
}

function readHeaderPairs(headers: HeadersInit): [string, string][] {
  if (headers instanceof Headers) return Array.from(headers.entries());
  if (Array.isArray(headers)) {
    const pairs: [string, string][] = [];
    for (const entry of headers) {
      if (Array.isArray(entry) && entry.length >= 2) {
        pairs.push([String(entry[0]), String(entry[1])]);
      }
    }
    return pairs;
  }
  if (typeof headers !== "object") return [];
  return Object.entries(headers).flatMap<[string, string]>(([name, value]) =>
    value === undefined ? [] : [[name, String(value)]]
  );
}

function serializeHeadersForGo(rawHeaders: HeadersInit | undefined): {
  pairs: [string, string][];
  hasContentType: boolean;
} {
  if (!rawHeaders) return { pairs: [], hasContentType: false };
  const rawPairs = readHeaderPairs(sanitizeHeaderValues(rawHeaders));

  const pairs: [string, string][] = [];
  let hasContentType = false;
  for (const [key, value] of rawPairs) {
    const lower = key.toLowerCase();
    if (lower === "accept-encoding" && shouldStripForGoAutoGzip(value)) {
      continue;
    }
    if (lower === "content-type") {
      hasContentType = true;
    }
    pairs.push([key, value]);
  }
  return { pairs, hasContentType };
}

async function serializeBodyForGo(body: BodyInit | null | undefined): Promise<{
  bytes: Uint8Array | null;
  defaultContentType?: string;
  supported: boolean;
}> {
  if (body === undefined || body === null) {
    return { bytes: null, supported: true };
  }
  if (typeof body === "string") {
    return { bytes: Buffer.from(body, "utf8"), supported: true };
  }
  if (body instanceof URLSearchParams) {
    return {
      bytes: Buffer.from(body.toString(), "utf8"),
      defaultContentType: "application/x-www-form-urlencoded;charset=UTF-8",
      supported: true,
    };
  }
  if (body instanceof ArrayBuffer) {
    return { bytes: new Uint8Array(body), supported: true };
  }
  if (ArrayBuffer.isView(body)) {
    return {
      bytes: new Uint8Array(body.buffer, body.byteOffset, body.byteLength),
      supported: true,
    };
  }
  if (typeof Blob !== "undefined" && body instanceof Blob) {
    const buf = await body.arrayBuffer();
    return {
      bytes: new Uint8Array(buf),
      defaultContentType: body.type || undefined,
      supported: true,
    };
  }
  return { bytes: null, supported: false };
}

function getTargetHref(input: RequestInfo | URL): string | null {
  if (typeof input === "string") return input;
  if (input instanceof URL) return input.href;
  return null;
}

export function isAntigravityGoTlsEnabled(): boolean {
  return isRegisteredFeatureFlagEnabled(ANTIGRAVITY_GO_TLS_FLAG);
}

function supportsBridgeRequest(options: AntigravityRequestInit): boolean {
  return !(
    options.dispatcher ||
    options.bypassProxyPatch ||
    options.pinDns ||
    isDirectFetchContext() ||
    isStreamLikeBody(options.body) ||
    (typeof FormData !== "undefined" && options.body instanceof FormData)
  );
}

function selectBridgeProxy(url: string) {
  const proxyContext = getActiveProxyContext();
  if (
    proxyContext &&
    typeof proxyContext === "object" &&
    isRelayType((proxyContext as { type?: string }).type)
  ) {
    return null;
  }

  const { source, proxyUrl } = resolveProxyForRequest(url);
  if (proxyUrl && !isGoSupportedProxyUrl(proxyUrl)) return null;
  return { proxyUrl, trafficProxy: source === "context" ? proxyContext : proxyUrl };
}

function createBridgeTarget(
  url: string,
  options: AntigravityRequestInit,
  defaultContentType: string | undefined,
  proxyUrl: string | null
): AntigravityGoTargetMeta {
  const { pairs, hasContentType } = serializeHeadersForGo(options.headers);
  if (!hasContentType && defaultContentType) pairs.push(["Content-Type", defaultContentType]);
  return {
    url,
    method: (options.method || "GET").toUpperCase(),
    headers: pairs,
    ...(proxyUrl ? { proxyUrl } : {}),
    ...(options.redirect ? { redirect: options.redirect } : {}),
    ...(!proxyUrl && isGoSupportedConnectGuard(options.connectGuard)
      ? {
          connectGuard: options.connectGuard,
          // Same rule as blocksBenchmarkRange() in src/shared/network/privateHost.ts, so the Go and
          // Node guards agree. Read the env var here: open-sse must not import src/, and the key is
          // a plain env var, not a registered feature flag.
          blockBenchmarkRange: process.env.OMNIROUTE_BLOCK_BENCHMARK_RANGE === "true",
        }
      : {}),
  };
}

async function prepareBridgeRequest(input: RequestInfo | URL, options: AntigravityRequestInit) {
  if (!supportsBridgeRequest(options)) return null;
  const url = getTargetHref(input);
  if (!url) return null;

  const { connectGuard } = options;
  if (
    connectGuard !== undefined &&
    (connectGuard as string) !== "none" &&
    !isGoSupportedConnectGuard(connectGuard)
  ) {
    return null;
  }

  const proxy = selectBridgeProxy(url);
  if (!proxy) return null;

  const body = await serializeBodyForGo(options.body);
  if (!body.supported) return null;
  return {
    body: body.bytes,
    meta: createBridgeTarget(url, options, body.defaultContentType, proxy.proxyUrl),
    trafficProxy: proxy.trafficProxy,
  };
}

function requireSafeBridgeReplay(
  error: unknown,
  input: RequestInfo | URL,
  options: AntigravityRequestInit,
  signal?: AbortSignal | null
): void {
  if (signal?.aborted) throw signal.reason ?? error;

  if (!(error instanceof AntigravityGoBridgeError)) {
    if (isAmbiguousFailureReplaySafe(input, options)) {
      console.warn("[AntigravityGoTls] Unexpected bridge failure; falling back to standard fetch");
      return;
    }
    throw sanitizeTransportError(
      error,
      "Antigravity Go TLS request failed",
      "ANTIGRAVITY_GO_TLS_FAILED"
    );
  }

  if (error.code === "ERR_OUTBOUND_HOST_BLOCKED") {
    throw Object.assign(new Error("Outbound host blocked"), { code: error.code });
  }
  if (error.code === "ERR_REDIRECT_DISALLOWED") {
    throw new TypeError("Failed to fetch");
  }
  if (error.isBridgeUnavailable) return;
  if (error.isPreSend || isAmbiguousFailureReplaySafe(input, options)) {
    console.warn(
      `[AntigravityGoTls] Bridge send failed (${error.code}); falling back to standard fetch`
    );
    return;
  }
  throw sanitizeTransportError(
    error,
    "Antigravity Go TLS request failed; request is not safe to replay",
    "ANTIGRAVITY_GO_TLS_FAILED"
  );
}

/**
 * Dispatch an Antigravity `cli` HTTP request through the optional Go `crypto/tls`
 * HTTP/1.1 sidecar when `ANTIGRAVITY_GO_TLS_TRANSPORT_ENABLED` is enabled and all
 * safety/routing preconditions hold. Gracefully falls back to `fallbackFetch`.
 */
export async function antigravityGoFetch(
  input: RequestInfo | URL,
  options: RequestInit = {},
  antigravityOptions: AntigravityGoFetchOptions = {}
): Promise<Response> {
  const { clientProfile, provider, bridgeOverride } = antigravityOptions;
  const fallbackFetch = antigravityOptions.fallbackFetch ?? fetch;
  if ((clientProfile ?? "cli") !== "cli") return fallbackFetch(input, options);
  if (provider && !ANTIGRAVITY_PROVIDERS.has(provider.toLowerCase())) {
    return fallbackFetch(input, options);
  }
  if (!isAntigravityGoTlsEnabled() || (!bridgeOverride && !hasAntigravityGoBridge())) {
    return fallbackFetch(input, options);
  }

  const reqOptions = options as AntigravityRequestInit;
  const request = await prepareBridgeRequest(input, reqOptions);
  if (!request) return fallbackFetch(input, options);

  const { body, meta, trafficProxy } = request;
  const signal = getEffectiveSignal(input, options);
  const meteredWithStatusCapture = withUpstreamStatusCapture(
    () =>
      meterTrafficSend(trafficProxy, input, reqOptions, async () => {
        const response = bridgeOverride
          ? await bridgeOverride.send(meta, body, signal)
          : await sendViaAntigravityGoBridge(meta, body, signal);
        if (!response) {
          throw new AntigravityGoBridgeError("Antigravity Go TLS sidecar unavailable", {
            code: "ERR_BRIDGE_UNAVAILABLE",
            isPreSend: true,
            isBridgeUnavailable: true,
          });
        }
        return response;
      }),
    () => getAppliedProxyContext().getStore()
  );

  try {
    return await meteredWithStatusCapture();
  } catch (error) {
    requireSafeBridgeReplay(error, input, reqOptions, signal);
    return fallbackFetch(input, options);
  }
}

/**
 * Create a `fetch`-compatible wrapper bound to a specific Antigravity client profile.
 * Non-`cli` profiles pass directly through to `fallbackFetch`.
 */
export function createAntigravityCliFetch(
  clientProfile?: AntigravityClientProfile | null,
  options: Omit<AntigravityGoFetchOptions, "clientProfile"> = {}
): AntigravityFetchLike {
  if (clientProfile !== "cli") {
    return options.fallbackFetch ?? fetch;
  }
  return (input, init) =>
    antigravityGoFetch(input, init, {
      ...options,
      clientProfile: "cli",
    });
}
