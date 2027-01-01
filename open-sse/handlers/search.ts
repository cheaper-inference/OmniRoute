import { randomUUID } from "crypto";
/**
 * Search Handler
 *
 * Handles POST /v1/search requests.
 * Routes to search providers with automatic failover:
 *   serper-search, brave-search, perplexity-search, exa-search, tavily-search,
 *   firecrawl, google-pse-search, linkup-search, searchapi-search,
 *   youcom-search, searxng-search, ollama-search, zai-search, jina-search,
 *   duckduckgo-free, x-search (Grok / SuperGrok X Search — explicit or search_type "x")
 *   and xquik-search (direct X API search — explicit or credentialed fallback)
 *   and anysearch-search (free public web search — fallback-only)
 *   and parallel-search (Parallel Search API — web only)
 *   and keenable-search (Keenable: keyless by default, optional key; fallback-only)
 *   and upapi-search (upAPI web search, API key)
 *   and automatio-search (Automatio web search, API key)
 *
 * Request format:
 * {
 *   "query": "search query",
 *   "provider": "serper-search" | "brave-search" | ... // optional, auto-selects cheapest
 *   "max_results": 5,
 *   "search_type": "web" | "news" | "x"
 * }
 */

export { resolveSearchBaseUrl, SearchBaseUrlOverrideError } from "./search/baseUrl.ts";
import { resolveSearchBaseUrl, searchBaseUrlGuard, type SearchUrlGuard } from "./search/baseUrl.ts";
import { recordSearchUsageCost, type SearchUsage } from "./search/reportedCost.ts";
import {
  getSearchProvider,
  supportsSearchType,
  isUnconfiguredLoopbackSearchProvider,
  type SearchProviderConfig,
} from "../config/searchRegistry.ts";
import { NIMBLE_CLIENT_SOURCE, NIMBLE_CLIENT_SOURCE_HEADER } from "../config/nimble.ts";
import { buildPerplexityRequest, parsePerplexitySearchOptions } from "./search/perplexitySearch.ts";
import * as fcSearch from "./search/firecrawlSearch.ts";
import { type FirecrawlSearchEnvelope } from "./search/firecrawlSearch.ts";
import { buildJinaSearchRequest, extractJinaSearchItems } from "./search/jinaSearch.ts";
import * as xSearch from "./search/xSearch.ts";
import * as xquikSearch from "./search/xquikSearch.ts";
import * as anysearchSearch from "./search/anysearchSearch.ts";
import * as kimiSearch from "./search/kimiSearch.ts";
import * as parallelSearch from "./search/parallelSearch.ts";
import * as deepseekSearch from "./search/deepseekSearch.ts";
import * as keenableSearch from "./search/keenableSearch.ts";
import * as tinyfishSearch from "./search/tinyfishSearch.ts";
import * as contextdev from "./search/contextdevSearch.ts";
import * as desearchSearch from "./search/desearchSearch.ts";
import * as serpsearchSearch from "./search/serpsearchSearch.ts";
import * as outcrawlSearch from "./search/outcrawlSearch.ts";
import * as wikipediaSearch from "./search/wikipediaSearch.ts";
import * as serpbaseSearch from "./search/serpbaseSearch.ts";
import * as fastcrwSearch from "./search/fastcrwSearch.ts";
import * as apiserpentSearch from "./search/apiserpentSearch.ts";
import * as dataforseoSearch from "./search/dataforseoSearch.ts";
import * as mojeekSearch from "./search/mojeekSearch.ts";
import { DESEARCH_SEARCH_PROVIDER_ID } from "../config/desearch.ts";
import * as olostepSearch from "./search/olostepSearch.ts";
import { OLOSTEP_SEARCH_PROVIDER_ID } from "../config/olostep.ts";
import * as epochalSearch from "./search/epochalSearch.ts";
import { EPOCHAL_SEARCH_PROVIDER_ID } from "../config/epochal.ts";
import * as upapiSearch from "./search/upapiSearch.ts";
import { UPAPI_SEARCH_PROVIDER_ID } from "../config/upapi.ts";
import * as automatioSearch from "./search/automatioSearch.ts";
import { AUTOMATIO_SEARCH_PROVIDER_ID } from "../config/automatio.ts";
import { AIMLAPI_SEARCH_PROVIDER_ID } from "../config/aimlapiToolbox.ts";
import {
  buildAimlapiSearchRequest,
  normalizeAimlapiSearchResponse,
} from "./search/aimlapiSearch.ts";
import { executeCodexSearch } from "./search/codexSearch.ts";
import { freeWebSearch } from "../services/freeWebSearch.ts";
import { saveCallLog } from "@/lib/usageDb";
import { safeOutboundFetch } from "@/shared/network/safeOutboundFetch";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { z } from "zod";
import { sanitizeErrorMessage } from "../utils/error.ts";
import { isValidContext7LibraryId } from "../executors/context7-fetch.ts";
import {
  resolveSearchProxy,
  executeProviderFetch,
  type NormalizedSearchResponse,
} from "./search/searchProxy.ts";
import { formatSearchProviderFailure } from "./search/providerFailure.ts";
import {
  compactProviderRaw,
  resolveExaPassthrough,
  resolveTavilyPassthrough,
  tavilyTopic,
} from "./search/providerOptionsPassthrough.ts";

export interface SearchResult {
  title: string;
  url: string;
  display_url?: string;
  snippet: string;
  position: number;
  score: number | null;
  published_at: string | null;
  favicon_url: string | null;
  content: { format: string; text: string; length: number } | null;
  metadata: {
    author: string | null;
    language: string | null;
    source_type: string | null;
    image_url: string | null;
  } | null;
  citation: {
    provider: string;
    retrieved_at: string;
    rank: number;
  };
  provider_raw: Record<string, unknown> | null;
}

export interface SearchResponse {
  provider: string;
  query: string;
  results: SearchResult[];
  answer: { source: string; text: string | null; model: string | null } | null;
  usage: SearchUsage;
  metrics: {
    response_time_ms: number;
    upstream_latency_ms: number;
    gateway_latency_ms?: number;
    total_results_available: number | null;
  };
  errors: Array<{ provider: string; code: string; message: string }>;
}

interface SearchHandlerResult {
  success: boolean;
  status?: number;
  error?: string;
  data?: SearchResponse;
}

interface SearchHandlerOptions {
  query: string;
  provider: string;
  maxResults: number;
  searchType: string;
  country?: string;
  language?: string;
  timeRange?: string;
  offset?: number;
  domainFilter?: string[];
  contentOptions?: {
    snippet?: boolean;
    full_page?: boolean;
    format?: string;
    max_characters?: number;
  };
  strictFilters?: boolean;
  providerOptions?: Record<string, unknown>;
  credentials: Record<string, any>;
  alternateProvider?: string;
  alternateCredentials?: Record<string, any> | null;
  preferredAlternates?: Array<{ provider: string; credentials: Record<string, unknown> }>;
  log?: any;
  /** Connection ID (proxy resolution + call-log attribution) and API key ID (per-key proxy). */
  connectionId?: string;
  apiKeyId?: string;
  /**
   * Whole-request budget in ms. Replaces the 15s constant when set, and is
   * also the ceiling for a provider's own timeout. Unset keeps both as they
   * are, so a deployment that never touches it behaves exactly as before.
   */
  timeoutMs?: number;
  /** Per-provider timeout overrides in ms, keyed by provider id. */
  providerTimeoutsMs?: Record<string, number>;
}

// ── Constants ────────────────────────────────────────────────────────────

const DEFAULT_GLOBAL_TIMEOUT_MS = 15_000;
const MIN_SEARCH_TIMEOUT_MS = 1_000;
const MAX_SEARCH_TIMEOUT_MS = 120_000;

function clampSearchTimeoutMs(
  override: number | undefined,
  fallback: number,
  floor: number
): number {
  if (typeof override !== "number" || !Number.isFinite(override)) return fallback;
  return Math.min(MAX_SEARCH_TIMEOUT_MS, Math.max(floor, Math.floor(override)));
}

function resolveGlobalTimeoutMs(
  override?: number,
  provider?: string,
  alternate?: string,
  preferred: readonly string[] = []
): number {
  // An explicit operator budget still wins, including values below Codex's 60s.
  const extendedProvider = [provider, alternate, ...preferred].find(
    (id) => id === "codex-search" || id === AIMLAPI_SEARCH_PROVIDER_ID
  );
  const fallback =
    getSearchProvider(extendedProvider ?? "")?.timeoutMs ?? DEFAULT_GLOBAL_TIMEOUT_MS;
  return clampSearchTimeoutMs(override, fallback, MIN_SEARCH_TIMEOUT_MS);
}

// Non-retriable HTTP status codes — fail immediately, don't try alternate
const NON_RETRIABLE = new Set([400, 401, 403, 404]);

/**
 * Only auto-select passes an alternate, so this never applies to a provider requested by name.
 * A self-hosted engine's 4xx describes that instance (its JSON output left off, a wrong path),
 * not the request, so the keyed failover still has a chance of answering it.
 */
function isFailoverStatus(primary: SearchProviderConfig, status: number | undefined): boolean {
  return primary.primaryWhenConfigured === true || !NON_RETRIABLE.has(status || 0);
}

// ── Input Sanitization ──────────────────────────────────────────────────

// Control characters that should never appear in search queries
const CONTROL_CHAR_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/;

function sanitizeQuery(query: string): { clean: string; error?: string } {
  if (CONTROL_CHAR_RE.test(query)) {
    return { clean: "", error: "Query contains invalid control characters" };
  }
  const clean = query.normalize("NFKC").trim().replace(/\s+/g, " ");
  if (clean.length === 0) {
    return { clean: "", error: "Query is empty after normalization" };
  }
  return { clean };
}

// ── Response Normalizers ────────────────────────────────────────────────

function makeResult(
  providerId: string,
  item: {
    title?: string;
    url?: string;
    snippet?: string;
    score?: number;
    published_at?: string;
    favicon_url?: string;
    author?: string;
    source_type?: string;
    image_url?: string;
    full_text?: string;
    text_format?: string;
    provider_raw?: Record<string, unknown> | null;
  },
  idx: number,
  now: string
): SearchResult {
  const url = item.url || "";
  return {
    title: item.title || "",
    url,
    display_url: url ? url.replace(/^https?:\/\/(www\.)?/, "").split("?")[0] : undefined,
    snippet: item.snippet || "",
    position: idx + 1,
    score: typeof item.score === "number" ? Math.min(1, Math.max(0, item.score)) : null,
    published_at: item.published_at || null,
    favicon_url: item.favicon_url || null,
    content: item.full_text
      ? { format: item.text_format || "text", text: item.full_text, length: item.full_text.length }
      : null,
    metadata: {
      author: item.author || null,
      language: null,
      source_type: item.source_type || null,
      image_url: item.image_url || null,
    },
    citation: { provider: providerId, retrieved_at: now, rank: idx + 1 },
    provider_raw: item.provider_raw ?? null,
  };
}

function normalizeSerperResponse(
  data: any,
  _query: string,
  searchType: string
): { results: SearchResult[]; totalResults: number | null } {
  const now = new Date().toISOString();
  const items = searchType === "news" ? data.news : data.organic;
  if (!Array.isArray(items)) return { results: [], totalResults: null };

  const results = items.map((item: any, idx: number) =>
    makeResult(
      "serper-search",
      {
        title: item.title,
        url: item.link,
        snippet: item.snippet || item.description,
        published_at: item.date,
      },
      idx,
      now
    )
  );

  return {
    results,
    totalResults:
      typeof data.searchParameters?.totalResults === "number"
        ? data.searchParameters.totalResults
        : null,
  };
}

// Context7 library-docs search results: { results: [{ id: "/owner/repo", title,
// description, lastUpdateDate, stars, trustScore, ... }] }. The API has no URL
// field — the library page URL is derived from the id. The relevance score is an
// unbounded float (observed ~276), not a 0..1 score, so it is not mapped onto the
// normalized 0..1 score field.
interface Context7SearchItem {
  id?: string;
  title?: string;
  description?: string;
  lastUpdateDate?: string;
}

function normalizeContext7Response(
  data: unknown,
  _query: string,
  _searchType: string
): { results: SearchResult[]; totalResults: number | null } {
  const now = new Date().toISOString();
  const items = (data as { results?: Context7SearchItem[] } | null)?.results;
  if (!Array.isArray(items)) return { results: [], totalResults: null };
  // Only canonical library ids are usable: they are interpolated into a
  // context7.com URL, so anything else (missing, "//evil.com", ".." traversal,
  // query junk) is dropped instead of producing a misleading or off-site link.
  // Shared guard with the fetch executor (isValidContext7LibraryId) — no drift.
  const usable = items.filter((item): item is Context7SearchItem & { id: string } =>
    isValidContext7LibraryId(item?.id ?? "")
  );
  const results = usable.map((item, idx: number) =>
    makeResult(
      "context7",
      {
        title: item?.title,
        url: `https://context7.com${item.id}`,
        snippet: item?.description,
        published_at: item?.lastUpdateDate,
      },
      idx,
      now
    )
  );
  return { results, totalResults: null };
}

function normalizeBraveResponse(
  data: any,
  _query: string,
  searchType: string
): { results: SearchResult[]; totalResults: number | null } {
  const now = new Date().toISOString();
  // Brave news endpoint returns { results: [...] } directly,
  // while web endpoint returns { web: { results: [...] } }
  const container = searchType === "news" ? data.news || data : data.web;
  const items = container?.results;
  if (!Array.isArray(items)) return { results: [], totalResults: null };

  const results = items.map((item: any, idx: number) =>
    makeResult(
      "brave-search",
      {
        title: item.title,
        url: item.url,
        snippet: item.description,
        published_at: item.page_age || item.age,
        favicon_url: item.meta_url?.favicon || item.favicon,
      },
      idx,
      now
    )
  );

  return { results, totalResults: container?.totalCount ?? null };
}

// ── Helpers ─────────────────────────────────────────────────────────────

function parseDomainFilter(domainFilter?: string[]): {
  includes: string[];
  excludes: string[];
} {
  if (!domainFilter?.length) return { includes: [], excludes: [] };
  const includes = domainFilter.filter((d) => !d.startsWith("-"));
  const excludes = domainFilter.filter((d) => d.startsWith("-")).map((d) => d.slice(1));
  return { includes, excludes };
}

function getProviderSettingString(
  params: Pick<SearchRequestParams, "providerOptions" | "providerSpecificData">,
  key: string
): string | undefined {
  const fromOptions = params.providerOptions?.[key];
  if (typeof fromOptions === "string" && fromOptions.trim().length > 0) {
    return fromOptions.trim();
  }

  const fromProviderData = params.providerSpecificData?.[key];
  if (typeof fromProviderData === "string" && fromProviderData.trim().length > 0) {
    return fromProviderData.trim();
  }

  return undefined;
}

function toSearchPageNumber(offset: number | undefined, maxResults: number): number | undefined {
  if (typeof offset !== "number" || offset <= 0 || maxResults <= 0) return undefined;
  return Math.floor(offset / maxResults) + 1;
}

// ── Provider Request Builders ───────────────────────────────────────────

interface SearchRequestParams {
  query: string;
  searchType: string;
  maxResults: number;
  token?: string;
  country?: string;
  language?: string;
  timeRange?: string;
  offset?: number;
  domainFilter?: string[];
  contentOptions?: {
    snippet?: boolean;
    full_page?: boolean;
    format?: string;
    max_characters?: number;
  };
  providerOptions?: Record<string, unknown>;
  providerSpecificData?: Record<string, unknown>;
}

function buildSerperRequest(
  config: SearchProviderConfig,
  params: SearchRequestParams
): { url: string; init: RequestInit } {
  const endpoint = params.searchType === "news" ? "/news" : "/search";
  const body: Record<string, unknown> = { q: params.query, num: params.maxResults };
  if (params.country) body.gl = params.country.toLowerCase();
  if (params.language) body.hl = params.language;
  return {
    url: `${config.baseUrl}${endpoint}`,
    init: {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(params.token ? { "X-API-Key": params.token } : {}),
      },
      body: JSON.stringify(body),
    },
  };
}

// Context7 library-docs search: GET {baseUrl}/search?query=<q>. Key optional —
// anonymous tier works without one; a configured ctx7sk-* key rides as Bearer.
function buildContext7Request(
  config: SearchProviderConfig,
  params: SearchRequestParams
): { url: string; init: RequestInit } {
  const qp = new URLSearchParams({ query: params.query });
  return {
    url: `${config.baseUrl}/search?${qp}`,
    init: {
      method: "GET",
      headers: {
        Accept: "application/json",
        ...(params.token ? { Authorization: `Bearer ${params.token}` } : {}),
      },
    },
  };
}

function buildBraveRequest(
  config: SearchProviderConfig,
  params: SearchRequestParams
): { url: string; init: RequestInit } {
  const endpoint = params.searchType === "news" ? "/news/search" : "/web/search";
  const qp = new URLSearchParams({ q: params.query, count: String(params.maxResults) });
  if (params.country) qp.set("country", params.country);
  if (params.language) qp.set("search_lang", params.language);
  return {
    url: `${config.baseUrl}${endpoint}?${qp}`,
    init: {
      method: "GET",
      headers: {
        Accept: "application/json",
        ...(params.token ? { "X-Subscription-Token": params.token } : {}),
      },
    },
  };
}

function buildExaRequest(
  config: SearchProviderConfig,
  params: SearchRequestParams
): { url: string; init: RequestInit } {
  const { includes, excludes } = parseDomainFilter(params.domainFilter);
  // provider_options.exa: allow-listed + Zod-validated (see providerOptionsPassthrough.ts).
  const exa = resolveExaPassthrough(params.providerOptions, params.timeRange);
  const body: Record<string, unknown> = {
    type: "auto",
    ...exa.fields,
    query: params.query,
    numResults: params.maxResults,
    contents: {
      text: true,
      highlights: true,
      ...exa.contents,
    },
  };
  if (includes.length) body.includeDomains = includes;
  if (excludes.length) body.excludeDomains = excludes;
  if (params.searchType === "news") body.category = "news";
  return {
    url: config.baseUrl,
    init: {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(params.token ? { "x-api-key": params.token } : {}),
      },
      body: JSON.stringify(body),
    },
  };
}

function buildTavilyRequest(
  config: SearchProviderConfig,
  params: SearchRequestParams
): { url: string; init: RequestInit } {
  const { includes, excludes } = parseDomainFilter(params.domainFilter);
  const body: Record<string, unknown> = {
    // provider_options.tavily: allow-listed + Zod-validated; generic fields below win.
    ...resolveTavilyPassthrough(params.providerOptions, params.timeRange),
    query: params.query,
    max_results: params.maxResults,
    topic: tavilyTopic(params.searchType),
  };
  if (includes.length) body.include_domains = includes;
  if (excludes.length) body.exclude_domains = excludes;
  if (params.country) body.country = params.country;
  return {
    url: config.baseUrl,
    init: {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${params.token}` },
      body: JSON.stringify(body),
    },
  };
}

function buildNimbleRequest(
  config: SearchProviderConfig,
  params: SearchRequestParams
): { url: string; init: RequestInit } {
  if (!params.token) throw new Error("Nimble Search requires an API key");
  const { includes, excludes } = parseDomainFilter(params.domainFilter);
  const body: Record<string, unknown> = {
    query: params.query,
    max_results: Math.min(params.maxResults, config.maxMaxResults),
    search_depth: "lite",
    output_format: "plain_text",
    focus: params.searchType === "news" ? "news" : "general",
  };
  if (params.country) body.country = params.country.toUpperCase();
  if (params.language) body.locale = params.language;
  if (params.timeRange && params.timeRange !== "any") body.time_range = params.timeRange;
  if (includes.length) body.include_domains = includes.slice(0, 50);
  if (excludes.length) body.exclude_domains = excludes.slice(0, 50);
  return {
    url: resolveSearchBaseUrl(config, params),
    init: {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${params.token}`,
        [NIMBLE_CLIENT_SOURCE_HEADER]: NIMBLE_CLIENT_SOURCE,
      },
      body: JSON.stringify(body),
    },
  };
}

function buildGooglePseRequest(
  config: SearchProviderConfig,
  params: SearchRequestParams
): { url: string; init: RequestInit } {
  const apiKey = params.token;
  const cx = getProviderSettingString(params, "cx");
  if (!apiKey || !cx) {
    throw new Error("Google Programmable Search requires both apiKey and cx");
  }

  const qp = new URLSearchParams({
    key: apiKey,
    cx,
    q: params.query,
    num: String(Math.min(params.maxResults, 10)),
  });

  if (params.country) qp.set("gl", params.country.toLowerCase());
  if (params.language) qp.set("hl", params.language);
  if (params.timeRange && params.timeRange !== "any") {
    const dateRestrictMap: Record<string, string> = {
      day: "d1",
      week: "w1",
      month: "m1",
      year: "y1",
    };
    const dateRestrict = dateRestrictMap[params.timeRange];
    if (dateRestrict) qp.set("dateRestrict", dateRestrict);
  }
  if (typeof params.offset === "number" && params.offset > 0) {
    qp.set("start", String(Math.min(params.offset + 1, 91)));
  }

  return {
    url: `${resolveSearchBaseUrl(config, params)}?${qp}`,
    init: {
      method: "GET",
      headers: { Accept: "application/json" },
    },
  };
}

function buildLinkupRequest(
  config: SearchProviderConfig,
  params: SearchRequestParams
): { url: string; init: RequestInit } {
  const apiKey = params.token;
  if (!apiKey) {
    throw new Error("Linkup Search requires an API key");
  }

  const { includes, excludes } = parseDomainFilter(params.domainFilter);
  const requestedDepth = getProviderSettingString(params, "depth");
  const depth =
    requestedDepth && ["fast", "standard", "deep"].includes(requestedDepth)
      ? requestedDepth
      : "standard";

  const body: Record<string, unknown> = {
    q: params.query,
    depth,
    outputType: "searchResults",
    maxResults: params.maxResults,
  };

  if (includes.length) body.includeDomains = includes;
  if (excludes.length) body.excludeDomains = excludes;
  if (params.timeRange && params.timeRange !== "any") {
    const today = new Date();
    const toDate = today.toISOString().slice(0, 10);
    const from = new Date(today);
    if (params.timeRange === "day") from.setUTCDate(from.getUTCDate() - 1);
    if (params.timeRange === "week") from.setUTCDate(from.getUTCDate() - 7);
    if (params.timeRange === "month") from.setUTCMonth(from.getUTCMonth() - 1);
    if (params.timeRange === "year") from.setUTCFullYear(from.getUTCFullYear() - 1);
    body.fromDate = from.toISOString().slice(0, 10);
    body.toDate = toDate;
  }

  return {
    url: resolveSearchBaseUrl(config, params),
    init: {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
    },
  };
}

function buildSearchApiRequest(
  config: SearchProviderConfig,
  params: SearchRequestParams
): { url: string; init: RequestInit } {
  const apiKey = params.token;
  if (!apiKey) {
    throw new Error("SearchAPI requires an API key");
  }

  const qp = new URLSearchParams({
    engine: params.searchType === "news" ? "google_news" : "google",
    q: params.query,
    api_key: apiKey,
  });

  if (params.country) qp.set("gl", params.country.toLowerCase());
  if (params.language) qp.set("hl", params.language);

  const page = toSearchPageNumber(params.offset, params.maxResults);
  if (page) qp.set("page", String(page));

  return {
    url: `${resolveSearchBaseUrl(config, params)}?${qp}`,
    init: {
      method: "GET",
      headers: { Accept: "application/json" },
    },
  };
}

function buildYouComRequest(
  config: SearchProviderConfig,
  params: SearchRequestParams
): { url: string; init: RequestInit } {
  const apiKey = params.token;
  if (!apiKey) {
    throw new Error("You.com Search requires an API key");
  }

  const { includes, excludes } = parseDomainFilter(params.domainFilter);
  const qp = new URLSearchParams({
    query: params.query,
    count: String(Math.min(params.maxResults, 100)),
  });

  if (params.timeRange && params.timeRange !== "any") {
    qp.set("freshness", params.timeRange);
  }
  if (typeof params.offset === "number" && params.offset > 0 && params.maxResults > 0) {
    qp.set("offset", String(Math.min(Math.floor(params.offset / params.maxResults), 9)));
  }
  if (params.country) qp.set("country", params.country);
  if (params.language) qp.set("language", params.language);
  if (includes.length) qp.set("include_domains", includes.join(","));
  if (excludes.length) qp.set("exclude_domains", excludes.join(","));

  if (params.contentOptions?.full_page) {
    qp.set("livecrawl", params.searchType === "news" ? "news" : "web");
    qp.append(
      "livecrawl_formats",
      params.contentOptions.format === "markdown" ? "markdown" : "html"
    );
  }

  return {
    url: `${resolveSearchBaseUrl(config, params)}?${qp}`,
    init: {
      method: "GET",
      headers: {
        Accept: "application/json",
        "X-API-Key": apiKey,
      },
    },
  };
}

function buildSearxngRequest(
  config: SearchProviderConfig,
  params: SearchRequestParams
): { url: string; init: RequestInit } {
  const baseUrl = resolveSearchBaseUrl(config, params);
  const url = baseUrl.endsWith("/search") ? baseUrl : `${baseUrl}/search`;
  const qp = new URLSearchParams({
    q: params.query,
    format: "json",
    categories: params.searchType === "news" ? "news" : "general",
  });

  if (params.language) qp.set("language", params.language);
  if (params.timeRange && params.timeRange !== "any") qp.set("time_range", params.timeRange);

  const page = toSearchPageNumber(params.offset, params.maxResults);
  if (page) qp.set("pageno", String(page));

  const headers: Record<string, string> = { Accept: "application/json" };
  // The operator token never goes to a caller-chosen base URL.
  if (params.token && searchBaseUrlGuard(config, params) !== "public-only") {
    headers["Authorization"] = `Bearer ${params.token}`;
  }

  return {
    url: `${url}?${qp}`,
    init: {
      method: "GET",
      headers,
    },
  };
}

function buildOllamaRequest(
  config: SearchProviderConfig,
  params: SearchRequestParams
): { url: string; init: RequestInit } {
  return {
    url: resolveSearchBaseUrl(config, params),
    init: {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(params.token ? { Authorization: `Bearer ${params.token}` } : {}),
      },
      body: JSON.stringify({
        query: params.query,
        max_results: params.maxResults,
      }),
    },
  };
}

type SearchRequestBuilder = (
  config: SearchProviderConfig,
  params: SearchRequestParams
) => { url: string; init: RequestInit };

const requestBuilders: Record<string, SearchRequestBuilder> = {
  "serper-search": buildSerperRequest,
  "brave-search": buildBraveRequest,
  context7: buildContext7Request,
  "perplexity-search": buildPerplexityRequest,
  "exa-search": buildExaRequest,
  "tavily-search": buildTavilyRequest,
  "kimi-search": kimiSearch.buildKimiSearchRequest,
  "nimble-search": buildNimbleRequest,
  firecrawl: fcSearch.buildFirecrawlSearchRequest,
  "google-pse-search": buildGooglePseRequest,
  "linkup-search": buildLinkupRequest,
  "searchapi-search": buildSearchApiRequest,
  "youcom-search": buildYouComRequest,
  "searxng-search": buildSearxngRequest,
  "ollama-search": buildOllamaRequest,
  "jina-search": buildJinaSearchRequest,
  "x-search": xSearch.buildXSearchRequest,
  "xquik-search": xquikSearch.buildXquikSearchRequest,
  "anysearch-search": anysearchSearch.buildAnysearchSearchRequest,
  "parallel-search": parallelSearch.buildParallelSearchRequest,
  "deepseek-search": deepseekSearch.buildDeepSeekSearchRequest,
  "keenable-search": keenableSearch.buildKeenableSearchRequest,
  tinyfish: tinyfishSearch.buildTinyFishSearchRequest,
  "contextdev-search": contextdev.buildContextdevSearchRequest,
  [DESEARCH_SEARCH_PROVIDER_ID]: desearchSearch.buildDesearchSearchRequest,
  [OLOSTEP_SEARCH_PROVIDER_ID]: olostepSearch.buildOlostepSearchRequest,
  [UPAPI_SEARCH_PROVIDER_ID]: upapiSearch.buildUpapiSearchRequest,
  [AUTOMATIO_SEARCH_PROVIDER_ID]: automatioSearch.buildAutomatioSearchRequest,
  [AIMLAPI_SEARCH_PROVIDER_ID]: buildAimlapiSearchRequest,
  "serpsearch-search": serpsearchSearch.buildSerpsearchSearchRequest,
  outcrawl: outcrawlSearch.buildOutcrawlSearchRequest,
  "wikipedia-search": wikipediaSearch.buildWikipediaSearchRequest,
  "serpbase-search": serpbaseSearch.buildSerpbaseSearchRequest,
  fastcrw: fastcrwSearch.buildFastcrwSearchRequest,
  "apiserpent-search": apiserpentSearch.buildApiserpentSearchRequest,
  "dataforseo-search": dataforseoSearch.buildDataforseoSearchRequest,
  "mojeek-search": mojeekSearch.buildMojeekSearchRequest,
  [EPOCHAL_SEARCH_PROVIDER_ID]: epochalSearch.buildEpochalSearchRequest,
};

function buildRequest(
  config: SearchProviderConfig,
  params: SearchRequestParams
): { url: string; init: RequestInit } {
  const builder = requestBuilders[config.id];
  if (builder) return builder(config, params);

  // Fallback for future providers: POST with bearer auth
  return {
    url: resolveSearchBaseUrl(config, params),
    init: {
      method: config.method,
      headers: {
        "Content-Type": "application/json",
        ...(params.token ? { Authorization: `Bearer ${params.token}` } : {}),
      },
      body: JSON.stringify({
        query: params.query,
        max_results: params.maxResults,
        search_type: params.searchType,
      }),
    },
  };
}

function normalizePerplexityResponse(
  data: any,
  _query: string,
  _searchType: string
): { results: SearchResult[]; totalResults: number | null } {
  const now = new Date().toISOString();
  const items = data.results;
  if (!Array.isArray(items)) return { results: [], totalResults: null };

  const results = items.map((item: any, idx: number) =>
    makeResult(
      "perplexity-search",
      {
        title: item.title,
        url: item.url,
        snippet: item.snippet,
        published_at: item.date || item.last_updated,
      },
      idx,
      now
    )
  );
  return { results, totalResults: results.length };
}

function normalizeExaResponse(
  data: any,
  _query: string,
  _searchType: string
): { results: SearchResult[]; totalResults: number | null } {
  const now = new Date().toISOString();
  const items = data.results;
  if (!Array.isArray(items)) return { results: [], totalResults: null };

  const results = items.map((item: any, idx: number) =>
    makeResult(
      "exa-search",
      {
        title: item.title,
        url: item.url,
        snippet: item.highlights?.[0] || item.text?.slice(0, 300) || "",
        score: item.score,
        published_at: item.publishedDate,
        favicon_url: item.favicon,
        author: item.author,
        image_url: item.image,
        full_text: item.text,
        text_format: "text",
        provider_raw: compactProviderRaw({
          id: item.id,
          // The snippet only shows the first highlight; keep all of them next to their scores.
          highlights: item.highlights,
          highlight_scores: item.highlightScores,
          summary: item.summary,
          subpages: item.subpages,
          entities: item.entities,
          extras: item.extras,
        }),
      },
      idx,
      now
    )
  );
  return { results, totalResults: results.length };
}

function normalizeTavilyResponse(
  data: any,
  _query: string,
  _searchType: string
): { results: SearchResult[]; totalResults: number | null } {
  const now = new Date().toISOString();
  const items = data.results;
  if (!Array.isArray(items)) return { results: [], totalResults: null };

  const results = items.map((item: any, idx: number) =>
    makeResult(
      "tavily-search",
      {
        title: item.title,
        url: item.url,
        snippet: item.content || "",
        score: item.score,
        published_at: item.published_date,
        full_text: item.raw_content,
        text_format: "text",
        provider_raw: compactProviderRaw({ images: item.images, favicon: item.favicon }),
      },
      idx,
      now
    )
  );
  return { results, totalResults: results.length };
}

interface NimbleSearchItem {
  title?: string;
  url?: string;
  description?: string;
  content?: string;
}

interface NimbleSearchEnvelope {
  results?: NimbleSearchItem[];
  total_results?: number;
}

function normalizeNimbleResponse(
  data: unknown,
  _query: string,
  _searchType: string
): { results: SearchResult[]; totalResults: number | null } {
  const now = new Date().toISOString();
  const envelope = (data ?? {}) as NimbleSearchEnvelope;
  if (!Array.isArray(envelope.results)) return { results: [], totalResults: null };
  const results = envelope.results.map((item, idx) =>
    makeResult(
      "nimble-search",
      {
        title: item.title,
        url: item.url,
        snippet: item.description || item.content?.slice(0, 300) || "",
        full_text: item.content || undefined,
        text_format: "text",
      },
      idx,
      now
    )
  );
  return {
    results,
    totalResults:
      typeof envelope.total_results === "number" ? envelope.total_results : results.length,
  };
}

function normalizeGooglePseResponse(
  data: any,
  _query: string,
  _searchType: string
): { results: SearchResult[]; totalResults: number | null } {
  const now = new Date().toISOString();
  const items = Array.isArray(data.items) ? data.items : [];
  const results = items.map((item: any, idx: number) =>
    makeResult(
      "google-pse-search",
      {
        title: item.title,
        url: item.link,
        snippet: item.snippet,
        image_url:
          item.pagemap?.cse_image?.[0]?.src ||
          item.pagemap?.cse_thumbnail?.[0]?.src ||
          item.pagemap?.metatags?.[0]?.["og:image"],
      },
      idx,
      now
    )
  );

  const totalResultsRaw =
    data.searchInformation?.totalResults ?? data.queries?.request?.[0]?.totalResults ?? null;
  const totalResults =
    typeof totalResultsRaw === "string" ? Number(totalResultsRaw) : totalResultsRaw;

  return {
    results,
    totalResults: Number.isFinite(totalResults) ? totalResults : null,
  };
}

function normalizeLinkupResponse(
  data: any,
  _query: string,
  _searchType: string
): { results: SearchResult[]; totalResults: number | null } {
  const now = new Date().toISOString();
  const items = Array.isArray(data.results) ? data.results : [];
  const results = items.map((item: any, idx: number) =>
    makeResult(
      "linkup-search",
      {
        title: item.name || item.title,
        url: item.url,
        snippet: item.content || item.snippet || "",
        source_type: item.type || "web",
        image_url: item.image_url || item.imageUrl || null,
        full_text: item.content,
        text_format: "text",
      },
      idx,
      now
    )
  );

  return { results, totalResults: results.length };
}

function normalizeSearchApiResponse(
  data: any,
  _query: string,
  _searchType: string
): { results: SearchResult[]; totalResults: number | null } {
  const now = new Date().toISOString();
  const items = Array.isArray(data.organic_results)
    ? data.organic_results
    : Array.isArray(data.top_stories)
      ? data.top_stories
      : [];

  const results = items.map((item: any, idx: number) =>
    makeResult(
      "searchapi-search",
      {
        title: item.title,
        url: item.link,
        snippet: item.snippet || item.description || "",
        published_at: item.date || item.published_at,
        favicon_url: item.favicon,
        author: item.source || null,
        image_url: item.thumbnail || null,
      },
      idx,
      now
    )
  );

  const totalResults =
    typeof data.search_information?.total_results === "number"
      ? data.search_information.total_results
      : typeof data.search_information?.total_results === "string"
        ? Number(data.search_information.total_results)
        : null;

  return {
    results,
    totalResults: Number.isFinite(totalResults) ? totalResults : results.length,
  };
}

function normalizeYouComResponse(
  data: any,
  _query: string,
  searchType: string
): { results: SearchResult[]; totalResults: number | null } {
  const now = new Date().toISOString();
  const resultsContainer =
    data?.results && typeof data.results === "object" ? data.results : undefined;
  const section =
    searchType === "news" ? resultsContainer?.news || [] : resultsContainer?.web || [];
  const items = Array.isArray(section) ? section : [];

  const results = items.map((item: any, idx: number) => {
    const firstSnippet = Array.isArray(item.snippets)
      ? item.snippets.find((value: unknown) => typeof value === "string")
      : null;
    const livecrawlText =
      typeof item.markdown === "string"
        ? item.markdown
        : typeof item.html === "string"
          ? item.html
          : undefined;
    const livecrawlFormat = typeof item.markdown === "string" ? "markdown" : "html";

    return makeResult(
      "youcom-search",
      {
        title: item.title,
        url: item.url,
        snippet:
          typeof firstSnippet === "string"
            ? firstSnippet
            : typeof item.description === "string"
              ? item.description
              : "",
        published_at: item.page_age,
        favicon_url: item.favicon_url,
        image_url: item.thumbnail_url,
        source_type: searchType,
        full_text: livecrawlText,
        text_format: livecrawlText ? livecrawlFormat : undefined,
      },
      idx,
      now
    );
  });

  return { results, totalResults: results.length };
}

function normalizeSearxngResponse(
  data: any,
  _query: string,
  _searchType: string
): { results: SearchResult[]; totalResults: number | null } {
  const now = new Date().toISOString();
  const items = Array.isArray(data.results) ? data.results : [];

  const results = items.map((item: any, idx: number) =>
    makeResult(
      "searxng-search",
      {
        title: item.title,
        url: item.url,
        snippet: item.content || item.snippet || "",
        published_at: item.publishedDate || item.published_date || null,
        source_type: Array.isArray(item.engines)
          ? item.engines.join(", ")
          : item.engine || item.category || null,
        image_url: item.thumbnail || item.img_src || null,
      },
      idx,
      now
    )
  );

  return { results, totalResults: results.length };
}

function normalizeOllamaResponse(
  data: any,
  _query: string,
  _searchType: string
): { results: SearchResult[]; totalResults: number | null } {
  const now = new Date().toISOString();
  const items = Array.isArray(data?.results) ? data.results : [];

  const results = items.map((item: any, idx: number) =>
    makeResult(
      "ollama-search",
      {
        title: item?.title,
        url: item?.url,
        snippet: item?.content || "",
        full_text: item?.content,
        text_format: "text",
      },
      idx,
      now
    )
  );

  return { results, totalResults: results.length };
}

// ── Z.AI Coding Plan Search MCP Execution ───────────────────────────

// Schema for the Z.AI MCP web_search_prime tool result. Z.AI double-encodes
// the results array as a JSON string inside the MCP text content, so we
// safely unwrap it with a typed schema instead of `JSON.parse(parsed)`.
const ZaiSearchItemSchema = z
  .object({
    title: z.string().optional(),
    link: z.string().optional(),
    content: z.string().optional(),
    publish_date: z.string().optional(),
    icon: z.string().optional(),
    media: z.string().optional(),
  })
  .passthrough();

type ZaiSearchItem = z.infer<typeof ZaiSearchItemSchema>;

const ZaiSearchResultsSchema = z.array(ZaiSearchItemSchema);

/**
 * Unwrap the double-encoded JSON from a Z.AI MCP web_search_prime response.
 *
 * Quirk: the MCP server returns a text content block whose body is a JSON
 * string. That JSON string, once parsed, is itself another JSON string
 * containing the actual results array. We try a single parse first
 * (in case the upstream behavior ever changes), then a nested parse.
 * Both paths are validated through `ZaiSearchResultsSchema` so any shape
 * regression upstream lands in our error path instead of corrupting results.
 */
function unwrapZaiContent(rawText: string): ZaiSearchItem[] | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return null;
  }

  // Direct array path (defensive, in case Z.AI stops double-encoding).
  const direct = ZaiSearchResultsSchema.safeParse(parsed);
  if (direct.success) return direct.data;

  // Documented Z.AI behavior: parsed is a JSON string of the results array.
  if (typeof parsed !== "string") return null;
  let inner: unknown;
  try {
    inner = JSON.parse(parsed);
  } catch {
    return null;
  }
  const validated = ZaiSearchResultsSchema.safeParse(inner);
  return validated.success ? validated.data : null;
}

async function zaiSearchExecute(params: {
  config: SearchProviderConfig;
  query: string;
  token: string;
  params: SearchRequestParams;
  signal?: AbortSignal;
}): Promise<{ results: SearchResult[]; totalResults: number | null }> {
  const baseUrl = resolveSearchBaseUrl(params.config, params.params);
  const transport = new StreamableHTTPClientTransport(new URL(baseUrl), {
    fetch: safeOutboundFetch,
    requestInit: {
      headers: {
        Authorization: `Bearer ${params.token}`,
      },
    },
  });

  const client = new Client({ name: "omniroute-search", version: "1.0" }, { capabilities: {} });

  const { signal } = params;

  let abortHandler: (() => void) | undefined;
  if (signal) {
    if (signal.aborted) {
      throw new DOMException("The operation was aborted", "AbortError");
    }
    abortHandler = () => {
      client.close().catch(() => {});
    };
    signal.addEventListener("abort", abortHandler, { once: true });
  }

  try {
    await client.connect(transport);

    if (signal?.aborted) {
      throw new DOMException("The operation was aborted", "AbortError");
    }

    const args: Record<string, unknown> = {
      search_query: params.query,
    };

    const { includes } = parseDomainFilter(params.params.domainFilter);
    if (includes.length > 0) {
      args.search_domain_filter = includes.join(",");
    }

    const toolResult = await client.callTool({
      name: "web_search_prime",
      arguments: args,
    });

    const rawContent = Array.isArray(toolResult.content) ? toolResult.content : [];
    const rawText = rawContent
      .filter((c: any) => c?.type === "text")
      .map((c: any) => (typeof c?.text === "string" ? c.text : ""))
      .join("\n");

    if (!rawText.trim()) {
      return { results: [], totalResults: null };
    }

    const items = unwrapZaiContent(rawText);
    if (!items) {
      return { results: [], totalResults: null };
    }

    const now = new Date().toISOString();
    const results = items.map((item, idx) =>
      makeResult(
        "zai-search",
        {
          title: item.title,
          url: item.link,
          snippet: item.content || "",
          published_at: item.publish_date,
          favicon_url: item.icon,
          source_type: item.media,
        },
        idx,
        now
      )
    );
    return { results, totalResults: results.length };
  } finally {
    if (abortHandler && signal) {
      signal.removeEventListener("abort", abortHandler);
    }
    await client.close();
  }
}

async function tryZaiMCPProvider(
  config: SearchProviderConfig,
  params: Omit<SearchRequestParams, "token">,
  token: string,
  providerSpecificData: Record<string, unknown> | undefined,
  startTime: number,
  globalStartTime: number,
  globalTimeoutMs: number,
  log?: any,
  connectionId?: string
): Promise<SearchHandlerResult> {
  const { query, searchType, maxResults } = params;

  const remainingGlobal = globalTimeoutMs - (Date.now() - globalStartTime);
  const timeout = Math.min(config.timeoutMs, Math.max(remainingGlobal, 1000));
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  const callLogFields = {
    method: config.method,
    path: "/v1/search",
    model: config.id,
    provider: config.id,
    connectionId: connectionId || null,
    requestType: "search",
  };

  try {
    const normalized = await zaiSearchExecute({
      config,
      query,
      token,
      params: { ...params, token, providerSpecificData },
      signal: controller.signal,
    });
    clearTimeout(timer);

    const results = normalized.results.slice(0, maxResults);
    const duration = Date.now() - startTime;
    const usage = { queries_used: 1, search_cost_usd: config.costPerQuery };

    saveCallLog({
      ...callLogFields,
      status: 200,
      duration,
      costUsd: usage.search_cost_usd,
      tokens: { prompt_tokens: 0, completion_tokens: 0 },
      requestBody: { query: query.slice(0, 200), search_type: searchType, max_results: maxResults },
      responseBody: { results_count: results.length, cached: false },
    }).catch(() => {
      /* non-critical — logging must not block search response */
    });

    return {
      success: true,
      data: {
        provider: config.id,
        query,
        results,
        answer: null,
        usage,
        metrics: {
          response_time_ms: duration,
          upstream_latency_ms: duration,
          total_results_available: normalized.totalResults,
        },
        errors: [],
      },
    };
  } catch (err: any) {
    clearTimeout(timer);

    const isTimeout = err.name === "AbortError";
    if (log) {
      log.error("SEARCH", `${config.id} MCP ${isTimeout ? "timeout" : "error"}: ${err.message}`);
    }

    saveCallLog({
      ...callLogFields,
      status: isTimeout ? 504 : 502,
      duration: Date.now() - startTime,
      error: err.message,
      requestBody: { query: query.slice(0, 200), search_type: searchType, max_results: maxResults },
    }).catch(() => {
      /* non-critical — logging must not block search response */
    });

    return formatSearchProviderFailure(config.id, err, isTimeout);
  }
}

type SearchResponseNormalizer = (
  data: unknown,
  query: string,
  searchType: string,
  domainFilter?: string[]
) => NormalizedSearchResponse;

/** Adapts a normalizer that applies the caller's domain filter to its own results. */
const withDomainFilter =
  (
    normalize: (
      data: unknown,
      make: typeof makeResult,
      domainFilter?: string[]
    ) => ReturnType<SearchResponseNormalizer>
  ): SearchResponseNormalizer =>
  (data, _query, _searchType, domainFilter) =>
    normalize(data, makeResult, domainFilter);

const responseNormalizers: Record<string, SearchResponseNormalizer> = {
  "serper-search": normalizeSerperResponse,
  "brave-search": normalizeBraveResponse,
  context7: normalizeContext7Response,
  "perplexity-search": normalizePerplexityResponse,
  "exa-search": normalizeExaResponse,
  "tavily-search": normalizeTavilyResponse,
  "kimi-search": (data: unknown) => kimiSearch.normalizeKimiSearchResponse(data, makeResult),
  "nimble-search": normalizeNimbleResponse,
  firecrawl: (data: FirecrawlSearchEnvelope, _query: string, searchType: string) =>
    fcSearch.normalizeFirecrawlSearchResponse(data, searchType, makeResult),
  "google-pse-search": normalizeGooglePseResponse,
  "linkup-search": normalizeLinkupResponse,
  "searchapi-search": normalizeSearchApiResponse,
  "youcom-search": normalizeYouComResponse,
  "searxng-search": normalizeSearxngResponse,
  "ollama-search": normalizeOllamaResponse,
  "jina-search": normalizeJinaSearchResponse,
  "x-search": normalizeXSearchResponse,
  "xquik-search": (data) => xquikSearch.normalizeXquikSearchResponse(data, makeResult),
  "anysearch-search": (data) => anysearchSearch.normalizeAnysearchSearchResponse(data, makeResult),
  "parallel-search": (data) => parallelSearch.normalizeParallelSearchResponse(data, makeResult),
  "deepseek-search": (data) => deepseekSearch.normalizeDeepSeekSearchResponse(data, makeResult),
  // Keenable cannot express exclusions or several includes upstream; it filters its results.
  "keenable-search": (data, _query, _searchType, domainFilter) =>
    keenableSearch.normalizeKeenableSearchResponse(data, makeResult, domainFilter),
  tinyfish: (data) => tinyfishSearch.normalizeTinyFishSearchResponse(data, makeResult),
  "contextdev-search": (data, _query, _type, domainFilter) =>
    contextdev.normalizeContextdevSearchResponse(data, makeResult, domainFilter),
  [DESEARCH_SEARCH_PROVIDER_ID]: (data, _query, _searchType, domainFilter) =>
    desearchSearch.normalizeDesearchSearchResponse(data, makeResult, domainFilter),
  [OLOSTEP_SEARCH_PROVIDER_ID]: (data, _query, _searchType, domainFilter) =>
    olostepSearch.normalizeOlostepSearchResponse(data, makeResult, domainFilter),
  [UPAPI_SEARCH_PROVIDER_ID]: (data, _query, _searchType, domainFilter) =>
    upapiSearch.normalizeUpapiSearchResponse(data, makeResult, domainFilter),
  [AUTOMATIO_SEARCH_PROVIDER_ID]: (data, _query, _searchType, domainFilter) =>
    automatioSearch.normalizeAutomatioSearchResponse(data, makeResult, domainFilter),
  [AIMLAPI_SEARCH_PROVIDER_ID]: (data) => normalizeAimlapiSearchResponse(data, makeResult),
  "serpsearch-search": withDomainFilter(serpsearchSearch.normalizeSerpsearchSearchResponse),
  outcrawl: withDomainFilter(outcrawlSearch.normalizeOutcrawlSearchResponse),
  "wikipedia-search": withDomainFilter(wikipediaSearch.normalizeWikipediaSearchResponse),
  "serpbase-search": withDomainFilter(serpbaseSearch.normalizeSerpbaseSearchResponse),
  fastcrw: withDomainFilter(fastcrwSearch.normalizeFastcrwSearchResponse),
  "apiserpent-search": withDomainFilter(apiserpentSearch.normalizeApiserpentSearchResponse),
  "dataforseo-search": withDomainFilter(dataforseoSearch.normalizeDataforseoSearchResponse),
  "mojeek-search": withDomainFilter(mojeekSearch.normalizeMojeekSearchResponse),
  [EPOCHAL_SEARCH_PROVIDER_ID]: (data, _query, _searchType, domainFilter) =>
    epochalSearch.normalizeEpochalSearchResponse(data, makeResult, domainFilter),
};

function normalizeResponse(
  providerId: string,
  data: any,
  query: string,
  searchType: string,
  domainFilter?: string[]
): NormalizedSearchResponse {
  const normalizer = responseNormalizers[providerId];
  if (normalizer) return normalizer(data, query, searchType, domainFilter);
  return { results: [], totalResults: null };
}

function normalizeXSearchResponse(
  data: unknown,
  query: string,
  _searchType: string
): { results: SearchResult[]; totalResults: number | null } {
  const now = new Date().toISOString();
  const hits = xSearch.extractXSearchHits(data, query, 20);
  const results = hits.map((hit, idx) =>
    makeResult(
      "x-search",
      {
        title: hit.title,
        url: hit.url,
        snippet: hit.snippet,
        author: hit.author,
        source_type: "x",
      },
      idx,
      now
    )
  );
  return { results, totalResults: results.length };
}

function normalizeJinaSearchResponse(
  data: unknown,
  _query: string,
  _searchType: string
): { results: SearchResult[]; totalResults: number | null } {
  const now = new Date().toISOString();
  const items = extractJinaSearchItems(data);
  const results = items.map((item, idx) =>
    makeResult(
      "jina-search",
      {
        title: item.title,
        url: item.url,
        snippet: item.description || item.snippet || "",
        full_text: item.content || item.text,
        text_format: "markdown",
      },
      idx,
      now
    )
  );
  return { results, totalResults: results.length };
}

/**
 * A preferred chain returns one outcome, and the caller charges that one. A paid search
 * that came back empty and was passed over is charged here, or nobody would charge it.
 */
function recordPassedOverSearchCost(
  apiKeyId: string | undefined,
  outcome: SearchHandlerResult,
  log?: { warn?: (tag: string, message: string) => void } | null
): void {
  // "local" is the callers' sentinel for a search made without an API key.
  if (!outcome.success || !outcome.data || apiKeyId === "local") return;
  try {
    recordSearchUsageCost(apiKeyId, outcome.data.provider, outcome.data.usage);
  } catch (err) {
    log?.warn?.("SEARCH", `Cost recording failed: ${sanitizeErrorMessage(err)}`);
  }
}

export async function handleSearch(options: SearchHandlerOptions): Promise<SearchHandlerResult> {
  const {
    query,
    provider: providerId,
    maxResults,
    searchType,
    country,
    language,
    timeRange,
    offset,
    domainFilter,
    contentOptions,
    providerOptions,
    credentials,
    alternateProvider,
    alternateCredentials,
    preferredAlternates,
    log,
    connectionId,
    apiKeyId,
    timeoutMs,
    providerTimeoutsMs,
  } = options;
  const startTime = Date.now();
  const globalTimeoutMs = resolveGlobalTimeoutMs(
    timeoutMs,
    providerId,
    alternateProvider,
    preferredAlternates?.map(({ provider }) => provider)
  );
  const providerTimeoutOverride = clampSearchTimeoutMs(providerTimeoutsMs?.[providerId], 0, 1);

  // 1. Sanitize input
  const { clean: cleanQuery, error: sanitizeError } = sanitizeQuery(query);
  if (sanitizeError) {
    return { success: false, status: 400, error: sanitizeError };
  }

  // 2. Use resolved provider from route (no re-resolution)
  let primaryConfig = getSearchProvider(providerId);
  if (!primaryConfig) {
    return {
      success: false,
      status: 400,
      error: `Unknown search provider: ${providerId}`,
    };
  }
  if (providerTimeoutOverride > 0) {
    primaryConfig = { ...primaryConfig, timeoutMs: providerTimeoutOverride };
  }
  if (primaryConfig.disabled) {
    return {
      success: false,
      status: 403,
      error: `Search provider '${providerId}' is currently disabled.`,
    };
  }

  // 3. Get alternate config for failover (pre-resolved by route)
  const alternateConfig = alternateProvider ? getSearchProvider(alternateProvider) : null;

  const requestParams = {
    query: cleanQuery,
    searchType,
    maxResults,
    country,
    language,
    timeRange,
    offset,
    domainFilter,
    contentOptions,
    providerOptions,
  };

  if (primaryConfig.id === "perplexity-search") {
    const perplexityValidation = parsePerplexitySearchOptions(requestParams);
    if (perplexityValidation.error) {
      return { success: false, status: 400, error: perplexityValidation.error };
    }
  }

  if (preferredAlternates?.length) {
    // All candidates have already been admitted and credentialed by the caller.
    const attempted = new Set<string>();
    let firstOutcome: SearchHandlerResult | undefined;
    for (const candidate of [{ provider: providerId, credentials }, ...preferredAlternates]) {
      if (Date.now() - startTime >= globalTimeoutMs) break;
      if (attempted.has(candidate.provider)) continue;
      attempted.add(candidate.provider);

      let config =
        candidate.provider === providerId ? primaryConfig : getSearchProvider(candidate.provider);
      if (!config || config.disabled || !supportsSearchType(config, searchType)) continue;
      const override = clampSearchTimeoutMs(providerTimeoutsMs?.[config.id], 0, 1);
      if (override) config = { ...config, timeoutMs: override };
      const providerSpecificData = candidate.credentials.providerSpecificData;
      let baseUrl: string;
      try {
        baseUrl = resolveSearchBaseUrl(config, {
          ...requestParams,
          providerSpecificData:
            providerSpecificData && typeof providerSpecificData === "object"
              ? (providerSpecificData as Record<string, unknown>)
              : undefined,
        });
      } catch (err) {
        // A refused base URL fails this attempt only; the next provider still gets its turn.
        const error = sanitizeErrorMessage(err);
        log?.warn?.("SEARCH", `${config.id} skipped, base URL refused: ${error}`);
        firstOutcome ??= { success: false, status: 400, error };
        continue;
      }
      if (isUnconfiguredLoopbackSearchProvider({ ...config, baseUrl })) {
        firstOutcome ??= { success: false, status: 503, error: "SearXNG needs a configured URL." };
        continue;
      }

      const candidateConnection = candidate.credentials.connectionId;
      const result = await tryProvider(
        config,
        requestParams,
        candidate.credentials,
        startTime,
        log,
        candidate.provider === providerId
          ? connectionId
          : typeof candidateConnection === "string"
            ? candidateConnection
            : undefined,
        apiKeyId,
        globalTimeoutMs
      );
      firstOutcome ??= result;
      if (result.success) {
        const answered = Boolean(result.data?.results.length);
        if (firstOutcome !== result) {
          recordPassedOverSearchCost(apiKeyId, answered ? firstOutcome : result, log);
        }
        if (answered) return result;
        continue;
      }
      if (!isFailoverStatus(config, result.status)) break;
    }
    return (
      firstOutcome ?? {
        success: false,
        status: 504,
        error: "Search timeout budget exhausted.",
      }
    );
  }

  // 4. Try primary provider (skip catalog-default SearXNG localhost:8888,
  // unless a request/connection override resolves it to a real URL).
  const primaryEffectiveBaseUrl = resolveSearchBaseUrl(primaryConfig, {
    ...requestParams,
    providerSpecificData:
      credentials?.providerSpecificData && typeof credentials.providerSpecificData === "object"
        ? credentials.providerSpecificData
        : undefined,
  });
  if (
    isUnconfiguredLoopbackSearchProvider({ ...primaryConfig, baseUrl: primaryEffectiveBaseUrl })
  ) {
    if (log) {
      log.warn(
        "SEARCH",
        "skipping catalog-default searxng-search at http://localhost:8888/search; set a real SearXNG URL"
      );
    }
    const alternateEffectiveBaseUrl = alternateConfig
      ? resolveSearchBaseUrl(alternateConfig, {
          ...requestParams,
          providerSpecificData:
            alternateCredentials?.providerSpecificData &&
            typeof alternateCredentials.providerSpecificData === "object"
              ? alternateCredentials.providerSpecificData
              : undefined,
        })
      : "";
    if (
      alternateConfig &&
      alternateCredentials &&
      !isUnconfiguredLoopbackSearchProvider({
        ...alternateConfig,
        baseUrl: alternateEffectiveBaseUrl,
      })
    ) {
      return tryProvider(
        alternateConfig,
        requestParams,
        alternateCredentials,
        startTime,
        log,
        alternateCredentials?.connectionId,
        apiKeyId,
        globalTimeoutMs
      );
    }
    return {
      success: false,
      status: 503,
      error:
        "SearXNG is still on the catalog default http://localhost:8888/search. Configure a real SearXNG URL or disable the provider.",
    };
  }

  const result = await tryProvider(
    primaryConfig,
    requestParams,
    credentials,
    startTime,
    log,
    connectionId,
    apiKeyId,
    globalTimeoutMs
  );

  if (result.success) return result;

  // 5. Failover to alternate (only for retriable errors and auto-select mode)
  if (
    alternateConfig &&
    alternateCredentials &&
    isFailoverStatus(primaryConfig, result.status) &&
    Date.now() - startTime < globalTimeoutMs
  ) {
    if (log) {
      log.warn(
        "SEARCH",
        `${primaryConfig.id} failed (${result.status}), trying ${alternateConfig.id}`
      );
    }

    // Resolve alternate connection proxy independently so primary context never leaks
    const fallbackResult = await tryProvider(
      alternateConfig,
      requestParams,
      alternateCredentials,
      startTime,
      log,
      alternateCredentials?.connectionId,
      apiKeyId,
      globalTimeoutMs
    );

    if (fallbackResult.success) return fallbackResult;
  }

  return result;
}

/**
 * Free DuckDuckGo lite provider — no API key, HTML scraping (free-claude-code port).
 * Dedicated path because the lite endpoint returns HTML, not the JSON the generic
 * tryProvider() flow expects. See open-sse/services/freeWebSearch.ts.
 */
async function tryDuckDuckGoFreeProvider(
  config: SearchProviderConfig,
  params: Omit<SearchRequestParams, "token">,
  startTime: number,
  globalStartTime: number,
  globalTimeoutMs: number,
  log?: {
    info?: (tag: string, message: string) => void;
    error?: (tag: string, message: string) => void;
  } | null
): Promise<SearchHandlerResult> {
  const { query, searchType, maxResults } = params;
  const remainingGlobal = globalTimeoutMs - (Date.now() - globalStartTime);
  const timeout = Math.min(config.timeoutMs, Math.max(remainingGlobal, 1000));

  if (log) {
    log.info?.("SEARCH", `${config.id} | query: "${query.slice(0, 80)}" | type: ${searchType}`);
  }

  const requestBody = {
    query: query.slice(0, 200),
    search_type: searchType,
    max_results: maxResults,
  };

  try {
    const freeResults = await freeWebSearch(query, maxResults, timeout);
    const now = new Date().toISOString();
    const results = freeResults
      .slice(0, maxResults)
      .map((r, idx) =>
        makeResult(config.id, { title: r.title, url: r.url, snippet: r.snippet }, idx, now)
      );
    const duration = Date.now() - startTime;
    const usage = { queries_used: 1, search_cost_usd: 0 };

    saveCallLog({
      method: config.method,
      path: "/v1/search",
      status: 200,
      model: config.id,
      provider: config.id,
      duration,
      requestType: "search",
      costUsd: usage.search_cost_usd,
      tokens: { prompt_tokens: 0, completion_tokens: 0 },
      requestBody,
      responseBody: { results_count: results.length, cached: false },
    }).catch(() => {
      /* non-critical — logging must not block search response */
    });

    return {
      success: true,
      data: {
        provider: config.id,
        query,
        results,
        answer: null,
        usage,
        metrics: {
          response_time_ms: duration,
          upstream_latency_ms: duration,
          total_results_available: results.length,
        },
        errors: [],
      },
    };
  } catch (err) {
    const duration = Date.now() - startTime;
    const message = sanitizeErrorMessage(err);
    if (log) {
      log.error?.("SEARCH", `${config.id} error: ${message}`);
    }

    saveCallLog({
      method: config.method,
      path: "/v1/search",
      status: 502,
      model: config.id,
      provider: config.id,
      duration,
      requestType: "search",
      error: message.slice(0, 500),
      requestBody,
    }).catch(() => {
      /* non-critical */
    });

    return {
      success: false,
      status: 502,
      error: `DuckDuckGo free search failed: ${message}`,
    };
  }
}

async function tryProvider(
  config: SearchProviderConfig,
  params: Omit<SearchRequestParams, "token">,
  credentials: Record<string, any>,
  globalStartTime: number,
  log?: any,
  connectionId?: string,
  apiKeyId?: string,
  globalTimeoutMs: number = DEFAULT_GLOBAL_TIMEOUT_MS
): Promise<SearchHandlerResult> {
  const startTime = Date.now();
  const providerSpecificData =
    credentials?.providerSpecificData && typeof credentials.providerSpecificData === "object"
      ? credentials.providerSpecificData
      : undefined;
  const token = credentials.apiKey || credentials.accessToken || undefined;

  if (config.authType !== "none" && !token) {
    return {
      success: false,
      status: 401,
      error: `No credentials for search provider: ${config.id}`,
    };
  }

  const { query, searchType, maxResults } = params;

  if (config.id === "codex-search") {
    return executeCodexSearch(
      config,
      { ...params, token, providerSpecificData },
      { connectionId, apiKeyId, globalStartTime, globalTimeoutMs },
      makeResult
    );
  }

  if (config.id === "duckduckgo-free") {
    return tryDuckDuckGoFreeProvider(
      config,
      params,
      startTime,
      globalStartTime,
      globalTimeoutMs,
      log
    );
  }

  if (config.id === "zai-search" && token) {
    return tryZaiMCPProvider(
      config,
      params,
      token,
      providerSpecificData,
      startTime,
      globalStartTime,
      globalTimeoutMs,
      log,
      connectionId
    );
  }

  let url = "";
  let init: RequestInit = {};
  let guard: SearchUrlGuard;
  try {
    ({ url, init } = buildRequest(config, { ...params, token, providerSpecificData }));
    guard = searchBaseUrlGuard(config, { ...params, providerSpecificData });
  } catch (err: any) {
    return {
      success: false,
      status: 400,
      error: err?.message || `Invalid search configuration for provider: ${config.id}`,
    };
  }

  // Resolve proxy for the selected connection (see search/searchProxy.ts for the
  // resolveProxyForConnection precedence chain: per-key, account, provider, combo, global).
  const { proxy, proxyLevel } = await resolveSearchProxy(connectionId, apiKeyId, config.id);

  // Timeout: min of provider timeout and remaining global timeout
  const remainingGlobal = globalTimeoutMs - (Date.now() - globalStartTime);
  const timeout = Math.min(config.timeoutMs, Math.max(remainingGlobal, 1000));
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  if (log) {
    log.info("SEARCH", `${config.id} | query: "${query.slice(0, 80)}" | type: ${searchType}`);
  }

  // Fetch, call-log, proxy event, result shaping and cost live in searchProxy.ts.
  return executeProviderFetch({
    config,
    url,
    init,
    guard,
    controller,
    timer,
    query,
    searchType,
    maxResults,
    offset: params.offset,
    startTime,
    connectionId,
    proxy,
    proxyLevel,
    log,
    costContext: { apiKeyId, providerSpecificData },
    normalize: (providerId, data, normalizedQuery, normalizedType) =>
      normalizeResponse(providerId, data, normalizedQuery, normalizedType, params.domainFilter),
  });
}
