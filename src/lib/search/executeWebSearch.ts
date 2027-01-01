import { getSettings } from "@/lib/db/settings";
import { getApiKeyById } from "@/lib/db/apiKeys";
import { isSyntheticApiKeyId } from "@/shared/constants/apiKeyIdentities";
import { isProviderBlockedByIdOrAlias } from "@/shared/utils/noAuthProviders";
import { getProviderCredentials } from "@/sse/services/auth";
import {
  keyAdmitsKeylessProviders,
  resolveKeyConnectionScope,
  withoutKeyScopeBlocked,
} from "@/sse/services/keyConnectionScope";
import { searchKeyLockModel } from "@omniroute/open-sse/handlers/search/borrowedKeyLock.ts";
import { isCredentialDiagnosticSentinel } from "@/sse/services/credentialSentinel";
import { isModelLocked } from "@omniroute/open-sse/services/accountFallback.ts";
import {
  isCodexSearchAutoFallbackEnabled,
  orderAutoSearchFallbacks,
} from "@/lib/search/codexSearchAutoFallback";
import { recordSearchUsageCost } from "@omniroute/open-sse/handlers/search/reportedCost.ts";
import * as defaultLog from "@/sse/utils/logger";
import {
  getAllSearchProviders,
  getSearchProvider,
  resolveSearchProvider,
  selectProvider,
  supportsSearchType,
  getSearchCredentialFallbacks,
  SEARCH_PROVIDERS,
  type SearchProviderConfig,
  autoSearchCandidates,
  admitsAutoCandidate,
  normalizedSearchProviderOrder,
} from "@omniroute/open-sse/config/searchRegistry.ts";
import { handleSearch, type SearchResponse } from "@omniroute/open-sse/handlers/search.ts";
import {
  computeCacheKey,
  getOrCoalesce,
  SEARCH_CACHE_DEFAULT_TTL_MS,
} from "@omniroute/open-sse/services/searchCache.ts";

type SearchLogger = typeof defaultLog;

export interface ExecuteWebSearchInput {
  query: string;
  provider?: string;
  max_results?: number;
  limit?: number;
  search_type?: "web" | "news" | "x";
  offset?: number;
  country?: string;
  language?: string;
  time_range?: "any" | "day" | "week" | "month" | "year";
  content?: {
    snippet?: boolean;
    full_page?: boolean;
    format?: "text" | "markdown";
    max_characters?: number;
  };
  filters?: {
    include_domains?: string[];
    exclude_domains?: string[];
    safe_search?: "off" | "moderate" | "strict";
  };
  provider_options?: Record<string, unknown>;
  strict_filters?: boolean;
  apiKeyId?: string | null;
  log?: SearchLogger;
}

export interface ExecuteWebSearchResult {
  cached: boolean;
  data: SearchResponse;
}

export class WebSearchExecutionError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

/**
 * Every lookup stays inside the caller key's connection scope
 * (`allowedConnections`, null = unscoped), as on /v1/search. A provider whose
 * connections are all outside the scope counts as unconfigured.
 */
async function resolveSearchCredentials(providerId: string, allowedConnections: string[] | null) {
  const creds = withoutKeyScopeBlocked(
    await getProviderCredentials(providerId, null, allowedConnections, null, {
      serviceKind: "webSearch",
    }).catch(() => null)
  );
  if (creds && !isCredentialDiagnosticSentinel(creds)) {
    if (
      providerId === "codex-search" &&
      "connectionId" in creds &&
      typeof creds.connectionId === "string" &&
      isModelLocked(providerId, creds.connectionId, "web_search")
    )
      return null;
    return creds;
  }
  for (const fallbackId of getSearchCredentialFallbacks(providerId)) {
    const fallback = withoutKeyScopeBlocked(
      await getProviderCredentials(
        fallbackId,
        null,
        allowedConnections,
        searchKeyLockModel(providerId),
        { serviceKind: "webSearch" }
      ).catch(() => null)
    );
    if (fallback && !isCredentialDiagnosticSentinel(fallback)) {
      if (
        providerId === "codex-search" &&
        "connectionId" in fallback &&
        typeof fallback.connectionId === "string" &&
        isModelLocked(providerId, fallback.connectionId, "web_search")
      )
        return null;
      return fallback;
    }
  }
  return null;
}

/** The blockedProviders policy /v1/search applies to an explicit provider and to auto-select. */
/**
 * Hosted search runs for the same key as the chat turn, so it gets that key's
 * connection scope. "local" is the sentinel for keyless and local chat callers,
 * and the synthetic env-key / self-loop identities have no `api_keys` row and
 * no connection allowlist; all of them stay unscoped. Any other id that no
 * longer names a key fails closed before a credential lookup or a cache read.
 */
async function resolveSearchKeyScope(
  apiKeyId: string | null | undefined
): Promise<string[] | null> {
  if (!apiKeyId || apiKeyId === "local" || isSyntheticApiKeyId(apiKeyId)) return null;
  const apiKeyInfo = await getApiKeyById(apiKeyId);
  if (!apiKeyInfo) {
    throw new WebSearchExecutionError("API key is no longer available for search", 403);
  }
  const scope = await resolveKeyConnectionScope(apiKeyInfo);
  if (scope.rejection) {
    throw new WebSearchExecutionError(
      "No eligible connections matched the requested routing constraints",
      scope.rejection.status
    );
  }
  return scope.allowedConnections;
}

/**
 * The search timeout settings reach hosted search only together with a provider order.
 * Without one, every provider keeps its own timeout, as before the order existed.
 */
function preferredOrderTimeouts(
  settings: Record<string, unknown> | null,
  preferredOrder: readonly string[]
): { timeoutMs?: number; providerTimeoutsMs?: Record<string, number> } {
  if (!preferredOrder.length) return {};
  const timeoutMs = settings?.searchTimeoutMs;
  const providerTimeoutsMs = settings?.searchProviderTimeoutsMs;
  return {
    timeoutMs: typeof timeoutMs === "number" ? timeoutMs : undefined,
    providerTimeoutsMs:
      providerTimeoutsMs && typeof providerTimeoutsMs === "object"
        ? (providerTimeoutsMs as Record<string, number>)
        : undefined,
  };
}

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

function normalizeMaxResults(input: ExecuteWebSearchInput, providerConfig: SearchProviderConfig) {
  const fromMaxResults =
    typeof input.max_results === "number"
      ? input.max_results
      : typeof input.max_results === "string"
        ? Number(input.max_results)
        : Number.NaN;
  const fromLimit =
    typeof input.limit === "number"
      ? input.limit
      : typeof input.limit === "string"
        ? Number(input.limit)
        : Number.NaN;
  const requested = Number.isFinite(fromMaxResults)
    ? fromMaxResults
    : Number.isFinite(fromLimit)
      ? fromLimit
      : providerConfig.defaultMaxResults;
  return Math.min(Math.max(1, requested), providerConfig.maxMaxResults);
}

/** A model writes this value, so one that is not a positive whole number means the start. */
function normalizeOffset(offset: unknown): number | undefined {
  if (offset === undefined) return undefined;
  const requested = Math.trunc(Number(offset));
  return Number.isSafeInteger(requested) ? Math.max(0, requested) : 0;
}

function assertValidSearchInput(input: ExecuteWebSearchInput) {
  if (typeof input.query !== "string" || input.query.trim().length === 0) {
    throw new WebSearchExecutionError("Missing required field: query", 400);
  }
  if (input.query.trim().length > 500) {
    throw new WebSearchExecutionError("Query must be 500 characters or fewer", 400);
  }
  if (
    input.search_type &&
    input.search_type !== "web" &&
    input.search_type !== "news" &&
    input.search_type !== "x"
  ) {
    throw new WebSearchExecutionError(`Unsupported search_type: ${String(input.search_type)}`, 400);
  }
}

export async function executeWebSearch(
  input: ExecuteWebSearchInput
): Promise<ExecuteWebSearchResult> {
  assertValidSearchInput(input);
  const allowedConnections = await resolveSearchKeyScope(input.apiKeyId);

  const log = input.log || defaultLog;
  if (input.provider === "x_search") input.provider = "x-search";
  if (input.provider === "xquik" || input.provider === "xquik_search") {
    input.provider = "xquik-search";
  }
  if (input.provider === "anysearch" || input.provider === "anysearch_search") {
    input.provider = "anysearch-search";
  }
  if (input.provider === "x-search" || input.provider === "xquik-search") input.search_type = "x";
  const searchType = input.search_type || "web";
  const settings = await getSettings().catch(() => null);
  const isAllowed = (provider: SearchProviderConfig) =>
    !isProviderBlockedByIdOrAlias(provider.id, settings?.blockedProviders);
  const preferredOrder = input.provider
    ? []
    : normalizedSearchProviderOrder(settings?.searchProviderOrder).filter(
        (id) => id !== "codex-search" || isCodexSearchAutoFallbackEnabled()
      );
  const resolveAutoCredentials = async (provider: SearchProviderConfig) => {
    const found = await resolveSearchCredentials(provider.id, allowedConnections);
    if (found) return found;
    if (
      preferredOrder.includes(provider.id) &&
      (provider.id === "keenable-search" || provider.id === "duckduckgo-free") &&
      keyAdmitsKeylessProviders(allowedConnections)
    )
      return {};
    return null;
  };

  if (input.provider) {
    const explicitProvider = resolveSearchProvider(input.provider);
    if (!explicitProvider) {
      throw new WebSearchExecutionError(`Unknown search provider: ${input.provider}`, 400);
    }
    if (!isAllowed(explicitProvider)) {
      throw new WebSearchExecutionError(
        `Search provider ${input.provider} is blocked by security policy`,
        403
      );
    }
    if (!supportsSearchType(explicitProvider, searchType)) {
      throw new WebSearchExecutionError(
        `Search provider ${input.provider} does not support search_type: ${searchType}`,
        400
      );
    }
  }

  let providerConfig = selectProvider(input.provider, searchType);
  if (!providerConfig) {
    throw new WebSearchExecutionError(
      input.provider
        ? `Unknown search provider: ${input.provider}`
        : `No search providers available. Add an API key for a search provider (${getAllSearchProviders()
            .map((provider) => provider.id)
            .join(", ")}) in the dashboard.`,
      400
    );
  }

  let credentials: Record<string, any> | null = null;
  let alternateProviderId: string | undefined;
  let alternateCredentials: Record<string, any> | null = null;
  const preferredAlternates: Array<{ provider: string; credentials: Record<string, any> }> = [];

  if (input.provider) {
    credentials = await resolveSearchCredentials(providerConfig.id, allowedConnections);
    if (
      !credentials &&
      providerConfig.authType === "none" &&
      keyAdmitsKeylessProviders(allowedConnections) &&
      typeof input.provider_options?.baseUrl === "string" &&
      input.provider_options.baseUrl.trim().length > 0
    ) {
      // The caller URL stays caller input (public hosts only), not operator config.
      credentials = {};
    }
    if (!credentials) {
      throw new WebSearchExecutionError(
        providerConfig.authType === "none"
          ? `Search provider ${providerConfig.id} is not configured. Set its base URL in the dashboard, or pass a public provider_options.baseUrl.`
          : `No credentials configured for search provider: ${providerConfig.id}. Add an API key for "${providerConfig.id}" in the dashboard.`,
        400
      );
    }
  } else {
    // Auto-select: prefer the cheapest admitted provider that actually has
    // credentials. Fallback-only free providers are a last resort, so a
    // configured paid provider is never skipped just because a cheaper
    // no-credentials provider appears first in the cost sort (issue #11524).
    const candidateProviders = autoSearchCandidates(searchType, preferredOrder).filter(isAllowed);

    for (const candidate of candidateProviders) {
      const candidateCredentials = await resolveAutoCredentials(candidate);
      if (admitsAutoCandidate(candidate, candidateCredentials, preferredOrder)) {
        providerConfig = candidate;
        credentials = candidateCredentials;
        break;
      }
    }

    if (!credentials) {
      // Last resort: fallback-only providers so out-of-the-box search
      // still works when no credentialed provider is configured.
      // Codex's subscription fallback is only included when opted in (#17933).
      const fallbackProviders = orderAutoSearchFallbacks(
        Object.values(SEARCH_PROVIDERS)
          .filter((provider) => provider.fallbackOnly && supportsSearchType(provider, searchType))
          .filter(isAllowed),
        (a, b) => a.costPerQuery - b.costPerQuery
      );

      for (const fallbackProvider of fallbackProviders) {
        providerConfig = fallbackProvider;
        if (fallbackProvider.id === "duckduckgo-free") {
          // A keyless provider is outside a connection scope unless the scope admits noauth.
          if (!keyAdmitsKeylessProviders(allowedConnections)) continue;
          credentials = {};
          break;
        }
        const fallbackCredentials = await resolveSearchCredentials(
          fallbackProvider.id,
          allowedConnections
        );
        if (fallbackCredentials) {
          credentials = fallbackCredentials;
          break;
        }
      }
    }

    if (!credentials) {
      throw new WebSearchExecutionError(
        `No credentials configured for any search provider. Add an API key for a search provider (${Object.keys(
          SEARCH_PROVIDERS
        ).join(", ")}) in the dashboard.`,
        400
      );
    }

    // Alternates come from the same unblocked candidates. The other fallback-only
    // providers are reserved for last-resort primary selection.
    const otherIds = candidateProviders
      .map((provider) => provider.id)
      .filter((providerId) => providerId !== providerConfig!.id);

    for (const providerId of otherIds) {
      const altConfig = getSearchProvider(providerId);
      const altCreds = altConfig ? await resolveAutoCredentials(altConfig) : null;
      if (altConfig && altCreds && admitsAutoCandidate(altConfig, altCreds, preferredOrder)) {
        if (preferredOrder.length) {
          preferredAlternates.push({ provider: providerId, credentials: altCreds });
        } else {
          alternateProviderId = providerId;
          alternateCredentials = altCreds;
          break;
        }
      }
    }
  }

  const clampedMaxResults = normalizeMaxResults(input, providerConfig);
  const offset = normalizeOffset(input.offset);
  const cacheKey = computeCacheKey(
    input.query.trim(),
    providerConfig.id,
    searchType,
    clampedMaxResults,
    input.country,
    input.language,
    {
      filters: input.filters,
      offset,
      time_range: input.time_range,
      preferred_order: preferredOrder.length ? preferredOrder : undefined,
      // A scoped result must not be served to another scope (or to an unscoped caller).
      connection_scope: allowedConnections
        ? [...allowedConnections].sort((a, b) => a.localeCompare(b))
        : undefined,
    }
  );
  const ttl = providerConfig.cacheTTLMs ?? SEARCH_CACHE_DEFAULT_TTL_MS;

  const { data, cached } = await getOrCoalesce(cacheKey, ttl, async () => {
    const result = await handleSearch({
      query: input.query.trim(),
      provider: providerConfig.id,
      maxResults: clampedMaxResults,
      searchType,
      country: input.country,
      language: input.language,
      timeRange: input.time_range,
      offset,
      domainFilter: buildDomainFilter(input.filters),
      contentOptions: input.content,
      strictFilters: input.strict_filters,
      providerOptions: input.provider_options,
      credentials,
      alternateProvider: alternateProviderId,
      alternateCredentials,
      preferredAlternates,
      ...preferredOrderTimeouts(settings, preferredOrder),
      log,
      connectionId: credentials?.connectionId || undefined,
      apiKeyId: input.apiKeyId || undefined,
    });

    if (!result.success || !result.data) {
      throw new WebSearchExecutionError(result.error || "Search failed", result.status || 502);
    }

    return result.data;
  });

  if (!cached) {
    try {
      const apiKeyId = input.apiKeyId === "local" ? null : input.apiKeyId;
      recordSearchUsageCost(apiKeyId, data.provider, data.usage);
    } catch (error: unknown) {
      log.warn(
        "SEARCH",
        `Cost recording failed: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  return { data, cached };
}
