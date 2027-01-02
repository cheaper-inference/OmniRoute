/**
 * Search Provider Registry
 *
 * Defines providers that support the /v1/search endpoint.
 * Unlike LLM/embedding providers, search providers don't have "models" —
 * a provider IS the model (Serper = Google SERP, Brave = Brave index).
 *
 * API keys are stored in the same provider credentials system,
 * keyed by provider ID (e.g. "serper-search", "brave-search").
 * perplexity-search reuses credentials from the "perplexity" chat provider.
 */

import { parseAndValidateNonMetadataUrl } from "@/shared/network/outboundUrlGuard";
import { isProviderBlockedByIdOrAlias } from "@/shared/utils/noAuthProviders";
import { DEEPSEEK_SEARCH_URL, DEEPSEEK_TOOL_COST_USD } from "./deepseekSearch.ts";
import {
  AIMLAPI_SEARCH_PROVIDER_ID,
  AIMLAPI_TOOLBOX_MAX_COST_USD,
  AIMLAPI_TOOLBOX_URL,
} from "./aimlapiToolbox.ts";
import {
  DESEARCH_API_BASE,
  DESEARCH_AUTH_HEADER,
  DESEARCH_SEARCH_PROVIDER_ID,
} from "./desearch.ts";
import { OLOSTEP_API_BASE, OLOSTEP_SEARCH_PROVIDER_ID } from "./olostep.ts";
import {
  EPOCHAL_SEARCH_COST_USD,
  EPOCHAL_SEARCH_PROVIDER_ID,
  EPOCHAL_SEARCH_URL,
} from "./epochal.ts";
import { UPAPI_AUTH_HEADER, UPAPI_SEARCH_PROVIDER_ID, UPAPI_SEARCH_URL } from "./upapi.ts";
import { AUTOMATIO_SEARCH_PROVIDER_ID, AUTOMATIO_SEARCH_URL } from "./automatio.ts";

export interface SearchProviderConfig {
  id: string;
  name: string;
  baseUrl: string;
  method: "GET" | "POST";
  authType: "apikey" | "none";
  authHeader: string;
  costPerQuery: number;
  freeMonthlyQuota: number;
  searchTypes: string[];
  defaultMaxResults: number;
  maxMaxResults: number;
  timeoutMs: number;
  cacheTTLMs: number;
  /** Results per page when the API has no page-size parameter. */
  fixedPageSize?: number;
  /** Day the price and the free allowance were last read on the provider's own pages. */
  checkedAt?: string;
  /**
   * Last-resort provider: excluded from automatic (cost-based) selection so a
   * cost-0 free provider never overrides a configured paid one. Only used when no
   * credentialed provider is available, or when requested explicitly by id.
   */
  fallbackOnly?: boolean;
  /** Requires explicit selection, including when a related chat key is configured. */
  explicitOnly?: boolean;
  /** The upstream URL is fixed even when the stored connection has a base URL override. */
  fixedBaseUrl?: boolean;
  /**
   * A fallbackOnly provider that becomes an ordinary cost-ranked auto-select candidate once
   * the operator stores a connection with a real base URL (see isOperatorConfiguredPrimary).
   */
  primaryWhenConfigured?: boolean;
  disabled?: boolean;
  /**
   * After a 429 or 503, stop calling this provider until its `Retry-After` passes. Only for calls
   * without a key, which have no connection to cool down (see handlers/search/keylessBackoff.ts).
   */
  honorRetryAfter?: boolean;
  /**
   * May a CALLER-supplied `provider_options.baseUrl` redirect this provider?
   *
   * Only ever true for a keyless, self-hosted provider. For anything with
   * `authType: "apikey"` the builder attaches the OPERATOR's key to whatever
   * host the base URL resolves to, so honoring a caller-chosen value hands that
   * key to the caller's server (GHSA-3f8g-pfh9-j687). The invariant
   * "never set alongside authType: apikey" is enforced by
   * tests/unit/search-baseurl-client-override-3f8g.test.ts.
   */
  allowClientBaseUrlOverride?: boolean;
  /**
   * Per-call price by request mode (the `costModeField` field of the built request
   * body), for providers whose price depends on it. Unlisted modes use `costPerQuery`.
   * See computeSearchCostUsd() in open-sse/handlers/search/reportedCost.ts.
   */
  costByMode?: Record<string, number>;
  /** Request-body field that holds the mode priced by `costByMode` (default `"mode"`). */
  costModeField?: string;
  /** Results included in the per-call price; each one above it adds `extraResultCost`. */
  includedResults?: number;
  extraResultCost?: number;
  /** Empty successful responses are not billable for this provider. */
  chargeForEmptyResults?: boolean;
  /**
   * Bill `costPerQuery` (or the mode price) once per started block of this many
   * returned results, with at least one block per call (Firecrawl: 2 credits per
   * 10 results, rounded up).
   */
  resultBlockSize?: number;
  /**
   * Per returned result, added when the request body sets `contents.<key>` to a
   * truthy value (e.g. Exa bills `contents.summary` per summarized result).
   */
  contentsCostPerResult?: Record<string, number>;
}

export const SEARCH_PROVIDERS: Record<string, SearchProviderConfig> = {
  "deepseek-search": {
    id: "deepseek-search",
    name: "DeepSeek Search",
    baseUrl: DEEPSEEK_SEARCH_URL,
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    costPerQuery: DEEPSEEK_TOOL_COST_USD,
    // It borrows the operator's DeepSeek chat key and refuses country, offset and long
    // queries, so automatic search must not move to it just because a chat key exists.
    explicitOnly: true,
    fixedBaseUrl: true,
    // DeepSeek bills a search only when it returns results:
    // https://api-docs.deepseek.com/guides/search/#billing
    chargeForEmptyResults: false,
    freeMonthlyQuota: 0,
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 50,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
  },
  "serper-search": {
    id: "serper-search",
    name: "Serper Search",
    baseUrl: "https://google.serper.dev",
    method: "POST",
    authType: "apikey",
    authHeader: "x-api-key",
    costPerQuery: 0.001,
    // 2,500 queries at signup: https://serper.dev/
    freeMonthlyQuota: 0,
    searchTypes: ["web", "news"],
    defaultMaxResults: 5,
    maxMaxResults: 100,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
  },

  "brave-search": {
    id: "brave-search",
    name: "Brave Search",
    baseUrl: "https://api.search.brave.com/res/v1",
    method: "GET",
    authType: "apikey",
    authHeader: "x-subscription-token",
    costPerQuery: 0.005,
    // $5 in monthly credits requires a card: https://brave.com/search/api/#pricing
    freeMonthlyQuota: 0,
    searchTypes: ["web", "news"],
    defaultMaxResults: 5,
    maxMaxResults: 20,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
  },

  "perplexity-search": {
    id: "perplexity-search",
    name: "Perplexity Search",
    baseUrl: "https://api.perplexity.ai/search",
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    costPerQuery: 0.005,
    freeMonthlyQuota: 0,
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 20,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
  },

  "exa-search": {
    id: "exa-search",
    name: "Exa Search",
    baseUrl: "https://api.exa.ai/search",
    method: "POST",
    authType: "apikey",
    authHeader: "x-api-key",
    costPerQuery: 0.007,
    // Exa 3.0: `type: "lite"` is $4/1k requests vs $7/1k for the default `auto`.
    // The legacy `instant` type is billed like lite; `fast` like auto (live costDollars).
    costByMode: { lite: 0.004, instant: 0.004 },
    costModeField: "type",
    // Both include 10 results; each extra one and each summary is $0.001 (live costDollars).
    includedResults: 10,
    extraResultCost: 0.001,
    contentsCostPerResult: { summary: 0.001 },
    freeMonthlyQuota: 1000,
    searchTypes: ["web", "news"],
    defaultMaxResults: 5,
    maxMaxResults: 100,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
  },

  "tavily-search": {
    id: "tavily-search",
    name: "Tavily Search",
    baseUrl: "https://api.tavily.com/search",
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    costPerQuery: 0.008,
    // 1 credit ($0.008) for basic / fast / ultra-fast, 2 credits for advanced:
    // https://docs.tavily.com/documentation/api-credits
    costByMode: { advanced: 0.016 },
    costModeField: "search_depth",
    freeMonthlyQuota: 1000,
    searchTypes: ["web", "news", "finance"],
    defaultMaxResults: 5,
    maxMaxResults: 20,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
  },

  // Nimble also serves POST /v1/web/fetch through the same credential — see
  // open-sse/executors/nimble-fetch.ts.
  "nimble-search": {
    id: "nimble-search",
    name: "Nimble Search",
    baseUrl: "https://sdk.nimbleway.com/v1/search",
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    // buildNimbleRequest() always sends search_depth "lite": $1.10 per 1K
    // (standard is $5.00). https://docs.nimbleway.com/nimble-sdk/admin/pricing
    costPerQuery: 0.0011,
    freeMonthlyQuota: 0,
    searchTypes: ["web", "news"],
    defaultMaxResults: 5,
    maxMaxResults: 100,
    // Kept below GLOBAL_TIMEOUT_MS (handlers/search.ts) so a stalled Nimble call
    // still leaves budget for the failover provider instead of burning the whole
    // request window.
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
  },

  "kimi-search": {
    id: "kimi-search",
    name: "Kimi Search",
    baseUrl: "https://api.moonshot.ai/v1/tools/search",
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    costPerQuery: 0.005, // $0.005 per successful non-empty call — platform.kimi.ai/docs/pricing/tools
    freeMonthlyQuota: 0,
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 20,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
  },

  firecrawl: {
    id: "firecrawl",
    name: "Firecrawl",
    baseUrl: "https://api.firecrawl.dev/v2/search",
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    costPerQuery: 0.002,
    // 2 credits per 10 results, rounded up (https://docs.firecrawl.dev/billing);
    // $0.002 is those 2 credits at $0.001 each.
    resultBlockSize: 10,
    // 1,000 shared credits at 2 credits per block of up to 10 search results: https://www.firecrawl.dev/pricing
    freeMonthlyQuota: 500,
    searchTypes: ["web", "news"],
    defaultMaxResults: 5,
    maxMaxResults: 100,
    timeoutMs: 30_000,
    cacheTTLMs: 5 * 60 * 1000,
  },

  "google-pse-search": {
    id: "google-pse-search",
    name: "Google Programmable Search",
    baseUrl: "https://www.googleapis.com/customsearch/v1",
    method: "GET",
    authType: "apikey",
    authHeader: "key",
    costPerQuery: 0.005,
    // 100/day for existing customers until 2027-01-01: https://developers.google.com/custom-search/v1/overview#pricing
    freeMonthlyQuota: 0,
    searchTypes: ["web", "news"],
    defaultMaxResults: 5,
    maxMaxResults: 10,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
  },

  "linkup-search": {
    id: "linkup-search",
    name: "Linkup Search",
    baseUrl: "https://api.linkup.so/v1/search",
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    costPerQuery: 0.005,
    // searchResults output: fast / standard $0.005, deep $0.05 per call:
    // https://docs.linkup.so/pages/documentation/development/pricing
    costByMode: { deep: 0.05 },
    costModeField: "depth",
    // The $20 top-up is limited to eligible accounts: https://docs.linkup.so/pages/documentation/platform/pricing
    freeMonthlyQuota: 0,
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 50,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
  },

  "searchapi-search": {
    id: "searchapi-search",
    name: "SearchAPI",
    baseUrl: "https://www.searchapi.io/api/v1/search",
    method: "GET",
    authType: "apikey",
    authHeader: "api_key",
    costPerQuery: 0.004,
    // 100 one-time trial requests on signup: https://www.searchapi.io/pricing
    freeMonthlyQuota: 0,
    searchTypes: ["web", "news"],
    defaultMaxResults: 5,
    maxMaxResults: 100,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
  },

  "youcom-search": {
    id: "youcom-search",
    name: "You.com Search",
    baseUrl: "https://ydc-index.io/v1/search",
    method: "GET",
    authType: "apikey",
    authHeader: "x-api-key",
    costPerQuery: 0.005,
    freeMonthlyQuota: 0,
    searchTypes: ["web", "news"],
    defaultMaxResults: 5,
    maxMaxResults: 100,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
  },

  "searxng-search": {
    id: "searxng-search",
    name: "SearXNG Search",
    baseUrl: "http://localhost:8888/search",
    method: "GET",
    authType: "none",
    authHeader: "none",
    costPerQuery: 0,
    freeMonthlyQuota: 999999,
    searchTypes: ["web", "news"],
    defaultMaxResults: 5,
    maxMaxResults: 50,
    timeoutMs: 10_000,
    cacheTTLMs: 3 * 60 * 1000,
    fallbackOnly: true,
    // An operator-configured instance (a stored connection with a real base URL) is a
    // $0 engine they chose, so it then ranks with the keyed providers by cost.
    primaryWhenConfigured: true,
    // Keyless: the caller may name their own SearXNG instance and no operator
    // credential travels with the request (tests/unit/search-route.test.ts). A
    // caller base URL must be public on every hop and DNS answer, because the
    // route can be called without a credential; a loopback/LAN instance is set on
    // the stored connection (tests/unit/search-caller-baseurl-public-only.test.ts).
    allowClientBaseUrlOverride: true,
  },

  "ollama-search": {
    id: "ollama-search",
    name: "Ollama Search",
    baseUrl: "https://ollama.com/api/web_search",
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    costPerQuery: 0,
    freeMonthlyQuota: 1000,
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 10,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
  },

  "zai-search": {
    id: "zai-search",
    name: "Z.AI Coding Plan Search",
    baseUrl: "https://api.z.ai/api/mcp/web_search_prime/mcp",
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    costPerQuery: 0,
    freeMonthlyQuota: 0,
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 50,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
  },

  // Jina Search (s.jina.ai). No extra dashboard card — credentials reuse
  // jina-ai / jina-reader / JINA_AI_API_KEY via SEARCH_CREDENTIAL_FALLBACKS.
  "jina-search": {
    id: "jina-search",
    name: "Jina Search (s.jina.ai)",
    baseUrl: "https://s.jina.ai",
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    costPerQuery: 0.002,
    // A key is required. Each new key gets 10M tokens once (up to 1,000 searches), shared across Jina APIs: https://jina.ai/api-dashboard/pricing/
    freeMonthlyQuota: 0,
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 50,
    timeoutMs: 15_000,
    cacheTTLMs: 5 * 60 * 1000,
  },

  // Context7 (context7.com) — library-docs search. Anonymous tier works without a
  // key (per-minute rate limit, context7-quota-tier: anonymous); a configured
  // ctx7sk-* key raises the quota, sent as Bearer when a connection exists.
  // fallbackOnly: doc-focused corpus, never auto-selected for generic web search.
  context7: {
    id: "context7",
    name: "Context7 (library docs)",
    baseUrl: "https://context7.com/api/v1",
    method: "GET",
    // authType "none" means the framework skips credential injection entirely
    // (registryUtils.ts). A configured ctx7sk-* key still reaches the builder
    // via params.token, which attaches it as Bearer manually — authHeader
    // stays "none" so the generic injector never double-writes it.
    // The Bearer attachment lives in buildContext7Request
    // (open-sse/handlers/search.ts) — keep the two in sync when editing.
    authType: "none",
    authHeader: "none",
    costPerQuery: 0,
    // Anonymous tier is unlimited per-minute (rate-limited, not metered):
    // a 0 here would let the quota preflight reject anonymous traffic (the
    // same reason DuckDuckGo uses 999999 — see its entry above).
    freeMonthlyQuota: 999999,
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 20,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
    fallbackOnly: true,
  },

  // Free, no-API-key DuckDuckGo lite scraping (free-claude-code port). Last-resort
  // only (fallbackOnly): never auto-selected over a configured provider; served by
  // the dedicated HTML path in open-sse/handlers/search.ts (not the generic JSON one).
  "duckduckgo-free": {
    id: "duckduckgo-free",
    name: "DuckDuckGo (free)",
    baseUrl: "https://lite.duckduckgo.com/lite/",
    method: "POST",
    authType: "none",
    authHeader: "none",
    costPerQuery: 0,
    freeMonthlyQuota: 999999,
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 25,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
    fallbackOnly: true,
  },

  // SuperGrok / xAI server-side X Search. Not web search. Explicit provider or
  // search_type "x" only — never auto-selected for generic web queries.
  "x-search": {
    id: "x-search",
    name: "X Search (Grok)",
    baseUrl: "https://api.x.ai/v1/responses",
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    costPerQuery: 0,
    freeMonthlyQuota: 0,
    searchTypes: ["x"],
    defaultMaxResults: 5,
    maxMaxResults: 20,
    timeoutMs: 60_000,
    cacheTTLMs: 5 * 60 * 1000,
  },

  // Direct X API search through Xquik. Keep it fallback-only so the existing
  // SuperGrok provider remains the default for search_type "x".
  "xquik-search": {
    id: "xquik-search",
    name: "Xquik X Search",
    baseUrl: "https://xquik.com/api/v1/x/tweets/search",
    method: "GET",
    authType: "apikey",
    authHeader: "x-api-key",
    costPerQuery: 0.00075,
    freeMonthlyQuota: 0,
    searchTypes: ["x"],
    defaultMaxResults: 5,
    maxMaxResults: 20,
    timeoutMs: 15_000,
    cacheTTLMs: 5 * 60 * 1000,
    fallbackOnly: true,
  },

  // Free public web search for AI agents (https://anysearch.com). fallback-only:
  // a cost-0 provider never overrides configured paid providers in automatic
  // selection. max_results is capped at 10 upstream.
  "anysearch-search": {
    id: "anysearch-search",
    name: "AnySearch",
    baseUrl: "https://api.anysearch.com/v1/search",
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    costPerQuery: 0,
    freeMonthlyQuota: 0, // free tier is 1000 req/day (daily reset, not monthly) — 0 matches the xquik convention; the daily figure lives in the UI catalog authHint
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 10,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
    fallbackOnly: true,
  },

  // Parallel (https://parallel.ai): the same API key also serves POST /v1/web/fetch
  // through the Extract API — see open-sse/executors/parallel-fetch.ts. The key is
  // only ever sent to this fixed host (the builder ignores base URL overrides and
  // refuses redirects). Price depends on the processor mode, plus a per-result
  // charge above 10 results.
  "parallel-search": {
    id: "parallel-search",
    name: "Parallel Search",
    baseUrl: "https://api.parallel.ai/v1/search",
    method: "POST",
    authType: "apikey",
    authHeader: "x-api-key",
    costPerQuery: 0.001,
    freeMonthlyQuota: 0,
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 20,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
    costByMode: { turbo: 0.001, fast: 0.001, basic: 0.005, advanced: 0.005 },
    includedResults: 10,
    extraResultCost: 0.001,
  },

  // Only explicit requests use Context.dev. Its anonymous tier has rate limits, not a monthly allowance.
  "contextdev-search": {
    id: "contextdev-search",
    name: "Context.dev",
    baseUrl: "https://api.context.dev/v1/search",
    method: "POST",
    authType: "none",
    authHeader: "bearer",
    // Free without a key. With one, contextdevSearch.ts prices the credits each answer reports.
    costPerQuery: 0,
    freeMonthlyQuota: 0,
    checkedAt: "2026-12-26",
    searchTypes: ["web", "news"],
    defaultMaxResults: 5,
    maxMaxResults: 100,
    timeoutMs: 15_000,
    cacheTTLMs: 5 * 60 * 1000,
    explicitOnly: true,
    fixedBaseUrl: true,
    honorRetryAfter: true,
  },

  // Keenable (https://keenable.ai): keyless by default through /v1/search/public
  // (per-IP rate limits). A configured key moves the call to /v1/search and only
  // lifts those limits. authType "none" keeps the keyless path reachable, as with
  // context7; the builder attaches a configured key itself and only ever sends it
  // to this fixed host (no base URL override, redirects refused). The same key
  // also serves POST /v1/web/fetch (open-sse/executors/keenable-fetch.ts).
  // fallbackOnly: a cost-0 provider never displaces a configured paid one.
  "keenable-search": {
    id: "keenable-search",
    name: "Keenable Search",
    baseUrl: "https://api.keenable.ai/v1/search",
    method: "POST",
    authType: "none",
    authHeader: "none",
    costPerQuery: 0,
    // 100,000 requests per organization for authenticated search and fetch: https://docs.keenable.ai/pricing
    freeMonthlyQuota: 100_000,
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 50,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
    fallbackOnly: true,
  },

  // TinyFish (https://docs.tinyfish.ai/search-api): GET https://api.search.tinyfish.ai with the
  // X-API-Key header. Shares the id of the TinyFish fetch pool (one stored key, as firecrawl does).
  // Free on the Hobby plan up to a daily allowance; the Builder plan bills each request, which is
  // still recorded as cost 0. explicitOnly: a key stored for fetch never sends a search to this host
  // unless the request names the provider.
  tinyfish: {
    id: "tinyfish",
    name: "TinyFish Search",
    baseUrl: "https://api.search.tinyfish.ai",
    method: "GET",
    authType: "apikey",
    authHeader: "x-api-key",
    costPerQuery: 0,
    freeMonthlyQuota: 0,
    searchTypes: ["web", "news"],
    defaultMaxResults: 10,
    maxMaxResults: 10,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
    explicitOnly: true,
    fixedBaseUrl: true,
  },

  [DESEARCH_SEARCH_PROVIDER_ID]: {
    id: DESEARCH_SEARCH_PROVIDER_ID,
    name: "Desearch",
    baseUrl: `${DESEARCH_API_BASE}/web`,
    method: "GET",
    authType: "apikey",
    authHeader: DESEARCH_AUTH_HEADER,
    costPerQuery: 0.001,
    freeMonthlyQuota: 0,
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 20,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
    fixedBaseUrl: true,
  },

  // Olostep (https://www.olostep.com): the same API key also serves POST /v1/web/fetch
  // through the Scrape API (open-sse/executors/olostep-fetch.ts). The key is only ever
  // sent to this fixed host (no base URL override, redirects refused).
  [OLOSTEP_SEARCH_PROVIDER_ID]: {
    id: OLOSTEP_SEARCH_PROVIDER_ID,
    name: "Olostep",
    baseUrl: `${OLOSTEP_API_BASE}/v1/searches`,
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    // 15 credits per search (https://docs.olostep.com/features/search), at $0.50 per
    // 1,000 credits on the Standard plan (https://www.olostep.com/pricing).
    costPerQuery: 0.0075,
    freeMonthlyQuota: 0,
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 25,
    timeoutMs: 15_000,
    cacheTTLMs: 5 * 60 * 1000,
    fixedBaseUrl: true,
  },

  // upAPI (https://upapi.io): POST /web-search.post with an X-Api-Key header. One unit per search;
  // the free plan includes 1,000 units a month and Starter is $29 for 100,000 units
  // (https://upapi.io/pricing), so $0.00029 a query beyond the free units. explicitOnly: that
  // price would make it the first paid pick for a search that names no provider, so it runs
  // only when the request names it.
  [UPAPI_SEARCH_PROVIDER_ID]: {
    id: UPAPI_SEARCH_PROVIDER_ID,
    name: "upAPI",
    baseUrl: UPAPI_SEARCH_URL,
    method: "POST",
    authType: "apikey",
    authHeader: UPAPI_AUTH_HEADER,
    costPerQuery: 0.00029,
    explicitOnly: true,
    freeMonthlyQuota: 1000,
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 50,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
    fixedBaseUrl: true,
  },

  // Automatio (https://automatio.ai): POST /web_search with a bearer key. One credit per search.
  // Plans start at $18 for 27,000 credits a month (https://automatio.ai/pricing), so $0.00067 a
  // query. New accounts get 1,000 credits once, so there is no monthly free quota to count.
  // explicitOnly: that price would put it ahead of other paid providers for a search that names
  // no provider, so it runs only when the request names it.
  [AUTOMATIO_SEARCH_PROVIDER_ID]: {
    id: AUTOMATIO_SEARCH_PROVIDER_ID,
    name: "Automatio",
    baseUrl: AUTOMATIO_SEARCH_URL,
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    costPerQuery: 0.00067,
    explicitOnly: true,
    freeMonthlyQuota: 0,
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 10,
    timeoutMs: 15_000,
    cacheTTLMs: 5 * 60 * 1000,
    fixedBaseUrl: true,
  },

  [AIMLAPI_SEARCH_PROVIDER_ID]: {
    id: AIMLAPI_SEARCH_PROVIDER_ID,
    name: "AI/ML API Toolbox",
    baseUrl: AIMLAPI_TOOLBOX_URL,
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    // Conservative estimate: the provider enforces this per-run ceiling.
    costPerQuery: AIMLAPI_TOOLBOX_MAX_COST_USD,
    freeMonthlyQuota: 0,
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 20,
    timeoutMs: 30_000,
    cacheTTLMs: 5 * 60 * 1000,
    explicitOnly: true,
    fixedBaseUrl: true,
  },

  // Subscription-backed, not free: auto-selected as a credentialed last resort only when
  // CODEX_SEARCH_AUTO_FALLBACK_ENABLED is on (src/lib/search/codexSearchAutoFallback.ts).
  "codex-search": {
    id: "codex-search",
    name: "Codex Web Search (ChatGPT)",
    baseUrl: "https://chatgpt.com/backend-api/codex/responses",
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    costPerQuery: 0,
    freeMonthlyQuota: 0,
    searchTypes: ["web", "news"],
    defaultMaxResults: 5,
    maxMaxResults: 10,
    timeoutMs: 60_000,
    cacheTTLMs: 10 * 60 * 1000,
    fallbackOnly: true,
  },

  "serpsearch-search": {
    id: "serpsearch-search",
    name: "SerpSearch",
    baseUrl: "https://api.serpsearch.com/api/v1/search",
    method: "GET",
    authType: "apikey",
    authHeader: "bearer",
    // https://serpsearch.com/pricing: the Starter plan is $40 for 80,000 requests.
    costPerQuery: 0.0005,
    freeMonthlyQuota: 1_000,
    checkedAt: "2026-12-24",
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 10,
    fixedPageSize: 10,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
    fixedBaseUrl: true,
  },

  outcrawl: {
    id: "outcrawl",
    name: "Outcrawl",
    baseUrl: "https://api.outcrawl.ai/v1/search",
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    // https://outcrawl.ai/pricing: ten results cost 5 credits, and 10,000 credits cost $49.
    // Outcrawl bills pro rata; the estimate rounds up to a started block of ten.
    costPerQuery: 0.0245,
    resultBlockSize: 10,
    chargeForEmptyResults: false,
    // 1,000 credits a month / 5 per ten-result search. Every Outcrawl tool draws on the same
    // credits, so they are counted once, here.
    freeMonthlyQuota: 200,
    checkedAt: "2026-12-24",
    searchTypes: ["web"],
    defaultMaxResults: 10,
    maxMaxResults: 100,
    timeoutMs: 15_000,
    cacheTTLMs: 5 * 60 * 1000,
    fixedBaseUrl: true,
  },

  // The host is the edition of the request's language; baseUrl is the English default.
  "wikipedia-search": {
    id: "wikipedia-search",
    name: "Wikipedia",
    baseUrl: "https://en.wikipedia.org/w/api.php",
    method: "GET",
    authType: "none",
    authHeader: "none",
    costPerQuery: 0,
    freeMonthlyQuota: 999_999,
    checkedAt: "2026-12-24",
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 50,
    timeoutMs: 10_000,
    cacheTTLMs: 5 * 60 * 1000,
    // An encyclopedia is not a web search, so it answers only a request that names it.
    explicitOnly: true,
    fixedBaseUrl: true,
    // https://www.mediawiki.org/wiki/Wikimedia_APIs/Rate_limits
    honorRetryAfter: true,
  },

  "serpbase-search": {
    id: "serpbase-search",
    name: "SerpBase",
    baseUrl: "https://api.serpbase.dev/google/search",
    method: "POST",
    authType: "apikey",
    authHeader: "x-api-key",
    // https://serpbase.dev/pricing: one credit per page; the entry plan is $3 for 10,000 credits.
    costPerQuery: 0.0003,
    freeMonthlyQuota: 0,
    checkedAt: "2026-12-24",
    searchTypes: ["web"],
    defaultMaxResults: 10,
    maxMaxResults: 10,
    fixedPageSize: 10,
    timeoutMs: 30_000,
    cacheTTLMs: 5 * 60 * 1000,
    fixedBaseUrl: true,
  },

  fastcrw: {
    id: "fastcrw",
    name: "fastCRW",
    baseUrl: "https://api.fastcrw.com/v1/search",
    method: "POST",
    authType: "apikey",
    authHeader: "bearer",
    // https://fastcrw.com/pricing: a search costs 2 credits, at $0.0026 each on the entry plan.
    costPerQuery: 0.0052,
    freeMonthlyQuota: 0,
    checkedAt: "2026-12-24",
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 20,
    timeoutMs: 15_000,
    cacheTTLMs: 5 * 60 * 1000,
    fixedBaseUrl: true,
  },

  "apiserpent-search": {
    id: "apiserpent-search",
    name: "API Serpent",
    baseUrl: "https://apiserpent.com/api/search/quick",
    method: "GET",
    authType: "apikey",
    authHeader: "x-api-key",
    // https://apiserpent.com/pricing, default tier: one charge per call at any depth.
    // The page also says prices are "likely to rise 10×" from 2027-01-01; read it again then.
    costPerQuery: 0.0006,
    freeMonthlyQuota: 0,
    checkedAt: "2026-12-24",
    searchTypes: ["web"],
    defaultMaxResults: 10,
    maxMaxResults: 100,
    timeoutMs: 30_000,
    cacheTTLMs: 5 * 60 * 1000,
    fixedBaseUrl: true,
  },

  "dataforseo-search": {
    id: "dataforseo-search",
    name: "DataForSEO",
    baseUrl: "https://api.dataforseo.com/v3/serp/google/organic/live/advanced",
    method: "POST",
    authType: "apikey",
    authHeader: "basic",
    // https://dataforseo.com/pricing/google-serp/google-organic-serp-api: live mode, the first
    // ten results of a search.
    costPerQuery: 0.004,
    freeMonthlyQuota: 0,
    checkedAt: "2026-12-24",
    searchTypes: ["web"],
    defaultMaxResults: 10,
    maxMaxResults: 10,
    timeoutMs: 30_000,
    cacheTTLMs: 5 * 60 * 1000,
    fixedBaseUrl: true,
  },

  "mojeek-search": {
    id: "mojeek-search",
    name: "Mojeek",
    baseUrl: "https://api.mojeek.com/search",
    method: "GET",
    authType: "apikey",
    authHeader: "api_key",
    // https://www.mojeek.com/services/search/web-search-api/: from £2 per 1,000 searches. The
    // price is in pounds, so no cost is recorded, and explicitOnly keeps the automatic choice
    // from taking it for a free provider.
    costPerQuery: 0,
    explicitOnly: true,
    freeMonthlyQuota: 0,
    checkedAt: "2026-12-25",
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 10,
    timeoutMs: 10_000,
    // Its terms let results be kept only for the user who asked, and every caller shares the
    // search cache.
    cacheTTLMs: 0,
    fixedBaseUrl: true,
  },

  [EPOCHAL_SEARCH_PROVIDER_ID]: {
    id: EPOCHAL_SEARCH_PROVIDER_ID,
    name: "Epochal",
    baseUrl: EPOCHAL_SEARCH_URL,
    method: "POST",
    authType: "apikey",
    authHeader: "x-api-key",
    // $5 per 1k Live Search requests up to 10 results (default 5 keeps typical calls here),
    // +$1 per 1k for each returned result above 10; `max_results` up to 20 is honored.
    // Epochal bills every 2xx including zero-result searches. $10/mo trial credit is shared.
    // https://docs.epochal.com/docs/get-started/pricing
    costPerQuery: EPOCHAL_SEARCH_COST_USD,
    includedResults: 10,
    extraResultCost: 0.001,
    freeMonthlyQuota: 0,
    checkedAt: "2026-12-28",
    searchTypes: ["web"],
    defaultMaxResults: 5,
    maxMaxResults: 20,
    timeoutMs: 15_000,
    // Its terms let results be kept only for the user who asked, and every caller shares the
    // search cache.
    cacheTTLMs: 0,
    fixedBaseUrl: true,
  },
};

/** Summarize published recurring search quotas, excluding the unmetered sentinel. */
export function summarizeSearchFreeQuotas(
  entries: readonly Pick<SearchProviderConfig, "name" | "freeMonthlyQuota">[]
): { list: string; total: number } {
  const format = new Intl.NumberFormat("en-US");
  const recurring = entries
    .filter(({ freeMonthlyQuota }) => freeMonthlyQuota > 0 && freeMonthlyQuota < 999_999)
    .sort((a, b) => b.freeMonthlyQuota - a.freeMonthlyQuota);

  return {
    list: recurring
      .map(({ name, freeMonthlyQuota }) => `${name} (${format.format(freeMonthlyQuota)}/mo)`)
      .join(", "),
    total: recurring.reduce((sum, { freeMonthlyQuota }) => sum + freeMonthlyQuota, 0),
  };
}

/**
 * Credential fallback mapping — search providers that can reuse credentials
 * from a related provider (e.g., perplexity-search uses the same API key as perplexity chat).
 */
export const SEARCH_CREDENTIAL_FALLBACKS: Record<string, string | string[]> = {
  "deepseek-search": "deepseek",
  "perplexity-search": "perplexity",
  "ollama-search": "ollama-cloud",
  "zai-search": "zai",
  "jina-search": "jina-ai",
  "x-search": ["xai-oauth", "xao", "xai"],
  "codex-search": ["codex"],
  [AIMLAPI_SEARCH_PROVIDER_ID]: "aimlapi",
};

export function getSearchCredentialFallbacks(providerId: string): string[] {
  const mapped = SEARCH_CREDENTIAL_FALLBACKS[providerId];
  if (!mapped) return [];
  return Array.isArray(mapped) ? mapped : [mapped];
}

/**
 * Request-only aliases for POST /v1/search.
 *
 * Do not apply these in getSearchProvider(). jina-ai is the Foundation
 * embed/rerank/classify provider; remapping it here made the models
 * catalog treat jina-ai as a search-only card (searchTypes → "web").
 */
export const SEARCH_PROVIDER_ALIASES: Record<string, string> = {
  deepseek: "deepseek-search",
  "jina-ai": "jina-search",
  jina: "jina-search",
  brave: "brave-search",
  serper: "serper-search",
  perplexity: "perplexity-search",
  exa: "exa-search",
  tavily: "tavily-search",
  "google-pse": "google-pse-search",
  linkup: "linkup-search",
  ollama: "ollama-search",
  searchapi: "searchapi-search",
  youcom: "youcom-search",
  searxng: "searxng-search",
  zai: "zai-search",
  duckduckgo: "duckduckgo-free",
  ctx7: "context7",
  c7: "context7",
  x_search: "x-search",
  x: "x-search",
  xquik: "xquik-search",
  xquik_search: "xquik-search",
  kimi: "kimi-search",
  moonshot: "kimi-search",
  anysearch: "anysearch-search",
  anysearch_search: "anysearch-search",
  parallel: "parallel-search",
  contextdev: "contextdev-search",
  keenable: "keenable-search",
  desearch: DESEARCH_SEARCH_PROVIDER_ID,
  olostep: OLOSTEP_SEARCH_PROVIDER_ID,
  epochal: EPOCHAL_SEARCH_PROVIDER_ID,
  upapi: UPAPI_SEARCH_PROVIDER_ID,
  automatio: AUTOMATIO_SEARCH_PROVIDER_ID,
  codex_search: "codex-search",
  aimlapi: AIMLAPI_SEARCH_PROVIDER_ID,
  aiml: AIMLAPI_SEARCH_PROVIDER_ID,
};

export function resolveSearchProviderId(providerId: string): string {
  return SEARCH_PROVIDER_ALIASES[providerId] || providerId;
}

/**
 * Exact catalog lookup. Used by model listing / static catalogs.
 * Request routing should use resolveSearchProvider() so aliases work
 * without colliding with the Foundation jina-ai provider id.
 */
const CATALOG_SEARXNG_DEFAULT_URL = "http://localhost:8888/search";

/**
 * Catalog default SearXNG URL is a desktop convenience. In Docker/K8s nothing
 * listens on :8888, and OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS (needed for
 * ClusterIP providers) lets ProxyFetch attempt it, producing ECONNREFUSED and
 * a 502 that then burns the next fallback's quota. Skip unless the operator
 * overrode baseUrl.
 */
export function isUnconfiguredLoopbackSearchProvider(
  provider: SearchProviderConfig | null | undefined
): boolean {
  if (!provider || provider.id !== "searxng-search") return false;
  const configured = String(provider.baseUrl || "").replace(/\/+$/, "");
  const catalog = CATALOG_SEARXNG_DEFAULT_URL.replace(/\/+$/, "");
  return configured === catalog;
}

/**
 * True when a fallback-only provider becomes an ordinary auto-select candidate: it opts in
 * with `primaryWhenConfigured` and the operator's stored connection names a real base URL
 * (not the catalog default). A self-hosted SearXNG configured that way is a $0 engine the
 * operator chose, so it ranks by cost with the keyed providers instead of only after them.
 * A base URL the search handler would refuse, or a stored token that would cross the network
 * over plain http://, is excluded. Without such a connection it stays fallback-only
 * (#9543, #10976).
 */
export function isOperatorConfiguredPrimary(
  provider: SearchProviderConfig | null | undefined,
  credentials: unknown
): boolean {
  if (!provider?.fallbackOnly || !provider.primaryWhenConfigured) return false;
  if (!credentials || typeof credentials !== "object") return false;
  const psd = (credentials as { providerSpecificData?: unknown }).providerSpecificData;
  const baseUrl =
    psd && typeof psd === "object" && typeof (psd as Record<string, unknown>).baseUrl === "string"
      ? String((psd as Record<string, unknown>).baseUrl).trim()
      : "";
  if (!baseUrl || isUnconfiguredLoopbackSearchProvider({ ...provider, baseUrl })) return false;
  if (!isAcceptedBaseUrl(baseUrl)) return false;
  // Ranking must not widen where a stored token travels in cleartext: a connection that
  // carries one (sent as `Authorization: Bearer`) over plain http:// to a non-loopback host
  // is never ranked or used as a failover, and stays a last resort or an explicit choice.
  // Tokenless http:// (cluster-internal deployments) and loopback http:// never put a secret
  // on the wire.
  const c = credentials as { apiKey?: unknown; accessToken?: unknown };
  const hasToken = Boolean(c.apiKey || c.accessToken);
  return !(hasToken && isRemoteCleartextUrl(baseUrl));
}

/**
 * The check resolveSearchBaseUrl applies. It throws outside any failover, so a URL it refuses
 * must never become the pick: one bad stored value would fail every auto-selected search.
 */
function isAcceptedBaseUrl(raw: string): boolean {
  try {
    parseAndValidateNonMetadataUrl(raw);
    return true;
  } catch {
    return false;
  }
}

/** http:// to anything but loopback (localhost, 127.0.0.0/8, ::1). Unparsable → treated as remote. */
function isRemoteCleartextUrl(raw: string): boolean {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return true;
  }
  if (url.protocol !== "http:") return false;
  const host = url.hostname.replace(/^\[|\]$/g, "").toLowerCase();
  return !(host === "localhost" || host === "::1" || /^127(?:\.\d{1,3}){3}$/.test(host));
}

/** Normalize operator preferences without changing provider eligibility. */
export function normalizedSearchProviderOrder(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [
    ...new Set(
      value
        .filter((entry): entry is string => typeof entry === "string")
        .map((entry) => resolveSearchProviderId(entry))
        .filter((id) => Object.hasOwn(SEARCH_PROVIDERS, id))
    ),
  ];
}

/** Rank preferred providers first; remaining eligible providers stay in cost order. */
export function autoSearchCandidates(
  searchType: string,
  preferredOrder: readonly string[] = []
): SearchProviderConfig[] {
  const ranks = new Map(preferredOrder.map((id, rank) => [id, rank]));
  return Object.values(SEARCH_PROVIDERS)
    .filter(
      (provider) =>
        !provider.explicitOnly &&
        (!provider.fallbackOnly ||
          provider.primaryWhenConfigured === true ||
          ranks.has(provider.id)) &&
        supportsSearchType(provider, searchType)
    )
    .sort(
      (a, b) =>
        (ranks.get(a.id) ?? ranks.size) - (ranks.get(b.id) ?? ranks.size) ||
        a.costPerQuery - b.costPerQuery
    );
}

/**
 * A listed provider with no address to configure (Keenable, DuckDuckGo) leaves
 * {@link isOperatorConfiguredPrimary} nothing to check, so the operator's order admits it.
 */
function isListedWithoutAddress(
  provider: SearchProviderConfig,
  preferredOrder: readonly string[]
): boolean {
  return !provider.primaryWhenConfigured && preferredOrder.includes(provider.id);
}

/** Credentials must still be admitted by the caller's policy before ordering. */
export function admitsAutoCandidate(
  provider: SearchProviderConfig,
  credentials: unknown,
  preferredOrder: readonly string[] = []
): boolean {
  if (!credentials) return false;
  return (
    !provider.fallbackOnly ||
    isOperatorConfiguredPrimary(provider, credentials) ||
    isListedWithoutAddress(provider, preferredOrder)
  );
}

export function getSearchProvider(providerId: string): SearchProviderConfig | null {
  return SEARCH_PROVIDERS[providerId] || null;
}

/** Resolve a /v1/search provider id, including Foundation aliases. */
export function resolveSearchProvider(providerId: string): SearchProviderConfig | null {
  return SEARCH_PROVIDERS[resolveSearchProviderId(providerId)] || null;
}

export function supportsSearchType(
  providerOrId: SearchProviderConfig | string | null | undefined,
  searchType: string
): boolean {
  const provider =
    typeof providerOrId === "string" ? resolveSearchProvider(providerOrId) : providerOrId || null;
  if (!provider) return false;
  return provider.searchTypes.includes(searchType);
}

/**
 * Get all search providers as a flat list
 */
export function getAllSearchProviders(blockedProviders: string[] = []): Array<{
  id: string;
  name: string;
  searchTypes: string[];
}> {
  return Object.values(SEARCH_PROVIDERS)
    .filter((p) => !p.disabled && !isProviderBlockedByIdOrAlias(p.id, blockedProviders))
    .map((p) => ({
      id: p.id,
      name: p.name,
      searchTypes: p.searchTypes,
    }));
}

/**
 * Select the cheapest available provider.
 * If an explicit provider is given, validate and return it.
 * Otherwise, return the cheapest by costPerQuery.
 */
export function selectProvider(
  explicitProvider?: string,
  searchType?: string
): SearchProviderConfig | null {
  if (explicitProvider) {
    const provider = resolveSearchProvider(explicitProvider);
    if (!provider) return null;
    if (searchType && !supportsSearchType(provider, searchType)) return null;
    return provider;
  }

  // Auto-selection excludes fallbackOnly providers so a free cost-0 provider never
  // overrides a configured paid one — they are reached only via explicit id or the
  // route handler's last-resort step. Missing searchType follows the API default
  // (`web`) so X-only providers are never cheapest-wins for generic queries.
  const effectiveType = searchType || "web";
  const providers = Object.values(SEARCH_PROVIDERS).filter(
    (provider) =>
      !provider.explicitOnly &&
      !provider.fallbackOnly &&
      supportsSearchType(provider, effectiveType)
  );
  if (providers.length === 0) return null;

  return providers.reduce((cheapest, p) => (p.costPerQuery < cheapest.costPerQuery ? p : cheapest));
}
