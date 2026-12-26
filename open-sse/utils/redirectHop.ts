export const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);
const CREDENTIAL_HEADER = /^(authorization|proxy-authorization|cookie)$|key|token|secret/i;
const BODY_HEADERS = ["content-type", "content-length", "content-encoding", "content-language"];

type RedirectUrlGuard = (provider: string, url: string) => void;
let redirectUrlGuard: RedirectUrlGuard | null = null;

/**
 * Registers the SSRF guard every redirect hop must pass. dispatchPin.ts registers
 * `assertDispatchUrlAllowed` when it loads; the guard is injected so this engine module does
 * not import from src/. Without a registered guard every hop is refused (fail closed).
 */
export function setRedirectUrlGuard(guard: RedirectUrlGuard): void {
  redirectUrlGuard = guard;
}

/** Request options for the next hop: drops credentials across origins, applies Fetch method rules. */
function redirectHopOptions<T extends RequestInit>(
  options: T,
  status: number,
  fromUrl: string,
  toUrl: string
): T {
  const headers = new Headers(options.headers);
  if (new URL(toUrl).origin !== new URL(fromUrl).origin) {
    for (const name of [...headers.keys()]) {
      if (CREDENTIAL_HEADER.test(name)) headers.delete(name);
    }
  }
  const method = (options.method || "GET").toUpperCase();
  const switchesToGet = status === 303 ? method !== "HEAD" : status <= 302 && method === "POST";
  if (!switchesToGet) return { ...options, headers: Object.fromEntries(headers.entries()) };
  for (const name of BODY_HEADERS) headers.delete(name);
  return {
    ...options,
    method: "GET",
    body: undefined,
    headers: Object.fromEntries(headers.entries()),
  };
}

/**
 * Validates a redirect and builds the next hop. Shared by the direct dispatch loop and the
 * relay loop so both apply the same rules: the SSRF guard on the target, no https -> http
 * downgrade, and no request body re-sent to another origin on 307/308.
 */
export function nextRedirectHop<T extends RequestInit>(
  provider: string,
  options: T,
  status: number,
  fromUrl: string,
  location: string
): { url: string; options: T } {
  const from = new URL(fromUrl);
  const to = new URL(location, from);
  const url = to.toString();
  if (!redirectUrlGuard) throw new TypeError("fetch failed: no redirect URL guard registered");
  redirectUrlGuard(provider, url);
  if (from.protocol === "https:" && to.protocol === "http:") {
    throw new TypeError("fetch failed: redirect from https to http refused");
  }
  if ((status === 307 || status === 308) && options.body != null && to.origin !== from.origin) {
    throw new TypeError(`fetch failed: cross-origin ${status} redirect would re-send the body`);
  }
  return { url, options: redirectHopOptions(options, status, fromUrl, url) };
}
