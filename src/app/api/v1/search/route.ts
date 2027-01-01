import { handleSearch, SearchBaseUrlOverrideError } from "@omniroute/open-sse/handlers/search.ts";
import {
  getProviderCredentialsWithQuotaPreflight,
  extractApiKey,
  isValidApiKey,
} from "@/sse/services/auth";
import {
  getAllSearchProviders,
  getSearchProvider,
  resolveSearchProvider,
  selectProvider,
  supportsSearchType,
  isUnconfiguredLoopbackSearchProvider,
  SEARCH_PROVIDERS,
  getSearchCredentialFallbacks,
  autoSearchCandidates,
  admitsAutoCandidate,
  normalizedSearchProviderOrder,
} from "@omniroute/open-sse/config/searchRegistry.ts";
import { buildErrorBody, errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import * as log from "@/sse/utils/logger";
import { toJsonErrorPayload } from "@/shared/utils/upstreamError";
import { enforceApiKeyPolicy } from "@/shared/utils/apiKeyPolicy";
import {
  keyAdmitsKeylessProviders,
  resolveKeyConnectionScope,
  withoutKeyScopeBlocked,
} from "@/sse/services/keyConnectionScope";
import { pinConnectionScope } from "@/app/api/v1/_shared/keyScopedRoute";
import { v1SearchSchema } from "@/shared/validation/schemas";
import {
  formatValidationMessage,
  isValidationFailure,
  validateBody,
} from "@/shared/validation/helpers";
import { recordSearchUsageCost } from "@omniroute/open-sse/handlers/search/reportedCost.ts";
import {
  computeCacheKey,
  getOrCoalesce,
  SEARCH_CACHE_DEFAULT_TTL_MS,
} from "@omniroute/open-sse/services/searchCache.ts";
import {
  isAllRateLimitedCredentials,
  rateLimitedProviderResponse,
  type RateLimitedCredentials,
} from "@/app/api/v1/_shared/rateLimit";
import { getSettings } from "@/lib/db/settings";
import {
  isProviderBlockedByIdOrAlias,
  normalizeBlockedProviderSet,
} from "@/shared/utils/noAuthProviders";
import { withInjectionGuard } from "@/middleware/promptInjectionGuard";
import { saveCallLog } from "@/lib/usageDb";
import { runWithCallLogApiKeyContext } from "@/lib/usage/callLogApiKeyContext";
import { recordSpecialtyRequestUsage } from "@/lib/usage/specialtyRequestAccounting";
import type { z } from "zod";
import type { ApiKeyPolicyResult } from "@/shared/utils/apiKeyPolicy";
import { runWebEndpointCombo } from "@/lib/combos/webEndpointCombo";
import { isModelLocked } from "@omniroute/open-sse/services/accountFallback.ts";
import {
  isCodexSearchAutoFallbackEnabled,
  orderAutoSearchFallbacks,
} from "@/lib/search/codexSearchAutoFallback";
import { searchKeyLockModel } from "@omniroute/open-sse/handlers/search/borrowedKeyLock.ts";

const CORS_HEADERS = {
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "*",
};

/**
 * Handle CORS preflight
 */
export async function OPTIONS() {
  return new Response(null, { headers: CORS_HEADERS });
}

/**
 * GET /v1/search — list available search providers
 */
export async function GET() {
  const settings = await getSettings().catch(() => ({}) as any);
  const blockedProviders = settings?.blockedProviders || [];
  const providers = getAllSearchProviders(blockedProviders);
  const timestamp = Math.floor(Date.now() / 1000);

  const data = providers.map((p) => ({
    id: p.id,
    object: "search_provider",
    created: timestamp,
    name: p.name,
    search_types: p.searchTypes,
  }));

  return new Response(JSON.stringify({ object: "list", data }), {
    headers: { "Content-Type": "application/json", ...CORS_HEADERS },
  });
}

type SearchCredentials = Record<string, any>;
type SearchCredentialLookup = SearchCredentials | RateLimitedCredentials | null;

/**
 * GHSA-3w2r: every lookup is bounded by the caller key's connection scope
 * (`allowedConnections`, null = unscoped). A provider whose connections are all
 * outside that scope counts as unconfigured, so selection moves on to the next
 * provider instead of dispatching the secret-less key-scope sentinel.
 */
async function resolveSearchCredentials(
  providerId: string,
  allowedConnections: string[] | null
): Promise<SearchCredentialLookup> {
  const credentials = withoutKeyScopeBlocked(
    await getProviderCredentialsWithQuotaPreflight(providerId, null, allowedConnections, null, {
      serviceKind: "webSearch",
    }).catch(() => null)
  );
  if (credentials && !isAllRateLimitedCredentials(credentials)) {
    if (
      providerId === "codex-search" &&
      isModelLocked(providerId, credentials.connectionId, "web_search")
    )
      return null;
    return credentials;
  }

  for (const fallbackId of getSearchCredentialFallbacks(providerId)) {
    const fallbackCredentials = withoutKeyScopeBlocked(
      await getProviderCredentialsWithQuotaPreflight(
        fallbackId,
        null,
        allowedConnections,
        searchKeyLockModel(providerId),
        { serviceKind: "webSearch" }
      ).catch(() => null)
    );
    if (fallbackCredentials && !isAllRateLimitedCredentials(fallbackCredentials)) {
      if (
        providerId === "codex-search" &&
        isModelLocked(providerId, fallbackCredentials.connectionId, "web_search")
      )
        return null;
      return fallbackCredentials;
    }
    if (fallbackCredentials) return fallbackCredentials;
  }

  return credentials;
}

async function resolveSearchExecutionCredentials(
  providerConfig: {
    id: string;
    authType: string;
  },
  allowedConnections: string[] | null
): Promise<SearchCredentialLookup> {
  const credentials = await resolveSearchCredentials(providerConfig.id, allowedConnections);
  if (credentials) return credentials;
  // GHSA-3w2r: a keyless provider (DuckDuckGo free, a local SearXNG default, …)
  // sends the query to a party the key's connection allowlist did not approve,
  // so a connection-scoped key reaches it only when the allowlist names
  // `noauth` (chat's #9057 rule).
  return providerConfig.authType === "none" && keyAdmitsKeylessProviders(allowedConnections)
    ? {}
    : null;
}

// The adapter enforces news access and the anonymous web limit only on cache
// misses. Partition both cached and in-flight requests without storing a token.
function contextdevAuthMode(provider: string, credentials: SearchCredentials) {
  if (provider !== "contextdev-search") return undefined;
  return credentials.apiKey || credentials.accessToken ? "keyed" : "keyless";
}

// Helper: build domain filter array from filters object
function buildDomainFilter(filters?: {
  include_domains?: string[];
  exclude_domains?: string[];
}): string[] | undefined {
  if (!filters) return undefined;
  const parts: string[] = [];
  if (filters.include_domains?.length) parts.push(...filters.include_domains);
  if (filters.exclude_domains?.length) parts.push(...filters.exclude_domains.map((d) => `-${d}`));
  return parts.length > 0 ? parts : undefined;
}

/**
 * POST /v1/search — execute a web search
 */
async function postHandler(request: Request, context: unknown) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    log.warn("SEARCH", "Invalid JSON body");
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Invalid JSON body");
  }

  const validation = validateBody(v1SearchSchema, rawBody);
  if (isValidationFailure(validation)) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, formatValidationMessage(validation.error));
  }
  const body = validation.data;
  if (body.provider === "x_search") body.provider = "x-search";
  if (body.provider === "x-search") body.search_type = "x";

  // Native requests keep the "search" policy; named combos use their own grant.
  // A model is always run as a stored combo (runWebEndpointCombo looks it up by name).
  const policy = await enforceApiKeyPolicy(request, body.model || "search", {
    comboRouting: body.model ? "exact" : "none",
  });
  if (policy.rejection) return policy.rejection;
  // GHSA-3w2r: provider credentials stay inside the key's connection scope.
  const scope = await resolveKeyConnectionScope(policy.apiKeyInfo);
  if (scope.rejection) return scope.rejection;
  const allowedConnections = pinConnectionScope(request, scope.allowedConnections);

  const settings = await getSettings().catch(() => ({}));
  if (body.model) {
    return runWebEndpointCombo({
      name: body.model,
      endpoint: "search",
      request,
      body,
      policy,
      allowedConnections,
      settings,
      dispatch: (provider, scopedConnections) =>
        executeSearchBody({ ...body, model: undefined, provider }, policy, scopedConnections),
    });
  }
  return executeSearchBody(body, policy, allowedConnections);
}

/** Execute a validated search body through a direct provider or named combo. */
async function executeSearchBody(
  body: z.infer<typeof v1SearchSchema>,
  policy: ApiKeyPolicyResult,
  allowedConnections: string[] | null
): Promise<Response> {
  const requestStartTime = Date.now();
  const settings = await getSettings().catch(() => ({}) as any);
  const blockedProviders = settings?.blockedProviders || [];
  const preferredOrder = body.provider
    ? []
    : normalizedSearchProviderOrder(settings?.searchProviderOrder).filter(
        (id) => id !== "codex-search" || isCodexSearchAutoFallbackEnabled()
      );

  // Resolve provider and credentials
  if (body.provider) {
    if (
      body.provider === "moonshot"
        ? normalizeBlockedProviderSet(blockedProviders).has("moonshot")
        : isProviderBlockedByIdOrAlias(body.provider, blockedProviders)
    ) {
      return errorResponse(
        HTTP_STATUS.FORBIDDEN,
        `Search provider ${body.provider} is blocked by security policy`
      );
    }
    const explicitProvider = resolveSearchProvider(body.provider);
    if (!explicitProvider) {
      return errorResponse(HTTP_STATUS.BAD_REQUEST, `Unknown search provider: ${body.provider}`);
    }
    if (isProviderBlockedByIdOrAlias(explicitProvider.id, blockedProviders)) {
      return errorResponse(
        HTTP_STATUS.FORBIDDEN,
        `Search provider ${body.provider} is blocked by security policy`
      );
    }
    if (!supportsSearchType(explicitProvider, body.search_type)) {
      return errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        `Search provider ${body.provider} does not support search_type: ${body.search_type}`
      );
    }
  }

  let providerConfig = selectProvider(body.provider, body.search_type);
  if (
    providerConfig &&
    !body.provider &&
    isProviderBlockedByIdOrAlias(providerConfig.id, blockedProviders)
  ) {
    const unblockedCandidate = Object.values(SEARCH_PROVIDERS)
      .filter(
        (p) =>
          !p.explicitOnly &&
          !p.fallbackOnly &&
          supportsSearchType(p, body.search_type) &&
          !isProviderBlockedByIdOrAlias(p.id, blockedProviders)
      )
      .sort((a, b) => a.costPerQuery - b.costPerQuery)[0];
    providerConfig = unblockedCandidate || null;
  }
  if (!providerConfig) {
    return errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      body.provider ? `Unknown search provider: ${body.provider}` : "No search providers available"
    );
  }

  let credentials: Record<string, any> | null = null;
  let alternateProviderId: string | undefined;
  let alternateCredentials: Record<string, any> | null = null;
  const preferredAlternates: Array<{ provider: string; credentials: Record<string, unknown> }> = [];
  let firstRateLimitedCredentials: {
    providerId: string;
    credentials: RateLimitedCredentials;
  } | null = null;

  if (body.provider) {
    // Explicit provider — single credential lookup (with fallback)
    const explicitCredentials = await resolveSearchExecutionCredentials(
      providerConfig,
      allowedConnections
    );
    if (isAllRateLimitedCredentials(explicitCredentials)) {
      return rateLimitedProviderResponse(providerConfig.id, explicitCredentials);
    }
    credentials = explicitCredentials;
    if (!credentials) {
      return errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        `No credentials configured for search provider: ${providerConfig.id}. Add an API key for "${providerConfig.id}" in the dashboard.`
      );
    }
  } else {
    // Auto-select: walk the same admitted, cost-ranked candidates executeWebSearch uses
    // (a configured SearXNG included), so /v1/search and the web_search tool agree even
    // when two providers tie on cost. selectProvider's pick is only a seed for errors.
    const sortedIds = autoSearchCandidates(body.search_type, preferredOrder)
      .filter((provider) => !isProviderBlockedByIdOrAlias(provider.id, blockedProviders))
      .map((p) => p.id);

    for (const pid of sortedIds) {
      const altConfig = getSearchProvider(pid);
      const altCreds = altConfig
        ? await resolveSearchExecutionCredentials(altConfig, allowedConnections)
        : null;
      if (isAllRateLimitedCredentials(altCreds)) {
        firstRateLimitedCredentials ??= { providerId: pid, credentials: altCreds };
        continue;
      }
      if (altConfig && admitsAutoCandidate(altConfig, altCreds, preferredOrder)) {
        providerConfig = altConfig;
        credentials = altCreds;
        break;
      }
    }

    // Last resort before failing: promote a fallback-only free provider (e.g.
    // duckduckgo-free) to the primary pick so out-of-the-box search works when
    // no credentialed provider is configured at all.
    if (!credentials) {
      // Cost order; Codex's subscription fallback only when opted in (#17933).
      const fallbackProviders = orderAutoSearchFallbacks(
        Object.values(SEARCH_PROVIDERS).filter(
          (provider) =>
            provider.fallbackOnly &&
            supportsSearchType(provider, body.search_type) &&
            !isProviderBlockedByIdOrAlias(provider.id, blockedProviders)
        ),
        (a, b) => a.costPerQuery - b.costPerQuery
      );

      for (const fallbackProvider of fallbackProviders) {
        providerConfig = fallbackProvider;
        if (fallbackProvider.id === "duckduckgo-free") {
          // GHSA-3w2r: the keyless last resort follows the same rule as above.
          if (!keyAdmitsKeylessProviders(allowedConnections)) continue;
          credentials = {};
          break;
        }
        const fallbackCreds = await resolveSearchCredentials(
          fallbackProvider.id,
          allowedConnections
        );
        if (isAllRateLimitedCredentials(fallbackCreds)) continue;
        if (fallbackCreds) {
          credentials = fallbackCreds;
          break;
        }
      }
    }

    if (!credentials) {
      if (firstRateLimitedCredentials) {
        return rateLimitedProviderResponse(
          firstRateLimitedCredentials.providerId,
          firstRateLimitedCredentials.credentials
        );
      }
      return errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        `No credentials configured for any search provider. Add an API key for a search provider (${Object.keys(SEARCH_PROVIDERS).join(", ")}) in the dashboard.`
      );
    }

    // Find alternate for failover — must bind credentials to the matched provider. It comes
    // from the same unblocked candidates; the other fallback-only providers stay last-resort.
    const otherIds = sortedIds.filter((id) => id !== providerConfig.id);

    for (const pid of otherIds) {
      const altConfig = getSearchProvider(pid);
      const creds = altConfig
        ? await resolveSearchExecutionCredentials(altConfig, allowedConnections)
        : null;
      if (isAllRateLimitedCredentials(creds)) continue;
      if (altConfig && creds && admitsAutoCandidate(altConfig, creds, preferredOrder)) {
        if (preferredOrder.length) {
          preferredAlternates.push({ provider: pid, credentials: creds });
        } else {
          alternateProviderId = pid;
          alternateCredentials = creds;
          break;
        }
      }
    }

    // Last-resort: guarantee a free no-key fallback (e.g. duckduckgo-free) as the
    // failover so out-of-the-box search still works when no credentialed provider
    // is configured. Only used when no real alternate was found above.
    if (!alternateProviderId && !preferredAlternates.length) {
      for (const provider of orderAutoSearchFallbacks(Object.values(SEARCH_PROVIDERS))) {
        if (!provider.fallbackOnly || provider.id === providerConfig.id) continue;
        if (isProviderBlockedByIdOrAlias(provider.id, blockedProviders)) continue;
        if (isUnconfiguredLoopbackSearchProvider(provider)) continue;
        if (!supportsSearchType(provider, body.search_type)) continue;
        const fallbackCreds = await resolveSearchExecutionCredentials(provider, allowedConnections);
        if (fallbackCreds && !isAllRateLimitedCredentials(fallbackCreds)) {
          alternateProviderId = provider.id;
          alternateCredentials = fallbackCreds;
          break;
        }
      }
    }
  }

  // Clamp max_results to provider limit
  const clampedMaxResults = Math.min(body.max_results, providerConfig.maxMaxResults);

  // Cache key — includes all fields that affect results
  const cacheKey = computeCacheKey(
    body.query,
    providerConfig.id,
    body.search_type,
    clampedMaxResults,
    body.country,
    body.language,
    {
      filters: body.filters,
      offset: body.offset,
      time_range: body.time_range,
      content: body.content,
      provider_options: body.provider_options,
      contextdev_auth_mode: contextdevAuthMode(providerConfig.id, credentials),
      // GHSA-3w2r: a connection-scoped key gets its own cache partition, so it
      // is never served a result fetched through a connection outside its
      // scope. Unscoped callers keep sharing today's entries (key omitted).
      connection_scope: allowedConnections ? [...allowedConnections].sort() : undefined,
      preferred_order: preferredOrder.length ? preferredOrder : undefined,
    }
  );

  const ttl = providerConfig.cacheTTLMs ?? SEARCH_CACHE_DEFAULT_TTL_MS;
  const identity = {
    apiKeyId: policy.apiKeyInfo?.id ?? null,
    apiKeyName: policy.apiKeyInfo?.name ?? null,
  };

  try {
    const { data: searchResult, cached } = await getOrCoalesce(cacheKey, ttl, async () => {
      const result = await runWithCallLogApiKeyContext(identity, () =>
        handleSearch({
          query: body.query,
          provider: providerConfig.id,
          maxResults: clampedMaxResults,
          searchType: body.search_type,
          country: body.country,
          language: body.language,
          timeRange: body.time_range,
          offset: body.offset,
          domainFilter: buildDomainFilter(body.filters),
          contentOptions: body.content,
          strictFilters: body.strict_filters,
          providerOptions: body.provider_options,
          credentials,
          alternateProvider: alternateProviderId,
          alternateCredentials,
          preferredAlternates,
          log,
          connectionId: credentials?.connectionId || undefined,
          apiKeyId: identity.apiKeyId ?? undefined,
          timeoutMs:
            typeof settings?.searchTimeoutMs === "number" ? settings.searchTimeoutMs : undefined,
          providerTimeoutsMs:
            settings?.searchProviderTimeoutsMs &&
            typeof settings.searchProviderTimeoutsMs === "object"
              ? settings.searchProviderTimeoutsMs
              : undefined,
        })
      );

      if (!result.success) {
        throw new SearchError(result.error || "Search failed", result.status || 502);
      }

      return result.data!;
    });

    const usage = cached ? { queries_used: 0, search_cost_usd: 0 } : searchResult.usage;

    // A cache hit short-circuits handleSearch() entirely, so none of its
    // saveCallLog() calls (open-sse/handlers/search.ts) ever run — log this
    // hit's own call_logs row here, or it never gets counted (#13928).
    if (cached) {
      const cachedFrom = [
        { provider: alternateProviderId, credentials: alternateCredentials },
        ...preferredAlternates,
      ].find((candidate) => candidate.provider === searchResult.provider);
      saveCallLog({
        method: "POST",
        path: "/v1/search",
        status: 200,
        model: searchResult.provider,
        provider: searchResult.provider,
        // The connection's Logging switch applies to a cached answer too.
        connectionId: (cachedFrom?.credentials ?? credentials)?.connectionId || null,
        duration: Date.now() - requestStartTime,
        requestType: "search",
        cacheSource: "semantic",
        costUsd: usage.search_cost_usd,
        tokens: { prompt_tokens: 0, completion_tokens: 0 },
        requestBody: {
          query: body.query.slice(0, 200),
          search_type: body.search_type,
          max_results: clampedMaxResults,
        },
        responseBody: { results_count: searchResult.results?.length ?? 0, cached: true },
        ...identity,
      }).catch(() => {
        /* non-critical — logging must not block search response */
      });
    }

    // Record cost for budget tracking (skip cache hits — no provider cost)
    if (!cached) {
      try {
        recordSearchUsageCost(policy.apiKeyInfo?.id, searchResult.provider, searchResult.usage);
      } catch (e: unknown) {
        log.warn("SEARCH", `Cost recording failed: ${e instanceof Error ? e.message : String(e)}`);
      }
    }

    await recordSpecialtyRequestUsage({
      ...identity,
      endpoint: "/v1/search",
      provider: searchResult.provider,
      model: searchResult.provider,
      startTime: requestStartTime,
      calculatedCostUsd: cached ? 0 : (searchResult.usage?.search_cost_usd ?? null),
      billingUnit: "query",
      billingQuantity: cached ? 0 : (searchResult.usage?.queries_used ?? null),
    });

    const response = {
      id: `search-${crypto.randomUUID()}`,
      ...searchResult,
      cached,
      usage,
    };

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: { "Content-Type": "application/json", ...CORS_HEADERS },
    });
  } catch (err: any) {
    if (providerConfig.fixedBaseUrl && err instanceof SearchBaseUrlOverrideError) {
      return errorResponse(HTTP_STATUS.BAD_REQUEST, err.message);
    }
    if (err instanceof SearchError) {
      const errorPayload = toJsonErrorPayload(err.message, "Search provider error");
      return new Response(JSON.stringify(errorPayload), {
        status: err.statusCode,
        headers: { "Content-Type": "application/json", ...CORS_HEADERS },
      });
    }

    log.error("SEARCH", `Unexpected error: ${err.message}`);
    // Hard Rule #12 (#15159 wave 1.3): an unexpected internal exception — as
    // opposed to the SearchError branch above, whose message is our own
    // controlled provider-failure text — must never reach the client verbatim.
    // An internal exception's message is OUR text: it can carry an absolute
    // path, a SQL fragment, a credential echoed from a failed connection, or a
    // stack tail. toJsonErrorPayload() is built for upstream provider bodies and
    // returned an unparseable plain string straight through with zero
    // sanitization — buildErrorBody() is the sanctioned boundary for this
    // (docs/security/ERROR_SANITIZATION.md).
    //
    // This mirrors alpha/search/route.ts, which already had it right one file
    // away; the log.error above is deliberately left unsanitized so the operator
    // keeps the full diagnostic on the log path.
    const errorPayload = buildErrorBody(
      HTTP_STATUS.SERVER_ERROR,
      String(err?.message ?? err),
      undefined,
      {
        type: "internal_server_error",
        code: "internal_server_error",
      }
    );
    return new Response(JSON.stringify(errorPayload), {
      status: HTTP_STATUS.SERVER_ERROR,
      headers: { "Content-Type": "application/json", ...CORS_HEADERS },
    });
  }
}

class SearchError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const POST = withInjectionGuard(postHandler);
