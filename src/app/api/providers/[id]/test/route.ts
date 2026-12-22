import { isDeepStrictEqual } from "node:util";
import { requireRosebudAccess } from "@/lib/rosebud/authorization";
import { testRosebudAccount } from "./rosebudConnectionTest";
import { readRosebudAccount } from "@/lib/rosebud/provider";
import { isKimiCoding } from "@omniroute/open-sse/services/kimiConcurrency.ts";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import { NextResponse } from "next/server";
import { z } from "zod";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { getCachedProviderConnectionById } from "@/lib/db/readCache";
import { getProviderConnectionById, updateProviderConnection } from "@/lib/db/providers";
import { isCloudEnabled, resolveProxyForConnection } from "@/lib/db/settings";
import { getConsistentMachineId } from "@/shared/utils/machineId";
import { syncToCloud } from "@/lib/cloudSync";
import { validateProviderApiKey } from "@/lib/providers/validation";
import {
  DeferredKimiValidation,
  projectProviderValidationResultForPublicResponse,
  withStoredConnectionValidationGuard,
} from "@/lib/providers/validation/transport";
import { getCliRuntimeStatus } from "@/shared/services/cliRuntime";
import { buildQoderCliNotFoundHint } from "@omniroute/open-sse/services/qoderCliResolve.ts";
// Use the shared open-sse token refresh with built-in dedup/race-condition cache
import { getAccessToken, isPassiveCodex } from "@omniroute/open-sse/services/tokenRefresh.ts";
import { isMuseDcaToken } from "@omniroute/open-sse/config/museCode.ts";
import { redactVerificationUrls } from "@omniroute/open-sse/services/antigravityVerification.ts";
import {
  clearAntigravityVerificationUrl,
  recordAntigravityVerificationUrl,
} from "@omniroute/open-sse/handlers/chatCore/antigravityVerificationState.ts";
import { rotationGroupFor } from "@omniroute/open-sse/services/refreshSerializer.ts";
import { saveCallLog } from "@/lib/usageDb";
import { shouldHideLogs } from "@/lib/tokenHealthCheck";
import { logProxyEvent } from "@/lib/proxyLogger";
import { runWithProxyContext } from "@omniroute/open-sse/utils/proxyFetch.ts";
import {
  buildGitLabDuoProbeBody,
  buildGitLabDuoProbeHeaders,
  buildGitLabOAuthEndpoints,
  resolveGitLabOAuthBaseUrl,
  shouldFallbackToPublicCodeSuggestions,
} from "@/lib/oauth/gitlab";
import { providerAllowsOptionalApiKey } from "@/shared/constants/providers";
import { shouldUseApiKeyConnectionTest } from "./webSessionTestDispatch";
import { testCodexAppServerConnection, makeDiagnosis } from "./codexAppServerHealth";
import { persistConnectionTestHealth } from "./connectionTestHealth";
import { lockModelIfPerModelQuota } from "@omniroute/open-sse/services/accountFallback.ts";
import { clearTestedBreakers } from "@/lib/resilience/clearTestedBreakers";
import { isCredentialProbeInconclusive } from "@/lib/credentialHealth/probePolicy";
import { shouldClearErrorStateOnValidProbe } from "@/lib/usage/providerLimits";
import { isConnectionUnavailableToAuxiliaryActivity } from "@/lib/exclusiveLeaseIsolation";
import * as apiKeyTestResult from "./apiKeyTestResult";
import {
  classifyOAuthProbeInconclusive,
  getOAuthTestFetcher,
  OAUTH_TEST_CONFIG,
} from "./oauthTestConfig";
import { isGeoBlockedError } from "@omniroute/open-sse/services/errorClassifier.ts";
import * as retirement from "@/lib/providers/chatgptWebRetirementResponse";
import {
  classifyFailure,
  isAccountDeactivatedMessage,
  projectConnectionTestResultForPublicResponse,
  projectProviderRuntimeForPublicResponse,
  toSafeMessage,
} from "./publicErrorBoundary";

export { classifyFailure, projectProviderRuntimeForPublicResponse } from "./publicErrorBoundary";

// Match the API-key path's 30s timeout so a hung OAuth upstream cannot block the test queue.
const OAUTH_TEST_TIMEOUT_MS = 30_000;

import { CLI_RUNTIME_PROVIDER_MAP, hasQoderToken } from "./cliRuntimeProviderMap";
import { testChatGptConnection } from "./chatgptTest";
import { isBanDisabled, isOperatorDisabled } from "@/lib/providers/operatorDisable";
import { isExclusiveConnectionActivelyLeased } from "@/lib/db/exclusiveConnectionLeases";
import { decrypt, decryptConnectionFields } from "@/lib/db/encryption";
import { getRequestPeerLocality } from "@/shared/utils/apiAuth";
import { getProcessStore } from "@/shared/utils/processSingleton";

/** POST body is optional; when present, only known fields are validated. */
const providerConnectionTestBodySchema = z.object({
  validationModelId: z.string().max(500).optional(),
});

// GHSA-jmq6-8j86-8xqj: getCliRuntimeStatus() spawns on the host (LOCAL_ONLY capability),
// but these routes stay remote-reachable — only loopback/LAN callers and the scheduler probe.
export type ConnectionTestOptions = {
  allowLocalRuntimeProbe?: boolean;
  /**
   * S-01 (#15159): whether a provider validator reached from this test may spawn a
   * local child process (currently only the devin cloud-agent CLI fallback). These
   * routes stay remote-reachable for legitimate dashboard use, so the spawn is gated
   * here at its call site on the trusted peer-locality header — the same shape as
   * allowLocalRuntimeProbe above. Defaults to permissive for the internal scheduler.
   */
  allowLocalSpawn?: boolean;
  /** #16190: false keeps an unverifiable (skipped) test from switching a connection on. */
  activateUnverified?: boolean;
};

export async function getProviderRuntimeStatus(
  connection: any,
  {
    allowLocalRuntimeProbe = true,
    probe = getCliRuntimeStatus,
  }: ConnectionTestOptions & { probe?: typeof getCliRuntimeStatus } = {}
) {
  const provider = typeof connection?.provider === "string" ? connection.provider : "";
  let toolId = CLI_RUNTIME_PROVIDER_MAP[provider];

  // Issue #2247: detect Qoder in OAuth/CLI-flavored mode with a PAT pasted
  // BEFORE the CLI-runtime early-return below, otherwise the disambiguation
  // message never reaches the user (they keep seeing the generic "CLI not
  // installed" + 401 cascade). For Qoder, this short-circuits the runtime
  // check entirely with an actionable diagnosis.
  const isQoderOauthWithToken =
    provider === "qoder" && connection?.authType !== "apikey" && hasQoderToken(connection);
  if (isQoderOauthWithToken) {
    const message =
      "Qoder OAuth/Local CLI mode is selected but a Personal Access Token is stored on this connection. Switch this connection to API Key auth instead.";
    return {
      installed: false,
      runnable: false,
      reason: "qoder_oauth_with_token",
      diagnosis: makeDiagnosis("runtime_error", "local", message, "qoder_oauth_with_token"),
      error: message,
    };
  }

  if (provider === "qoder" && connection?.authType !== "apikey") {
    toolId = null;
  }
  if (!toolId) return null;
  if (!allowLocalRuntimeProbe) return null;

  try {
    const runtime = await probe(toolId);
    if (runtime.installed && runtime.runnable) {
      return runtime;
    }

    const runtimeMessage = runtime.installed
      ? `Local CLI runtime is installed but not runnable (${runtime.reason || "healthcheck_failed"})`
      : provider === "qoder"
        ? buildQoderCliNotFoundHint(runtime.reason || "not_found")
        : "Local CLI runtime is not installed";

    return {
      ...runtime,
      diagnosis: makeDiagnosis(
        "runtime_error",
        "local",
        runtimeMessage,
        runtime.reason || "runtime_error"
      ),
      error: runtimeMessage,
    };
  } catch (error) {
    const runtimeMessage = `Failed to check local CLI runtime: ${toSafeMessage(
      error,
      "runtime_check_failed"
    )}`;
    return {
      installed: false,
      runnable: false,
      reason: "runtime_check_failed",
      diagnosis: makeDiagnosis("runtime_error", "local", runtimeMessage, "runtime_check_failed"),
      error: runtimeMessage,
    };
  }
}

/**
 * Refresh OAuth token using the shared open-sse getAccessToken.
 * This shares the in-flight promise cache with the SSE layer,
 * preventing race conditions where two code paths attempt to
 * refresh the same token concurrently.
 *
 * @returns {object} { accessToken, expiresIn, refreshToken } or null if failed
 */
/**
 * Fallback expiry persisted when a successful refresh returns neither
 * expiresAt nor expiresIn: keeps a NULL expires_at (treated as expired by
 * isTokenExpired) from forcing a token rotation on every subsequent test.
 * 30 minutes — the historical Google/OAuth default window, well inside any
 * realistic token TTL.
 */
const FALLBACK_REFRESH_EXPIRY_MS = 30 * 60 * 1000;

async function refreshOAuthToken(connection: any) {
  const { provider, refreshToken } = connection;
  if (!refreshToken) return null;

  try {
    // Fix B: Pass connectionId + accessToken + expiresAt so getAccessToken enters
    // the per-connection mutex (Layer 1) instead of falling through to the
    // token-hash fallback (Layer 2). Without connectionId, parallel dashboard
    // batch-tests would each acquire a separate Layer-2 lock keyed by token hash
    // and concurrently POST the same refresh_token to Codex/OpenAI, triggering
    // refresh_token_reused on rotating providers.
    const credentials = {
      connectionId: connection.id,
      accessToken: connection.accessToken,
      refreshToken,
      expiresAt: connection.expiresAt,
      providerSpecificData: connection.providerSpecificData || {},
    };

    // Fix A: onPersist runs INSIDE the mutex inside getAccessToken so the DB
    // write happens before the lock releases. This prevents a concurrent caller
    // from reading the stale refresh_token between the network call and the DB
    // update.
    const result = await getAccessToken(provider, credentials, console, null, async (refreshed) => {
      if (!refreshed?.accessToken) return;
      // Some token endpoints send expires_in as a numeric string ("600"); normalize it so
      // the real lifetime wins over the 30-minute fallback below.
      const lifetimeSeconds =
        typeof refreshed.expiresIn === "string" && refreshed.expiresIn.trim() !== ""
          ? Number(refreshed.expiresIn)
          : refreshed.expiresIn;
      const update: any = {
        accessToken: refreshed.accessToken,
      };
      if (refreshed.refreshToken) update.refreshToken = refreshed.refreshToken;
      if (refreshed.expiresAt) {
        update.expiresAt = refreshed.expiresAt;
        update.tokenExpiresAt = refreshed.expiresAt;
      } else if (typeof lifetimeSeconds === "number" && Number.isFinite(lifetimeSeconds)) {
        const expiresAt = new Date(Date.now() + lifetimeSeconds * 1000).toISOString();
        update.expiresAt = expiresAt;
        update.tokenExpiresAt = expiresAt;
      } else if (provider === "muse-code" && refreshed.expiresAt === null) {
        update.expiresAt = null;
        update.tokenExpiresAt = null;
      } else {
        // Upstream returned neither expiresAt nor expiresIn. Persist a
        // conservative 30-minute expiry so a NULL expiresAt (treated as
        // expired by isTokenExpired when a refresh token exists) does not
        // force a token rotation on EVERY subsequent test — the historical
        // Google/OAuth default window, well inside any realistic token TTL.
        const expiresAt = new Date(Date.now() + FALLBACK_REFRESH_EXPIRY_MS).toISOString();
        update.expiresAt = expiresAt;
        update.tokenExpiresAt = expiresAt;
      }
      if (
        refreshed.providerSpecificData &&
        typeof refreshed.providerSpecificData === "object" &&
        !Array.isArray(refreshed.providerSpecificData)
      ) {
        update.providerSpecificData = {
          ...(connection.providerSpecificData || {}),
          ...refreshed.providerSpecificData,
        };
      }
      await updateProviderConnection(connection.id, update);
    });
    return isPassiveCodex(provider) && !result?.accessToken ? null : result; // { accessToken, expiresIn, refreshToken } or null
  } catch (err) {
    console.error(
      `Error refreshing ${provider} token:`,
      toSafeMessage(err, "Token refresh failed")
    );
    return null;
  }
}

/**
 * Check if token is expired or about to expire (within 5 minutes).
 *
 * A NULL/missing expiry is treated as expired when the connection carries a
 * refresh token: connections imported without an expires_at (bulk import,
 * manual entry) would otherwise never trigger the proactive refresh before the
 * probe, and a stale access token then surfaces as a provider-specific 400
 * that the 401/403 reactive branch never recovers from. When there is no
 * refresh token the old behaviour stands — an unknown expiry cannot be fixed,
 * so probing as-is is the only option.
 */
function isTokenExpired(connection: any) {
  const expiresAtValue = connection.expiresAt || connection.tokenExpiresAt;
  if (!expiresAtValue) {
    if (
      connection.provider === "muse-code" &&
      typeof connection.accessToken === "string" &&
      connection.accessToken.trim() &&
      !isMuseDcaToken(connection.accessToken)
    ) {
      return false;
    }
    return typeof connection.refreshToken === "string" && connection.refreshToken.length > 0;
  }
  const expiresAt = new Date(expiresAtValue).getTime();
  if (!Number.isFinite(expiresAt)) {
    // Corrupt date string: unverifiable, and refreshable if we can refresh.
    return typeof connection.refreshToken === "string" && connection.refreshToken.length > 0;
  }
  const buffer = 5 * 60 * 1000; // 5 minutes
  return expiresAt <= Date.now() + buffer;
}

// #12958: GitLab's own `direct_access` 403 JSON body (e.g. `{"error":"insufficient_scope"}`)
// is safe operator-facing diagnostic text — it is not a stack trace and does not echo the
// token — but is capped and stripped of control characters defensively before it reaches
// the stored/surfaced error message, per docs/security/ERROR_SANITIZATION.md.
function sanitizeUpstreamBodyText(bodyText: string): string {
  const collapsed = bodyText.replace(/[\r\n\t\u0000-\u001f]+/g, " ").trim();
  const MAX_LENGTH = 300;
  return collapsed.length > MAX_LENGTH ? `${collapsed.slice(0, MAX_LENGTH)}…` : collapsed;
}

/**
 * #10365 / #10499: the real chat path (open-sse/executors/gitlab.ts) treats a rejected
 * `direct_access` exchange (401) or an explicitly disabled direct-connections tenant
 * (403) as recoverable — it falls back to the public Code Suggestions completions
 * endpoint and keeps serving. "Test Connection" / Retest must apply the SAME contract:
 * a `direct_access` failure alone is not proof the token is bad, so probe the fallback
 * endpoint before reporting the connection unhealthy. Only a fallback-probe 401/403
 * means the token itself is rejected; any other status (including validation errors on
 * the deliberately minimal probe body) means auth was accepted.
 */
async function probeGitLabDuoPublicFallback(
  connection: any,
  accessToken: string,
  timeoutMs: number
): Promise<boolean> {
  const endpoints = buildGitLabOAuthEndpoints(
    resolveGitLabOAuthBaseUrl(connection?.providerSpecificData)
  );
  try {
    const fallbackRes = await fetch(endpoints.publicCompletionsUrl, {
      method: "POST",
      headers: buildGitLabDuoProbeHeaders(accessToken),
      body: JSON.stringify(buildGitLabDuoProbeBody()),
      signal: AbortSignal.timeout(timeoutMs),
    });
    return fallbackRes.status !== 401 && fallbackRes.status !== 403;
  } catch {
    // Network/timeout failures on the probe are not an auth verdict either way —
    // fall through to the caller's existing 401/403 handling instead of masking them.
    return false;
  }
}

/**
 * Sync to cloud if enabled
 */
async function syncToCloudIfEnabled() {
  try {
    const cloudEnabled = await isCloudEnabled();
    if (!cloudEnabled) return;

    const machineId = await getConsistentMachineId();
    await syncToCloud(machineId);
  } catch (error) {
    console.log(
      "Error syncing to cloud after token refresh:",
      toSafeMessage(error, "Cloud sync failed")
    );
  }
}

/**
 * Whether a 400 probe failure should trigger one reactive refresh + retry:
 * the status is a hard 400 (not accepted as auth-ok by acceptStatuses, not
 * declared inconclusive by the provider config), nothing was refreshed yet,
 * the connection is refreshable with a non-empty refresh token, and the
 * provider is not a rotating one (single-use refresh tokens stay with the
 * mutex-guarded 401 path).
 */
export function isReactive400Recoverable(args: {
  status: number;
  config: { acceptStatuses?: unknown; inconclusiveStatuses?: unknown; refreshable?: boolean };
  refreshed: boolean;
  connection: { refreshToken?: unknown };
  isRotatingProvider: boolean;
}): boolean {
  const { status, config, refreshed, connection, isRotatingProvider } = args;
  if (status !== 400) return false;
  if (Array.isArray(config.acceptStatuses) && config.acceptStatuses.includes(400)) return false;
  // A provider that explicitly classifies 400 as inconclusive keeps that
  // contract — the refresh attempt would mask an inconclusive verdict.
  if (Array.isArray(config.inconclusiveStatuses) && config.inconclusiveStatuses.includes(400)) {
    return false;
  }
  if (refreshed) return false;
  if (!config.refreshable) return false;
  if (typeof connection.refreshToken !== "string" || connection.refreshToken.length === 0) {
    return false;
  }
  return !isRotatingProvider;
}

/**
 * Test OAuth connection by calling provider API
 * Auto-refreshes token if expired
 * @returns {{ valid: boolean, error: string|null, refreshed: boolean, newTokens: object|null }}
 */
export async function testOAuthConnection(
  connection: any,
  timeoutMs: number = OAUTH_TEST_TIMEOUT_MS
) {
  if (connection.provider === "chatgpt") return testChatGptConnection(connection);
  const config = OAUTH_TEST_CONFIG[connection.provider];

  if (!config) {
    const error = "Provider test not supported";
    return {
      valid: false,
      error,
      refreshed: false,
      diagnosis: classifyFailure({ error, unsupported: true }),
    };
  }

  const fetchProbe = config.fetchProbe ?? getOAuthTestFetcher(connection);

  // Check if token exists
  if (!connection.accessToken) {
    // If the refresh token is also missing on a refreshable provider,
    // this means re-authentication is needed (e.g. after refresh_token_reused)
    if (config.refreshable && !connection.refreshToken) {
      const error = "Refresh token expired. Please re-authenticate this account.";
      return {
        valid: false,
        error,
        refreshed: false,
        diagnosis: makeDiagnosis("reauth_required", "oauth", error, "reauth_required"),
      };
    }
    const error = "No access token";
    return {
      valid: false,
      error,
      refreshed: false,
      diagnosis: makeDiagnosis("auth_missing", "local", error, "missing_access_token"),
    };
  }

  let accessToken = connection.accessToken;
  let refreshed = false;
  let newTokens = null;

  // Auto-refresh if token is expired and provider supports refresh.
  // Front 2: NEVER burn a rotating provider's single-use refresh_token from a
  // connection test. Under a shared Auth0 client (Codex/OpenAI) a test-time
  // refresh can cascade-invalidate sibling accounts' refresh_token families
  // (openai/codex#9648). Leave rotation to the reactive, mutex-guarded 401 path.
  const tokenExpired = isTokenExpired(connection);
  const isRotatingProvider = rotationGroupFor(connection.provider) !== null;
  if (config.refreshable && tokenExpired && connection.refreshToken && !isRotatingProvider) {
    const tokens = await refreshOAuthToken(connection);
    if (tokens) {
      accessToken = tokens.accessToken;
      refreshed = true;
      newTokens = tokens;
    } else {
      // Refresh failed
      const error = "Token expired and refresh failed";
      return {
        valid: false,
        error,
        refreshed: false,
        diagnosis: classifyFailure({ error, refreshFailed: true }),
      };
    }
  }

  // For providers that only check expiry (no test endpoint available)
  if (config.checkExpiry) {
    // If we already refreshed successfully, token is valid
    if (refreshed) {
      return {
        valid: true,
        error: null,
        refreshed,
        newTokens,
        diagnosis: makeDiagnosis("ok", "oauth", null, null),
      };
    }
    // Check if token is expired (no refresh available)
    if (tokenExpired) {
      // Front 2: for rotating providers we intentionally did NOT refresh above.
      // An expired access_token here is recoverable on next real use via the
      // reactive 401 path, so don't report the account as broken (which would
      // tempt the operator to re-test and never resolve). Keep it active.
      if (isRotatingProvider && connection.refreshToken) {
        return {
          valid: true,
          error: null,
          refreshed: false,
          newTokens: null,
          diagnosis: makeDiagnosis("ok", "oauth", null, null),
        };
      }
      const error = "Token expired";
      return {
        valid: false,
        error,
        refreshed: false,
        diagnosis: classifyFailure({ error }),
      };
    }
    return {
      valid: true,
      error: null,
      refreshed: false,
      newTokens: null,
      diagnosis: makeDiagnosis("ok", "local", null, null),
    };
  }

  // Call test endpoint
  try {
    // Provider-specific probe builders (e.g. antigravity) construct the full
    // request — url/method/headers/body — because the real surface needs
    // dynamic headers (client profile) that the static config cannot express.
    const builtProbe =
      typeof config.buildProbe === "function"
        ? await config.buildProbe(connection, accessToken)
        : null;
    const headers = builtProbe
      ? builtProbe.headers
      : {
          [config.authHeader]: `${config.authPrefix}${accessToken}`,
          ...config.extraHeaders,
        };

    const url = builtProbe
      ? builtProbe.url
      : typeof config.getUrl === "function"
        ? config.getUrl(connection)
        : config.url;
    const fetchInit: RequestInit = {
      method: builtProbe?.method ?? config.method,
      headers,
      signal: AbortSignal.timeout(timeoutMs),
    };
    // Port of decolua/9router#347: providers like Codex must send a body so the
    // upstream returns 400 (auth ok) instead of 405/415.
    if (config.body && !builtProbe) fetchInit.body = config.body;
    if (builtProbe?.body) fetchInit.body = builtProbe.body;
    const res = await fetchProbe(url, fetchInit);

    // Some providers (Antigravity family) reject a stale access token with 400
    // instead of 401/403. If the token has not been refreshed yet and the
    // connection is refreshable, try one reactive refresh + retry BEFORE the
    // inconclusive classification — a token that refreshes clean is a healthy
    // connection, not an "inconclusive" one. acceptStatuses (Codex's
    // intentional auth-ok 400) is checked first so that contract is untouched.
    if (
      isReactive400Recoverable({
        status: res.status,
        config,
        refreshed,
        connection,
        isRotatingProvider,
      })
    ) {
      const tokens = await refreshOAuthToken(connection);
      if (tokens?.accessToken) {
        // Rebuild the probe from scratch with the fresh token instead of
        // string-substituting inside the old headers: buildProbe derives the
        // full header set (provider-specific auth included) from the token,
        // so a rebuilt probe is always coherent — no accidental-substitution
        // risk across unrelated header values.
        const retryProbe =
          typeof config.buildProbe === "function"
            ? await config.buildProbe(connection, tokens.accessToken)
            : null;
        const retryHeaders = retryProbe
          ? (retryProbe.headers as Record<string, string>)
          : {
              ...headers,
              [config.authHeader]: `${config.authPrefix}${tokens.accessToken}`,
            };
        const retryUrl = retryProbe ? retryProbe.url : url;
        const retryInit: RequestInit = {
          method: retryProbe?.method ?? builtProbe?.method ?? config.method,
          headers: retryHeaders,
          signal: AbortSignal.timeout(timeoutMs),
        };
        // Mirror the original probe's body precedence exactly:
        // config.body && !builtProbe (static body only when no builder ran),
        // then builtProbe.body (first attempt's body if any), then retryProbe.body.
        // A built probe without a body deliberately sends none.
        if (!builtProbe && config.body) retryInit.body = config.body;
        else if (retryProbe?.body) retryInit.body = retryProbe.body;
        else if (builtProbe?.body) retryInit.body = builtProbe.body;
        let retryRes: Response;
        try {
          retryRes = await fetchProbe(retryUrl, retryInit);
        } catch {
          // Network failure on the retry: the refresh itself succeeded and
          // is persisted — report it as a (recoverable) upstream error with
          // the new tokens instead of surfacing a raw transport exception.
          const error = "Connection test failed after token refresh (network)";
          return {
            valid: false,
            error,
            refreshed: true,
            newTokens: tokens,
            statusCode: 502,
            diagnosis: classifyFailure({ error, statusCode: 502 }),
          };
        }
        // An inconclusive retry result keeps the inconclusive semantics of
        // the main probe path (warning + valid), not a bare "ok".
        const retryInconclusive =
          Array.isArray(config.inconclusiveStatuses) &&
          config.inconclusiveStatuses.includes(retryRes.status);
        if (retryInconclusive) {
          const retryInconclusiveBody = await retryRes
            .clone()
            .text()
            .catch(() => "");
          const classification = classifyOAuthProbeInconclusive(
            config,
            connection.provider,
            retryRes.status,
            retryInconclusiveBody
          );
          if (classification) {
            return {
              valid: true,
              error: null,
              warning: classification.warning,
              refreshed: true,
              newTokens: tokens,
              statusCode: retryRes.status,
              diagnosis: makeDiagnosis(
                classification.diagnosisType,
                "upstream",
                classification.warning,
                classification.diagnosisCode
              ),
            };
          }
        }
        const retryAccepted =
          retryRes.ok ||
          (Array.isArray(config.acceptStatuses) && config.acceptStatuses.includes(retryRes.status));
        if (retryAccepted) {
          return {
            valid: true,
            error: null,
            refreshed: true,
            newTokens: tokens,
            diagnosis: makeDiagnosis("ok", "upstream", null, null),
          };
        }
        // The refresh itself succeeded and its tokens are already persisted
        // (onPersist inside refreshOAuthToken) — propagate them even though
        // the probe retry still fails, so the caller does not throw away a
        // healthy token pair and re-burn the old refresh token.
        return {
          valid: false,
          error: `API returned ${retryRes.status} after token refresh`,
          refreshed: true,
          newTokens: tokens,
          statusCode: retryRes.status,
          diagnosis: classifyFailure({
            error: `API returned ${retryRes.status} after token refresh`,
            statusCode: retryRes.status,
          }),
        };
      }
      // Fall through with the original 400 when the refresh itself fails — the
      // inconclusive / geo-block / generic-error paths below handle it.
    }

    const inconclusiveBody =
      Array.isArray(config.inconclusiveStatuses) && config.inconclusiveStatuses.includes(res.status)
        ? await res
            .clone()
            .text()
            .catch(() => "")
        : "";

    const inconclusive = classifyOAuthProbeInconclusive(
      config,
      connection.provider,
      res.status,
      inconclusiveBody
    );

    if (inconclusive) {
      return {
        valid: true,
        error: null,
        warning: inconclusive.warning,
        refreshed,
        newTokens,
        statusCode: res.status,
        diagnosis: makeDiagnosis(
          inconclusive.diagnosisType,
          "upstream",
          inconclusive.warning,
          inconclusive.diagnosisCode
        ),
      };
    }

    // Port of decolua/9router#347: some providers (Codex) intentionally trigger a
    // 400 because the probe body is invalid. A 400 from such a provider means auth
    // succeeded; only 401/403 means the token is bad.
    const accepted =
      res.ok ||
      (Array.isArray(config.acceptStatuses) && config.acceptStatuses.includes(res.status));
    if (accepted) {
      return {
        valid: true,
        error: null,
        refreshed,
        newTokens,
        diagnosis: makeDiagnosis("ok", "upstream", null, null),
      };
    }

    // #12958: `res.text()` can only be read once — capture it here in the outer
    // function scope so the generic bodyText selection below (which used to call
    // `res.text()` a second time and silently get "" back, discarding the real
    // GitLab error) can reuse the same string instead of re-reading a drained body.
    let gitlabDuoDirectAccessBodyText: string | null = null;
    if (connection.provider === "gitlab-duo") {
      gitlabDuoDirectAccessBodyText = await res.text();
      if (shouldFallbackToPublicCodeSuggestions(res.status, gitlabDuoDirectAccessBodyText)) {
        const fallbackOk = await probeGitLabDuoPublicFallback(connection, accessToken, timeoutMs);
        if (fallbackOk) {
          return {
            valid: true,
            error: null,
            refreshed,
            newTokens,
            diagnosis: makeDiagnosis("ok", "upstream", null, null),
          };
        }
      }
    }

    // If 401/403 and we haven't tried refresh yet, only attempt refresh
    // if the token is actually expired. This prevents corrupting valid tokens
    // when the upstream returns transient 401/403 errors (rate-limiting, etc.).
    if (
      (res.status === 401 || res.status === 403) &&
      !refreshed &&
      isTokenExpired(connection) &&
      connection.refreshToken &&
      typeof connection.refreshToken === "string"
    ) {
      const tokens = await refreshOAuthToken(connection);
      if (tokens) {
        // Retry with new token
        const retryInit: RequestInit = {
          method: builtProbe?.method ?? config.method,
          headers: builtProbe
            ? {
                ...builtProbe.headers,
                Authorization: `Bearer ${tokens.accessToken ?? accessToken}`,
              }
            : {
                ...headers,
                [config.authHeader]: `${config.authPrefix}${tokens.accessToken ?? accessToken}`,
              },
          signal: AbortSignal.timeout(timeoutMs),
        };
        if (builtProbe?.body) retryInit.body = builtProbe.body;
        else if (config.body) retryInit.body = config.body;
        const retryRes = await fetchProbe(url, retryInit);

        const retryInconclusiveBody =
          Array.isArray(config.inconclusiveStatuses) &&
          config.inconclusiveStatuses.includes(retryRes.status)
            ? await retryRes
                .clone()
                .text()
                .catch(() => "")
            : "";

        const retryInconclusive = classifyOAuthProbeInconclusive(
          config,
          connection.provider,
          retryRes.status,
          retryInconclusiveBody
        );

        if (retryInconclusive) {
          return {
            valid: true,
            error: null,
            warning: retryInconclusive.warning,
            refreshed: true,
            newTokens: tokens,
            statusCode: retryRes.status,
            diagnosis: makeDiagnosis(
              retryInconclusive.diagnosisType,
              "upstream",
              retryInconclusive.warning,
              retryInconclusive.diagnosisCode
            ),
          };
        }

        const retryAccepted =
          retryRes.ok ||
          (Array.isArray(config.acceptStatuses) && config.acceptStatuses.includes(retryRes.status));
        if (retryAccepted) {
          return {
            valid: true,
            error: null,
            refreshed: true,
            newTokens: tokens,
            diagnosis: makeDiagnosis("ok", "upstream", null, null),
          };
        }

        const retryBody = await retryRes.text().catch(() => "");

        // #10365 / #10499: same fallback contract as the first attempt above — a
        // rejected direct_access exchange with a freshly-refreshed token is still
        // recoverable via the public Code Suggestions endpoint.
        if (
          connection.provider === "gitlab-duo" &&
          shouldFallbackToPublicCodeSuggestions(retryRes.status, retryBody)
        ) {
          const fallbackOk = await probeGitLabDuoPublicFallback(
            connection,
            tokens.accessToken,
            timeoutMs
          );
          if (fallbackOk) {
            return {
              valid: true,
              error: null,
              refreshed: true,
              newTokens: tokens,
              diagnosis: makeDiagnosis("ok", "upstream", null, null),
            };
          }
        }

        // #1444: a fresh token that still gets a 401 because the account itself was
        // deactivated must be labeled account_deactivated, not a generic auth error.
        const error = isAccountDeactivatedMessage(retryBody)
          ? "Account deactivated by the provider"
          : `API returned ${retryRes.status} after token refresh`;
        return {
          valid: false,
          error,
          refreshed: true,
          statusCode: retryRes.status,
          diagnosis: classifyFailure({ error, statusCode: retryRes.status }),
        };
      }
      const error = "Token expired and refresh failed";
      return {
        valid: false,
        error,
        refreshed: false,
        statusCode: 401,
        diagnosis: classifyFailure({ error, statusCode: 401, refreshFailed: true }),
      };
    }

    // #1444: read a 401/403 body so a deactivated account is labeled distinctly from a
    // revoked token. (The body is unread here for non-gitlab providers; the guard keeps
    // it safe if it was already consumed.) antigravity/agy read any failure body so a
    // geo-blocked egress location is labeled with an actionable message instead of a
    // generic "API returned 400". gitlab-duo already consumed the body above (`res.text()`
    // is single-read) — reuse it instead of re-reading a drained stream (#12958).
    const bodyText =
      connection.provider === "gitlab-duo"
        ? (gitlabDuoDirectAccessBodyText ?? "")
        : res.status === 401 ||
            res.status === 403 ||
            connection.provider === "antigravity" ||
            connection.provider === "agy"
          ? await res.text().catch(() => "")
          : "";

    if (connection.provider === "antigravity" || connection.provider === "agy") {
      console.log(
        `[OAuthTest] ${connection.provider} probe returned HTTP ${res.status}:`,
        redactVerificationUrls(bodyText).slice(0, 500)
      );
      // The probe is the only place the dashboard Test and the hourly credential-health run
      // see Google's raw 403, so keep its "verify your account" link for the Verify button.
      if (res.status === 403) {
        await recordAntigravityVerificationUrl({
          provider: connection.provider,
          connectionId: connection.id,
          upstreamErrorBody: bodyText,
          message: "",
        }).catch(() => {
          console.warn("[OAuthTest] Could not store the antigravity verification link");
        });
      }
    }

    // #13010: a Cloud Code envelope failure answers with its own JSON `error.message`.
    // Appending it turns a useless "API returned 400" into the actual upstream reason.
    // Collapsed/truncated by the same helper the gitlab-duo path uses.
    let upstreamDetail = "";
    if (bodyText) {
      try {
        const parsed = JSON.parse(bodyText);
        if (typeof parsed?.error?.message === "string" && parsed.error.message.trim()) {
          upstreamDetail = `: ${sanitizeUpstreamBodyText(parsed.error.message)}`;
        }
      } catch {}
    }

    // #12958: surface the real upstream body for a gitlab-duo 403 that also fails the
    // public-fallback probe, instead of a generic "Access denied" — the operator needs
    // to tell an entitlement/scope failure apart from an instance-config or revoked-token
    // one. Trimmed/truncated per docs/security/ERROR_SANITIZATION.md (no stack traces are
    // involved; this is GitLab's own JSON error body, capped defensively).
    const gitlabDuoAccessDeniedMessage =
      connection.provider === "gitlab-duo" && res.status === 403
        ? `Access denied: ${sanitizeUpstreamBodyText(bodyText)}`
        : "Access denied";
    const error = isGeoBlockedError(bodyText)
      ? "Egress location blocked by Google (User location is not supported). The Cloud Code API is not offered from this server's proxy exit region — route antigravity/agy through a proxy in a supported region (e.g. US/EU) or use a different provider. This is NOT an account problem."
      : isAccountDeactivatedMessage(bodyText)
        ? "Account deactivated by the provider"
        : res.status === 401
          ? "Token invalid or revoked"
          : res.status === 403
            ? gitlabDuoAccessDeniedMessage
            : `API returned ${res.status}${upstreamDetail}`;

    return {
      valid: false,
      error,
      refreshed,
      statusCode: res.status,
      diagnosis: classifyFailure({ error, statusCode: res.status }),
    };
  } catch (err) {
    // AbortSignal.timeout(...) surfaces as an AbortError/TimeoutError once the probe
    // exceeds its deadline (#1449). Report it with a clear, actionable message instead
    // of leaking the raw "The operation was aborted" text.
    const isTimeout = err?.name === "TimeoutError" || err?.name === "AbortError";
    const error = isTimeout
      ? `Test timed out after ${Math.round(timeoutMs / 1000)}s`
      : toSafeMessage(err?.message, "Connection test failed");
    return {
      valid: false,
      error,
      refreshed,
      diagnosis: classifyFailure({ error }),
    };
  }
}

/**
 * Test API key connection
 */
async function testApiKeyConnection(connection: any, allowLocalSpawn = true) {
  const requiresApiKey = !providerAllowsOptionalApiKey(connection.provider);
  if (requiresApiKey && !connection.apiKey) {
    const error = "Missing API key";
    return {
      valid: false,
      error,
      diagnosis: makeDiagnosis("auth_missing", "local", error, "missing_api_key"),
    };
  }

  const result = projectProviderValidationResultForPublicResponse(
    await validateProviderApiKey({
      provider: connection.provider,
      apiKey: connection.apiKey,
      providerSpecificData: connection.providerSpecificData,
      allowLocalSpawn,
      credentials: {
        accessToken: connection.accessToken,
        projectId: connection.projectId,
        refreshToken: connection.refreshToken,
        expiresAt: connection.expiresAt,
      },
    })
  );

  if (result.unsupported) {
    const error = "Provider test not supported";
    return {
      valid: false,
      skipped: true,
      error,
      diagnosis: classifyFailure({ error, unsupported: true, provider: connection.provider }),
    };
  }

  const error = result.valid ? null : result.error || "Invalid API key";
  const diagnosis = result.valid
    ? makeDiagnosis("ok", "upstream", null, null)
    : classifyFailure({ error, statusCode: result.statusCode, provider: connection.provider });

  return apiKeyTestResult.buildApiKeyConnectionTestResult(result, error, diagnosis);
}

/**
 * Core test logic — reusable by test-batch without HTTP self-calls.
 * @param {string} connectionId
 * @param {string} validationModelId Optional custom model ID to test connection with
 * @returns {Promise<object>} Test result (same shape as the JSON response)
 */
type ConnectionTestResult = Awaited<ReturnType<typeof runConnectionTest>>;

/**
 * POST /api/providers starts the auto-test of a newly added connection as a follow-up, and the
 * onboarding wizard asks for the explicit test as soon as that request answers. Probing twice at
 * once makes the second probe snapshot health that the first has not persisted yet, so its
 * guarded write is deferred as `connection_changed` and a working key is reported as failed.
 *
 * A probe of the same connection therefore waits for the one in flight, then reads the current
 * row: the key may have been replaced while the first probe ran, so the earlier verdict cannot be
 * reused.
 */
const inFlightConnectionTests = getProcessStore(
  "providerInFlightConnectionTests",
  () => new Map<string, Set<Promise<ConnectionTestResult>>>()
);

function trackConnectionTest(
  connectionId: string,
  promise: Promise<ConnectionTestResult>
): Promise<ConnectionTestResult> {
  const tracked = promise.finally(() => {
    const pending = inFlightConnectionTests.get(connectionId);
    if (!pending) return;
    pending.delete(tracked);
    if (pending.size === 0) inFlightConnectionTests.delete(connectionId);
  });
  const pending = inFlightConnectionTests.get(connectionId);
  if (pending) pending.add(tracked);
  else inFlightConnectionTests.set(connectionId, new Set([tracked]));
  return tracked;
}

async function settleInFlightConnectionTests(connectionId: string): Promise<void> {
  // Every probe carries its own upstream timeout, so waiting is bounded by that probe.
  for (;;) {
    const pending = inFlightConnectionTests.get(connectionId);
    if (!pending || pending.size === 0) return;
    await Promise.allSettled([...pending]);
  }
}

export async function testSingleConnection(
  connectionId: string,
  validationModelId?: string,
  options: ConnectionTestOptions = {}
): Promise<ConnectionTestResult> {
  await settleInFlightConnectionTests(connectionId);
  return trackConnectionTest(
    connectionId,
    (async () => {
      try {
        return await runConnectionTest(connectionId, validationModelId, options);
      } catch (error) {
        if (!(error instanceof DeferredKimiValidation)) throw error;
        const deferredMessage = sanitizeErrorMessage(error.message);
        return {
          valid: false,
          skipped: true,
          error: deferredMessage,
          latencyMs: 0,
          diagnosis: makeDiagnosis(
            "inconclusive",
            error.code === "provider_busy" ? "upstream" : "local",
            deferredMessage,
            error.code
          ),
        };
      }
    })()
  );
}

// Health writes read the raw row, where the key is encrypted; the other checks read it decrypted.
function storedApiKey(row: Record<string, unknown>): unknown {
  return typeof row.apiKey === "string"
    ? decrypt(row.apiKey, { quiet: true })
    : (row.apiKey ?? null);
}

// A verdict about the key the probe sent must not land on a key saved during the probe.
function probedTargetChanged(
  current: Record<string, unknown>,
  expectedProvider: string,
  testedApiKey: unknown
): boolean {
  return current.provider !== expectedProvider || storedApiKey(current) !== testedApiKey;
}

function assertKimiProbeAvailable(
  connectionId: string,
  expectedProvider: string,
  testedApiKey: unknown,
  current: Record<string, unknown> | null
) {
  if (
    !current ||
    probedTargetChanged(current, expectedProvider, testedApiKey) ||
    isOperatorDisabled(current) ||
    isBanDisabled(current) ||
    ["banned", "deactivated"].includes(
      String(current.testStatus ?? "")
        .trim()
        .toLowerCase()
    ) ||
    isExclusiveConnectionActivelyLeased(connectionId)
  ) {
    throw new DeferredKimiValidation("connection_changed");
  }
}

function kimiProbeStateCheck(
  connectionId: string,
  provider: string,
  connection: Record<string, unknown>
) {
  const testedApiKey = storedApiKey(connection);
  return (row: Record<string, unknown> | null) =>
    assertKimiProbeAvailable(connectionId, provider, testedApiKey, row);
}

/**
 * Builds the health-write check for providers without a stored-probe guard (#23146): a verdict is
 * written only while the row still holds the provider and key the probe sent. A deleted row is
 * left to updateProviderConnection, which skips the write.
 * @param provider Provider the probe ran against.
 * @param connection Row the probe read its key from.
 * @returns Check that throws a connection_changed deferral when the probed key was replaced.
 */
function probedKeyStateCheck(provider: string, connection: Record<string, unknown>) {
  const testedApiKey = storedApiKey(connection);
  return (row: Record<string, unknown> | null) => {
    if (row && probedTargetChanged(row, provider, testedApiKey)) {
      throw new DeferredKimiValidation("connection_changed");
    }
  };
}

// Compare only fields a connection test can supersede, not edits such as a rename
// or routine usage counters. Null DB fields may be absent from the cached row.
function probeHealthState(row: Record<string, unknown>): unknown[] {
  const data = row.providerSpecificData as Record<string, unknown> | undefined;
  return [
    row.isActive,
    isOperatorDisabled(row),
    isBanDisabled(row),
    row.testStatus,
    row.lastTested,
    row.lastError,
    row.lastErrorAt,
    row.lastErrorType,
    row.lastErrorSource,
    row.errorCode,
    row.rateLimitedUntil,
    row.backoffLevel,
    data?.apiKeyHealth,
    data?.codexScopeRateLimitedUntil,
    data?.codexScopeRateLimitSource,
  ].map((value) => value ?? null);
}

function isNeverTestedInactive(row: Record<string, unknown> | null): boolean {
  return (
    !!row &&
    row.isActive !== true &&
    !isOperatorDisabled(row) &&
    String(row.testStatus ?? "unknown") === "unknown" &&
    !row.lastTested
  );
}

/**
 * A deferred Kimi probe says nothing about the credential, like an unsupported one. A connection
 * that was never tested still switches on (new connections start isActive:false), unless the row
 * changed, an operator switched it off or the caller passed activateUnverified:false.
 */
async function activateAfterDeferredProbe(
  error: unknown,
  connectionId: string,
  options: ConnectionTestOptions,
  persist: (id: string, update: Record<string, unknown>) => Promise<unknown>
): Promise<never> {
  if (!(error instanceof DeferredKimiValidation) || error.code === "connection_changed") {
    throw error;
  }
  if (options.activateUnverified === false) throw error;
  const latest = await getProviderConnectionById(connectionId);
  if (!isNeverTestedInactive(latest as Record<string, unknown> | null)) throw error;
  try {
    await persist(connectionId, { isActive: true });
  } catch (activateError) {
    if (activateError instanceof DeferredKimiValidation) throw activateError;
    console.log(
      `[ConnectionTest] Failed to activate deferred connection ${connectionId}:`,
      toSafeMessage(activateError, "Connection activation failed")
    );
  }
  throw error;
}

function probeMetadata(row: Record<string, unknown>): Record<string, unknown> {
  return (row.providerSpecificData as Record<string, unknown> | undefined) ?? {};
}

class OperatorDisabledProbeWrite extends Error {}

async function runConnectionTest(
  connectionId: string,
  validationModelId: string | undefined,
  options: ConnectionTestOptions
) {
  const cached = await getCachedProviderConnectionById(connectionId);
  const connection = isKimiCoding(cached?.provider)
    ? await getProviderConnectionById(connectionId)
    : cached;

  if (!connection) {
    return { valid: false, error: "Connection not found", diagnosis: null, latencyMs: 0 };
  }

  if (await isConnectionUnavailableToAuxiliaryActivity(connectionId)) {
    const error = "Connection test deferred while an exclusive session lease is active";
    return {
      valid: false,
      skipped: true,
      error,
      diagnosis: makeDiagnosis("lease_active", "local", error, "exclusive_lease_active"),
      latencyMs: 0,
    };
  }

  const provider = typeof connection.provider === "string" ? connection.provider : "";
  if (!provider) {
    return {
      valid: false,
      error: "Connection provider is invalid",
      diagnosis: makeDiagnosis(
        "validation_error",
        "local",
        "Connection provider is invalid",
        "provider_invalid"
      ),
      latencyMs: 0,
    };
  }
  if (provider === "rosebud" && options.allowLocalSpawn === false) {
    // A refused remote test says nothing about the account, so it records no health state.
    const error = "Local Rosebud access required";
    return {
      valid: false,
      error,
      diagnosis: makeDiagnosis("validation_error", "local", error, "local_access_required"),
      latencyMs: 0,
      statusCode: 403,
      testedAt: null,
    };
  }
  retirement.assertProviderAvailable(provider);
  const kimiProbeState = isKimiCoding(provider)
    ? kimiProbeStateCheck(connectionId, provider, connection)
    : undefined;
  kimiProbeState?.(connection);
  const validateTarget = kimiProbeState ?? probedKeyStateCheck(provider, connection);
  const initialHealth = structuredClone(probeHealthState(connection));
  const initialRosebudProfile = probeMetadata(connection).rosebudProfile;
  let rosebudMetadata: Record<string, unknown> | undefined;
  const persist = (
    id: string,
    update: Record<string, unknown>,
    metadataAtPreparation?: Record<string, unknown>
  ) =>
    updateProviderConnection(id, update, {
      validateProbeState(row) {
        validateTarget(row);
        if (
          row &&
          provider === "rosebud" &&
          probeMetadata(row).rosebudProfile !== initialRosebudProfile
        ) {
          throw new DeferredKimiValidation("connection_changed");
        }
        // The DB calls this with the row it is about to update, inside the write transaction.
        if (row && !isDeepStrictEqual(probeHealthState(row), initialHealth)) {
          // A still-matching probe may report its measurement, but must not write
          // health or reactivate an account the operator has switched off.
          if (isOperatorDisabled(row) && Object.hasOwn(update, "lastTested")) {
            throw new OperatorDisabledProbeWrite();
          }
          throw new DeferredKimiValidation("connection_changed");
        }
        if (row && update.providerSpecificData !== undefined) {
          const currentMetadata = probeMetadata(decryptConnectionFields({ ...row }));
          if (!isDeepStrictEqual(currentMetadata, metadataAtPreparation)) {
            throw new DeferredKimiValidation("connection_changed");
          }
        }
      },
    });

  let proxyInfo: any = null;
  try {
    proxyInfo = await resolveProxyForConnection(connectionId);
  } catch (proxyErr: unknown) {
    console.log(
      `[ConnectionTest] Failed to resolve proxy for ${connectionId}:`,
      toSafeMessage(proxyErr, "Proxy resolution failed")
    );
  }

  let result;
  const startTime = Date.now();
  const runtime = await getProviderRuntimeStatus(connection, options);

  // Codex app-server connections carry no validatable OpenAI token (the codex
  // app-server process self-manages its own OAuth). Probe the app-server's
  // /readyz liveness endpoint instead of the meaningless token check — otherwise
  // every sweep reports a false "Token invalid or revoked" 401 and cools the
  // connection down. Returns null for non-app-server connections (fall through).
  const appServerResult = await testCodexAppServerConnection(connection);

  if ((runtime as any)?.diagnosis) {
    result = {
      valid: false,
      error: (runtime as any).error,
      refreshed: false,
      diagnosis: (runtime as any).diagnosis,
    };
  } else if (provider === "rosebud") {
    result = await testRosebudAccount(connectionId, async (id) => {
      const account = await readRosebudAccount(id);
      rosebudMetadata = { rosebudAccount: account, rosebudLastChecked: new Date().toISOString() };
      return account;
    });
  } else if (appServerResult) {
    result = await runWithProxyContext(proxyInfo?.proxy || null, () =>
      Promise.resolve(appServerResult)
    );
  } else if (shouldUseApiKeyConnectionTest(connection.authType, provider)) {
    const enrichedConnection = validationModelId
      ? {
          ...connection,
          providerSpecificData: {
            ...((connection.providerSpecificData as any) || {}),
            validationModelId,
          },
        }
      : connection;
    // A stored Kimi probe holds the account's wire slot. A proxy fast-fail would release the slot
    // while the send is still in flight, so a user request could share the account with it.
    const validate = () =>
      runWithProxyContext(
        proxyInfo?.proxy || null,
        () => testApiKeyConnection(enrichedConnection, options.allowLocalSpawn ?? true),
        kimiProbeState ? { noFastFail: true } : undefined
      );
    result = kimiProbeState
      ? await withStoredConnectionValidationGuard(
          {
            id: connectionId,
            provider,
            maxConcurrent:
              typeof connection.maxConcurrent === "number" ? connection.maxConcurrent : null,
          },
          async () => kimiProbeState((await getProviderConnectionById(connectionId)) ?? null),
          validate
        ).catch((error: unknown) =>
          activateAfterDeferredProbe(error, connectionId, options, persist)
        )
      : await validate();
  } else {
    result = await runWithProxyContext(proxyInfo?.proxy || null, () =>
      testOAuthConnection(connection)
    );
  }

  // Every runtime path converges here before any health-state write, diagnosis,
  // persistent log, or public response. API-key validation is projected at its
  // own seam above as well so future refactors cannot move it past this boundary.
  result = projectConnectionTestResultForPublicResponse(result);
  const publicRuntime = projectProviderRuntimeForPublicResponse(runtime);

  const latencyMs = Date.now() - startTime;

  // Activation/PSD writes use the row as it is NOW (uncached): an operator may have switched the
  // connection off during the probe, and the pre-probe snapshot would switch it back on.
  const latest = ((await getProviderConnectionById(connectionId)) ??
    connection) as typeof connection;
  const operatorDisabled = isOperatorDisabled(latest);
  // The payload below is based on the post-probe read; compare that same version
  // at commit time without rejecting unrelated settings saved during the probe.
  const metadataAtPreparation = structuredClone(probeMetadata(latest));

  // An unsupported validation says nothing about the credential: keep its health as is, but switch
  // it on (new connections start isActive:false and would stay off /v1/models forever), unless an
  // operator switched it off or the caller passed activateUnverified:false (#16190).
  if (result.skipped === true) {
    if (latest.isActive !== true && !operatorDisabled && options.activateUnverified !== false) {
      try {
        await persist(connectionId, { isActive: true });
      } catch (activateError) {
        if (activateError instanceof DeferredKimiValidation) throw activateError;
        console.log(
          `[ConnectionTest] Failed to activate unverifiable connection ${connectionId}:`,
          toSafeMessage(activateError, "Connection activation failed")
        );
      }
    }
    return {
      ...result,
      latencyMs,
      runtime: publicRuntime,
      testedAt: null,
    };
  }

  const now = new Date().toISOString();
  const diagnosis =
    result.diagnosis ||
    (result.valid
      ? makeDiagnosis("ok", "local", null, null)
      : classifyFailure({ error: result.error, statusCode: result.statusCode, provider }));

  // A successful credential probe proves the KEY is valid. It does NOT prove the
  // quota window reopened: the probe is a cheap auth/models call that never touches
  // the chat quota a weekly cap applies to. Clearing an ACTIVE cooldown here — which
  // the credential-health scheduler triggers for every connection every 300s — put
  // `zai/glm-5.3` back to `active` / `rate_limited_until = NULL` within 30s of every
  // restart, so combo dispatched it straight into the same weekly 429. Same rule as
  // maybeClearRecoveredQuotaState: a future rateLimitedUntil is the 429 handler's
  // hard statement and no poller may overrule it. Once it elapses, the next probe
  // clears it normally.
  const clearErrorState = shouldClearErrorStateOnValidProbe(
    connection as { rateLimitedUntil?: string | null },
    result.valid
  );
  try {
    await persistConnectionTestHealth({
      connectionId,
      provider,
      connection,
      latest,
      result,
      diagnosis,
      operatorDisabled,
      clearErrorState,
      now,
      persist: (id, update) =>
        persist(
          id,
          rosebudMetadata
            ? {
                ...update,
                ...(!result.valid ? { isActive: false, testStatus: "expired" } : {}),
                providerSpecificData: { ...metadataAtPreparation, ...rosebudMetadata },
              }
            : update,
          metadataAtPreparation
        ),
    });
  } catch (error) {
    if (!(error instanceof OperatorDisabledProbeWrite)) throw error;
    return {
      valid: result.valid,
      error: result.error,
      warning: result.warning || null,
      refreshed: false,
      diagnosis,
      latencyMs,
      statusCode: result.statusCode || null,
      runtime: publicRuntime,
      testedAt: null,
    };
  }
  // A representative-model 402 on an openai-compatible / per-model-quota
  // gateway must lock only that model. The connection stays selectable for
  // sibling upstreams that still return 200. The lock waits for the health
  // write above, which refuses a verdict about a key replaced mid-probe.
  const connectionPsd = (connection.providerSpecificData as Record<string, unknown> | null) || {};
  const configuredModelId =
    typeof connectionPsd.validationModelId === "string" ? connectionPsd.validationModelId : "";
  const probedModelId = validationModelId || configuredModelId;
  if (result.valid && result.statusCode === 402 && probedModelId) {
    lockModelIfPerModelQuota(provider, connectionId, probedModelId, "credits", 60 * 60 * 1000);
  }
  // Once persisted, same gate as the error state: a valid probe also closes a DEGRADED breaker.
  if (clearErrorState) clearTestedBreakers(provider, connectionId);
  // Clear the verification link and routing pause once a conclusive probe passes.
  if (result.valid && !isCredentialProbeInconclusive(result)) {
    await clearAntigravityVerificationUrl(
      provider,
      connectionId,
      connection.providerSpecificData
    ).catch(() => {
      console.warn("[ConnectionTest] Could not clear the antigravity verification link");
    });
  }

  // Sync to cloud if token was refreshed
  if (result.refreshed) {
    await syncToCloudIfEnabled();
  }

  // Log to Logger tab (call_logs table)
  try {
    const hideLogs = await shouldHideLogs();
    if (!hideLogs) {
      saveCallLog({
        method: "POST",
        path: "/api/providers/test",
        status: result.valid ? 200 : result.statusCode || 401,
        model: "connection-test",
        provider,
        connectionId,
        duration: latencyMs,
        error: result.valid ? null : result.error || null,
        sourceFormat: "test",
        targetFormat: "test",
      }).catch(() => {});
    }
  } catch {}

  // Log to Proxy tab (proxy_logs table)
  try {
    logProxyEvent({
      status: result.valid ? "success" : "error",
      proxy: proxyInfo?.proxy || null,
      level: proxyInfo?.level || "provider-test",
      levelId: proxyInfo?.levelId || null,
      provider,
      targetUrl: `${provider}/connection-test`,
      latencyMs,
      error: result.valid ? null : result.error || null,
      connectionId,
      comboId: null,
      account: connectionId?.slice(0, 8) || null,
      tlsFingerprint: false,
    });
  } catch {}

  return {
    valid: result.valid,
    error: result.error,
    warning: result.warning || null,
    refreshed: result.refreshed || false,
    diagnosis,
    latencyMs,
    statusCode: result.statusCode || null,
    runtime: publicRuntime,
    testedAt: now,
  };
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const target = await getCachedProviderConnectionById(id);
    if (target?.provider === "rosebud") {
      const denied = await requireRosebudAccess(request, id);
      if (denied) return denied;
    }

    let rawBody: unknown = {};
    try {
      rawBody = await request.json();
    } catch {
      // Empty or non-JSON body — treat as {}
    }
    const validation = validateBody(providerConnectionTestBodySchema, rawBody);
    if (isValidationFailure(validation)) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }
    const { validationModelId } = validation.data;

    const data = await testSingleConnection(id, validationModelId, {
      allowLocalRuntimeProbe: getRequestPeerLocality(request) !== "remote",
      allowLocalSpawn: getRequestPeerLocality(request) !== "remote",
    });

    if (data.error === "Connection not found") {
      return NextResponse.json({ error: "Connection not found" }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch (error) {
    const retired = retirement.responseForError(error);
    if (retired) return retired;
    console.log("Error testing connection:", toSafeMessage(error, "Connection test failed"));
    return NextResponse.json({ error: "Test failed" }, { status: 500 });
  }
}
