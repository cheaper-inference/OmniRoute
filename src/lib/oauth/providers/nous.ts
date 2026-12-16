import { NOUS_CONFIG } from "../constants/oauth";

/**
 * Nous Research — OAuth 2.0 Device Authorization Grant (RFC 8628).
 *
 * Flow:
 *   1. POST {initiateUrl}  form: client_id, scope
 *      -> device_code, user_code, verification_uri, verification_uri_complete,
 *         expires_in, interval
 *   2. The user opens verification_uri_complete in any browser and approves.
 *   3. POST {tokenUrl}  form: grant_type=…device_code, client_id, device_code
 *      -> access_token, refresh_token, expires_in   (while pending: an OAuth
 *         error envelope with error=authorization_pending or slow_down)
 *
 * Differences from the Kilo/MegaBrain device flows this file is modelled on:
 *   - The token endpoint is a single POST for both polling and refresh; the
 *     device code travels in the form body, not as a URL path segment.
 *   - The access token lives ~1 hour and the refresh token is SINGLE USE and
 *     rotates on every refresh. Losing a rotated refresh token means the user
 *     must sign in again, so persistence must happen before the token is used.
 *   - An expired or already-consumed device code answers
 *     `{"error":"invalid_grant","error_description":"Invalid device code"}`,
 *     not the RFC's `expired_token`.
 */
const DEVICE_CODE_GRANT = "urn:ietf:params:oauth:grant-type:device_code";

/** Errors that mean "keep polling": the user simply has not approved yet. */
const KEEP_POLLING = new Set(["authorization_pending", "slow_down"]);

type NousConfig = typeof NOUS_CONFIG;

type PollResult = { ok: boolean; data: Record<string, unknown> };

function form(fields: Record<string, string>): URLSearchParams {
  return new URLSearchParams(fields);
}

/** One poll attempt must not hang the request; the client retries on the next tick. */
const REQUEST_TIMEOUT_MS = 20_000;

async function postForm(url: string, body: URLSearchParams): Promise<Response> {
  return fetch(url, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
}

/** The token endpoint answers JSON on success and an OAuth error envelope otherwise. */
async function readOAuthResponse(response: Response): Promise<Record<string, unknown>> {
  const text = await response.text();
  try {
    const parsed: unknown = JSON.parse(text);
    // JSON.parse accepts `null`, arrays, strings and numbers. Callers read
    // `error` / `access_token` off the result, so anything that is not a plain
    // object must take the invalid_response path instead of throwing a
    // TypeError on a null envelope (a 503 answering `null` is a real shape).
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { error: "invalid_response", error_description: text.slice(0, 200) };
    }
    return parsed as Record<string, unknown>;
  } catch {
    return { error: "invalid_response", error_description: text.slice(0, 200) };
  }
}

/** A transport or body-read failure is not a denial — the ticket stays alive. */
function pendingPollWithDetail(error: unknown): PollResult {
  return {
    ok: false,
    data: { error: "authorization_pending", error_description: String(error).slice(0, 200) },
  };
}

function pendingPoll(): PollResult {
  return { ok: false, data: { error: "authorization_pending" } };
}

function pollSuccess(data: Record<string, unknown>, config: NousConfig): PollResult {
  return {
    ok: true,
    data: {
      access_token: String(data.access_token),
      refresh_token: data.refresh_token ? String(data.refresh_token) : null,
      expires_in: Number(data.expires_in ?? 3599),
      token_type: String(data.token_type ?? "Bearer"),
      scope: data.scope ? String(data.scope) : config.scope,
    },
  };
}

/** 408 / 429 / 5xx with a non-OAuth body: transient, so keep polling. */
function isTransientStatus(status: number): boolean {
  return status === 408 || status === 429 || status >= 500;
}

function classifyPollFailure(response: Response, data: Record<string, unknown>): PollResult {
  const code = String(data.error ?? "");
  if (KEEP_POLLING.has(code)) {
    return { ok: false, data: { error: code } };
  }

  // A parse failure is reported as `invalid_response`, which must take the
  // transient path too (an HTML 503 or an empty 429 is exactly that case).
  if ((!code || code === "invalid_response") && isTransientStatus(response.status)) {
    return pendingPoll();
  }

  return {
    ok: false,
    data: {
      // The Portal answers `invalid_grant` for an expired or reused device
      // code; surface it as the RFC name so the UI messaging is right.
      error: code === "invalid_grant" ? "expired_token" : code || "poll_failed",
      error_description: String(data.error_description ?? `poll failed (${response.status})`),
    },
  };
}

export const nous = {
  config: NOUS_CONFIG,
  flowType: "device_code",

  requestDeviceCode: async (config: NousConfig = NOUS_CONFIG) => {
    const response = await postForm(
      config.initiateUrl,
      form({ client_id: config.clientId, scope: config.scope })
    );

    if (!response.ok) {
      if (response.status === 429) {
        throw new Error(
          "Nous is rate-limiting device authorization requests. Wait a moment and try again."
        );
      }
      const detail = await response.text();
      throw new Error(
        `Nous device authorization failed (${response.status}): ${detail.slice(0, 200)}`
      );
    }

    const data = (await response.json()) as Record<string, unknown>;
    const deviceCode = String(data.device_code ?? "");
    if (!deviceCode) {
      throw new Error("Nous device authorization returned no device_code.");
    }

    const verificationUri = String(data.verification_uri ?? "");
    return {
      device_code: deviceCode,
      user_code: String(data.user_code ?? ""),
      verification_uri: verificationUri,
      verification_uri_complete: String(data.verification_uri_complete ?? verificationUri),
      expires_in: Number(data.expires_in ?? 600),
      // The server's interval is advisory; the client clamps its own minimum.
      interval: Number(data.interval ?? 5),
    };
  },

  pollToken: async (config: NousConfig, deviceCode: string) => {
    let response: Response;
    try {
      response = await postForm(
        config.tokenUrl,
        form({
          grant_type: DEVICE_CODE_GRANT,
          client_id: config.clientId,
          device_code: deviceCode,
        })
      );
    } catch (error) {
      // A transport blip is not a denial — keep the ticket alive.
      return pendingPollWithDetail(error);
    }

    let data: Record<string, unknown>;
    try {
      data = await readOAuthResponse(response);
    } catch (error) {
      // Headers arrived, then the connection dropped while reading the body.
      // The ticket is still alive; keep polling instead of rejecting.
      return pendingPollWithDetail(error);
    }

    if (response.ok && data.access_token) {
      return pollSuccess(data, config);
    }

    return classifyPollFailure(response, data);
  },

  mapTokens: (tokens: Record<string, unknown>) => ({
    accessToken: tokens.access_token,
    refreshToken: tokens.refresh_token ?? null,
    expiresIn: tokens.expires_in ?? null,
    email: null,
  }),
};
