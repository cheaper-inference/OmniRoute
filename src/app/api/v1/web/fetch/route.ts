/**
 * POST /v1/web/fetch
 *
 * Extract content from a URL using a configured web-fetch provider.
 * Supports Firecrawl, Jina Reader, Tavily Extract, and TinyFish Fetch.
 *
 * Request: { url, provider?, format?, depth?, wait_for_selector?, include_metadata? }
 * Response: { provider, url, content, links, metadata, screenshot_url }
 *
 * Quota-aware fallback (#8297): when no explicit provider is requested, the
 * pool is walked in fixed priority order (fill-first) — a rate-limited or
 * quota-exhausted provider is skipped instead of short-circuiting the whole
 * request. When an explicit provider is requested, no silent fallback is
 * performed — a rate-limited/failing explicit provider surfaces its own error.
 */

import { errorResponse, unavailableResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { getSearchCredentialFallbacks } from "@omniroute/open-sse/config/searchRegistry.ts";
import {
  handleWebFetch,
  type WebFetchCredentials,
  type WebFetchResult,
  WEB_FETCH_PROVIDERS as SHARED_WEB_FETCH_PROVIDERS,
  EXPLICIT_ONLY_WEB_FETCH_PROVIDERS,
  ANONYMOUS_CAPABLE_WEB_FETCH_PROVIDERS,
  type WebFetchProviderId,
} from "@omniroute/open-sse/handlers/webFetch.ts";
import * as log from "@/sse/utils/logger";
import { getProviderCredentialsWithQuotaPreflight } from "@/sse/services/auth";
import { enforceClientApiRouteAuth } from "@/shared/utils/clientApiRouteAuth";
import {
  enforceApiKeyPolicyWithScope,
  pinConnectionScope,
} from "@/app/api/v1/_shared/keyScopedRoute";
import {
  keyAdmitsKeylessProviders,
  withoutKeyScopeBlocked,
} from "@/sse/services/keyConnectionScope";
import { v1WebFetchSchema } from "@/shared/validation/schemas";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import {
  isAllRateLimitedCredentials,
  rateLimitedProviderResponse,
  type RateLimitedCredentials,
} from "@/app/api/v1/_shared/rateLimit";

import { runWebEndpointCombo } from "@/lib/combos/webEndpointCombo";
import { recordUnpricedSpecialtyRequest } from "@/lib/usage/specialtyRequestAccounting";
import type { ApiKeyPolicyResult } from "@/shared/utils/apiKeyPolicy";
import { getSettings } from "@/lib/db/settings";
import type { z } from "zod";

const CORS_HEADERS = {
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "*",
};

const WEB_FETCH_PROVIDERS = SHARED_WEB_FETCH_PROVIDERS;

// Providers that only understand their own URL shape (context7 takes a library
// reference like context7.com/reactjs/react.dev, not a generic web URL). They
// must be requested explicitly and never win auto-selection for arbitrary URLs.
const EXPLICIT_ONLY_PROVIDERS = EXPLICIT_ONLY_WEB_FETCH_PROVIDERS;

// Providers whose upstream serves an anonymous tier without a key. When no
// connection is configured they resolve to empty credentials instead of a 400.
const ANONYMOUS_CAPABLE_PROVIDERS = ANONYMOUS_CAPABLE_WEB_FETCH_PROVIDERS;

// Providers whose free/low tiers surface quota exhaustion as 402/403 instead
// of (or in addition to) 429. Jina uses 402 for insufficient balance, but
// its 403 remains an authorization failure and must not trigger fallback.
// Outcrawl lists 402, 403 and 429 for a read without saying which one ends the credits.
const QUOTA_STATUS_PROVIDERS = new Set<WebFetchProviderId>([
  "firecrawl",
  "tavily-search",
  "tinyfish",
  "olostep-search",
  "outcrawl",
  "fastcrw",
]);

type RouteCredentials = WebFetchCredentials & { connectionId?: string };
type CredentialsLookup = RouteCredentials | RateLimitedCredentials | null;

export async function OPTIONS() {
  return new Response(null, { headers: CORS_HEADERS });
}

/**
 * Resolve credentials for a web-fetch provider (may be a rate-limited stub,
 * real credentials, or null when unconfigured). GHSA-3w2r: bounded by the
 * caller key's connection scope (`allowedConnections`, null = unscoped); a
 * provider whose connections are all outside it counts as unconfigured.
 */
async function resolveCredentials(
  providerId: WebFetchProviderId,
  allowedConnections: string[] | null
): Promise<CredentialsLookup> {
  try {
    // A search-only provider id (deepseek-search, ollama-search) reuses the key of its parent
    // provider, the same way /v1/search does.
    const providerIds = [providerId, ...getSearchCredentialFallbacks(providerId)];
    let limited: RateLimitedCredentials | null = null;
    for (const id of providerIds) {
      const creds = withoutKeyScopeBlocked(
        await getProviderCredentialsWithQuotaPreflight(id, null, allowedConnections, null, {
          serviceKind: "webFetch",
        })
      );
      if (creds && !isAllRateLimitedCredentials(creds)) return creds as WebFetchCredentials;
      if (isAllRateLimitedCredentials(creds)) limited = creds;
    }
    return limited;
  } catch {
    return null;
  }
}

/** A request-time upstream status that means "try the next provider" instead of giving up. */
function isRetryableWebFetchStatus(providerId: WebFetchProviderId, status?: number): boolean {
  if (status === HTTP_STATUS.RATE_LIMITED) return true;
  if (providerId === "epochal-search" && status === HTTP_STATUS.PAYMENT_REQUIRED) return true;
  if (providerId === "deepseek-search" && status === HTTP_STATUS.PAYMENT_REQUIRED) return true;
  if (providerId === "jina-reader" && status === HTTP_STATUS.PAYMENT_REQUIRED) return true;
  if (status === HTTP_STATUS.PAYMENT_REQUIRED || status === HTTP_STATUS.FORBIDDEN) {
    return QUOTA_STATUS_PROVIDERS.has(providerId);
  }
  return false;
}

/** Providers that reject some formats; the pool never sends them one they do not return. */
const PROVIDER_FORMATS: Partial<Record<WebFetchProviderId, readonly WebFetchFormat[]>> = {
  "deepseek-search": ["markdown"],
  "olostep-search": ["markdown", "html"],
  "epochal-search": ["markdown"],
};

function supportsWebFetchFormat(providerId: WebFetchProviderId, format: WebFetchFormat): boolean {
  return PROVIDER_FORMATS[providerId]?.includes(format) ?? true;
}

/** Find the next untried, non-rate-limited, credentialed provider in pool order. */
async function findNextFallbackProvider(
  tried: Set<WebFetchProviderId>,
  allowedConnections: string[] | null,
  format: WebFetchFormat
): Promise<{ providerId: WebFetchProviderId; credentials: RouteCredentials } | null> {
  for (const pid of WEB_FETCH_PROVIDERS) {
    if (EXPLICIT_ONLY_PROVIDERS.has(pid) || !supportsWebFetchFormat(pid, format)) continue;
    if (tried.has(pid)) continue;
    const creds = await resolveCredentials(pid, allowedConnections);
    tried.add(pid);
    if (creds && !isAllRateLimitedCredentials(creds)) {
      return { providerId: pid, credentials: creds };
    }
  }
  return null;
}

type WebFetchFormat = "markdown" | "html" | "links" | "screenshot";

interface WebFetchExecutionInput {
  url: string;
  format: WebFetchFormat;
  depth: 0 | 1 | 2;
  wait_for_selector?: string;
  include_metadata?: boolean;
}

interface WebFetchExecutionResult {
  result: WebFetchResult;
  provider: WebFetchProviderId;
  poolExhausted: boolean;
  connectionId?: string;
}

/**
 * Execute the web-fetch request. When `allowFallback` is true (auto-select),
 * a retryable/quota upstream failure walks the remaining pool in order
 * before giving up. Explicit-provider requests never fall back.
 */
async function executeWithFallback(
  reqBody: WebFetchExecutionInput,
  startProvider: WebFetchProviderId,
  startCredentials: RouteCredentials,
  allowFallback: boolean,
  triedProviders: Set<WebFetchProviderId>,
  allowedConnections: string[] | null
): Promise<WebFetchExecutionResult> {
  let provider = startProvider;
  let credentials = startCredentials;
  let result = await handleWebFetch(reqBody, credentials, provider);

  if (!allowFallback) {
    return { result, provider, poolExhausted: false, connectionId: credentials.connectionId };
  }

  while (result.success === false && isRetryableWebFetchStatus(provider, result.status)) {
    const next = await findNextFallbackProvider(triedProviders, allowedConnections, reqBody.format);
    if (!next) {
      return { result, provider, poolExhausted: true, connectionId: credentials.connectionId };
    }
    provider = next.providerId;
    credentials = next.credentials;
    result = await handleWebFetch(reqBody, credentials, provider);
  }

  return { result, provider, poolExhausted: false, connectionId: credentials.connectionId };
}

type ResolvedWebFetchTarget =
  | {
      ok: true;
      provider: WebFetchProviderId;
      credentials: RouteCredentials;
      tried: Set<WebFetchProviderId>;
      isExplicit: boolean;
    }
  | { ok: false; response: Response };

/** Resolve credentials for an explicitly requested provider (no fallback allowed). */
async function resolveExplicitTarget(
  providerId: WebFetchProviderId,
  allowedConnections: string[] | null
): Promise<ResolvedWebFetchTarget> {
  const creds = await resolveCredentials(providerId, allowedConnections);
  // Anonymous-capable providers never hard-fail on credential problems: the
  // anonymous tier does not consume key quota, so a rate-limited (or absent)
  // key degrades to an anonymous attempt instead of a 429/400.
  // GHSA-3w2r: the anonymous tier sends the URL to a party the key's
  // connection allowlist did not approve, so a connection-scoped key uses it
  // only when the allowlist names `noauth` (chat's #9057 rule).
  if (
    ANONYMOUS_CAPABLE_PROVIDERS.has(providerId) &&
    (keyAdmitsKeylessProviders(allowedConnections) ||
      (creds && !isAllRateLimitedCredentials(creds)))
  ) {
    return {
      ok: true,
      provider: providerId,
      credentials: creds && !isAllRateLimitedCredentials(creds) ? creds : {},
      tried: new Set([providerId]),
      isExplicit: true,
    };
  }
  if (isAllRateLimitedCredentials(creds)) {
    return { ok: false, response: rateLimitedProviderResponse(providerId, creds) };
  }
  if (!creds) {
    return {
      ok: false,
      response: errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        `No credentials configured for web-fetch provider: ${providerId}. ` +
          `Add an API key for "${providerId}" in the dashboard.`
      ),
    };
  }
  return {
    ok: true,
    provider: providerId,
    credentials: creds,
    tried: new Set([providerId]),
    isExplicit: true,
  };
}

/**
 * Auto-select: walk the pool in fixed priority order (fill-first), skipping
 * rate-limited stubs instead of letting them short-circuit the loop (#8297).
 */
async function resolveAutoSelectTarget(
  allowedConnections: string[] | null,
  format: WebFetchFormat
): Promise<ResolvedWebFetchTarget> {
  let firstRateLimited: {
    providerId: WebFetchProviderId;
    credentials: RateLimitedCredentials;
  } | null = null;

  for (const pid of WEB_FETCH_PROVIDERS) {
    if (EXPLICIT_ONLY_PROVIDERS.has(pid) || !supportsWebFetchFormat(pid, format)) continue;
    const creds = await resolveCredentials(pid, allowedConnections);
    if (isAllRateLimitedCredentials(creds)) {
      firstRateLimited ??= { providerId: pid, credentials: creds };
      continue;
    }
    if (creds) {
      return {
        ok: true,
        provider: pid,
        credentials: creds,
        tried: new Set([pid]),
        isExplicit: false,
      };
    }
  }

  if (firstRateLimited) {
    return {
      ok: false,
      response: rateLimitedProviderResponse(
        firstRateLimited.providerId,
        firstRateLimited.credentials
      ),
    };
  }
  return {
    ok: false,
    response: errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      `No credentials configured for any web-fetch provider. ` +
        `Add an API key for one of: ${WEB_FETCH_PROVIDERS.join(", ")}.`
    ),
  };
}

/** Resolve the provider + credentials to use for this request (explicit or auto-select). */
async function resolveWebFetchTarget(
  requestedProvider: string | undefined,
  allowedConnections: string[] | null,
  format: WebFetchFormat
): Promise<ResolvedWebFetchTarget> {
  if (requestedProvider) {
    return resolveExplicitTarget(requestedProvider as WebFetchProviderId, allowedConnections);
  }
  return resolveAutoSelectTarget(allowedConnections, format);
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    log.warn("WEB_FETCH", "Invalid JSON body");
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Invalid JSON body");
  }

  const validation = validateBody(v1WebFetchSchema, rawBody);
  if (isValidationFailure(validation)) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, validation.error.message);
  }
  const body = validation.data;

  // Route-level auth, the same rule clientApiPolicy applies: a valid key or a
  // signed-in dashboard session passes; with REQUIRE_API_KEY=false an invalid
  // key degrades to anonymous (#7785) and the Scrape tab's session is no longer
  // refused (KEA-9515).
  const authError = await enforceClientApiRouteAuth(request);
  if (authError) return authError;

  // Enforce API key policies. GHSA-3w2r: provider credentials (and the
  // fallback walk) stay inside the key's connection scope, as in chat.
  // A model is always run as a stored combo (runWebEndpointCombo looks it up by name).
  const scope = await enforceApiKeyPolicyWithScope(request, body.model || "web-fetch", {
    comboRouting: body.model ? "exact" : "none",
  });
  if (scope.rejection) return scope.rejection;

  const allowedConnections = pinConnectionScope(request, scope.allowedConnections);

  if (body.model) {
    return runWebEndpointCombo({
      name: body.model,
      endpoint: "web-fetch",
      request,
      body,
      policy: scope.policy,
      allowedConnections,
      settings: await getSettings(),
      dispatch: (provider, allowedConnections) =>
        executeWebFetchBody(
          { ...body, model: undefined, provider: provider as WebFetchProviderId },
          allowedConnections,
          scope.policy.apiKeyInfo
        ),
    });
  }
  return executeWebFetchBody(body, allowedConnections, scope.policy.apiKeyInfo);
}

/** Execute a validated page-fetch body through a direct provider or named combo. */
async function executeWebFetchBody(
  body: z.infer<typeof v1WebFetchSchema>,
  allowedConnections: string[] | null,
  apiKeyInfo: ApiKeyPolicyResult["apiKeyInfo"]
): Promise<Response> {
  const startTime = Date.now();
  // Resolve provider + credentials (explicit provider never falls back; #8297)
  const target = await resolveWebFetchTarget(body.provider, allowedConnections, body.format);
  if (target.ok === false) return target.response;

  log.info("WEB_FETCH", `${target.provider} | ${body.url} | format=${body.format}`);

  const {
    result,
    provider: finalProvider,
    poolExhausted,
    connectionId,
  } = await executeWithFallback(
    {
      url: body.url,
      format: body.format,
      depth: body.depth as 0 | 1 | 2,
      wait_for_selector: body.wait_for_selector,
      include_metadata: body.include_metadata,
    },
    target.provider,
    target.credentials,
    !target.isExplicit,
    target.tried,
    allowedConnections
  );

  if (poolExhausted) {
    return unavailableResponse(
      HTTP_STATUS.RATE_LIMITED,
      "All configured web-fetch providers are rate limited or quota-exhausted"
    );
  }

  if (result.success === false) {
    return new Response(
      JSON.stringify({
        error: { message: result.error ?? "Web fetch failed", type: "web_fetch_error" },
      }),
      {
        status: result.status ?? 502,
        headers: { "Content-Type": "application/json", ...CORS_HEADERS },
      }
    );
  }

  if (finalProvider !== target.provider) {
    log.info("WEB_FETCH", `Fell back from ${target.provider} to ${finalProvider}`);
  }

  await recordUnpricedSpecialtyRequest({
    endpoint: "/v1/web/fetch",
    provider: finalProvider,
    model: finalProvider,
    startTime,
    apiKeyId: apiKeyInfo?.id,
    apiKeyName: apiKeyInfo?.name,
    connectionId,
  });
  return new Response(JSON.stringify(result.data), {
    status: 200,
    headers: { "Content-Type": "application/json", ...CORS_HEADERS },
  });
}
