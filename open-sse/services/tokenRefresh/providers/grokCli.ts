/**
 * Grok Build (grok-cli) OAuth refresh. The refresh token works once, so every caller reaches this
 * through getAccessToken(), which keeps one refresh per connection.
 */
import { GROK_BUILD_TOKEN_URL } from "../../../config/grokBuild.ts";
import { runCommittedWithProxyContext } from "../../../utils/proxyFetch.ts";
import { resolvePublicCred } from "../../../utils/publicCreds.ts";
import { extractOAuthErrorCode, type RefreshLogger } from "../shared.ts";

const GROK_BUILD_REFRESH_MAX_ATTEMPTS = 3;
const GROK_BUILD_REFRESH_MIN_DELAY_MS = 200;
const GROK_BUILD_TERMINAL_REFRESH_ERRORS = new Set(["invalid_grant", "invalid_client"]);

type GrokBuildRefreshResult =
  | { accessToken: string; refreshToken: string; expiresAt: string }
  | { error: "unrecoverable_refresh_error"; code: string }
  | null;

function nonEmptyString(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

function getRefreshRetryDelayMs(retryNumber: number): number {
  const baseDelay = Math.min(
    2_000,
    GROK_BUILD_REFRESH_MIN_DELAY_MS * 2 ** Math.max(0, retryNumber - 1)
  );
  return Math.max(1, Math.round(baseDelay * (0.5 + Math.random())));
}

function retryOrNull(attempt: number): null | undefined {
  return attempt === GROK_BUILD_REFRESH_MAX_ATTEMPTS ? null : undefined;
}

/** A refused refresh. `undefined` means: try again. */
function refusedRefresh(
  data: Record<string, unknown>,
  attempt: number
): GrokBuildRefreshResult | undefined {
  const errorCode = nonEmptyString(data.error);
  const isTerminal = errorCode !== null && GROK_BUILD_TERMINAL_REFRESH_ERRORS.has(errorCode);
  if (!isTerminal && attempt < GROK_BUILD_REFRESH_MAX_ATTEMPTS) return undefined;
  // The same two codes that the generic refresh reports as a dead login.
  const code = extractOAuthErrorCode(data);
  return code === "invalid_grant" || code === "invalid_request"
    ? { error: "unrecoverable_refresh_error", code }
    : null;
}

function readTokens(
  data: Record<string, unknown>,
  refreshToken: string,
  attempt: number,
  log: RefreshLogger | undefined
): GrokBuildRefreshResult | undefined {
  const accessToken = nonEmptyString(data.access_token);
  if (!accessToken) {
    log?.warn?.("TOKEN_REFRESH", "Grok Build: no access_token in refresh response");
    return retryOrNull(attempt);
  }

  const expiresIn =
    typeof data.expires_in === "number" && Number.isFinite(data.expires_in) && data.expires_in > 0
      ? data.expires_in
      : 21600;
  const expiresAt = new Date(Date.now() + expiresIn * 1000).toISOString();

  log?.info?.("TOKEN_REFRESH", `Grok Build: token refreshed, expires ${expiresAt}`);

  return {
    accessToken,
    refreshToken: nonEmptyString(data.refresh_token) || refreshToken,
    expiresAt,
  };
}

/** One try. `undefined` means: try again. */
async function refreshOnce(
  body: URLSearchParams,
  refreshToken: string,
  attempt: number,
  log: RefreshLogger | undefined,
  proxyConfig: unknown
): Promise<GrokBuildRefreshResult | undefined> {
  try {
    const response = await runCommittedWithProxyContext(proxyConfig, () =>
      fetch(GROK_BUILD_TOKEN_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
        signal: AbortSignal.timeout(15_000),
      })
    );
    const data = (await response.json().catch(() => ({}))) as Record<string, unknown>;
    if (response.ok) return readTokens(data, refreshToken, attempt, log);
    log?.warn?.("TOKEN_REFRESH", `Grok Build: refresh failed with status ${response.status}`);
    return refusedRefresh(data, attempt);
  } catch (error) {
    log?.warn?.(
      "TOKEN_REFRESH",
      `Grok Build: refresh error: ${error instanceof Error ? error.message : String(error)}`
    );
    return retryOrNull(attempt);
  }
}

export async function refreshGrokBuildToken(
  refreshToken: string,
  providerSpecificData: Record<string, unknown> | null | undefined,
  log?: RefreshLogger,
  proxyConfig: unknown = null
): Promise<GrokBuildRefreshResult> {
  const clientId = resolvePublicCred("grok_id", "GROK_OAUTH_CLIENT_ID");

  const body = new URLSearchParams({
    grant_type: "refresh_token",
    client_id: clientId,
    refresh_token: refreshToken,
  });

  const principalType = nonEmptyString(providerSpecificData?.principalType);
  const principalId = nonEmptyString(providerSpecificData?.principalId);
  if (principalType) body.set("principal_type", principalType);
  if (principalId) body.set("principal_id", principalId);

  for (let attempt = 1; attempt <= GROK_BUILD_REFRESH_MAX_ATTEMPTS; attempt++) {
    if (attempt > 1) {
      const delayMs = getRefreshRetryDelayMs(attempt - 1);
      log?.debug?.(
        "TOKEN_REFRESH",
        `Grok Build: retrying token refresh (${attempt}/${GROK_BUILD_REFRESH_MAX_ATTEMPTS})`
      );
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }

    const refreshed = await refreshOnce(body, refreshToken, attempt, log, proxyConfig);
    if (refreshed !== undefined) return refreshed;
  }

  return null;
}
