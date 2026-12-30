import { isLocalProvider, isSelfHostedChatProvider } from "@/shared/constants/providers";
import {
  parseAndValidateNonMetadataUrl,
  parseAndValidatePublicUrl,
} from "@/shared/network/outboundUrlGuard";
import {
  getProviderOutboundGuard,
  getProviderValidationGuard,
} from "@/shared/network/outboundUrlGuardPolicy";
import { fetchWithConnectGuard } from "../utils/connectGuardDispatcher.ts";
import { REDIRECT_STATUSES, nextRedirectHop, setRedirectUrlGuard } from "../utils/redirectHop.ts";
import {
  hasAmbientProxyContext,
  isDirectFetchContext,
  isTlsFingerprintActive,
  resolveProxyForRequest,
} from "../utils/proxyFetch.ts";

// Re-exported for open-sse/handlers/search/baseUrl.ts. The search handlers already load this
// module (redirectGuard.ts), so reading the provider outbound policy through this file's import
// of the policy module adds no open-sse → src edge (metrics.boundaryOpenSseToSrc).
export { getProviderOutboundGuard };

/**
 * String-level SSRF guard for the runtime dispatch path (GHSA-4f49-hj64-448x) — moved verbatim
 * from `BaseExecutor.assertOutboundUrlAllowed()` (which now delegates here) so the guard and the
 * connect-time guard below live together and `base.ts` stays within its file-size ceiling.
 * Local / self-hosted providers are exempt; `public-only` blocks private + metadata, the default
 * mode blocks the cloud-metadata IMDS pivot. Throws on a blocked URL.
 */
export function assertDispatchUrlAllowed(provider: string, url: string): void {
  if (!url) return;
  if (isLocalProvider(provider) || isSelfHostedChatProvider(provider)) {
    // Exempt from public-host checks, never from the cloud-metadata block.
    parseAndValidateNonMetadataUrl(url);
    return;
  }
  if (getProviderValidationGuard() === "public-only") {
    parseAndValidatePublicUrl(url);
    return;
  }
  parseAndValidateNonMetadataUrl(url);
}

// Every redirect hop, direct or through an edge relay, passes this guard (redirectHop.ts).
setRedirectUrlGuard(assertDispatchUrlAllowed);

/**
 * True when a request to `url`, issued from the current async scope, would take the ordinary
 * direct undici path of the patched fetch — so a caller-supplied guarded `dispatcher` can be
 * handed to it without skipping anything the patched fetch does for that request.
 *
 * Deliberately conservative — anything else answers `false` and the caller keeps its plain
 * (string-level) URL guard instead:
 * - a proxy applies (per-connection context proxy or env proxy): the proxy resolves the name
 *   itself, and a caller dispatcher would bypass it and leak the egress IP;
 * - the explicit direct sentinel is active: `patchedFetch` then uses the native fetch, which
 *   cannot drive an undici dispatcher;
 * - TLS-fingerprint impersonation would carry the request: a caller dispatcher short-circuits it;
 * - the proxy configuration cannot be resolved (`resolveProxyForRequest` throws).
 */
export function canGuardDirectConnection(provider: string, url: string): boolean {
  if (hasAmbientProxyContext() || isDirectFetchContext()) return false;
  if (isTlsFingerprintActive(provider, false)) return false;
  try {
    return resolveProxyForRequest(url).source === "direct";
  } catch {
    return false;
  }
}

type DispatchCredentials = { providerSpecificData?: { baseUrl?: unknown } | null } | null;

/**
 * `fetch(url, init)` for provider dispatch, with a connect-time DNS-rebinding guard
 * (GHSA-cmhj-wh2f-9cgx) on operator-supplied base URLs.
 *
 * `assertDispatchUrlAllowed()` validates the host NAME, but the real `fetch()` re-resolves DNS at
 * connect time — a short-TTL record can be public for the string check and private/metadata
 * moments later (classic TOCTOU). That is exploitable where the host is operator-controlled: the
 * `providerSpecificData.baseUrl` override (#6147), which is also where every `openai-compatible-*`
 * node gets its host. Built-in providers' hosts are fixed registry values, so they keep the
 * ordinary pooled dispatcher (and its retry policy).
 *
 * For an operator URL the call goes through `fetchWithConnectGuard`: on Node, the AMBIENT global
 * `fetch` — the patched one from `proxyFetch.ts`, or whatever a test stubbed in — carrying a
 * `dispatcher` whose connections are validated at connect time; on Bun, whose fetch ignores
 * dispatchers, the real undici package with the same guard. No DNS lookup happens here, so stubbed
 * fetches never touch DNS. Nothing is guarded (string-level check only) when the provider is
 * exempt, the guard is `"none"`, or {@link canGuardDirectConnection} says a proxy /
 * TLS-impersonation / explicit-direct route applies — when in doubt we do NOT swap the transport.
 */
export function dispatchGuarded(
  provider: string,
  url: string,
  init: RequestInit,
  credentials?: DispatchCredentials
): Promise<Response> {
  // A caller that pinned a redirect mode (strict validation: "error") keeps it.
  if (init.redirect) return dispatchOnce(provider, url, init, credentials, false);
  return dispatchFollowingRedirects(provider, url, init, credentials);
}

function dispatchOnce(
  provider: string,
  url: string,
  init: RequestInit,
  credentials: DispatchCredentials | undefined,
  isRedirectHop: boolean
): Promise<Response> {
  const override = credentials?.providerSpecificData?.baseUrl;
  const guard = getProviderValidationGuard();
  if (
    guard === "none" ||
    // A redirect target is never a fixed registry host, so it is guarded like an override.
    (!isRedirectHop && (typeof override !== "string" || override.trim() === "")) ||
    isLocalProvider(provider) ||
    isSelfHostedChatProvider(provider) ||
    !canGuardDirectConnection(provider, url)
  ) {
    return fetch(url, init);
  }
  return fetchWithConnectGuard(url, init, guard);
}

const MAX_REDIRECTS = 5;
const redirectedResponses = new WeakSet<Response>();

export function wasProviderResponseRedirected(response: Response): boolean {
  return response.redirected || redirectedResponses.has(response);
}

/**
 * Follows redirects by hand: an auto-followed redirect would reach a Location target
 * that neither guard above ever saw, and on 307/308 forward the POST body and the key to it.
 * Every hop gets the string guard and the connect-time guard; credential headers are dropped
 * when the origin changes; method rules follow the Fetch standard, except that an https -> http
 * hop and a cross-origin 307/308 that would re-send the body are refused (`nextRedirectHop`).
 */
async function dispatchFollowingRedirects(
  provider: string,
  url: string,
  init: RequestInit,
  credentials: DispatchCredentials | undefined
): Promise<Response> {
  let currentUrl = url;
  let options: RequestInit = { ...init, redirect: "manual" };
  for (let hop = 0; ; hop++) {
    const response = await dispatchOnce(provider, currentUrl, options, credentials, hop > 0);
    // Status first: a non-redirect answer is returned as is, whatever its headers.
    if (!REDIRECT_STATUSES.has(response.status)) {
      if (hop > 0) redirectedResponses.add(response);
      return response;
    }
    const location = response.headers.get("location");
    if (!location) return response;
    void response.body?.cancel().catch(() => {});
    if (hop >= MAX_REDIRECTS) {
      throw new Error(`Provider dispatch stopped after ${MAX_REDIRECTS} redirects`);
    }
    ({ url: currentUrl, options } = nextRedirectHop(
      provider,
      options,
      response.status,
      currentUrl,
      location
    ));
  }
}
