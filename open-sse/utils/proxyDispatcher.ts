import "./setupPolyfill.ts";
import { Agent, Pool, ProxyAgent, type Dispatcher } from "undici";
import { decodeUserinfo } from "@/shared/utils/decodeUserinfo";
// Re-exported for open-sse modules (executorProxy) so the src import stays in this one file.
export { decodeUserinfo };
import { getUpstreamTimeoutConfig } from "@/shared/utils/runtimeTimeouts";
import { stripIpv6Brackets, detectIpLiteralFamily, parseProxyFamily } from "./proxyFamily.ts";
import { RELAY_TYPES } from "./relayProxyTypes.ts";
import { createSocksDispatcherWithFamily } from "./socksConnectorWithFamily.ts";
import {
  createRoundRobinDispatcher,
  getDispatcherCache,
  getOrCreateDirectDispatcher,
  setDispatcherCacheEntry,
} from "./proxyDispatcherCache.ts";

export { isRelayType, RELAY_TYPES } from "./relayProxyTypes.ts";
export { __cacheProxyDispatcherForTest, clearDispatcherCache } from "./proxyDispatcherCache.ts";

const SUPPORTED_PROTOCOLS = new Set(["http:", "https:", "socks5:"]);
// Local-egress hostnames: host.docker.internal, *.internal, *.local.
// Match the same shape the proxyFetch.ts isLocalAddress() helper uses for
// PROXY bypass, but narrower on purpose: we only switch dispatcher options
// for mDNS-style hostnames, not RFC1918 IPs (those may still be cloud
// upstreams via a private tunnel). IPv6 brackets are stripped defensively.
const LOCAL_EGRESS_HOSTNAME_REGEX = /(?:^|\.)(?:internal|local)$/i;
const LOCAL_KEEPALIVE_MAX_TIMEOUT_MS = 1000;
const LOCAL_AUTO_SELECT_FAMILY_ATTEMPT_TIMEOUT_MS = 200;

export function isLocalEgressHostname(hostname: string | null | undefined): boolean {
  if (!hostname) return false;
  // Tolerate both bare hostname and URL.host (host:port), and IPv6 brackets.
  const host = hostname.replace(/^\[/, "").replace(/\]$/, "").replace(/:\d+$/, "");
  return LOCAL_EGRESS_HOSTNAME_REGEX.test(host);
}
const DEFAULT_PROXY_DISPATCHER_CONNECTIONS = 32;
const MAX_PROXY_DISPATCHER_CONNECTIONS = 256;
const DEFAULT_HTTP2_DISABLED_HOSTS = "amr-link.open-design.ai";

type SocksDispatcherOptions = {
  type: number;
  host: string;
  port: number;
  userId?: string;
  password?: string;
};
type ProxyConfigObject = {
  type?: string;
  host?: string;
  port?: string | number | null;
  username?: string;
  password?: string;
  family?: string;
};

export function isUpstreamHttp2Enabled(
  env: Record<string, string | undefined> = process.env
): boolean {
  const raw = (env.OMNIROUTE_UPSTREAM_HTTP2_ENABLED ?? "").trim().toLowerCase();
  return !["false", "0", "no", "off"].includes(raw);
}

export function isUpstreamHttp1Only(
  hostname: string | undefined,
  env: Record<string, string | undefined> = process.env
): boolean {
  if (!hostname) return false;
  const entries = (env.OMNIROUTE_UPSTREAM_HTTP2_DISABLED_HOSTS ?? DEFAULT_HTTP2_DISABLED_HOSTS)
    .split(",")
    .map((entry) => entry.trim().toLowerCase().replace(/\.$/, ""))
    .filter(Boolean);
  if (entries.includes("none")) return false;
  if (entries.includes("*")) return true;
  const host = hostname.toLowerCase().replace(/\.$/, "");
  return entries.some((entry) => host === entry || host.endsWith(`.${entry}`));
}

export function getDispatcherOptions(
  hostname?: string,
  env: Record<string, string | undefined> = process.env,
  http1Only = isUpstreamHttp1Only(hostname, env)
) {
  const allowH2 = !http1Only && isUpstreamHttp2Enabled(env);
  const timeouts = getUpstreamTimeoutConfig(env, (message) => {
    console.warn(`[ProxyDispatcher] ${message}`);
  });
  const localEgress = isLocalEgressHostname(hostname);

  return {
    allowH2,
    headersTimeout: timeouts.fetchHeadersTimeoutMs,
    bodyTimeout: timeouts.fetchBodyTimeoutMs,
    connectTimeout: timeouts.fetchConnectTimeoutMs,
    // undici defaults to 16 KB of response headers. A signed-in gemini.google.com
    // page sends ~30 KB (rotated Set-Cookie values), which failed as
    // UND_ERR_HEADERS_OVERFLOW ("fetch failed"). Browsers accept far more.
    maxHeaderSize: 128 * 1024,
    keepAliveTimeout: timeouts.fetchKeepAliveTimeoutMs,
    // Without this, an upstream Keep-Alive: timeout=N header clamps
    // keepAliveTimeout UP to undici's default keepAliveMaxTimeout (600 s),
    // completely overriding the configured 1 s and restoring zombie-socket risk.
    // For local-egress hostnames (host.docker.internal / *.internal / *.local)
    // Docker Desktop's NAT silently drops idle keep-alive sockets well inside
    // the default window, so cap keep-alive at 1 s on that path to force fresh
    // sockets before the next request lands on a stale one.
    keepAliveMaxTimeout: localEgress
      ? LOCAL_KEEPALIVE_MAX_TIMEOUT_MS
      : timeouts.fetchKeepAliveTimeoutMs,
    // 9router#1237: RFC 8305 Happy Eyeballs. undici does not
    // enable it by default, so when DNS returns both AAAA (IPv6) and A (IPv4)
    // and the IPv6 route is broken (e.g. NAT64 `64:ff9b::` without routing),
    // the direct egress connect hangs until ETIMEDOUT — even though `curl`
    // (which has Happy Eyeballs) reaches the same host. Race both families and
    // use whichever connects first. The proxy path pins family via `proxyTls`
    // and ProxyAgent ignores `connect`, so this only affects direct egress.
    // undici types `connect` as a union whose TcpNetConnectOpts member nominally
    // requires `port`; at runtime undici merges these into net.connect (the origin
    // already carries host:port), so the partial pin is valid — cast to suppress
    // the spurious missing-`port` error, mirroring the `proxyTls` cast below.
    // Local-egress path shortens the per-family attempt to 200 ms because the
    // IPv6 route to host.docker.internal is dead inside the container (verified
    // 2026-09-21) and the default 1 s wait is pure latency on every healthy request.
    connect: {
      allowH2,
      autoSelectFamily: true,
      autoSelectFamilyAttemptTimeout: localEgress
        ? LOCAL_AUTO_SELECT_FAMILY_ATTEMPT_TIMEOUT_MS
        : 1000,
    } as ProxyAgent.Options["proxyTls"],
  };
}

export function getProxyDispatcherConnectionLimit(
  env: Record<string, string | undefined> = process.env
): number {
  const raw = env.OMNIROUTE_PROXY_DISPATCHER_CONNECTIONS;
  if (raw == null || raw.trim() === "") return DEFAULT_PROXY_DISPATCHER_CONNECTIONS;

  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < 1) {
    console.warn(
      `[ProxyDispatcher] Invalid OMNIROUTE_PROXY_DISPATCHER_CONNECTIONS="${raw}". Using default ${DEFAULT_PROXY_DISPATCHER_CONNECTIONS}.`
    );
    return DEFAULT_PROXY_DISPATCHER_CONNECTIONS;
  }

  return Math.min(Math.floor(parsed), MAX_PROXY_DISPATCHER_CONNECTIONS);
}

function getProxyDispatcherOptions(env: Record<string, string | undefined> = process.env) {
  const options = getDispatcherOptions(undefined, env);
  // #9100: restore keep-alive on the proxy path. The previous hard-coded
  // keepAliveTimeout: 1 (1ms) destroyed the pooled socket right after every
  // response, forcing a fresh TCP+TLS+CONNECT handshake per request. Proxies
  // that throttle connection churn then serialized concurrent requests behind
  // ~30s stalls (5 concurrent → 1 fast + 4× ~29.5s). The socket now stays
  // alive for at least 30s (the default fetchKeepAliveTimeoutMs is 4s), and
  // keepAliveMaxTimeout is raised so an upstream Keep-Alive header cannot
  // clamp it back down to a sub-second value.
  //
  // Stale pooled sockets (a proxy that silently drops idle ones) are recovered
  // by the retry-once-with-fresh-socket path in proxyFetch.ts (mirrors the
  // direct-path #4252 fix) instead of by killing all idle sockets after 1ms.
  //
  // pipelining 1: with more, a second request waits on a socket whose HTTP/1.1 stream is open.
  return {
    ...options,
    // ProxyAgent ignores connect and builds both TLS hops separately (#15313).
    requestTls: { allowH2: options.allowH2 },
    proxyTls: { allowH2: options.allowH2 },
    connections: getProxyDispatcherConnectionLimit(env),
    keepAliveTimeout: Math.max(options.keepAliveTimeout, 30_000),
    keepAliveMaxTimeout: Math.max(options.keepAliveMaxTimeout, 60_000),
    pipelining: 1,
  };
}

export function getDefaultDispatcherConnectionLimit(
  env: Record<string, string | undefined> = process.env
): number {
  const raw = env.OMNIROUTE_DIRECT_DISPATCHER_CONNECTIONS;
  if (raw == null || raw.trim() === "") return DEFAULT_PROXY_DISPATCHER_CONNECTIONS;

  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < 1) {
    console.warn(
      `[ProxyDispatcher] Invalid OMNIROUTE_DIRECT_DISPATCHER_CONNECTIONS="${raw}". Using default ${DEFAULT_PROXY_DISPATCHER_CONNECTIONS}.`
    );
    return DEFAULT_PROXY_DISPATCHER_CONNECTIONS;
  }

  return Math.min(Math.floor(parsed), MAX_PROXY_DISPATCHER_CONNECTIONS);
}

function getDefaultDispatcherOptions(env: Record<string, string | undefined> = process.env) {
  const options = getDispatcherOptions(undefined, env);
  // #4580 — On the direct egress path, undici's default pipelining (1) let a long
  // SSE stream monopolize the single pooled socket per origin. Keep the public
  // connection-limit option here, but getDefaultDispatcher() fans it out across
  // independent one-connection Agents; in production traces, one multi-connection
  // Agent could still queue same-origin Codex streams behind prior trailers.
  return {
    ...options,
    connections: getDefaultDispatcherConnectionLimit(env),
    pipelining: 0,
  };
}

function createRoundRobinDirectDispatcher(connectionLimit: number, hostname?: string): Dispatcher {
  const baseOptions = getDispatcherOptions(hostname);
  const perAgentOptions = {
    ...baseOptions,
    connections: 1,
    pipelining: 0,
  };
  const dispatchers = Array.from({ length: connectionLimit }, () => new Agent(perAgentOptions));
  return createRoundRobinDispatcher(dispatchers);
}

export function getDefaultDispatcher(hostname?: string): Dispatcher {
  const scope = isLocalEgressHostname(hostname) ? "local" : "cloud";
  return getOrCreateDirectDispatcher(scope, "default", isUpstreamHttp1Only(hostname), () =>
    createRoundRobinDirectDispatcher(getDefaultDispatcherConnectionLimit(), hostname)
  );
}

/**
 * Dispatcher for RETRYING a direct request that just failed with a transient
 * socket error (UND_ERR_SOCKET / "other side closed" / ECONNRESET).
 *
 * The default direct dispatcher pools keep-alive sockets for up to
 * `fetchKeepAliveTimeoutMs` (4 s). Edges such as nvidia / opencode-zen silently
 * close idle keep-alive sockets within that window, so the next request that
 * reuses the pooled socket fails — and these failures arrive in bursts (#4252).
 * Retrying on the SAME pooled dispatcher can grab ANOTHER stale socket, so the
 * retry uses this no-keep-alive / no-pipelining dispatcher (mirroring the proxy
 * dispatcher mitigation) to force a fresh socket. Healthy keep-alive reuse on
 * the first attempt is preserved — only the retry pays the fresh-socket cost.
 *
 * Local-egress hostnames (host.docker.internal / *.internal / *.local) route
 * to a parallel retry cache so a fresh-socket retry cannot pick up a stale
 * socket from the cloud-upstream pool.
 */
export function getRetryDispatcher(hostname?: string): Dispatcher {
  const scope = isLocalEgressHostname(hostname) ? "local" : "cloud";
  return getOrCreateDirectDispatcher(
    scope,
    "retry",
    isUpstreamHttp1Only(hostname),
    () =>
      new Agent({
        ...getDispatcherOptions(hostname),
        keepAliveTimeout: 1,
        keepAliveMaxTimeout: 1,
        pipelining: 0,
      })
  );
}

/** Let the per-attempt watchdog fire before Undici's header or body idle timer. */
export function imageDispatcherTimeoutMs(responseStartTimeoutMs: number): number {
  return Math.max(60_000, responseStartTimeoutMs + 60_000);
}

/**
 * Dedicated image generation can take several minutes before returning headers.
 * Its undici transport limits must exceed the image-specific response-start watchdog:
 * generic model routes on this host deliberately use far shorter timeouts.
 * Use a fresh-socket configuration; never replay an image generation POST.
 * Keyed by the provider's response-start budget.
 */
const dedicatedImageDispatchers = new Map<number, Dispatcher>();
export function getDedicatedImageDispatcher(responseStartTimeoutMs: number): Dispatcher {
  const timeoutMs = imageDispatcherTimeoutMs(responseStartTimeoutMs);
  let dispatcher = dedicatedImageDispatchers.get(timeoutMs);
  if (!dispatcher) {
    const defaults = getDispatcherOptions();
    dispatcher = new Agent({
      ...defaults,
      headersTimeout: Math.max(defaults.headersTimeout, timeoutMs),
      bodyTimeout: Math.max(defaults.bodyTimeout, timeoutMs),
      keepAliveTimeout: 1,
      keepAliveMaxTimeout: 1,
      pipelining: 0,
      // HTTP/2 multiplexes POSTs even with pipelining disabled. undici's Pool lets
      // connect.allowH2 override the top-level option, so both must be pinned.
      allowH2: false,
      connect: { ...defaults.connect, allowH2: false },
    });
    dedicatedImageDispatchers.set(timeoutMs, dispatcher);
  }
  return dispatcher;
}

/**
 * Extract the port from a proxy URL string before URL parsing.
 * `new URL("http://host:80")` strips port 80 since it's the HTTP default,
 * but proxy servers commonly listen on port 80/443, so we need to preserve it.
 */
function extractExplicitPort(urlStr: string): string | null {
  try {
    const idx = urlStr.indexOf("://");
    if (idx === -1) return null;
    const authorityStart = idx + 3;
    const authorityEnd = urlStr.indexOf("/", authorityStart);
    const authority =
      authorityEnd === -1
        ? urlStr.slice(authorityStart)
        : urlStr.slice(authorityStart, authorityEnd);
    const lastColon = authority.lastIndexOf(":");
    const atSign = authority.lastIndexOf("@");
    if (lastColon !== -1 && lastColon > atSign) {
      const portStr = authority.slice(lastColon + 1);
      if (/^\d+$/.test(portStr)) {
        const port = Number(portStr);
        if (Number.isInteger(port) && port >= 1 && port <= 65535) return String(port);
      }
    }
  } catch {}
  return null;
}

function defaultPortForProtocol(protocol: string): string {
  if (protocol === "https:" || protocol === "wss:") return "443";
  if (protocol === "socks5:") return "1080";
  return "8080";
}

function normalizePort(port: string | number | null | undefined, protocol: string): string {
  if (!port) return defaultPortForProtocol(protocol);
  const parsed = Number(port);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error("[ProxyDispatcher] Invalid proxy port");
  }
  return String(parsed);
}

/**
 * Build a proxy URL string manually from parsed URL components.
 * We cannot use URL.toString() because the URL serializer silently strips
 * default ports (80 for http, 443 for https). Proxy servers commonly
 * listen on these ports, so we must always include the port explicitly.
 */
function buildProxyUrlString(parsed: URL, port: string): string {
  const auth = parsed.username || parsed.password ? `${parsed.username}:${parsed.password}@` : "";
  return `${parsed.protocol}//${auth}${parsed.hostname}:${port}`;
}

/**
 * SOCKS5 proxy support defaults ON (opt-OUT). A fresh deploy with no env set
 * should honour SOCKS5 proxies out of the box — they were silently rejected
 * before (default OFF), making accounts fall back to the host IP. Only an
 * explicit falsey value (false/0/no/off) disables it.
 */
export function isSocks5ProxyEnabled(): boolean {
  const raw = (process.env.ENABLE_SOCKS5_PROXY ?? "").trim().toLowerCase();
  return !["false", "0", "no", "off"].includes(raw);
}

/**
 * Fresh-socket direct dispatcher for a request that needs a longer response
 * window than the shared direct defaults (e.g. synchronous long video
 * generations). Callers without a response-timeout override keep the shared
 * pooled dispatchers.
 */
export function getResponseTimeoutDispatcher(
  responseTimeoutMs: number,
  hostname?: string
): Dispatcher {
  const timeoutMs = Math.max(60_000, responseTimeoutMs + 60_000);
  const key = `response-timeout-direct:${timeoutMs}:${hostname ?? ""}`;
  const dispatcherCache = getDispatcherCache();
  const cached = dispatcherCache.get(key);
  if (cached) return cached;
  const defaults = getDispatcherOptions(hostname);
  const dispatcher = new Agent({
    ...defaults,
    headersTimeout: Math.max(defaults.headersTimeout, timeoutMs),
    bodyTimeout: Math.max(defaults.bodyTimeout, timeoutMs),
    keepAliveTimeout: 1,
    keepAliveMaxTimeout: 1,
    pipelining: 0,
    allowH2: false,
    connect: { ...defaults.connect, allowH2: false },
  });
  const winner = dispatcherCache.get(key);
  if (winner) {
    void dispatcher.close().catch(() => {});
    return winner;
  }
  setDispatcherCacheEntry(key, dispatcher);
  return dispatcher;
}

export function proxyUrlForLogs(proxyUrl: string): string {
  const explicitPort = extractExplicitPort(proxyUrl);
  const parsed = new URL(proxyUrl);
  const port = explicitPort || parsed.port || defaultPortForProtocol(parsed.protocol);
  return `${parsed.protocol}//${parsed.hostname}:${port}`;
}

export function normalizeProxyUrl(
  proxyUrl: string,
  source = "proxy",
  { allowSocks5 = isSocks5ProxyEnabled() } = {}
): string {
  // Strip a trailing synthetic `?family=ipv4|ipv6` marker BEFORE anything else.
  // `extractExplicitPort` slices the authority off the raw string, so a marker
  // turns the port substring into e.g. `80?family=ipv6`, which fails the digit
  // test and silently falls back to the default port (8080 for http) — rewriting
  // an http:80 proxy to :8080. We work on the marker-free string for both port
  // extraction and URL parsing, then re-append the marker exactly once below.
  const familyMatch = proxyUrl.match(/\?family=(ipv4|ipv6)$/);
  const familySuffix = familyMatch ? familyMatch[0] : "";
  const baseUrl = familySuffix ? proxyUrl.slice(0, -familySuffix.length) : proxyUrl;

  // Extract the explicit port from the raw URL string BEFORE parsing,
  // because `new URL()` silently strips default ports (80 for http,
  // 443 for https), which are valid and common for proxy servers.
  const explicitPort = extractExplicitPort(baseUrl);

  let parsed;
  try {
    parsed = new URL(baseUrl);
  } catch {
    throw new Error(`[ProxyDispatcher] Invalid ${source} URL`);
  }

  if (!SUPPORTED_PROTOCOLS.has(parsed.protocol)) {
    throw new Error(
      `[ProxyDispatcher] Unsupported ${source} protocol: ${parsed.protocol.replace(":", "")}`
    );
  }
  if (parsed.protocol === "socks5:" && !allowSocks5) {
    throw new Error(
      "[ProxyDispatcher] SOCKS5 proxy is disabled (remove ENABLE_SOCKS5_PROXY=false to enable — it is ON by default)"
    );
  }
  if (!parsed.hostname) {
    throw new Error(`[ProxyDispatcher] Invalid ${source} host`);
  }

  // Use the explicit port from the raw string if present, otherwise apply default.
  const port = explicitPort || normalizePort(parsed.port, parsed.protocol);

  // Build the URL string manually instead of using parsed.toString(),
  // which would strip default ports (80/443) and break the proxy connection.
  // Preserve a synthetic `?family=` directive (the only query param we emit)
  // so the connect-family pin survives normalization and reaches the dispatcher.
  // The directive may arrive either as the stripped trailing marker (familySuffix)
  // or as an inline query on `baseUrl`; resolve both, append the marker once.
  const fam = parseProxyFamily(
    (familyMatch ? familyMatch[1] : parsed.searchParams.get("family")) ?? undefined
  );
  const base = buildProxyUrlString(parsed, port);
  return fam === "auto" ? base : `${base}?family=${fam}`;
}

export function buildVercelRelayHeaders(
  targetUrl: string,
  relayAuth: string
): Record<string, string> {
  const parsed = new URL(targetUrl);
  return {
    "x-relay-target": `${parsed.protocol}//${parsed.host}`,
    "x-relay-path": parsed.pathname + parsed.search,
    "x-relay-auth": relayAuth,
  };
}

// Vercel + Deno Deploy share the same x-relay-{target,path,auth} envelope.
// Use this alias when the call is intentionally backend-agnostic; the named
// vercel-specific export above stays for direct callers that already use it.
export const buildRelayHeaders = buildVercelRelayHeaders;

export function proxyConfigToUrl(
  proxyConfig: unknown,
  { allowSocks5 = isSocks5ProxyEnabled() } = {}
): string | null {
  if (!proxyConfig) return null;

  if (typeof proxyConfig === "string") {
    return normalizeProxyUrl(proxyConfig, "context proxy", { allowSocks5 });
  }

  if (typeof proxyConfig !== "object" || Array.isArray(proxyConfig)) {
    throw new Error("[ProxyDispatcher] Invalid context proxy config");
  }

  const config = proxyConfig as ProxyConfigObject;

  // Partial / empty config object — treat as no proxy instead of crashing
  if (!config.host) return null;
  const type = String(config.type || "http").toLowerCase();

  // Edge-relay entries (vercel / deno / cloudflare) carry the relay URL in
  // `host` — no dispatcher needed; callers should use buildRelayHeaders() and
  // fetch the relay endpoint directly. All relay types share the exact same
  // x-relay-target / x-relay-path / x-relay-auth header spec (only the
  // deployment target differs).
  if (RELAY_TYPES.has(type)) {
    return config.host ? `https://${config.host}` : null;
  }

  const protocol = `${type}:`;

  if (!SUPPORTED_PROTOCOLS.has(protocol)) {
    throw new Error(`[ProxyDispatcher] Unsupported context proxy protocol: ${type}`);
  }
  if (protocol === "socks5:" && !allowSocks5) {
    throw new Error(
      "[ProxyDispatcher] SOCKS5 proxy is disabled (remove ENABLE_SOCKS5_PROXY=false to enable — it is ON by default)"
    );
  }

  const port = normalizePort(config.port, protocol);

  // Build the URL string manually to preserve the port through normalization.
  const auth =
    config.username || config.password
      ? `${encodeURIComponent(config.username || "")}:${encodeURIComponent(config.password || "")}@`
      : "";

  const proxyUrlStr = `${type}://${auth}${config.host}:${port}`;

  const fam = parseProxyFamily(config.family);
  const normalized = normalizeProxyUrl(proxyUrlStr, "context proxy", { allowSocks5 });
  return fam === "auto" ? normalized : `${normalized}?family=${fam}`;
}

/** Resolve the concrete connect family for a proxy URL, fail-closed on contradictions. */
function resolveDispatcherFamily(parsed: URL): 4 | 6 | null {
  const directive = parseProxyFamily(parsed.searchParams.get("family") ?? undefined);
  const literal = detectIpLiteralFamily(parsed.hostname);
  if (directive === "auto") return literal;
  const want = directive === "ipv6" ? 6 : 4;
  if (literal !== null && literal !== want) {
    throw new Error(
      `[ProxyDispatcher] Proxy family directive ${directive} contradicts ${literal === 6 ? "IPv6" : "IPv4"} literal host`
    );
  }
  return want;
}

/** Test-only accessor for the resolved family. */
export function __resolveDispatcherFamilyForTest(proxyUrl: string): 4 | 6 | null {
  return resolveDispatcherFamily(new URL(proxyUrl));
}

/** Test-only accessor for proxy dispatcher pool options. */
export function __getProxyDispatcherOptionsForTest(
  env: Record<string, string | undefined> = process.env
) {
  return getProxyDispatcherOptions(env);
}

export function __getDefaultDispatcherOptionsForTest(
  env: Record<string, string | undefined> = process.env
) {
  return getDefaultDispatcherOptions(env);
}

/** Test-only accessor for the hostname-branched dispatcher options (local-egress shortening). */
export function __getDispatcherOptionsForTest(hostname?: string) {
  return getDispatcherOptions(hostname);
}

export function __createRoundRobinDispatcherForTest(dispatchers: Dispatcher[]): Dispatcher {
  return createRoundRobinDispatcher(dispatchers);
}

/**
 * `Proxy-Authorization` value for an HTTP(S) proxy URL carrying userinfo, or null.
 *
 * undici's ProxyAgent builds this header itself with a bare `decodeURIComponent` on the
 * URL's username/password, which throws `URIError` for a credential holding a literal
 * `%` (e.g. `pa%ss`) — the dispatcher could not even be constructed. We build the same
 * header (same `Basic base64(user:pass)` / `user:` shapes undici emits) with the guarded
 * decoder and hand it over as `token`, so undici never decodes. Correctly encoded
 * credentials (`user%40corp`) produce exactly the header undici produced before.
 */
function buildProxyAuthorizationToken(parsed: URL): string | null {
  if (!parsed.username) return null;
  const user = decodeUserinfo(parsed.username);
  const pass = parsed.password ? decodeUserinfo(parsed.password) : "";
  return `Basic ${Buffer.from(`${user}:${pass}`).toString("base64")}`;
}

function createIpProxyClient(origin: URL, options: Pool.Options): Pool {
  const { connect } = options;
  if (typeof connect !== "function") return new Pool(origin, options);

  return new Pool(origin, {
    ...options,
    connect(parameters, callback) {
      // ProxyAgent passes the proxy hostname as SNI even when it is an IP
      // literal. Node 26 rejects that. Keep the connector's hostname so TLS
      // still verifies the proxy certificate against the IP address.
      const { servername } = parameters;
      connect(
        {
          ...parameters,
          servername: detectIpLiteralFamily(servername ?? "") === null ? servername : undefined,
        },
        callback
      );
    },
  });
}

/**
 * Build a ProxyAgent / socks dispatcher for a normalized proxy URL using the
 * given options. Shared by the pooled dispatcher (keep-alive)
 * and the retry dispatcher (fresh no-keep-alive socket, mirrors #4252).
 */
function buildProxyDispatcher(
  normalizedUrl: string,
  options: ReturnType<typeof getProxyDispatcherOptions>
): Dispatcher {
  const parsed = new URL(normalizedUrl);
  const family = resolveDispatcherFamily(parsed);
  parsed.searchParams.delete("family");
  const cleanUri = normalizedUrl.replace(/\?family=(ipv4|ipv6)$/, "");
  const explicitPort = extractExplicitPort(cleanUri);
  const port = explicitPort || normalizePort(parsed.port, parsed.protocol);

  if (parsed.protocol === "socks5:") {
    const socksOptions: SocksDispatcherOptions = {
      type: 5,
      host: stripIpv6Brackets(parsed.hostname),
      port: Number(port),
    };
    if (parsed.username) socksOptions.userId = decodeUserinfo(parsed.username);
    if (parsed.password) socksOptions.password = decodeUserinfo(parsed.password);
    return createSocksDispatcherWithFamily(
      socksOptions as unknown as Parameters<typeof createSocksDispatcherWithFamily>[0],
      family,
      // With SOCKS/HTTP1 pipelining, a quota timeout can close the socket
      // carrying an unrelated active stream. Cap pipelining at 1 to prevent
      // this, preserving 0 so retries continue to use fresh connections.
      { ...options, pipelining: Math.min(options.pipelining, 1) }
    );
  }

  // ProxyAgent omits `connect`; the client->proxy socket is built from `proxyTls`.
  // undici 8.4.1 types `proxyTls?: buildConnector.BuildOptions`, a union whose
  // `TcpNetConnectOpts` member nominally requires `port` — so TS rejects a bare
  // `{ family, autoSelectFamily }` pin. At runtime undici merges these options into
  // net.connect (the uri already carries the host:port), so the partial pin is
  // valid; the cast suppresses the spurious missing-`port` error.
  const proxyAuthorization = buildProxyAuthorizationToken(parsed);
  const usesIpHttpsProxy =
    parsed.protocol === "https:" && detectIpLiteralFamily(parsed.hostname) !== null;
  return new ProxyAgent({
    uri: cleanUri,
    // undici 8.6+ forwards plain-HTTP requests through the proxy as an origin
    // request (GET http://host/…) instead of a CONNECT tunnel; upstream proxies
    // that only speak CONNECT then reject it (501). OmniRoute tunnels ALL proxied
    // traffic (HTTP + HTTPS) via CONNECT, so force tunneling. Unknown option on
    // undici <8.6 → silently ignored (that version already tunneled by default).
    proxyTunnel: true,
    ...options,
    ...(proxyAuthorization ? { token: proxyAuthorization } : {}),
    ...(usesIpHttpsProxy ? { clientFactory: createIpProxyClient } : {}),
    ...(family !== null
      ? {
          proxyTls: {
            ...options.proxyTls,
            family,
            autoSelectFamily: false,
          } as ProxyAgent.Options["proxyTls"],
        }
      : {}),
  });
}

export function createProxyDispatcher(proxyUrl: string): Dispatcher {
  const normalizedUrl = normalizeProxyUrl(proxyUrl, "proxy dispatcher");
  const dispatcherCache = getDispatcherCache();

  let dispatcher = dispatcherCache.get(normalizedUrl);
  if (dispatcher) return dispatcher;

  dispatcher = buildProxyDispatcher(normalizedUrl, getProxyDispatcherOptions());

  // A concurrent caller may have built + cached the same URL while we were
  // building. If so, drop our duplicate (avoid leaking sockets) and reuse theirs.
  const winner = dispatcherCache.get(normalizedUrl);
  if (winner) {
    void dispatcher.close().catch(() => {});
    return winner;
  }
  setDispatcherCacheEntry(normalizedUrl, dispatcher);
  return dispatcher;
}

/**
 * Dispatcher for RETRYING a proxied request that just failed with a transient
 * socket error. Mirrors {@link getRetryDispatcher} for the direct path (#4252):
 * the retry forces a FRESH socket by disabling keep-alive and pipelining, so a
 * stale pooled socket (a proxy that silently dropped it) is recovered instead
 * of re-hitting the dead connection. Cached per normalized proxy URL.
 */
export function getProxyRetryDispatcher(proxyUrl: string): Dispatcher {
  const normalizedUrl = normalizeProxyUrl(proxyUrl, "proxy dispatcher");
  const dispatcherCache = getDispatcherCache();
  const retryKey = `retry:${normalizedUrl}`;

  let dispatcher = dispatcherCache.get(retryKey);
  if (dispatcher) return dispatcher;

  dispatcher = buildProxyDispatcher(normalizedUrl, {
    ...getProxyDispatcherOptions(),
    // Retry needs exactly one fresh socket (not the inherited connection pool).
    connections: 1,
    keepAliveTimeout: 1,
    keepAliveMaxTimeout: 1,
    pipelining: 0,
  });

  const winner = dispatcherCache.get(retryKey);
  if (winner) {
    void dispatcher.close().catch(() => {});
    return winner;
  }
  setDispatcherCacheEntry(retryKey, dispatcher);
  return dispatcher;
}

/** Isolated proxy transport for long-running, non-replayable image operations. */
export function getDedicatedImageProxyDispatcher(
  proxyUrl: string,
  responseStartTimeoutMs: number
): Dispatcher {
  const normalizedUrl = normalizeProxyUrl(proxyUrl, "proxy dispatcher");
  const timeoutMs = imageDispatcherTimeoutMs(responseStartTimeoutMs);
  // Keep the existing cache namespace so evictProxyDispatcher covers both providers.
  const key = "codex-image:" + timeoutMs + ":" + normalizedUrl;
  const dispatcherCache = getDispatcherCache();
  const cached = dispatcherCache.get(key);
  if (cached) return cached;
  const defaults = getProxyDispatcherOptions();
  const dispatcher = buildProxyDispatcher(normalizedUrl, {
    ...defaults,
    headersTimeout: Math.max(defaults.headersTimeout, timeoutMs),
    bodyTimeout: Math.max(defaults.bodyTimeout, timeoutMs),
    keepAliveTimeout: 1,
    keepAliveMaxTimeout: 1,
    pipelining: 0,
    allowH2: false,
    requestTls: { ...defaults.requestTls, allowH2: false },
    proxyTls: { ...defaults.proxyTls, allowH2: false },
  });
  const winner = dispatcherCache.get(key);
  if (winner) {
    void dispatcher.close().catch(() => {});
    return winner;
  }
  setDispatcherCacheEntry(key, dispatcher);
  return dispatcher;
}

export {
  getDedicatedImageDispatcher as getDedicatedCodexImageDispatcher,
  getDedicatedImageProxyDispatcher as getDedicatedCodexImageProxyDispatcher,
};

/** Test-only: returns the SOCKS dispatcher options that would be built for a URL. */
export function __getSocksOptionsForTest(proxyUrl: string): SocksDispatcherOptions {
  const normalizedUrl = normalizeProxyUrl(proxyUrl, "proxy dispatcher");
  const parsed = new URL(normalizedUrl);
  parsed.searchParams.delete("family");
  const explicitPort = extractExplicitPort(normalizedUrl);
  const port = explicitPort || normalizePort(parsed.port, parsed.protocol);
  const socksOptions: SocksDispatcherOptions = {
    type: 5,
    host: stripIpv6Brackets(parsed.hostname),
    port: Number(port),
  };
  if (parsed.username) socksOptions.userId = decodeUserinfo(parsed.username);
  if (parsed.password) socksOptions.password = decodeUserinfo(parsed.password);
  return socksOptions;
}

/**
 * Proxy dispatcher variant for a per-request response-timeout override. Mirrors
 * getDedicatedCodexImageProxyDispatcher's no-keep-alive, HTTP/1-only shape.
 */
export function getResponseTimeoutProxyDispatcher(
  proxyUrl: string,
  responseTimeoutMs: number
): Dispatcher {
  const normalizedUrl = normalizeProxyUrl(proxyUrl, "proxy dispatcher");
  const timeoutMs = Math.max(60_000, responseTimeoutMs + 60_000);
  const key = "response-timeout:" + timeoutMs + ":" + normalizedUrl;
  const dispatcherCache = getDispatcherCache();
  const cached = dispatcherCache.get(key);
  if (cached) return cached;
  const defaults = getProxyDispatcherOptions();
  const dispatcher = buildProxyDispatcher(normalizedUrl, {
    ...defaults,
    headersTimeout: Math.max(defaults.headersTimeout, timeoutMs),
    bodyTimeout: Math.max(defaults.bodyTimeout, timeoutMs),
    keepAliveTimeout: 1,
    keepAliveMaxTimeout: 1,
    pipelining: 0,
    allowH2: false,
    requestTls: { ...defaults.requestTls, allowH2: false },
    proxyTls: { ...defaults.proxyTls, allowH2: false },
  });
  const winner = dispatcherCache.get(key);
  if (winner) {
    void dispatcher.close().catch(() => {});
    return winner;
  }
  setDispatcherCacheEntry(key, dispatcher);
  return dispatcher;
}
