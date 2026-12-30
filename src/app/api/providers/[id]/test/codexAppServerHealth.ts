/**
 * Build the structured diagnosis object the connection-test route returns.
 * Lives here (rather than inline in test/route.ts) so both the route and the
 * codex-app-server health probe share one definition. Pure.
 */
export function makeDiagnosis(
  type: string,
  source: string,
  message: string | null,
  code: string | null = null
) {
  return {
    type,
    source,
    message: message || null,
    code: code ?? null,
  };
}

export type CodexAppServerHealth = {
  valid: boolean;
  error?: string;
  diagnosis: unknown;
  refreshed: boolean;
};

type AppServerProbeConfig = Parameters<
  typeof import("@omniroute/open-sse/executors/codex/appServerAuthProbe.ts").probeCodexAppServerAuth
>[0];

/**
 * Runs after /readyz returned 200 and confirms the app-server can serve a turn:
 * OmniRoute needs its wreq-js WebSocket transport, and the server's Codex CLI must
 * be signed in. Probes account/read over the JSON-RPC WebSocket. Returns a failed
 * health result, or null when the server counts as healthy. An inconclusive auth
 * probe (timeout, connect error, load failure) counts as healthy rather than
 * blocking the connection; a missing transport does not, because every request
 * needs it (#21515).
 */
async function checkAppServerTransportAndAuth(
  config: AppServerProbeConfig
): Promise<CodexAppServerHealth | null> {
  let authStatus;
  try {
    const [{ probeCodexAppServerAuth }, { getCodexAppServerWebsocketTransport }] =
      await Promise.all([
        import("@omniroute/open-sse/executors/codex/appServerAuthProbe.ts"),
        import("@omniroute/open-sse/executors/codex.ts"),
      ]);
    const websocketTransport = getCodexAppServerWebsocketTransport();
    if (websocketTransport === null) {
      const error =
        "Codex app-server is running, but OmniRoute could not load its WebSocket transport (the wreq-js native module is unavailable), so requests cannot reach it.";
      return {
        valid: false,
        error,
        refreshed: false,
        diagnosis: makeDiagnosis(
          "provider_error",
          "app_server",
          error,
          "app_server_transport_unavailable"
        ),
      };
    }
    authStatus = await probeCodexAppServerAuth(config, websocketTransport, 8000);
  } catch {
    // A failed auth probe is inconclusive once the readiness check has passed.
    return null;
  }

  if (authStatus.state === "logged_out") {
    const error =
      "Codex app-server is running but its Codex CLI is not signed in. Use \u201cSign in with ChatGPT\u201d to authenticate.";
    return {
      valid: false,
      error,
      refreshed: false,
      diagnosis: makeDiagnosis("auth_required", "app_server", error, "app_server_login_required"),
    };
  }
  return null;
}

/** The part of the "unreachable" message that says why the /readyz request failed. */
function readyzFailureReason(err: unknown): string {
  if (err && typeof err === "object") {
    if ("name" in err && err.name === "AbortError") return "timed out";
    if ("message" in err && typeof err.message === "string") return err.message;
  }
  return "unreachable";
}

/**
 * A codex "app-server" connection (providerSpecificData.codexTransport ===
 * "app-server") does NOT carry a validatable OpenAI token: it drives the codex
 * CLI's own `codex app-server` process over JSON-RPC/WebSocket, and THAT process
 * self-manages its OpenAI OAuth (its own ~/.codex/auth.json), exactly like an
 * interactive codex session. So the ordinary OAuth token probe is meaningless for
 * these connections — it validates a placeholder and reports a false "Token
 * invalid or revoked" 401 (which then trips the rate-limit cooldown on retest).
 *
 * The correct health signal for this transport is whether the app-server itself
 * is reachable and ready. The app-server exposes an unauthenticated liveness
 * endpoint at <httpBase>/readyz (200 = ready) alongside its ws:// listener, so we
 * derive the http(s) origin from the configured ws(s):// URL and probe /readyz.
 * Returns null when this connection is NOT an app-server connection (so the caller
 * falls through to the normal token validation).
 */
export async function testCodexAppServerConnection(
  connection:
    { provider?: string; providerSpecificData?: Record<string, unknown> | null } | null | undefined
): Promise<CodexAppServerHealth | null> {
  const psd = connection?.providerSpecificData || undefined;
  // Fire the /readyz probe when EITHER (a) the connection opted into the
  // app-server transport via the per-connection flag (a `codex` provider
  // connection with codexTransport==="app-server"), OR (b) this is the
  // first-class `codex-app-server` provider, which is app-server by definition
  // and needs no flag. Otherwise return null so the caller falls through to the
  // normal OAuth/apikey token validation.
  const isAppServerProvider = connection?.provider === "codex-app-server";
  const isAppServerFlag = psd?.codexTransport === "app-server";
  if (!isAppServerProvider && !isAppServerFlag) return null;

  // Dynamic import (not a static top-level import) so this executor-config module
  // stays behind the open-sse boundary the no-restricted-imports lint rule enforces.
  const { resolveAppServerConfig } =
    await import("@omniroute/open-sse/executors/codex/appServerConfig.ts");
  const config = resolveAppServerConfig(psd);
  if (!config) {
    // Also reached when the credential/URL binding refused (env token + remote
    // psd URL) — the resolve deliberately returns null there so the token can
    // never leave the operator's network (see appServerConfig.ts).
    const error =
      "Codex app-server transport is not configured (missing url/token, or the env-token/remote-URL binding was refused)";
    return {
      valid: false,
      error,
      refreshed: false,
      diagnosis: makeDiagnosis("validation_error", "local", error, "app_server_unconfigured"),
    };
  }

  // ws://host:port → http://host:port/readyz ; wss:// → https://.
  const httpBase = config.url
    .replace(/^ws(s?):\/\//i, (_m, s) => `http${s}://`)
    .replace(/\/+$/, "");
  const readyzUrl = `${httpBase}/readyz`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(readyzUrl, {
      method: "GET",
      headers: { Authorization: `Bearer ${config.token}` },
      signal: controller.signal,
      // Never follow redirects carrying the bearer token (SSRF hardening after
      // the #11205 security review): a 30x to an outside host would exfiltrate
      // the capability token. A redirect response is simply "not ready".
      redirect: "manual",
    });
    if (res.status !== 200) {
      const error = `Codex app-server not ready (${readyzUrl} → HTTP ${res.status})`;
      return {
        valid: false,
        error,
        refreshed: false,
        diagnosis: makeDiagnosis("provider_error", "app_server", error, "app_server_not_ready"),
      };
    }
    // The server PROCESS is up. /readyz alone would show green for a server that
    // cannot serve a turn, so check the WebSocket transport and the CLI sign-in.
    const notReady = await checkAppServerTransportAndAuth(config);
    if (notReady) return notReady;
    return { valid: true, refreshed: false, diagnosis: null };
  } catch (err: unknown) {
    const error = `Codex app-server unreachable (${readyzUrl}: ${readyzFailureReason(err)})`;
    return {
      valid: false,
      error,
      refreshed: false,
      diagnosis: makeDiagnosis("provider_error", "app_server", error, "app_server_unreachable"),
    };
  } finally {
    clearTimeout(timer);
  }
}
