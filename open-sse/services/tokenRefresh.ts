// @ts-nocheck
//
// Per-provider refresh implementations live in ./tokenRefresh/providers/ (one
// file per provider) with shared helpers in ./tokenRefresh/shared.ts. This
// file keeps the orchestrator (refreshAccessToken, getAccessToken), the
// in-flight/rotation dedup maps, the CAS guard, and refreshWithRetry — the
// cross-provider plumbing. The provider-module split was originally proposed
// by KooshaPari in PR #7338, whose base was too old to merge as-is; this is an
// independent implementation of the same idea against the current tip, not a
// reuse of that diff. Supported provider refresh exports are re-exported below so
// importers (open-sse/index.ts, executors, src/sse/services/tokenRefresh.ts,
// tests) keep a stable surface.
import { getRegisteredRefreshFailureNotifier } from "../utils/registeredRefreshFailureNotifier.ts";
import { AsyncLocalStorage } from "node:async_hooks";
export { isPassiveCodex } from "./tokenRefresh/passiveCodex.ts";
import { isPassiveCodex, resolvePassiveCodex } from "./tokenRefresh/passiveCodex.ts";
import { PROVIDERS } from "../config/constants.ts";
import { getCodexAuthIdentityHeaders } from "../config/codexClient.ts";
import { runCommittedWithProxyContext } from "../utils/proxyFetch.ts";
import { sanitizeErrorMessage } from "../utils/errorSanitization.ts";
import { serializeRefresh, rotationGroupFor } from "./refreshSerializer.ts";
import { getActiveVacuum, waitForVacuum } from "../utils/activeVacuum.ts";
import { parseTokenExpiryMs } from "@/lib/tokenHealthCheckExpiry";
import { preservesRefreshTokenOnUnrecoverable } from "./refreshTokenPreservation.ts";
import {
  extractOAuthErrorCode,
  isUnrecoverableRefreshError,
  NO_REFRESH_NEEDED,
  type RefreshLogger,
} from "./tokenRefresh/shared.ts";
import {
  getRefreshCacheKey,
  lookupRotation,
  recordRotation,
  _getTokenRotationMapStats,
  _clearTokenRotationMap,
} from "./tokenRefresh/rotationMap.ts";
import {
  runWithCasGuard,
  getActiveCasGuard,
  getCasGuardStats,
  _resetCasGuardStats,
  casGuardShouldSkipPersist,
} from "./tokenRefresh/casGuard.ts";
import { runAsLateRefreshWrite } from "./tokenRefresh/lateWrite.ts";
import {
  isProviderBlocked,
  getCircuitBreakerStatus,
  refreshWithRetry,
} from "./tokenRefresh/circuitBreaker.ts";
import { refreshCodebuddyCnToken } from "./tokenRefresh/providers/codebuddyCn.ts";
import { refreshCodebuddyIntlToken } from "./tokenRefresh/providers/codebuddyIntl.ts";
import { refreshWorkbuddyToken } from "./tokenRefresh/providers/workbuddy.ts";
import { refreshClineToken } from "./tokenRefresh/providers/cline.ts";
import { refreshKimiCodingToken } from "./tokenRefresh/providers/kimiCoding.ts";
import { refreshMuseCodeToken } from "./tokenRefresh/providers/museCode.ts";
import { refreshGitLabDuoToken } from "./tokenRefresh/providers/gitlabDuo.ts";
import { refreshClaudeOAuthToken } from "./tokenRefresh/providers/claudeOAuth.ts";
import { refreshGoogleToken } from "./tokenRefresh/providers/google.ts";
import { refreshGoogleAiUltraToken } from "./googleAiUltraAuth.ts";
import { selectGoogleRefreshClient } from "./tokenRefresh/googleClientBinding.ts";
import {
  ensureAntigravityProjectAssigned,
  isUsableAntigravityProjectId,
} from "./antigravityProjectBootstrap.ts";
import { getAntigravityClientProfile } from "./antigravityClientProfile.ts";
import { createAntigravityCliFetch } from "../utils/antigravityGoFetch.ts";
import { persistDiscoveredAntigravityProjectId } from "./antigravityProjectPersist.ts";
import { refreshCodexToken } from "./tokenRefresh/providers/codex.ts";
import { refreshChatGptToken } from "./tokenRefresh/providers/chatgpt.ts";
import { refreshCursorToken } from "./tokenRefresh/providers/cursor.ts";
import { refreshOpenferenceToken } from "./tokenRefresh/providers/openference.ts";
import { refreshKiroToken } from "./tokenRefresh/providers/kiro.ts";
import { refreshGrokBuildToken } from "./tokenRefresh/providers/grokCli.ts";
import { qwenworkOrigin, refreshQwenworkToken } from "./qwenwork.ts";
import { refreshQoderToken } from "./tokenRefresh/providers/qoder.ts";
import { refreshGitHubToken } from "./tokenRefresh/providers/github.ts";
import { refreshCopilotToken } from "./tokenRefresh/providers/copilot.ts";
import { refreshInfCodeToken } from "./tokenRefresh/providers/infcode.ts";
import { refreshM365Token } from "./tokenRefresh/providers/m365.ts";

export {
  refreshCodebuddyCnToken,
  refreshClineToken,
  refreshKimiCodingToken,
  refreshMuseCodeToken,
  refreshGitLabDuoToken,
  refreshClaudeOAuthToken,
  refreshGoogleToken,
  refreshCodexToken,
  refreshCursorToken,
  refreshOpenferenceToken,
  refreshKiroToken,
  refreshQoderToken,
  refreshGitHubToken,
  refreshCopilotToken,
  refreshInfCodeToken,
  extractOAuthErrorCode,
  isUnrecoverableRefreshError,
  NO_REFRESH_NEEDED,
  isProviderBlocked,
  getCircuitBreakerStatus,
  refreshWithRetry,
  runWithCasGuard,
  getActiveCasGuard,
  getCasGuardStats,
  _resetCasGuardStats,
  _getTokenRotationMapStats,
  _clearTokenRotationMap,
};

// Default token expiry buffer (refresh if expires within 5 minutes).
// Used as fallback for providers without an explicit lead time in
// REFRESH_LEAD_MS below.
export const TOKEN_EXPIRY_BUFFER_MS = 5 * 60 * 1000;

// Per-provider proactive-refresh lead time.
//
// For multi-account OAuth on providers that enforce "single active session per
// client_id" (notably OpenAI Codex / Auth0), refreshing one account's token
// can invalidate the refresh_token family of OTHER accounts under the same
// client. We MINIMIZE refresh frequency for these providers: stay on the
// original access_token until it is genuinely about to expire, so each account
// gets the full access_token lifetime without triggering Auth0's family-
// invalidation logic on its siblings.
//
// Trade-off: when refresh finally happens (last 5 min before expiry), Auth0
// MAY invalidate other accounts' refresh_tokens. The user must re-auth those.
// This is the upstream limitation documented in openai/codex#9648.
//
// Providers with non-rotating tokens (Google, Anthropic) or where multi-
// account is naturally isolated keep longer lead times.
export const REFRESH_LEAD_MS: Record<string, number> = {
  chatgpt: 60_000, // Official SIWC local SDK refresh window.
  // Rotating refresh tokens — minimize refresh frequency to avoid the
  // "refresh-invalidates-siblings" cascade documented for OpenAI Auth0.
  codex: 5 * 60 * 1000, // 5 minutes
  openai: 5 * 60 * 1000, // same Auth0 backend as codex
  claude: 5 * 60 * 1000, // Anthropic OAuth rotates refresh_tokens (user-reported)
  "gitlab-duo": 5 * 60 * 1000, // GitLab token family revocation on misuse
  kiro: 5 * 60 * 1000, // AWS SSO OIDC issues one-time-use refresh tokens
  "kimi-coding": 5 * 60 * 1000, // Moonshot rotates per-refresh
  // Google OAuth refresh_tokens are permanent (non-rotating) — longer lead
  // is safe and reduces unnecessary upstream chatter.
  antigravity: 15 * 60 * 1000,
  agy: 15 * 60 * 1000, // same Google backend as antigravity (non-rotating refresh tokens)
};

/**
 * Upstream providers that stored connections may still name, but that this build no
 * longer serves. They are NOT routable — absent from PROVIDERS, from the chat REGISTRY,
 * and without an executor — so keeping their token fresh maintains a credential that can
 * never answer a request.
 *
 * Deprecation, not deletion: a connection here becomes terminal with a reason that names
 * where to go instead, rather than silently sitting at `active` doing nothing. The
 * migration target must be routable — `tests/unit/gemini-cli-deprecation.test.ts` asserts
 * that, so the notice can never point somewhere useless.
 */
export const DEPRECATED_PROVIDERS: Readonly<
  Record<string, { readonly migrateTo: string; readonly reason: string }>
> = {
  "gemini-cli": {
    migrateTo: "gemini",
    // The legacy path redeemed the token with PROVIDERS.gemini's client — the very same
    // public Gemini CLI / Code Assist OAuth client — which is why re-adding the account
    // under `gemini` is a real migration and not a suggestion to start over.
    reason:
      "The gemini-cli provider was discontinued and is not routable. Re-add this account " +
      "under the `gemini` provider — it uses the same Google OAuth client, so the same " +
      "login works and the account becomes usable again.",
  },
};

/** Whether `provider` is a deprecated upstream that must not be refreshed. */
export function isDeprecatedProvider(provider: string): boolean {
  return Boolean(provider) && Object.prototype.hasOwnProperty.call(DEPRECATED_PROVIDERS, provider);
}

/** The migration notice for a deprecated provider, or null when it is not deprecated. */
export function getDeprecationNotice(
  provider: string
): { migrateTo: string; reason: string } | null {
  return isDeprecatedProvider(provider) ? DEPRECATED_PROVIDERS[provider] : null;
}

/**
 * Get the proactive refresh lead time (ms) for a given provider.
 *
 * Precedence:
 *   1. A per-connection override in `providerSpecificData.refreshLeadMs`
 *      (must be a positive finite number), so an operator can tune the lead
 *      time for a single connection without touching the provider defaults.
 *   2. The provider default from REFRESH_LEAD_MS.
 *   3. TOKEN_EXPIRY_BUFFER_MS (5 min) when nothing else applies.
 */
export function getRefreshLeadMs(
  provider: string,
  providerSpecificData?: { refreshLeadMs?: unknown } | null
): number {
  const override = providerSpecificData?.refreshLeadMs;
  if (typeof override === "number" && Number.isFinite(override) && override > 0) {
    return override;
  }
  return REFRESH_LEAD_MS[provider] ?? TOKEN_EXPIRY_BUFFER_MS;
}

// In-flight refresh promise cache to prevent race conditions
// Key: "provider:sha256(refreshToken)" → Value: Promise<result>
const refreshPromiseCache = new Map();

// Per-connection mutex: prevents parallel OAuth refresh for rotating tokens.
// Key: connectionId → Value: { promise, waiters }
// Primary dedup when credentials.connectionId is present; refreshPromiseCache is fallback.
const connectionRefreshMutex = new Map();

// #14970: upper bound on a shared refresh entry's lifetime. Provider refresh
// fetches do not all carry an AbortSignal, so one hung upstream (e.g. a
// blackholed proxy during an outage window) would otherwise keep the entry —
// and every waiter joining it — stuck until process restart. 90s ≈ 3× the
// 30s per-attempt budget used by refreshWithRetry, generous for a slow but
// healthy refresh and short enough to unwedge a wedged connection.
const REFRESH_MUTEX_MAX_MS_DEFAULT = 90_000;
let refreshMutexMaxMs = REFRESH_MUTEX_MAX_MS_DEFAULT;

/** Test seam: shrink the #14970 bound so unit tests do not wait 90s. */
export function setRefreshMutexMaxMsForTest(ms: number | null) {
  refreshMutexMaxMs = typeof ms === "number" ? ms : REFRESH_MUTEX_MAX_MS_DEFAULT;
}

// Cap for the grouped refresh wave (getAllAccessTokens): keeps one OAuth token
// endpoint from seeing hundreds of parallel refreshes, same order as the quota
// fetch caps in combo strategies.
const BULK_TOKEN_REFRESH_CONCURRENCY = 8;

// Token Rotation Map (codex-multi-auth pattern) lives in
// ./tokenRefresh/rotationMap.ts — see that leaf for the in-memory rotation
// cache + getRefreshCacheKey. Imported above and re-exported for tests.

// AsyncLocalStorage for plumbing `onPersist` through executor.refreshCredentials
// without modifying every executor's signature. The chatCore.ts / base.ts call
// sites wrap executor.refreshCredentials in `runWithOnPersist(persistFn, () => ...)`
// and `getAccessToken` reads the active store as a fallback when no explicit
// onPersist parameter is provided. This keeps Fix A's atomic [refresh + persist]
// guarantee while avoiding per-executor signature changes.
type RefreshPersistResult = Record<string, unknown>;
type RefreshPersistFn = (result: RefreshPersistResult) => Promise<void>;
const onPersistStore = new AsyncLocalStorage<RefreshPersistFn>();

export function runWithOnPersist<T>(
  onPersist: RefreshPersistFn | undefined | null,
  fn: () => Promise<T>
): Promise<T> {
  if (!onPersist) return fn();
  return onPersistStore.run(onPersist, fn);
}

export function getActiveOnPersist(): RefreshPersistFn | undefined {
  return onPersistStore.getStore();
}

// #4038 compare-and-swap (CAS) guard on the refresh persist lives in
// ./tokenRefresh/casGuard.ts — imported above and re-exported for tests.
// casGuardShouldSkipPersist is imported and used by getAccessToken below.

// extractOAuthErrorCode + isUnrecoverableRefreshError live in
// ./tokenRefresh/shared.ts (imported above, re-exported below) — used both by
// the generic orchestrator below and by every per-provider refresh module.

export function refreshAccessToken(provider, token, creds, log, proxy: unknown = null) {
  if (isPassiveCodex(provider)) return resolvePassiveCodex(creds);
  if (provider === "copilot-m365-web") return refreshM365Token(token, creds, log, proxy);
  return refreshActiveAccessToken(provider, token, creds, log, proxy);
}

/**
 * Refresh OAuth access token using refresh token
 */
async function refreshActiveAccessToken(
  provider,
  refreshToken,
  credentials,
  log,
  proxyConfig: unknown = null
) {
  const config = PROVIDERS[provider];

  const refreshEndpoint = config?.refreshUrl || config?.tokenUrl;
  if (!config || !refreshEndpoint) {
    log?.warn?.("TOKEN_REFRESH", `No refresh endpoint configured for provider: ${provider}`);
    return null;
  }

  if (!refreshToken) {
    log?.warn?.("TOKEN_REFRESH", `No refresh token available for provider: ${provider}`);
    return null;
  }

  try {
    const params = new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    });
    if (config.clientId) params.set("client_id", config.clientId);
    if (config.clientSecret) params.set("client_secret", config.clientSecret);

    const response = await runCommittedWithProxyContext(proxyConfig, () =>
      fetch(refreshEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
          // Credential face (auth.openai.com): the real Codex client sends only
          // originator + User-Agent here — no version header (that gate exists
          // only on the /backend-api/codex inference face). Refreshing with a
          // bare/anonymous identity is a half-identity no real client emits.
          // Mirrors sub2api v0.1.178 ApplyCodexCanonicalAuthIdentity.
          ...(provider === "codex" ? getCodexAuthIdentityHeaders() : null),
        },
        body: params,
      })
    );

    if (!response.ok) {
      const errorText = await response.text();
      log?.error?.("TOKEN_REFRESH", `Failed to refresh token for ${provider}`, {
        status: response.status,
        // The OAuth server can echo the refresh token or client secret back in its error body.
        error: sanitizeErrorMessage(errorText),
      });
      const code = extractOAuthErrorCode(errorText);
      if (code === "invalid_grant" || code === "invalid_request") {
        return { error: "unrecoverable_refresh_error", code };
      }
      return null;
    }

    const tokens = await response.json();

    log?.info?.("TOKEN_REFRESH", `Successfully refreshed token for ${provider}`, {
      hasNewAccessToken: !!tokens.access_token,
      hasNewRefreshToken: !!tokens.refresh_token,
      expiresIn: tokens.expires_in,
    });

    return {
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token || refreshToken,
      expiresIn: tokens.expires_in,
    };
  } catch (error) {
    log?.error?.("TOKEN_REFRESH", `Error refreshing token for ${provider}`, {
      error: error.message,
    });
    return null;
  }
}

/**
 * Get access token for a specific provider (internal, does the actual work)
 */
async function _getAccessTokenInternal(provider, credentials, log, proxyConfig: unknown = null) {
  switch (provider) {
    case "gemini-cli": {
      // Deprecated (see DEPRECATED_PROVIDERS). This used to refresh successfully against
      // PROVIDERS.gemini's client, but the provider is not routable, so the fresh token
      // had nowhere to go — periodic upstream calls maintaining an unusable credential.
      //
      // Return the ESTABLISHED unrecoverable contract, so every existing caller
      // (isUnrecoverableRefreshError, the manual-refresh route) already stops retrying —
      // but with a code that says WHY and a target to migrate to. A bare `null` here would
      // read as a transient failure and be retried forever.
      const notice = DEPRECATED_PROVIDERS[provider];
      log?.warn?.(
        "TOKEN_REFRESH",
        `${provider} is deprecated — not refreshing; migrate this account to ${notice.migrateTo}`
      );
      return {
        error: "unrecoverable_refresh_error",
        code: "provider_deprecated",
        migrateTo: notice.migrateTo,
        reason: notice.reason,
      };
    }

    case "google-ai-ultra-hermes": {
      // Hermes' Google AI Ultra sign-in: Bearer inference, DPoP on the token
      // endpoint, refresh tokens rotated per call. Google overrides the
      // client pair from the Portal, so the request comes from the shared
      // module rather than the generic form post above.
      return refreshGoogleAiUltraToken(credentials, log, (input, init) =>
        runCommittedWithProxyContext(proxyConfig, () => fetch(input, init))
      );
    }

    case "gemini":
    case "antigravity":
    case "agy": {
      // Google binds each refresh token to the client that issued it. When
      // the operator overrides the client via env, connections authorized by
      // the built-in desktop client must not be refreshed against the custom
      // one (401 unauthorized_client, 2026-08-30 incident).
      const refreshClient = selectGoogleRefreshClient(
        provider,
        credentials.providerSpecificData?.oauthClient,
        PROVIDERS[provider]
      );
      const antigravityClientProfile =
        provider === "antigravity" || provider === "agy"
          ? getAntigravityClientProfile(credentials)
          : undefined;
      const result = await refreshGoogleToken(
        credentials.refreshToken,
        refreshClient.clientId,
        refreshClient.clientSecret,
        log,
        proxyConfig,
        antigravityClientProfile ? { provider, clientProfile: antigravityClientProfile } : undefined
      );

      // Google One AI accounts get no projectId at OAuth exchange time.
      // Recover it via loadCodeAssist so downstream routing works.
      if (
        result?.accessToken &&
        (provider === "antigravity" || provider === "agy") &&
        !credentials.providerSpecificData?.isProjectIdManual &&
        !(
          isUsableAntigravityProjectId(credentials.projectId) ||
          isUsableAntigravityProjectId(credentials.providerSpecificData?.projectId)
        )
      ) {
        try {
          const clientProfile = antigravityClientProfile ?? "ide";
          const discovered = await ensureAntigravityProjectAssigned(
            result.accessToken,
            createAntigravityCliFetch(clientProfile, { provider }),
            clientProfile
          );
          if (isUsableAntigravityProjectId(discovered)) {
            // The refresh result type declares only the token fields; the antigravity
            // recovery adds these two alongside them.
            const recovery = result as {
              projectId?: string;
              providerSpecificData?: Record<string, unknown>;
            };
            recovery.projectId = discovered;
            recovery.providerSpecificData = {
              ...(credentials.providerSpecificData || {}),
              ...(recovery.providerSpecificData || {}),
              projectId: discovered,
            };
            if (credentials.connectionId) {
              await persistDiscoveredAntigravityProjectId(
                credentials.connectionId,
                discovered,
                credentials.providerSpecificData
              );
            }
            log?.info?.("TOKEN", "Antigravity projectId discovered during token refresh", {
              projectId: discovered,
            });
          }
        } catch (discoveryError) {
          const msg =
            discoveryError instanceof Error ? discoveryError.message : String(discoveryError);
          log?.warn?.("TOKEN", `Antigravity projectId discovery failed: ${msg}`);
        }
      }

      return result;
    }

    case "copilot-m365-web":
      return await refreshM365Token(credentials.refreshToken, credentials, log, proxyConfig);

    case "claude":
      return await refreshClaudeOAuthToken(credentials.refreshToken, log, proxyConfig);

    case "codex":
      return await refreshCodexToken(credentials.refreshToken, log, proxyConfig);

    case "chatgpt":
      return await refreshChatGptToken(credentials, proxyConfig);

    case "cursor":
      if (!credentials.refreshToken) {
        return { error: "unrecoverable_refresh_error", code: "no_refresh_token" };
      }
      return await refreshCursorToken(credentials.refreshToken, log, proxyConfig);

    case "openference":
      return await refreshOpenferenceToken(credentials.refreshToken, log, proxyConfig);

    case "qwenwork":
    case "qwenwork-enterprise":
      return await refreshQwenworkToken(provider, credentials, proxyConfig);

    case "qoder":
      return await refreshQoderToken(credentials.refreshToken, log, proxyConfig);

    case "inf-code":
      return await refreshInfCodeToken(credentials.refreshToken, log, proxyConfig);

    case "github":
      return await refreshGitHubToken(credentials.refreshToken, log, proxyConfig);

    case "kiro":
    case "amazon-q":
      return await refreshKiroToken(
        credentials.refreshToken,
        credentials.providerSpecificData,
        log,
        proxyConfig
      );

    case "cline":
    case "clinepass": // reuses the Cline WorkOS refresh flow (clinepass: cline)
      return await refreshClineToken(credentials.refreshToken, log, proxyConfig);

    case "kimi-coding":
      return await refreshKimiCodingToken(
        credentials.refreshToken,
        credentials.providerSpecificData,
        log,
        proxyConfig
      );

    case "grok-cli":
      return await refreshGrokBuildToken(
        credentials.refreshToken,
        credentials.providerSpecificData,
        log,
        proxyConfig
      );

    case "muse-code":
      return await refreshMuseCodeToken(
        credentials.refreshToken,
        credentials.providerSpecificData,
        log,
        proxyConfig
      );

    case "gitlab-duo":
      return await refreshGitLabDuoToken(
        credentials.refreshToken,
        credentials.providerSpecificData,
        log,
        proxyConfig
      );

    case "codebuddy-cn":
      return await refreshCodebuddyCnToken(credentials.refreshToken, log, proxyConfig);

    case "codebuddy-intl":
      return await refreshCodebuddyIntlToken(credentials.refreshToken, log, proxyConfig);

    case "workbuddy":
      return await refreshWorkbuddyToken(credentials.refreshToken, log, proxyConfig);

    default:
      // Fallback to generic OAuth refresh for unknown providers
      return refreshAccessToken(provider, credentials.refreshToken, credentials, log, proxyConfig);
  }
}

/**
 * Whether a provider has a supported refresh path in this service.
 */
export function supportsTokenRefresh(provider) {
  const explicitlySupported = new Set([
    "chatgpt",
    "copilot-m365-web",
    "gemini",
    "google-ai-ultra-hermes",
    "antigravity",
    "agy",
    "claude",
    "codex",
    "openference",
    "qoder",
    "qwenwork",
    "qwenwork-enterprise",
    "github",
    "kiro",
    "amazon-q",
    "cline",
    "kimi-coding",
    "muse-code",
    // Devin auth is not refreshable here: devin-desktop accepts an imported API
    // key (#8228), while devin-cli is local-CLI owned via `devin auth login`
    // (#8407). Neither connection carries a refresh token, so listing either
    // provider would make tokenHealthCheck force a healthy connection to
    // testStatus="expired" / errorCode="no_refresh_token".
    "gitlab-duo",
    "codebuddy-cn",
    "codebuddy-intl",
    "workbuddy",
    "cursor",
    "inf-code",
  ]);
  if (explicitlySupported.has(provider)) return true;
  const config = PROVIDERS[provider];
  return !!(config?.refreshUrl || config?.tokenUrl);
}

// isUnrecoverableRefreshError lives in ./tokenRefresh/shared.ts (imported above
// and re-exported) — used by refreshWithRetry (./tokenRefresh/circuitBreaker.ts)
// and by callers that need to classify a refresh result.

/**
 * Get access token for a specific provider (with deduplication).
 *
 * Deduplication strategy (two layers):
 * 1. Per-connection mutex (primary): if credentials.connectionId is present, all concurrent
 *    callers for that connection share one in-flight promise regardless of which token they
 *    loaded. This prevents refresh_token_reused errors with rotating (one-time-use) tokens,
 *    e.g. Codex/OpenAI, where callers that loaded credentials at different times may hold
 *    different token strings but refer to the same connection.
 * 2. Token-hash fallback: if no connectionId, dedup by provider+sha256(refreshToken) as before.
 *
 * Additionally, when connectionId is present, the stale-token check reads the DB to detect
 * whether another process already refreshed the token. If the DB token is still valid it is
 * returned immediately without a new upstream call.
 *
 * @param onPersist - Optional callback invoked INSIDE the per-connection mutex closure after a
 *   successful refresh, before the mutex releases. Use this to atomically persist the new tokens
 *   to the DB within the same lock window. If `onPersist` throws, the error is logged and
 *   re-thrown so the caller is aware of the persistence failure.
 */
export async function getAccessToken(
  provider,
  credentials,
  log,
  proxyConfig: unknown = null,
  onPersist?: RefreshPersistFn
) {
  if (isPassiveCodex(provider)) return resolvePassiveCodex(credentials);
  if (!credentials || !credentials.refreshToken || typeof credentials.refreshToken !== "string") {
    log?.warn?.("TOKEN_REFRESH", `No valid refresh token available for provider: ${provider}`);
    return null;
  }

  // If the caller did not pass onPersist explicitly, fall back to the active
  // AsyncLocalStorage store. This lets `runWithOnPersist(persistFn, () =>
  // executor.refreshCredentials(creds, log))` plumb the persist callback through
  // executors (e.g. CodexExecutor) without modifying their signature.
  const effectiveOnPersist = onPersist ?? getActiveOnPersist();
  if (lacksQwenworkEnterpriseHost(provider, credentials)) return null;

  const connectionId = credentials.connectionId;
  const activeCasGuard = effectiveOnPersist ? getActiveCasGuard() : undefined;
  const persistLateResult = effectiveOnPersist
    ? async (result) => {
        const token = result as { accessToken?: string } | null;
        if (!token?.accessToken) return;
        // The token the late refresh sent: a stale in-memory token is swapped for
        // the stored one before the request, so read it once the result is in.
        const presentedRefreshToken = credentials.refreshToken;
        if (typeof presentedRefreshToken !== "string" || !presentedRefreshToken) return;
        await runWithCasGuard(activeCasGuard, async () => {
          if (await casGuardShouldSkipPersist(log)) return;
          try {
            await runAsLateRefreshWrite(
              {
                presentedRefreshToken,
                ...(typeof connectionId === "string" && connectionId ? { connectionId } : {}),
              },
              () => effectiveOnPersist(result)
            );
          } catch (persistErr) {
            const { sanitizeErrorMessage } = await import("../utils/error.ts");
            const context = connectionId ? provider + "/" + connectionId : provider;
            const layer = connectionId ? "" : "Layer 2 ";
            const errorMessage = sanitizeErrorMessage(
              persistErr instanceof Error ? persistErr : new Error(String(persistErr))
            );
            log?.error?.(
              "TOKEN_REFRESH",
              layer + "onPersist callback failed for " + context + ": " + errorMessage
            );
            throw persistErr;
          }
        });
      }
    : undefined;

  // ── Layer 1: per-connection mutex ──────────────────────────────────────────
  if (connectionId && typeof connectionId === "string") {
    const existing = connectionRefreshMutex.get(connectionId);
    if (existing) {
      existing.waiters++;
      log?.info?.("TOKEN_REFRESH", "Concurrent refresh detected — sharing in-flight refresh", {
        provider,
        connectionId,
        waiters: existing.waiters,
      });
      return existing.promise;
    }

    const entry = { promise: null, waiters: 0 };
    // The underlying work runs un-raced so a late-settling refresh can still
    // reach onPersist (the CAS guard keeps a late write safe). The SHARED
    // promise is what gets bounded: if it never settles, the race resolves
    // null (refresh failure), the entry is evicted, and the next caller starts
    // a fresh refresh instead of rejoining the wedge.
    const work = (async () => {
      const result = await _getAccessTokenWithStalenessCheck(
        provider,
        credentials,
        log,
        proxyConfig,
        persistLateResult
      );
      // The refresh helpers return one of nine shapes; name the token once.
      const token = result as { accessToken?: string } | null;
      // Invoke onPersist INSIDE the mutex so [network call + DB write] are one atomic step.
      // This prevents a concurrent waiter from reading stale credentials before the DB is updated.
      if (token?.accessToken && effectiveOnPersist) {
        // #4038: skip the persist if a concurrent writer already rotated this row past the
        // refresh_token we presented (compare-and-swap) — overwriting would revert it.
        if (await casGuardShouldSkipPersist(log)) {
          return result;
        }
        try {
          await effectiveOnPersist(result);
        } catch (persistErr) {
          const { sanitizeErrorMessage } = await import("../utils/error.ts");
          log?.error?.(
            "TOKEN_REFRESH",
            `onPersist callback failed for ${provider}/${connectionId}: ${sanitizeErrorMessage(persistErr instanceof Error ? persistErr : new Error(String(persistErr)))}`
          );
          throw persistErr;
        }
      }
      return result;
    })();
    let mutexTimer: ReturnType<typeof setTimeout> | null = null;
    entry.promise = Promise.race([
      work,
      new Promise((resolve) => {
        mutexTimer = setTimeout(() => {
          log?.error?.(
            "TOKEN_REFRESH",
            `Refresh for ${provider}/${connectionId} exceeded ${refreshMutexMaxMs}ms inside the per-connection mutex — evicting wedged entry (upstream fetch may still be hanging)`
          );
          resolve(null);
        }, refreshMutexMaxMs);
        (mutexTimer as { unref?: () => void })?.unref?.();
      }),
    ]).finally(() => {
      if (mutexTimer) clearTimeout(mutexTimer);
      connectionRefreshMutex.delete(connectionId);
    });
    connectionRefreshMutex.set(connectionId, entry);
    return entry.promise;
  }

  // ── Layer 2: token-hash fallback (no connectionId) ─────────────────────────
  const cacheKey = getRefreshCacheKey(
    refreshIdentity(provider, credentials),
    credentials.refreshToken
  );

  if (refreshPromiseCache.has(cacheKey)) {
    log?.info?.("TOKEN_REFRESH", `Reusing in-flight refresh for ${provider}`);
    return refreshPromiseCache.get(cacheKey);
  }

  // Layer 2 has no per-connection mutex, so callers that pass an onPersist
  // callback expect it to fire after a successful refresh. Without this hook
  // the legacy `connectionId`-less path would silently swallow the callback,
  // leaving DB rows out of sync with rotated tokens (Codex/OpenAI). We still
  // resolve the promise to all waiters with the refreshed credentials.
  const refreshPromise = _getAccessTokenWithStalenessCheck(
    provider,
    credentials,
    log,
    proxyConfig,
    persistLateResult
  )
    .then(async (result) => {
      // The refresh helpers return one of nine shapes; name the token once.
      const token = result as { accessToken?: string } | null;
      if (token?.accessToken && effectiveOnPersist) {
        // #4038: same compare-and-swap guard as Layer 1 — skip the persist if a concurrent
        // writer already rotated this row past the refresh_token we presented.
        if (await casGuardShouldSkipPersist(log)) {
          return result;
        }
        try {
          await effectiveOnPersist(result);
        } catch (persistErr) {
          const { sanitizeErrorMessage } = await import("../utils/error.ts");
          log?.error?.(
            "TOKEN_REFRESH",
            `Layer 2 onPersist callback failed for ${provider}: ${sanitizeErrorMessage(persistErr instanceof Error ? persistErr : new Error(String(persistErr)))}`
          );
          throw persistErr;
        }
      } else if (token?.accessToken && !effectiveOnPersist) {
        log?.warn?.(
          "TOKEN_REFRESH",
          `Layer 2 refresh succeeded for ${provider} without onPersist — DB row will not be updated with rotated token. Callers should pass connectionId for Layer 1 atomicity.`
        );
      }
      return result;
    })
    .finally(() => {
      refreshPromiseCache.delete(cacheKey);
    });

  refreshPromiseCache.set(cacheKey, refreshPromise);
  return refreshPromise;
}

/**
 * Internal helper: waits for the rotation-group lane, then re-checks freshness
 * BEFORE the network POST. Lookup/DB re-read must live inside serializeRefresh:
 * a HealthCheck that snapshotted the old refresh_token can sit on the lane
 * while Layer 2 consumes it; checking only before the wait still POSTs the
 * consumed token and burns the family (Claude/Anthropic, Auth0 Codex).
 */
async function _getAccessTokenWithStalenessCheck(
  provider,
  credentials,
  log,
  proxyConfig,
  onLateResult
) {
  // A refresh can consume the stored token, and a VACUUM blocks saving its replacement. Wait before
  // taking the lane, so that a timeout leaves no refresh behind to run later. Half of the mutex
  // bound leaves time for the refresh itself.
  if (!(await waitForVacuum(refreshMutexMaxMs / 2))) {
    log?.warn?.(
      "TOKEN_REFRESH",
      `Refresh for ${provider} not started: a database VACUUM is running`
    );
    return null;
  }
  return serializeRefresh(
    provider,
    () => _refreshWithFreshCredentials(provider, credentials, log, proxyConfig),
    log,
    onLateResult,
    typeof credentials?.connectionId === "string" ? credentials.connectionId : undefined
  );
}

// Refresh tokens the server rejected as dead, keyed by hash (never the token itself). A re-login
// brings a new token with a new hash, so it is tried at once with no reset hook. In memory only;
// entries expire so a server or config problem that was fixed later is retried.
const REJECTED_REFRESH_TTL_MS = 30 * 60 * 1000;
const REJECTED_REFRESH_MAX = 500;
// Only codes that say the token itself is dead. invalid_request, unauthorized_client and
// access_denied can come from our own client settings, so they stay retryable.
const REJECTED_TOKEN_CODES = new Set([
  "invalid_grant",
  "refresh_token_reused",
  "invalid_token",
  "expired_token",
  "token_expired",
]);
const rejectedRefreshTokens = new Map<string, { result: object; until: number }>();

function skipRejectedRefresh(key: string, provider: string, log) {
  const hit = rejectedRefreshTokens.get(key);
  if (!hit || hit.until <= Date.now()) return null;
  log?.info?.("TOKEN_REFRESH", `Skipping refresh for ${provider}: refresh token was rejected`);
  return { ...hit.result };
}

function rememberRejectedRefresh(key: string, provider: string, result) {
  const reason = result?.code ?? result?.error;
  if (!isUnrecoverableRefreshError(result) || !REJECTED_TOKEN_CODES.has(reason)) return;
  // Claude, Kimi Coding and Google AI Ultra keep the token on purpose: their error can be a
  // race, a provider mistake or our own client settings, and the health check retries it
  // within a bounded budget.
  if (preservesRefreshTokenOnUnrecoverable(provider)) return;
  rejectedRefreshTokens.delete(key);
  if (rejectedRefreshTokens.size >= REJECTED_REFRESH_MAX) {
    rejectedRefreshTokens.delete(rejectedRefreshTokens.keys().next().value);
  }
  rejectedRefreshTokens.set(key, { result, until: Date.now() + REJECTED_REFRESH_TTL_MS });
}

/** True when the server already rejected this refresh token: nothing is left to wait for. */
export function isRejectedRefreshToken(
  provider: string,
  refreshToken: string | null | undefined,
  credentials: { providerSpecificData?: Record<string, unknown> }
): boolean {
  if (!refreshToken) return false;
  const key = getRefreshCacheKey(refreshIdentity(provider, credentials), refreshToken);
  return skipRejectedRefresh(key, provider, null) !== null;
}

/** QwenWork Enterprise cannot refresh until its tenant host is known. */
function lacksQwenworkEnterpriseHost(
  provider: string,
  credentials: { providerSpecificData?: Record<string, unknown> }
): boolean {
  return (
    provider === "qwenwork-enterprise" &&
    !qwenworkOrigin(provider, credentials.providerSpecificData?.enterpriseHost)
  );
}

function refreshIdentity(
  provider: string,
  credentials: { providerSpecificData?: Record<string, unknown> }
) {
  return provider === "qwenwork-enterprise"
    ? `${provider}:${String(credentials.providerSpecificData?.enterpriseHost ?? "")}`
    : provider;
}

/**
 * Reuse a newer token persisted for this connection (another instance may have refreshed it).
 * Returns { result } when the caller must return it, or undefined to continue refreshing.
 * `storedRow` is the connection row when the caller already read it.
 */
async function resolveFromDbConnection(
  provider,
  credentials,
  identity: string,
  log,
  storedRow = null
): Promise<{ result: unknown } | undefined> {
  if (!credentials.connectionId) return undefined;
  try {
    const { getProviderConnectionById } = await import("@/lib/db/providers");
    const dbConnection = storedRow ?? (await getProviderConnectionById(credentials.connectionId));
    if (
      provider === "qwenwork-enterprise" &&
      dbConnection?.refreshToken &&
      (dbConnection.provider !== provider || refreshIdentity(provider, dbConnection) !== identity)
    )
      return { result: null };
    if (dbConnection && dbConnection.refreshToken) {
      const now = Date.now();
      const dbExpiresAt = parseTokenExpiryMs(dbConnection.expiresAt);

      if (dbConnection.refreshToken !== credentials.refreshToken) {
        log?.info?.(
          "TOKEN_REFRESH",
          `Stale token detected in memory for ${provider}. Using refreshed token from DB.`
        );

        if (dbExpiresAt > now + 60000) {
          log?.info?.("TOKEN_REFRESH", `DB token is still valid. Skipping OAuth refresh.`);
          return {
            result: {
              accessToken: dbConnection.accessToken,
              refreshToken: dbConnection.refreshToken,
              expiresAt: dbConnection.expiresAt,
              ...(provider === "chatgpt"
                ? { providerSpecificData: dbConnection.providerSpecificData }
                : {}),
            },
          };
        }
        credentials.refreshToken = dbConnection.refreshToken;
        credentials.accessToken = dbConnection.accessToken;
        if (provider === "chatgpt") {
          credentials.expiresAt = dbConnection.expiresAt;
          credentials.providerSpecificData = dbConnection.providerSpecificData;
        }
      }
    }
  } catch (e) {
    log?.warn?.(
      "TOKEN_REFRESH",
      `Failed to check DB for stale token: ${e instanceof Error ? e.message : String(e)}`
    );
  }
  return undefined;
}

function notifyRefreshFailure(provider: string, connectionId: unknown): void {
  const safeId = /^[a-z\d][a-z\d_.-]{0,127}$/i;
  if (typeof connectionId !== "string" || !safeId.test(connectionId) || !safeId.test(provider))
    return;
  if (!supportsTokenRefresh(provider)) return;

  try {
    getRegisteredRefreshFailureNotifier()?.(provider, connectionId);
  } catch {
    // Alert delivery must never change the refresh outcome.
  }
}

async function observeRefreshOutcome(
  refresh: ReturnType<typeof _getAccessTokenInternal>,
  provider: string,
  connectionId: unknown
) {
  let result: Awaited<ReturnType<typeof _getAccessTokenInternal>>;
  try {
    result = await refresh;
  } catch (error) {
    notifyRefreshFailure(provider, connectionId);
    throw error;
  }
  const token = result as { accessToken?: string } | null;
  if (result !== NO_REFRESH_NEEDED && !token?.accessToken) {
    notifyRefreshFailure(provider, connectionId);
  }
  return result;
}

async function _refreshWithFreshCredentials(provider, credentials, log, proxyConfig) {
  const identity = refreshIdentity(provider, credentials);
  const rotated = lookupRotation(identity, credentials.refreshToken);
  const newerLogin = rotated && (await readNewerStoredLogin(rotated.result, credentials, identity));
  if (rotated && !newerLogin) {
    log?.info?.(
      "TOKEN_REFRESH",
      `Rotation map hit for ${provider}. Returning cached rotated tokens (avoids family-revoke).`
    );
    return rotated.result;
  }

  const fromDb = await resolveFromDbConnection(provider, credentials, identity, log, newerLogin);
  if (fromDb) return fromDb.result as Awaited<ReturnType<typeof _getAccessTokenInternal>>;

  // The server already rejected this exact refresh token as dead; do not present it again.
  const rejectedKey = getRefreshCacheKey(identity, credentials.refreshToken);
  const skipped = skipRejectedRefresh(rejectedKey, provider, log);
  if (skipped) return skipped;

  // A VACUUM that started while this refresh was queued: the refresh before it may have used the
  // stored token without being able to save the new one.
  if (getActiveVacuum()) return null;

  const oldRefreshToken = credentials.refreshToken;
  const result = await observeRefreshOutcome(
    _getAccessTokenInternal(provider, credentials, log, proxyConfig),
    provider,
    credentials.connectionId
  );
  rememberRejectedRefresh(rejectedKey, provider, result);

  if (
    result &&
    typeof result === "object" &&
    !("error" in result) &&
    (result as { accessToken?: string }).accessToken &&
    (result as { refreshToken?: string }).refreshToken
  ) {
    recordRotation(
      identity,
      oldRefreshToken,
      result as {
        accessToken: string;
        refreshToken: string;
        expiresIn?: number;
        expiresAt?: string;
      }
    );
  }

  return result;
}

/**
 * The connection row when its login rotated again after this cached rotation, else null. The
 * cached tokens are used by then, and a caller that saves them would undo the newer login.
 */
async function readNewerStoredLogin(cached: { refreshToken: string }, credentials, identity) {
  if (!credentials.connectionId) return null;
  try {
    const { getProviderConnectionById } = await import("@/lib/db/providers");
    const row = await getProviderConnectionById(credentials.connectionId);
    const stored = row?.refreshToken;
    if (!stored || stored === credentials.refreshToken || stored === cached.refreshToken)
      return null;
    // The cache already saw this stored token used: the row is behind, not newer.
    return lookupRotation(identity, stored) ? null : row;
  } catch {
    return null; // unreadable row: keep the cached tokens, as without this check
  }
}

/**
 * Refresh token by provider type (alias for getAccessToken)
 * @deprecated Since v0.2.70 — use getAccessToken() directly.
 * Still exported because open-sse/index.js and src/sse wrapper use it.
 * Will be removed in a future major version.
 */
export const refreshTokenByProvider = getAccessToken;

/**
 * Format credentials for provider
 */
export function formatProviderCredentials(provider, credentials, log) {
  const config = PROVIDERS[provider];
  if (!config) {
    log?.warn?.("TOKEN_REFRESH", `No configuration found for provider: ${provider}`);
    return null;
  }

  switch (provider) {
    case "gemini":
      return {
        apiKey: credentials.apiKey,
        accessToken: credentials.accessToken,
        projectId: credentials.projectId,
      };

    case "claude":
      return {
        apiKey: credentials.apiKey,
        accessToken: credentials.accessToken,
      };

    case "codex":
    case "qoder":
    case "openai":
    case "openrouter":
      return {
        apiKey: credentials.apiKey,
        accessToken: credentials.accessToken,
      };

    case "antigravity":
    case "agy":
      return {
        accessToken: credentials.accessToken,
        refreshToken: credentials.refreshToken,
      };

    default:
      return {
        apiKey: credentials.apiKey,
        accessToken: credentials.accessToken,
        refreshToken: credentials.refreshToken,
      };
  }
}

/** Connection id when usable (a non-empty string), else null. */
function bulkConnectionId(connection) {
  return typeof connection.connectionId === "string" && connection.connectionId
    ? connection.connectionId
    : null;
}

/** Result map key: per connection when it has an id, else by provider. */
function bulkConnectionKey(connection) {
  const connectionId = bulkConnectionId(connection);
  return connectionId ? `${connection.provider}:${connectionId}` : connection.provider;
}

/**
 * Resolve the proxy for one grouped connection, fail-closed: a connection
 * with a proxy policy must not egress its refresh on a direct connection
 * (#13470). A failed resolution is logged and returned as `null` plus an
 * error marker, so the caller counts the connection as failed rather than
 * refreshing it directly.
 */
async function resolveBulkProxy(opts, provider, connectionId, key, log) {
  if (!opts?.resolveProxy) return { proxy: null, failed: false };
  try {
    return { proxy: (await opts.resolveProxy(provider, connectionId)) ?? null, failed: false };
  } catch (proxyErr) {
    log?.error?.(
      "TOKEN_REFRESH",
      `Bulk refresh: proxy resolution failed for ${key}: ${
        proxyErr instanceof Error ? proxyErr.message : String(proxyErr)
      }`
    );
    return { proxy: null, failed: true };
  }
}

/**
 * Refresh one grouped-connection credential and store the token in `results`
 * under its bulk key. A usable result carries an access token; error markers
 * and failures leave the pre-seeded null in place. The proxy and the rotated-
 * token persist callback are supplied by the caller (`opts`); without them the
 * connection refreshes exactly as before (no proxy, no row write) — open-sse
 * stays free of `@/lib/db` imports.
 */
async function refreshBulkConnection(connection, results, log, opts) {
  const key = bulkConnectionKey(connection);
  const connectionId = bulkConnectionId(connection);

  const { proxy, failed: proxyFailed } = await resolveBulkProxy(
    opts,
    connection.provider,
    connectionId,
    key,
    log
  );
  if (proxyFailed) return;

  const onPersist =
    connectionId && opts?.onPersist
      ? async (refreshResult) => {
          await opts.onPersist(connectionId, refreshResult);
        }
      : undefined;

  try {
    const token = await getAccessToken(
      connection.provider,
      {
        connectionId: connectionId || undefined,
        refreshToken: connection.refreshToken,
        accessToken: connection.accessToken || null,
        expiresAt: connection.expiresAt,
        providerSpecificData: connection.providerSpecificData,
      },
      log,
      proxy,
      onPersist
    );
    if (token && typeof token === "object" && token.accessToken) {
      results[key] = token;
    }
  } catch {
    results[key] = null;
  }
}

/**
 * Rotation group of `connection`, or null when its provider does not rotate.
 */
function bulkRotationGroup(connection) {
  return rotationGroupFor(connection.provider);
}

/**
 * Next unclaimed eligible index whose rotation group (when rotating) is not
 * held by another in-flight refresh, else -1. A rotating provider only starts
 * when no sibling of its group is in flight, so the wave itself enforces
 * one-at-a-time per group and the serializer's settle gap is never paid — a
 * sibling enters the lane only after the previous one has fully left it.
 * Non-rotating providers draw freely from the pool.
 */
function pickBulkConnection(eligible, claimed, inFlightGroups) {
  for (let i = 0; i < eligible.length; i++) {
    if (claimed.has(i)) continue;
    const group = bulkRotationGroup(eligible[i]);
    if (group && inFlightGroups.has(group)) continue;
    return i;
  }
  return -1;
}

/**
 * Get all access tokens for a user
 *
 * Refreshes the user's active connections in a bounded wave (up to
 * BULK_TOKEN_REFRESH_CONCURRENCY in flight, one at a time per rotation group)
 * instead of serially. Results are keyed per connection
 * (`provider:connectionId`) when the connection has an id, otherwise by
 * provider; failed connections are present with a `null` value so callers can
 * tell "refreshed" from "failed" without guessing. `opts.resolveProxy` and
 * `opts.onPersist` are optional per-connection hooks supplied by the caller.
 */
export async function getAllAccessTokens(userInfo, log, opts) {
  const results = {};
  const connections = userInfo?.connections;
  if (connections && Array.isArray(connections)) {
    const eligible = connections.filter((connection) => connection.isActive && connection.provider);

    // Pre-seed so a failed connection is present with null (entry order preserved).
    for (const connection of eligible) {
      results[bulkConnectionKey(connection)] = null;
    }

    const claimed = new Set();
    const inFlightGroups = new Set();
    // Slots parked because every unclaimed connection is behind a held
    // rotation group; woken when an in-flight refresh releases its group.
    let parkedSlots: Array<() => void> = [];
    const wakeParkedSlots = () => {
      const wake = parkedSlots;
      parkedSlots = [];
      for (const resolve of wake) resolve();
    };
    const worker = async () => {
      while (claimed.size < eligible.length) {
        const i = pickBulkConnection(eligible, claimed, inFlightGroups);
        if (i < 0) {
          // Every unclaimed connection is behind a held rotation group — park
          // until an in-flight sibling finishes (no busy re-polling: a sibling
          // refresh can hold its lane for seconds). A held group implies an
          // in-flight refresh whose `finally` wakes this slot.
          await new Promise<void>((resolve) => parkedSlots.push(resolve));
          continue;
        }
        claimed.add(i);
        const connection = eligible[i];
        const group = bulkRotationGroup(connection);
        if (group) {
          // Held from claim to completion: another wave slot may not claim a
          // sibling of a group that is currently refreshing.
          inFlightGroups.add(group);
        }
        try {
          await refreshBulkConnection(connection, results, log, opts);
        } finally {
          if (group) {
            inFlightGroups.delete(group);
            wakeParkedSlots();
          }
        }
      }
    };

    await Promise.all(
      Array.from({ length: Math.min(BULK_TOKEN_REFRESH_CONCURRENCY, eligible.length) }, () =>
        worker()
      )
    );
  }

  return results;
}

// Per-provider circuit breaker + refreshWithRetry + withTimeout live in
// ./tokenRefresh/circuitBreaker.ts — imported above and re-exported for tests.
// isProviderBlocked / getCircuitBreakerStatus / refreshWithRetry are
// re-exported from that leaf.

/**
 * Get active per-connection mutex entries (for diagnostics/metrics).
 * Returns a snapshot of connections that have an in-flight refresh and their waiter count.
 */
export function getConnectionRefreshMutexStatus(): Record<string, { waiters: number }> {
  const result: Record<string, { waiters: number }> = {};
  for (const [connectionId, entry] of connectionRefreshMutex.entries()) {
    result[connectionId] = { waiters: entry.waiters };
  }
  return result;
}
