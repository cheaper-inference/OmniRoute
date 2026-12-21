// Shared media download implementation for engine handlers and application callers.
import { isIP } from "node:net";
import dns from "node:dns";
import {
  type OutboundUrlGuardMode,
  isPrivateHost,
  parseAndValidateNonMetadataUrl,
  parseAndValidatePublicUrl,
  parseOutboundUrl,
} from "@/shared/network/outboundUrlGuard";
import { getProviderOutboundGuard } from "@/shared/network/outboundUrlGuardPolicy";
import { resolveProxyForRequest } from "./proxyFetch.ts";
// #12569: `createPinnedFetch` now lives in the shared `dnsPinnedFetch.ts` module so the
// webhook outbound-URL guard can reuse the exact same connection-pinning mechanism instead of
// duplicating it. Re-exported here for backward compatibility with existing importers of
// `@/shared/network/remoteImageFetch`.
import { createPinnedFetch } from "@/shared/network/dnsPinnedFetch";

// Re-exported so open-sse callers reuse the one public-URL check without a new open-sse -> src edge.
export { createPinnedFetch, parseAndValidatePublicUrl };

const DEFAULT_MAX_REMOTE_IMAGE_BYTES = 20 * 1024 * 1024;
const DEFAULT_MAX_REDIRECTS = 3;
const DEFAULT_TIMEOUT_MS = 15000;

/**
 * Minimal DNS lookup contract — matches the shape returned by
 * `node:dns/promises`.lookup(host, { all: true }). Exposed as an option so
 * tests can inject a fake resolver without touching real DNS.
 */
export type RemoteImageLookup = (
  hostname: string
) => Promise<Array<{ address: string; family: number }>>;

export interface RemoteImageFetchOptions {
  /** Require HTTPS for the initial URL and every redirect hop. Default false for compatibility. */
  enforceHttps?: boolean;
  fetchImpl?: typeof fetch;
  /** Pin the network connection to a DNS answer that passed validation. */
  pinDns?: boolean;
  /**
   * With `pinDns`, pin only a direct connection. A pinned connection goes straight to the checked
   * address, so a request that a proxy should carry keeps the proxied fetch instead. The proxy
   * resolves the name itself: a local lookup failure is then no reason to refuse the request, but
   * a private answer still is. Decided at every hop, because NO_PROXY can differ between hosts.
   */
  pinDirectOnly?: boolean;
  guard?: OutboundUrlGuardMode;
  maxBytes?: number;
  /**
   * Decides this body's byte limit from its first bytes: called once, with at least
   * `REMOTE_MEDIA_HEAD_BYTES` of the body, or the whole body when it is shorter. The result can
   * keep or lower `maxBytes`, never raise it.
   */
  resolveMaxBytes?: (head: Buffer) => number;
  maxRedirects?: number;
  signal?: AbortSignal;
  timeoutMs?: number;
  /**
   * DNS resolver used for the rebinding guard. Defaults to
   * `dns.promises.lookup(host, { all: true })`. Tests can pass a fake.
   */
  lookup?: RemoteImageLookup;
}

export interface RemoteImageFetchResult {
  buffer: Buffer<ArrayBuffer>;
  contentType: string;
  url: string;
}

/** Generic aliases for non-image callers that need the same SSRF/bounds policy. */
export type RemoteMediaFetchOptions = RemoteImageFetchOptions;
export type RemoteMediaFetchResult = RemoteImageFetchResult;

function validateRemoteImageUrl(input: string | URL, guard: OutboundUrlGuardMode) {
  if (guard === "public-only") return parseAndValidatePublicUrl(input);
  if (guard === "block-metadata") return parseAndValidateNonMetadataUrl(input);
  return parseOutboundUrl(input);
}

function requireHttps(url: URL, enabled: boolean): URL {
  if (enabled && url.protocol !== "https:") {
    throw new Error("Remote media requires HTTPS at every redirect hop");
  }
  return url;
}

const defaultLookup: RemoteImageLookup = (hostname) => dns.promises.lookup(hostname, { all: true });

/** Resolve every answer, reject the host if any answer is private, then return
 * the validated addresses so the caller can bind the connection to one of them. */
async function assertHostnameResolvesPublic(
  url: URL,
  guard: OutboundUrlGuardMode,
  lookup: RemoteImageLookup,
  failClosed: boolean
): Promise<Array<{ address: string; family: number }>> {
  if (guard !== "public-only") return [];
  const hostname = url.hostname;
  const bare =
    hostname.startsWith("[") && hostname.endsWith("]") ? hostname.slice(1, -1) : hostname;
  if (!bare) return [];
  if (isIP(bare)) return [{ address: bare, family: isIP(bare) }];
  let resolved: Array<{ address: string; family: number }>;
  try {
    resolved = await lookup(bare);
  } catch {
    if (!failClosed) return [];
    throw new Error("Remote media host could not be resolved (blocked)");
  }
  if (!resolved.length) {
    if (!failClosed) return [];
    throw new Error("Remote media host could not be resolved (blocked)");
  }
  for (const { address } of resolved) {
    if (isPrivateHost(address)) {
      throw new Error("Remote media host resolves to a blocked private address (DNS rebinding)");
    }
  }
  return resolved;
}
function combineSignals(signal: AbortSignal | undefined, timeoutMs: number) {
  const timeoutSignal = AbortSignal.timeout(timeoutMs);
  if (!signal) return timeoutSignal;
  return AbortSignal.any([signal, timeoutSignal]);
}

/** Bytes of a body read before `resolveMaxBytes` decides its limit: every signature callers sniff. */
export const REMOTE_MEDIA_HEAD_BYTES = 12;

function declaredContentLength(response: Response): number | null {
  const header = response.headers.get("content-length");
  const value = header ? Number.parseInt(header, 10) : null;
  return value !== null && Number.isFinite(value) ? value : null;
}

/** A content-encoded body is read decoded, so its declared length only counts the encoded bytes. */
function decodedContentLength(response: Response, contentLength: number | null): number | null {
  const encoding = response.headers.get("content-encoding")?.trim().toLowerCase();
  return !encoding || encoding === "identity" ? contentLength : null;
}

function byteLimitError(maxBytes: number): Error {
  return new Error(`Remote media exceeds ${maxBytes} byte limit`);
}

/**
 * The byte limit of one body: `maxBytes`, or the value `resolveMaxBytes` returns once on the
 * first bytes, capped at `maxBytes`. `settle` returns true when the declared length is already
 * above the decided limit, so the caller can stop without reading more.
 */
function createBodyLimit(
  maxBytes: number,
  resolveMaxBytes: ((head: Buffer) => number) | undefined,
  contentLength: number | null
) {
  let limit = maxBytes;
  let resolve = resolveMaxBytes;
  return {
    get value() {
      return limit;
    },
    settle(chunks: Buffer[], totalBytes: number, ended: boolean): boolean {
      if (!resolve || (totalBytes < REMOTE_MEDIA_HEAD_BYTES && !ended)) return false;
      const resolved = resolve(Buffer.concat(chunks, totalBytes));
      resolve = undefined;
      if (Number.isFinite(resolved)) limit = Math.min(maxBytes, Math.max(0, resolved));
      return contentLength !== null && contentLength > limit;
    },
  };
}

async function readResponseBuffer(
  response: Response,
  maxBytes: number,
  resolveMaxBytes?: (head: Buffer) => number
) {
  const contentLength = declaredContentLength(response);
  if (contentLength !== null && contentLength > maxBytes) {
    throw byteLimitError(maxBytes);
  }
  const limit = createBodyLimit(
    maxBytes,
    resolveMaxBytes,
    decodedContentLength(response, contentLength)
  );

  if (!response.body) {
    const buffer = Buffer.from(await response.arrayBuffer());
    if (limit.settle([buffer], buffer.byteLength, true) || buffer.byteLength > limit.value) {
      throw byteLimitError(limit.value);
    }
    return buffer;
  }

  const reader = response.body.getReader();
  const chunks: Buffer[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = Buffer.from(value);
      totalBytes += chunk.byteLength;
      chunks.push(chunk);
      if (limit.settle(chunks, totalBytes, false) || totalBytes > limit.value) {
        await reader.cancel();
        throw byteLimitError(limit.value);
      }
    }
    if (limit.settle(chunks, totalBytes, true) || totalBytes > limit.value) {
      throw byteLimitError(limit.value);
    }
  } finally {
    reader.releaseLock();
  }

  return Buffer.concat(chunks, totalBytes);
}

// #13883: test-only escape hatch for `pinDns: true` callers that have no `fetchImpl` seam
// of their own (imageGeneration.ts / imageUpscale/shared.ts). `createPinnedFetch` opens a
// real undici connection, bypassing a test's monkeypatched `globalThis.fetch`; setting this
// override lets such a test keep exercising its mock instead of a real network attempt.
// Production callers never call the setter, so `pinDns` still pins for real in production.
let pinnedFetchTestOverride: typeof fetch | undefined;
export function setPinnedFetchTestOverride(fetchImpl: typeof fetch | undefined): void {
  pinnedFetchTestOverride = fetchImpl;
}

async function cancelBody(response: Response): Promise<void> {
  await response.body?.cancel().catch(() => {});
}

/**
 * Pick the fetch for one redirect hop: an injected fetch wins, then the test override, then a
 * connection pinned to the vetted address when pinning applies, else the global fetch.
 */
function selectHopFetch(
  injectedFetch: typeof fetch | undefined,
  pin: boolean,
  addresses: Array<{ address: string; family: number }>
): typeof fetch {
  if (injectedFetch) return injectedFetch;
  if (pinnedFetchTestOverride) return pinnedFetchTestOverride;
  if (pin && addresses.length) {
    return createPinnedFetch(addresses[0].address, addresses[0].family);
  }
  return fetch;
}

/**
 * Follow redirects by hand, checking every hop, and return the first non-redirect response
 * without reading its body. A 3xx body is discarded before the next hop.
 */
async function openRemoteMedia(
  input: string | URL,
  options: RemoteMediaFetchOptions
): Promise<{ response: Response; url: URL }> {
  const injectedFetch = options.fetchImpl;
  // Default off: production callers that need connection pinning opt in. This keeps
  // globalThis.fetch mockable for image-generation tests and preserves the previous
  // DNS pre-check behavior for non-embedding callers.
  const pinDns = options.pinDns === true;
  const guard = options.guard ?? getProviderOutboundGuard();
  const maxRedirects = options.maxRedirects ?? DEFAULT_MAX_REDIRECTS;
  const signal = combineSignals(options.signal, options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  const lookup = options.lookup ?? defaultLookup;

  let currentUrl = requireHttps(
    validateRemoteImageUrl(input, guard),
    options.enforceHttps === true
  );
  for (let redirectCount = 0; redirectCount <= maxRedirects; redirectCount++) {
    // DNS-rebinding guard: validate every hop's hostname against its resolved
    // IPs before issuing the request (GHSA-cmhj-wh2f-9cgx).
    // A proxy URL is what sends patched fetch down the proxied route: a context with no usable
    // host has a source but no URL, and connects directly.
    const proxied =
      options.pinDirectOnly === true && !!resolveProxyForRequest(currentUrl.toString()).proxyUrl;
    const addresses = await assertHostnameResolvesPublic(currentUrl, guard, lookup, !proxied);
    const fetchImpl = selectHopFetch(injectedFetch, pinDns && !proxied, addresses);
    const response = await fetchImpl(currentUrl.toString(), {
      method: "GET",
      redirect: "manual",
      signal,
    });

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      await cancelBody(response);
      if (!location) {
        throw new Error(`Remote media redirect missing Location header (${response.status})`);
      }
      if (redirectCount >= maxRedirects) {
        throw new Error(`Remote media exceeded ${maxRedirects} redirect limit`);
      }
      currentUrl = requireHttps(
        validateRemoteImageUrl(new URL(location, currentUrl), guard),
        options.enforceHttps === true
      );
      continue;
    }

    return { response, url: currentUrl };
  }

  throw new Error(`Remote media exceeded ${maxRedirects} redirect limit`);
}

export async function fetchRemoteMedia(
  input: string | URL,
  options: RemoteMediaFetchOptions = {}
): Promise<RemoteMediaFetchResult> {
  const maxBytes = options.maxBytes ?? DEFAULT_MAX_REMOTE_IMAGE_BYTES;
  const { response, url } = await openRemoteMedia(input, options);
  if (!response.ok) {
    await cancelBody(response);
    throw new Error(`Remote media fetch error ${response.status}`);
  }
  return {
    buffer: await readResponseBuffer(response, maxBytes, options.resolveMaxBytes),
    contentType: response.headers.get("content-type") || "application/octet-stream",
    url: url.toString(),
  };
}

/** Backward-compatible image-specific entry point. */
export async function fetchRemoteImage(
  input: string | URL,
  options: RemoteImageFetchOptions = {}
): Promise<RemoteImageFetchResult> {
  return fetchRemoteMedia(input, options);
}

/**
 * Fetch an image from a URL that did NOT originate from an OmniRoute-controlled host: a
 * caller-supplied `image_url` / `image` body field (any of the request-body aliases,
 * `provider_options.*`, message parts) or a result URL echoed back by an upstream provider.
 *
 * GHSA-34rg-3pqj-35g9 / #13883: the SSRF-hardened policy is hard-coded here so it is no longer
 * an opt-in every call site has to remember (omni-code-review LEDGER-32 / LEDGER-50):
 *
 * - `guard: "public-only"` — never the operator outbound policy (`block-metadata` on a
 *   local-first default install), which would let a request body make the server fetch
 *   loopback/LAN URLs and forward the bytes to an image provider. Every resolved DNS answer
 *   is validated, not just the hostname string.
 * - `pinDns: true` — closes the DNS-rebinding TOCTOU: without it, a second, un-pinned
 *   resolution at connect time could answer differently than the validated lookup and bypass
 *   the public-only guard.
 *
 * Any `guard` / `pinDns` the caller passes is overridden; the remaining options (`maxBytes`,
 * `timeoutMs`, `signal`, test seams such as `lookup` / `fetchImpl`) pass through unchanged.
 */
export async function fetchUntrustedRemoteImage(
  input: string | URL,
  opts: RemoteImageFetchOptions = {}
): Promise<RemoteImageFetchResult> {
  return fetchRemoteImage(input, { ...opts, guard: "public-only", pinDns: true });
}

export interface UpstreamMediaDownloadOptions {
  maxBytes: number;
  timeoutMs: number;
  signal?: AbortSignal | null;
}

/** Size and time caps for provider result downloads, by media kind. */
export const UPSTREAM_MEDIA_LIMITS = {
  image: { maxBytes: 25 * 1024 * 1024, timeoutMs: 60_000 },
  audio: { maxBytes: 50 * 1024 * 1024, timeoutMs: 120_000 },
  video: { maxBytes: 100 * 1024 * 1024, timeoutMs: 300_000 },
} as const satisfies Record<string, UpstreamMediaDownloadOptions>;

const UPSTREAM_MEDIA_MAX_REDIRECTS = 3;

function upstreamMediaPolicy(): RemoteMediaFetchOptions {
  return {
    guard: "public-only",
    pinDns: true,
    pinDirectOnly: true,
    enforceHttps: true,
    maxRedirects: UPSTREAM_MEDIA_MAX_REDIRECTS,
  };
}

/**
 * Download a result file whose URL came back in a provider's API response (a generated image,
 * song, speech clip or video). OmniRoute does not choose that host, so it gets the same policy
 * as a caller-supplied URL: HTTPS only, public addresses only at every redirect hop, at most
 * three redirects, a direct connection pinned to the address that was checked, and an explicit
 * byte cap and timeout from the caller. A proxied request stays on its proxy, so the download
 * leaves through the same egress as the rest of the connection. No request headers are sent, so
 * this is only for URLs that need no credentials.
 */
export async function downloadUpstreamMedia(
  url: string,
  { maxBytes, timeoutMs, signal }: UpstreamMediaDownloadOptions
): Promise<RemoteMediaFetchResult> {
  return fetchRemoteMedia(url, {
    ...upstreamMediaPolicy(),
    maxBytes,
    timeoutMs,
    signal: signal ?? undefined,
  });
}

/**
 * Same policy as downloadUpstreamMedia, but hand back the final response unread, for a caller
 * that reads the body with its own limits. A non-2xx response is returned as is. `fetchImpl`
 * is a test seam: it replaces the connection, so production callers leave it unset.
 */
export async function openUpstreamMedia(
  url: string,
  {
    timeoutMs,
    signal,
    fetchImpl,
  }: { timeoutMs: number; signal?: AbortSignal | null; fetchImpl?: typeof fetch }
): Promise<Response> {
  const { response } = await openRemoteMedia(url, {
    ...upstreamMediaPolicy(),
    timeoutMs,
    signal: signal ?? undefined,
    fetchImpl,
  });
  return response;
}

/** Content-Type for a downloaded speech clip: keep audio/*, otherwise label it audio/mpeg. */
export function upstreamAudioContentType(contentType: string): string {
  const type = contentType.split(";")[0].trim().toLowerCase();
  return type.startsWith("audio/") ? contentType : "audio/mpeg";
}

/** The message of a download failure, without the error class name in front. */
export function upstreamMediaErrorText(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}
