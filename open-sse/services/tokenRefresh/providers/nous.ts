import { buildFormParams, readRefreshErrorBody, type RefreshLogger } from "../shared.ts";
import { runCommittedWithProxyContext } from "../../../utils/proxyFetch.ts";
import { resolvePublicCred } from "../../../utils/publicCreds.ts";

/**
 * Nous Research OAuth2 refresh.
 *
 * The Portal uses the same single POST endpoint for the device grant and for
 * refresh: `grant_type=refresh_token`, `client_id`, `refresh_token`.
 *
 * The refresh token is SINGLE USE and rotates — the response always carries a
 * replacement and the old one stops working at once. The caller must persist
 * the returned pair before the access token is used (getAccessToken's
 * per-connection mutex + onPersist already does this).
 *
 * `client_id` is the public Hermes Agent device client; Nous has no dynamic
 * registration. See NOUS_CONFIG in src/lib/oauth/constants/oauth.ts for the
 * identity note (the token carries `nous_client: hermes-agent`).
 */
const NOUS_TOKEN_URL = "https://portal.nousresearch.com/api/oauth/token";

/**
 * Codes that mean the refresh token is dead and the user must sign in again.
 * `invalid_request` is deliberately NOT here: RFC 6749 §5.2 defines it as a
 * malformed request, not a revoked grant, and marking it terminal would let a
 * request defect deactivate a connection whose refresh token is still valid.
 */
const TERMINAL_CODES = new Set(["invalid_grant", "invalid_token", "expired_token"]);

type NousTokenResponse = {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
};

type NousRefreshResult =
  | { accessToken: string; refreshToken: string; expiresIn?: number }
  | { error: "unrecoverable_refresh_error"; code: string }
  | null;

/** Classify a non-OK refresh response: dead grant → unrecoverable sentinel, else transient. */
async function classifyRefreshError(
  response: Response,
  log: RefreshLogger
): Promise<NousRefreshResult> {
  const { rawText, code } = await readRefreshErrorBody(response);
  log?.error?.("TOKEN_REFRESH", "Failed to refresh Nous token", {
    status: response.status,
    error: rawText.slice(0, 300),
  });
  if (code && TERMINAL_CODES.has(code)) {
    return { error: "unrecoverable_refresh_error", code };
  }
  return null;
}

/** Classify a 2xx refresh body into the rotated pair or an unrecoverable sentinel. */
function classifyRefreshPayload(
  tokens: NousTokenResponse,
  log: RefreshLogger
): NousRefreshResult {
  if (!tokens.access_token) {
    log?.error?.("TOKEN_REFRESH", "Nous refresh returned no access token", {});
    return null;
  }

  // The refresh token is single-use: if the response omits the replacement,
  // the one we sent is already consumed and must not be handed back as
  // usable. Ask for a fresh sign-in instead of failing an hour later.
  if (!tokens.refresh_token) {
    log?.error?.(
      "TOKEN_REFRESH",
      "Nous refresh returned no replacement refresh token; the consumed token cannot be reused",
      {}
    );
    return { error: "unrecoverable_refresh_error", code: "missing_rotated_refresh_token" };
  }

  log?.info?.("TOKEN_REFRESH", "Successfully refreshed Nous token", {
    hasNewAccessToken: true,
    hasNewRefreshToken: true,
    expiresIn: tokens.expires_in,
  });

  return {
    accessToken: tokens.access_token,
    refreshToken: tokens.refresh_token,
    expiresIn: tokens.expires_in,
  };
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export async function refreshNousToken(
  refreshToken: string,
  log: RefreshLogger,
  proxyConfig: unknown = null
) {
  // Same resolved credential as the device grant, so NOUS_OAUTH_CLIENT_ID
  // overrides both halves of the flow.
  const clientId = resolvePublicCred("nous_id", "NOUS_OAUTH_CLIENT_ID");
  try {
    const response = await runCommittedWithProxyContext(proxyConfig, () =>
      fetch(NOUS_TOKEN_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
        body: buildFormParams({
          grant_type: "refresh_token",
          refresh_token: refreshToken,
          client_id: clientId,
        }),
      })
    );

    if (!response.ok) {
      return classifyRefreshError(response, log);
    }

    return classifyRefreshPayload((await response.json()) as NousTokenResponse, log);
  } catch (error) {
    log?.error?.("TOKEN_REFRESH", `Network error refreshing Nous token: ${errorMessage(error)}`);
    return null;
  }
}
