import { z } from "zod";
import { handleSearch } from "@omniroute/open-sse/handlers/search.ts";
import { recordSearchUsageCost } from "@omniroute/open-sse/handlers/search/reportedCost.ts";
import { getProviderCredentialsWithQuotaPreflight } from "@/sse/services/auth";
import {
  admitsAutoCandidate,
  autoSearchCandidates,
  getSearchCredentialFallbacks,
  getSearchProvider,
  normalizedSearchProviderOrder,
  type SearchProviderConfig,
} from "@omniroute/open-sse/config/searchRegistry.ts";
import { isModelLocked } from "@omniroute/open-sse/services/accountFallback.ts";
import { searchKeyLockModel } from "@omniroute/open-sse/handlers/search/borrowedKeyLock.ts";
import { buildErrorBody, errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import * as log from "@/sse/utils/logger";
import { toJsonErrorPayload } from "@/shared/utils/upstreamError";
import { enforceApiKeyPolicy } from "@/shared/utils/apiKeyPolicy";
import { runWithCallLogApiKeyContext } from "@/lib/usage/callLogApiKeyContext";
import { recordSpecialtyRequestUsage } from "@/lib/usage/specialtyRequestAccounting";
import {
  keyAdmitsKeylessProviders,
  resolveKeyConnectionScope,
  withoutKeyScopeBlocked,
} from "@/sse/services/keyConnectionScope";
import {
  formatValidationMessage,
  isValidationFailure,
  validateBody,
} from "@/shared/validation/helpers";
import {
  isAllRateLimitedCredentials,
  type RateLimitedCredentials,
} from "@/app/api/v1/_shared/rateLimit";
import { getSettings } from "@/lib/db/settings";
import { isCodexSearchAutoFallbackEnabled } from "@/lib/search/codexSearchAutoFallback";
import { isCredentialDiagnosticSentinel } from "@/sse/services/credentialSentinel";
import { isProviderBlockedByIdOrAlias } from "@/shared/utils/noAuthProviders";
import { withInjectionGuard } from "@/middleware/promptInjectionGuard";

const CORS_HEADERS = {
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "*",
};

// Response-length tiers map to a fixed max_results budget per query, matching
// the Codex standalone-search adapter's coarse-grained size control.
const RESPONSE_LENGTH_MAX_RESULTS: Record<"short" | "medium" | "long", number> = {
  short: 3,
  medium: 5,
  long: 10,
};

const UNSUPPORTED_COMMAND_KEYS = ["open", "click", "find", "screenshot"] as const;

const codexSearchQueryItemSchema = z.object({
  q: z.string().trim().min(1, "commands.search_query[].q is required"),
  recency: z.coerce.number().int().positive().optional(),
  domains: z.array(z.string().trim().min(1)).optional(),
});

const codexAlphaSearchSchema = z
  .object({
    id: z.string().optional(),
    model: z.string().optional(),
    input: z.unknown().optional(),
    commands: z
      .object({
        search_query: z.array(codexSearchQueryItemSchema).optional(),
        open: z.array(z.unknown()).optional(),
        click: z.array(z.unknown()).optional(),
        find: z.array(z.unknown()).optional(),
        screenshot: z.array(z.unknown()).optional(),
      })
      .optional(),
    response_length: z.enum(["short", "medium", "long"]).optional(),
    settings: z.record(z.string(), z.unknown()).optional(),
    max_output_tokens: z.coerce.number().int().positive().optional(),
  })
  .catchall(z.unknown());

export async function OPTIONS() {
  return new Response(null, { headers: CORS_HEADERS });
}

// Recency (in days) maps onto the shared time_range vocabulary used by
// handleSearch()'s provider request builders.
function recencyToTimeRange(recency?: number): string | undefined {
  if (typeof recency !== "number") return undefined;
  if (recency <= 1) return "day";
  if (recency <= 7) return "week";
  if (recency <= 31) return "month";
  return "year";
}

function buildDomainFilter(domains?: string[]): string[] | undefined {
  return domains && domains.length > 0 ? domains : undefined;
}

type SearchCredentials = Record<string, unknown>;
type SearchCredentialLookup = SearchCredentials | RateLimitedCredentials | null;

/**
 * GHSA-3w2r: every lookup stays bounded by the caller key's connection scope
 * (`allowedConnections`, null = unscoped). A single loop keeps the
 * `getProviderCredentialsWithQuotaPreflight` call-site count at 1 while walking
 * both direct credentials and borrowed credential fallbacks.
 */
async function resolveAlphaSearchCredentials(
  providerId: string,
  allowedConnections: string[] | null
): Promise<SearchCredentialLookup> {
  const lookupIds = [providerId, ...getSearchCredentialFallbacks(providerId)];
  let rateLimited: RateLimitedCredentials | null = null;

  for (let i = 0; i < lookupIds.length; i++) {
    const lookupProviderId = lookupIds[i];
    const requestedModel = i === 0 ? null : searchKeyLockModel(providerId);
    const credentials = withoutKeyScopeBlocked(
      await getProviderCredentialsWithQuotaPreflight(
        lookupProviderId,
        null,
        allowedConnections,
        requestedModel,
        { serviceKind: "webSearch" }
      ).catch(() => null)
    );
    if (!credentials) continue;
    if (isAllRateLimitedCredentials(credentials)) {
      rateLimited ??= credentials;
      continue;
    }
    if (isCredentialDiagnosticSentinel(credentials)) continue;
    if (
      providerId === "codex-search" &&
      typeof credentials.connectionId === "string" &&
      isModelLocked(providerId, credentials.connectionId, "web_search")
    ) {
      return null;
    }
    return credentials as SearchCredentials;
  }

  return rateLimited;
}

async function resolveAlphaSearchExecutionCredentials(
  providerConfig: SearchProviderConfig,
  allowedConnections: string[] | null
): Promise<SearchCredentialLookup> {
  const credentials = await resolveAlphaSearchCredentials(providerConfig.id, allowedConnections);
  if (credentials) return credentials;
  // GHSA-3w2r: a keyless provider (DuckDuckGo free, Keenable public, …) sends
  // the query to a party the key's connection allowlist did not approve, so a
  // connection-scoped key reaches it only when the allowlist names `noauth`.
  return providerConfig.authType === "none" && keyAdmitsKeylessProviders(allowedConnections)
    ? {}
    : null;
}

interface AlphaSearchTarget {
  providerConfig: SearchProviderConfig;
  credentials: SearchCredentials;
}

/**
 * Free, no-key DuckDuckGo search — same free fallback /v1/search promotes when no
 * credentialed provider is configured.
 * GHSA-3w2r: the keyless fallback sends the query to a party the key's
 * connection allowlist did not approve — only when it names `noauth`.
 */
function freeSearchTarget(
  blockedProviders: string[],
  allowedConnections: string[] | null
): AlphaSearchTarget | null {
  const fallback = getSearchProvider("duckduckgo-free");
  return fallback &&
    keyAdmitsKeylessProviders(allowedConnections) &&
    !isProviderBlockedByIdOrAlias(fallback.id, blockedProviders)
    ? { providerConfig: fallback, credentials: {} }
    : null;
}

/**
 * Resolve a single provider + credentials for the whole batch of queries.
 * Walks the same auto-select candidates as `/v1/search` and `executeWebSearch`
 * (operator-configured SearXNG, `settings.searchProviderOrder`, cost-ranked
 * configured search providers, borrowed credential fallbacks), then falls back
 * to `duckduckgo-free` only when no configured candidate is available.
 */
async function resolveAlphaSearchProvider(
  blockedProviders: string[],
  allowedConnections: string[] | null,
  preferredOrder: readonly string[] = []
): Promise<AlphaSearchTarget | null> {
  const candidates = autoSearchCandidates("web", preferredOrder).filter(
    (candidate) => !isProviderBlockedByIdOrAlias(candidate.id, blockedProviders)
  );

  for (const candidate of candidates) {
    const credentials = await resolveAlphaSearchExecutionCredentials(candidate, allowedConnections);
    if (isAllRateLimitedCredentials(credentials)) continue;
    if (admitsAutoCandidate(candidate, credentials, preferredOrder)) {
      return { providerConfig: candidate, credentials: credentials as SearchCredentials };
    }
  }

  return freeSearchTarget(blockedProviders, allowedConnections);
}

class AlphaSearchError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

function jsonError(status: number, message: string) {
  return new Response(JSON.stringify({ error: { message } }), {
    status,
    headers: { "Content-Type": "application/json", ...CORS_HEADERS },
  });
}

/**
 * POST /v1/alpha/search — Codex standalone-search adapter.
 *
 * Accepts the Codex CLI's unified-tool "commands" envelope but only
 * implements the search_query command; open/click/find/screenshot are
 * rejected with a clear 400 rather than silently ignored.
 */
async function postHandler(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    log.warn("ALPHA_SEARCH", "Invalid JSON body");
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "Invalid JSON body");
  }

  const validation = validateBody(codexAlphaSearchSchema, rawBody);
  if (isValidationFailure(validation)) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, formatValidationMessage(validation.error));
  }
  const body = validation.data;

  const policy = await enforceApiKeyPolicy(request, "search");
  if (policy.rejection) return policy.rejection;
  const scope = await resolveKeyConnectionScope(policy.apiKeyInfo);
  if (scope.rejection) return scope.rejection;

  const commands = body.commands || {};
  for (const key of UNSUPPORTED_COMMAND_KEYS) {
    const value = commands[key];
    if (Array.isArray(value) && value.length > 0) {
      return jsonError(
        HTTP_STATUS.BAD_REQUEST,
        `Unsupported operation for /v1/alpha/search: ${key}`
      );
    }
  }

  const searchQueries = commands.search_query;
  if (!searchQueries || searchQueries.length === 0) {
    return jsonError(
      HTTP_STATUS.BAD_REQUEST,
      "commands.search_query must contain at least one query"
    );
  }

  const settings = await getSettings().catch(() => ({}) as Record<string, unknown>);
  const blockedProviders = Array.isArray(settings?.blockedProviders)
    ? (settings.blockedProviders as string[])
    : [];
  const preferredOrder = normalizedSearchProviderOrder(settings?.searchProviderOrder).filter(
    (id) => id !== "codex-search" || isCodexSearchAutoFallbackEnabled()
  );

  let target = await resolveAlphaSearchProvider(
    blockedProviders,
    scope.allowedConnections,
    preferredOrder
  );
  if (!target) {
    return jsonError(
      HTTP_STATUS.BAD_REQUEST,
      "No credentials configured for any search provider. Add an API key for a search provider in the dashboard."
    );
  }
  const identityOf = ({ credentials }: AlphaSearchTarget) => ({
    apiKeyId: policy.apiKeyInfo?.id ?? null,
    apiKeyName: policy.apiKeyInfo?.name ?? null,
    connectionId:
      typeof credentials.connectionId === "string" ? credentials.connectionId : undefined,
  });
  const maxResults = RESPONSE_LENGTH_MAX_RESULTS[body.response_length || "medium"];
  const searchOn = (on: AlphaSearchTarget, item: z.infer<typeof codexSearchQueryItemSchema>) => {
    const identity = identityOf(on);
    return runWithCallLogApiKeyContext(identity, () =>
      handleSearch({
        query: item.q,
        provider: on.providerConfig.id,
        maxResults: Math.min(maxResults, on.providerConfig.maxMaxResults),
        searchType: "web",
        timeRange: recencyToTimeRange(item.recency),
        domainFilter: buildDomainFilter(item.domains),
        credentials: on.credentials,
        log,
        connectionId: identity.connectionId,
        apiKeyId: identity.apiKeyId ?? undefined,
      })
    );
  };

  try {
    const allResults: { title: string; url: string; snippet: string }[] = [];
    let queriesUsed = 0;
    let searchCostUsd = 0;

    for (const item of searchQueries) {
      const startTime = Date.now();
      let result = await searchOn(target, item);
      if (!result.success) {
        // A configured provider that fails hands this query, and the rest of the batch,
        // to DuckDuckGo. When that fails too, the first failure is the one reported.
        const free = freeSearchTarget(blockedProviders, scope.allowedConnections);
        const retry =
          free && free.providerConfig.id !== target.providerConfig.id
            ? await searchOn(free, item)
            : null;
        if (!free || !retry?.success) {
          throw new AlphaSearchError(result.error || "Search failed", result.status || 502);
        }
        log.warn(
          "ALPHA_SEARCH",
          `${target.providerConfig.id} failed (${result.status}), ${free.providerConfig.id} answered`
        );
        target = free;
        result = retry;
      }

      const data = result.data!;
      queriesUsed += data.usage?.queries_used || 1;
      searchCostUsd += data.usage?.search_cost_usd || 0;
      // Charged per call as it succeeds (one search ledger row each), so a
      // provider-reported cost keeps its request id.
      try {
        recordSearchUsageCost(policy.apiKeyInfo?.id, data.provider, data.usage);
      } catch (e: unknown) {
        log.warn(
          "ALPHA_SEARCH",
          `Cost recording failed: ${e instanceof Error ? e.message : String(e)}`
        );
      }
      await recordSpecialtyRequestUsage({
        ...identityOf(target),
        endpoint: "/v1/alpha/search",
        provider: data.provider,
        model: data.provider,
        startTime,
        calculatedCostUsd: data.usage?.search_cost_usd ?? null,
        billingUnit: "query",
        billingQuantity: data.usage?.queries_used,
      });
      for (const r of data.results) {
        allResults.push({ title: r.title, url: r.url, snippet: r.snippet });
      }
    }

    const output = allResults.map((r) => `${r.title} — ${r.url} — ${r.snippet}`).join("\n");

    const response = {
      encrypted_output: null,
      output,
      results: allResults,
      usage: { queries_used: queriesUsed, search_cost_usd: searchCostUsd },
    };

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: { "Content-Type": "application/json", ...CORS_HEADERS },
    });
  } catch (err: any) {
    if (err instanceof AlphaSearchError) {
      const errorPayload = toJsonErrorPayload(err.message, "Search provider error");
      return new Response(JSON.stringify(errorPayload), {
        status: err.statusCode,
        headers: { "Content-Type": "application/json", ...CORS_HEADERS },
      });
    }

    log.error("ALPHA_SEARCH", `Unexpected error: ${err?.message}`);
    // Hard Rule #12: an unexpected internal exception (as opposed to the
    // AlphaSearchError branch above, whose message is our own controlled
    // provider-failure text) must never reach the client verbatim.
    // toJsonErrorPayload() is designed for upstream provider bodies and
    // passes an unparseable plain string straight through with zero
    // sanitization — buildErrorBody()/sanitizeErrorMessage() is the
    // sanctioned boundary for this (docs/security/ERROR_SANITIZATION.md).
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

export const POST = withInjectionGuard(postHandler);
