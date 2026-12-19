/**
 * Mistral Vibe CLI — Browser Sign-In (PKCE) provider.
 *
 * A Vibe *plan* key (console.mistral.ai → Code → Vibe CLI) is created at
 * Mistral's own browser sign-in, the one `vibe` runs from `vibe/setup/auth`.
 * It is not an OAuth authorization-code flow: there is no redirect and no
 * client_id. The console starts a server-side *sign-in process*, the user
 * signs in on a console.mistral.ai page in their own browser, and the process
 * is traded for an API key once it reports `completed`.
 *
 *   1. POST {console}/api/vibe/sign-in        {code_challenge, code_challenge_method:"S256"}
 *        → {process_id, sign_in_url, poll_url, expires_at}
 *   2. GET  {poll_url}                        → {status:"pending"}
 *        … until {status:"completed", exchange_token}
 *        ("expired" / "denied" / "error" end it, as a 410 does)
 *   3. POST {console}/api/vibe/sign-in/{process_id}/exchange
 *        {exchange_token, code_verifier}      → {api_key}
 *        (403 + error_code 9004 = this workspace cannot mint a Vibe key)
 *
 * Reference implementations, read instead of capturing traffic:
 *   yetone/magpie       internal/provider/mistral_signin.go
 *   mistralai/mistral-vibe  vibe/setup/auth/{browser_sign_in,http_browser_sign_in_gateway}.py
 *
 * We expose this as a `device_code` flow so the dashboard reuses its existing
 * sign-in panel verbatim: `device_code` carries the **process_id** and
 * `verification_uri` the console page the user must open. The poll URL never
 * leaves the server — `vibeSignInStore` keeps the one Mistral returned (and we
 * validated), so a client cannot steer the poll anywhere.
 *
 * The result of the exchange is a plain API key: it goes into `accessToken`
 * (the executor sends it as `Authorization: Bearer`), with the plan details
 * `whoami` reports kept alongside for the dashboard.
 */

import {
  MISTRAL_VIBE_SIGN_IN_URL,
  MISTRAL_VIBE_WHOAMI_URL,
  isTrustedVibeConsoleUrl,
  isTrustedVibeSignInPage,
  mistralVibeUserAgent,
  normalizeVibePlanType,
} from "@omniroute/open-sse/config/mistralVibe.ts";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import { MISTRAL_VIBE_CONFIG } from "../constants/oauth";
import { forgetVibeSignIn, peekVibeSignIn, rememberVibeSignIn } from "../utils/vibeSignInStore";

/** Vibe polls every 3s; the console process itself lives ~10 minutes. */
const VIBE_POLL_INTERVAL_SEC = 3;
/** Cap accepted by the dashboard countdown; the console's own expiry wins when shorter. */
const VIBE_MAX_EXPIRES_IN_SEC = 15 * 60;
const VIBE_REQUEST_TIMEOUT_MS = 20_000;

type JsonRecord = Record<string, unknown>;

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

async function askConsole(
  url: string,
  init: { method: string; body?: JsonRecord } = { method: "GET" }
): Promise<{ status: number; data: JsonRecord }> {
  const headers: Record<string, string> = {
    Accept: "application/json",
    "User-Agent": mistralVibeUserAgent(),
  };
  if (init.body) headers["Content-Type"] = "application/json";
  const response = await fetch(url, {
    method: init.method,
    // A sign-in must never be followed elsewhere by a redirect.
    redirect: "error",
    signal: AbortSignal.timeout(VIBE_REQUEST_TIMEOUT_MS),
    headers,
    body: init.body ? JSON.stringify(init.body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  return { status: response.status, data: asRecord(data) };
}

/** `expires_at` is RFC 3339; the dashboard wants a duration in seconds. */
function expiresInFrom(expiresAt: unknown, now = Date.now()): number {
  if (typeof expiresAt !== "string") return VIBE_MAX_EXPIRES_IN_SEC;
  const at = Date.parse(expiresAt);
  if (!Number.isFinite(at)) return VIBE_MAX_EXPIRES_IN_SEC;
  const seconds = Math.floor((at - now) / 1000);
  if (seconds <= 0) return VIBE_POLL_INTERVAL_SEC;
  return Math.min(seconds, VIBE_MAX_EXPIRES_IN_SEC);
}

/** Best-effort plan report for the dashboard; never fails the sign-in. */
export async function fetchVibeWhoami(apiKey: string): Promise<JsonRecord> {
  try {
    const response = await fetch(MISTRAL_VIBE_WHOAMI_URL, {
      redirect: "error",
      signal: AbortSignal.timeout(VIBE_REQUEST_TIMEOUT_MS),
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${apiKey}`,
        "User-Agent": mistralVibeUserAgent(),
      },
    });
    if (!response.ok) return {};
    const data = asRecord(await response.json().catch(() => ({})));
    const planType = normalizeVibePlanType(data.plan_type);
    return {
      planType,
      planName: text(data.plan_name) || undefined,
      workspaceName: text(data.workspace_name) || undefined,
    };
  } catch {
    return {};
  }
}

type PollErrorResult = {
  ok: false;
  data: { error: string; error_description?: string };
};

function interpretVibePollStatus(
  processId: string,
  status: number,
  data: Record<string, unknown>
): PollErrorResult | { ok: true; exchangeToken: string } {
  const state = text(data.status);
  if (status === 410 || state === "expired") {
    forgetVibeSignIn(processId);
    return {
      ok: false,
      data: { error: "expired_token", error_description: "The sign-in page expired." },
    };
  }
  if (state === "denied") {
    forgetVibeSignIn(processId);
    return {
      ok: false,
      data: { error: "access_denied", error_description: "The sign-in was refused." },
    };
  }
  if (state === "error") {
    forgetVibeSignIn(processId);
    return {
      ok: false,
      data: {
        error: "invalid_grant",
        error_description: sanitizeErrorMessage(
          text(data.message) || "Mistral ended the sign-in with an error."
        ),
      },
    };
  }
  if (state === "pending" || (!state && status < 300)) {
    return { ok: false, data: { error: "authorization_pending" } };
  }
  if (state !== "completed") {
    return {
      ok: false,
      data: {
        error: "invalid_response",
        error_description: `Mistral answered the sign-in with an unknown status: ${state || status}`,
      },
    };
  }
  const exchangeToken = text(data.exchange_token);
  if (!exchangeToken) {
    forgetVibeSignIn(processId);
    return {
      ok: false,
      data: {
        error: "invalid_grant",
        error_description: "The sign-in completed without an exchange token. Start again.",
      },
    };
  }
  return { ok: true, exchangeToken };
}

async function exchangeVibeCodeForToken(
  processId: string,
  exchangeToken: string,
  verifier: string
) {
  const exchangeUrl = `${MISTRAL_VIBE_SIGN_IN_URL}/${encodeURIComponent(processId)}/exchange`;
  const exchanged = await askConsole(exchangeUrl, {
    method: "POST",
    body: { exchange_token: exchangeToken, code_verifier: verifier },
  });
  forgetVibeSignIn(processId);

  if (exchanged.status === 403 && Number(exchanged.data.error_code) === 9004) {
    return {
      ok: false,
      data: {
        error: "access_denied",
        error_description:
          "This Mistral workspace cannot issue a Vibe key. Sign in again and pick a Vibe plan workspace.",
      },
    };
  }
  const apiKey = text(exchanged.data.api_key);
  if (exchanged.status >= 300 || !apiKey) {
    return {
      ok: false,
      data: {
        error: "invalid_grant",
        error_description: sanitizeErrorMessage(
          text(exchanged.data.message) ||
            `Mistral did not finish the sign-in (${exchanged.status}).`
        ),
      },
    };
  }

  // The plan decides which budget the key spends, so record it at sign-in
  // time; on-demand refresh reads whoami again anyway.
  const whoami = await fetchVibeWhoami(apiKey);
  return {
    ok: true,
    data: {
      access_token: apiKey,
      token_type: "Bearer",
      plan_type: whoami.planType,
      plan_name: whoami.planName,
      workspace_name: whoami.workspaceName,
    },
  };
}

export const mistralVibe = {
  config: MISTRAL_VIBE_CONFIG,
  flowType: "device_code" as const,
  /**
   * Starts the console sign-in process. `codeChallenge` comes from the generic
   * PKCE helper in providers.ts, which is exactly the S256 challenge Vibe
   * sends (verifier = 64 random bytes, base64url).
   */
  requestDeviceCode: async (_config?: unknown, codeChallenge?: string) => {
    const challenge = text(codeChallenge);
    if (!challenge) {
      throw new Error("Mistral Vibe sign-in needs a PKCE code challenge.");
    }

    const { status, data } = await askConsole(MISTRAL_VIBE_SIGN_IN_URL, {
      method: "POST",
      body: { code_challenge: challenge, code_challenge_method: "S256" },
    });

    const processId = text(data.process_id);
    const signInUrl = text(data.sign_in_url);
    const pollUrl = text(data.poll_url);
    if (!processId || !signInUrl || !pollUrl) {
      throw new Error(
        `Mistral Vibe could not start a sign-in (${status}). ${sanitizeErrorMessage(
          text(data.message) || text(data.detail) || "no sign-in process returned"
        )}`
      );
    }

    // A reply can never send the browser or the poll to another host.
    if (!isTrustedVibeSignInPage(signInUrl) || !isTrustedVibeConsoleUrl(pollUrl)) {
      throw new Error(
        "Mistral Vibe returned a sign-in URL outside console.mistral.ai's sign-in page."
      );
    }

    const expiresIn = expiresInFrom(data.expires_at);
    rememberVibeSignIn(processId, pollUrl, Date.now() + expiresIn * 1000);

    return {
      // The dashboard's device-code panel drives the whole flow off these two.
      device_code: processId,
      verification_uri: signInUrl,
      verification_uri_complete: signInUrl,
      interval: VIBE_POLL_INTERVAL_SEC,
      expires_in: expiresIn,
      // `vibe` names the process and the page a sign-in on the console.
      user_code: processId,
    };
  },

  /**
   * One poll step. Keeps the house `authorization_pending` contract so the
   * dashboard's existing loop works untouched, and only on `completed` spends
   * the exchange token.
   */
  pollToken: async (_config?: unknown, deviceCode?: string, codeVerifier?: string) => {
    const processId = text(deviceCode);
    if (!processId) return { ok: false, data: { error: "invalid_grant" } };

    const pending = peekVibeSignIn(processId);
    if (!pending) {
      return {
        ok: false,
        data: {
          error: "invalid_grant",
          error_description: "This Mistral Vibe sign-in expired. Start again.",
        },
      };
    }

    const { status, data } = await askConsole(pending.pollUrl);
    const pollState = interpretVibePollStatus(processId, status, data);
    if (!pollState.ok) return pollState;

    const verifier = text(codeVerifier);
    if (!verifier) {
      return { ok: false, data: { error: "invalid_request" } };
    }

    // Shaped like an OAuth token response so providers.ts::pollForToken's
    // generic `result.data.access_token` check and mapTokens() both apply.
    return exchangeVibeCodeForToken(processId, pollState.exchangeToken, verifier);
  },

  importToken: async (
    rawToken: unknown,
    options?: { vibeKeySource?: "manual-paste" | "env-import" }
  ) => {
    const apiKey = text(rawToken);
    if (!apiKey) {
      const err = new Error("Mistral Vibe API key is required.") as Error & { status?: number };
      err.status = 400;
      throw err;
    }
    const whoami = await fetchVibeWhoami(apiKey);
    const planType = normalizeVibePlanType(whoami.planType);
    return {
      accessToken: apiKey,
      refreshToken: undefined,
      expiresIn: undefined,
      tokenType: "Bearer",
      displayName: text(whoami.workspaceName) || undefined,
      providerSpecificData: {
        authKind: "vibe-signin",
        vibeKeySource: options?.vibeKeySource ?? "manual-paste",
        vibePlanType: planType,
        vibePlanName: text(whoami.planName) || undefined,
        vibeWorkspaceName: text(whoami.workspaceName) || undefined,
        lastRefresh: new Date().toISOString(),
      },
    };
  },

  mapTokens: (tokens: JsonRecord) => {
    const apiKey = text(tokens.access_token);
    const planType = normalizeVibePlanType(tokens.plan_type);
    return {
      accessToken: apiKey,
      refreshToken: undefined,
      expiresIn: undefined,
      tokenType: "Bearer",
      displayName: text(tokens.workspace_name) || undefined,
      providerSpecificData: {
        authKind: "vibe-signin",
        // Where the key came from, so the card can label it and the executor
        // knows a browser sign-in happened rather than a manual paste.
        vibeKeySource: "browser-sign-in",
        vibePlanType: planType,
        vibePlanName: text(tokens.plan_name) || undefined,
        vibeWorkspaceName: text(tokens.workspace_name) || undefined,
        lastRefresh: new Date().toISOString(),
      },
    };
  },
};
