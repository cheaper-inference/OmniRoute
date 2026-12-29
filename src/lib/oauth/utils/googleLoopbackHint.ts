/**
 * Structured guidance for Google-loopback providers (antigravity / agy) reached from a
 * non-true-localhost origin.
 *
 * Unlike the codex family, these providers have no fixed foreign port — OAuthModal
 * builds `http://127.0.0.1:<dashboardPort>/callback`. On a LAN origin that 127.0.0.1 is
 * the *browser's* machine, and Google's `firstparty/nativeapp` consent only releases the
 * authorization code once that loopback is reachable from the approving browser. When it
 * is not, the consent screen **never redirects at all** — it simply hangs.
 *
 * That is what made the previous copy actively misleading: it told the operator to wait
 * for the redirect and paste the callback URL, but no redirect arrives and there is
 * nothing to paste. Hence the two real remedies surfaced here:
 *
 * 1. the local login helper, which runs the OAuth on the operator's own machine (where
 *    127.0.0.1 works) and prints a credential blob the Step 2 field accepts;
 * 2. an SSH forward of the callback port, after which the callback reaches the server.
 *
 * The guidance is derived from the actual resolved callback URI (the `redirect_uri`
 * returned by `/api/oauth/<provider>/authorize`), not from a separate port calculation.
 * The public dashboard port (`window.location`, protocol default resolved) and the
 * backend listener port (the loopback callback's port) are kept distinct: on a
 * default-port HTTPS dashboard the public port is 443 while the callback still targets
 * the server's listener on 20128. An SSH forward carries that listener port as plain
 * HTTP; it never translates HTTP into HTTPS.
 *
 * See docs/guides/REMOTE-MODE.md → "Connecting Antigravity on a remote install".
 */

import {
  buildSshLocalForward,
  resolveDashboardPort,
  type LoopbackLocation,
} from "./loopbackTunnel";

/** Default OmniRoute listener port used when the dashboard URL omits an explicit port. */
export const DEFAULT_GOOGLE_LOOPBACK_PORT = "20128";

/**
 * Derive the loopback redirect URI OAuthModal requests for Google providers.
 * Shared with the modal so the requested callback and the rendered guidance cannot drift.
 */
export function resolveGoogleLoopbackRedirectUri(location: LoopbackLocation): string {
  const port = location.port || DEFAULT_GOOGLE_LOOPBACK_PORT;
  return `http://127.0.0.1:${port}/callback`;
}

type ParsedCallback = {
  protocol: "http:" | "https:";
  port: string;
  isLoopback: boolean;
};

function isLoopbackHostname(hostname: string): boolean {
  return /^(localhost|127\.0\.0\.1|\[::1\]|::1)$/i.test(hostname);
}

function parseCallbackUri(redirectUri: string): ParsedCallback | null {
  try {
    const url = new URL(redirectUri);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    const isHttps = url.protocol === "https:";
    return {
      protocol: isHttps ? "https:" : "http:",
      port: url.port || (isHttps ? "443" : "80"),
      isLoopback: isLoopbackHostname(url.hostname),
    };
  } catch {
    return null;
  }
}

/**
 * Providers the `omniroute login <provider>` helper can mint a blob for.
 *
 * `bin/cli/commands/login.mjs` pins `PROVIDER = "antigravity"`, and
 * `parsePastedCredentials()` refuses a blob whose embedded provider does not match the
 * route provider — so advertising the helper on the `agy` dialog would send the operator
 * to a blob that is guaranteed to be rejected. `agy` may still paste a blob, it just has
 * no CLI that produces one, so it gets the tunnel path only.
 */
const LOGIN_HELPER_PROVIDERS = new Set(["antigravity"]);

export type GoogleLoopbackHintOptions = {
  /** Resolved `redirect_uri` returned by `/api/oauth/<provider>/authorize`. */
  resolvedRedirectUri?: string | null;
};

export type GoogleLoopbackHint = {
  provider: string;
  /** The resolved callback OAuthModal will ask Google to redirect to. */
  redirectUri: string;
  /** Whether the resolved callback is a loopback URI that needs the local remedies. */
  isLoopbackCallback: boolean;
  /** The LAN host the operator typed — pre-filled into the tunnel command. */
  dashboardHost: string;
  /** Public dashboard port, with the protocol-default case resolved (443/80). */
  dashboardPort: string;
  /** Backend listener port from the resolved callback; null for a public callback. */
  callbackPort: string | null;
  /** Ready-to-copy SSH local-forward; only `<user>` is left for the operator. */
  tunnelCommand: string | null;
  /** Where to browse once the tunnel is up (matches the callback scheme, never upgraded). */
  localDashboardUrl: string | null;
  /** Local login-helper command, or null when no CLI mints a blob for this provider. */
  helperCommand: string | null;
};

function resolveCallback(
  resolvedRedirectUri: string | null | undefined,
  fallbackRedirectUri: string
): { redirectUri: string; parsed: ParsedCallback } {
  const trimmed = typeof resolvedRedirectUri === "string" ? resolvedRedirectUri.trim() : "";
  if (trimmed) {
    const parsed = parseCallbackUri(trimmed);
    if (parsed) return { redirectUri: trimmed, parsed };
  }
  return { redirectUri: fallbackRedirectUri, parsed: parseCallbackUri(fallbackRedirectUri)! };
}

export function buildGoogleLoopbackHint(
  provider: string,
  location: LoopbackLocation,
  options: GoogleLoopbackHintOptions = {}
): GoogleLoopbackHint {
  const dashboardPort = resolveDashboardPort(location);
  const { redirectUri, parsed } = resolveCallback(
    options.resolvedRedirectUri,
    resolveGoogleLoopbackRedirectUri(location)
  );

  if (!parsed.isLoopback) {
    return {
      provider,
      redirectUri,
      isLoopbackCallback: false,
      dashboardHost: location.hostname,
      dashboardPort,
      callbackPort: null,
      tunnelCommand: null,
      localDashboardUrl: null,
      helperCommand: null,
    };
  }

  const callbackPort = parsed.port;
  return {
    provider,
    redirectUri,
    isLoopbackCallback: true,
    dashboardHost: location.hostname,
    dashboardPort,
    callbackPort,
    // One forward only: the callback rides the backend listener port itself.
    tunnelCommand: buildSshLocalForward([callbackPort], location.hostname),
    // The tunnel carries the callback's plain-HTTP listener; it never upgrades to HTTPS.
    localDashboardUrl: `${parsed.protocol}//localhost:${callbackPort}`,
    helperCommand: LOGIN_HELPER_PROVIDERS.has(provider) ? `npx omniroute login ${provider}` : null,
  };
}
