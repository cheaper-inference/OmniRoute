import { z } from "zod";

import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import type { SearchResult } from "../search.ts";
import { createDomainFilter, domainHost } from "./domainFilter.ts";
import { parallelAfterDate } from "./parallelSearch.ts";

interface Params {
  query: string;
  searchType: string;
  maxResults: number;
  token?: string;
  country?: string;
  language?: string;
  timeRange?: string;
  domainFilter?: string[];
  offset?: number;
  contentOptions?: { full_page?: boolean };
}

function validateSearch(params: Params) {
  const { query, token, searchType, country } = params;
  if (!query.trim() || Array.from(query).length > 500)
    throw new Error("Context.dev queries must have 1 to 500 characters");
  if (params.offset) throw new Error("Context.dev does not support numeric offsets");
  if (searchType !== "web" && searchType !== "news")
    throw new Error("Context.dev supports web and news search");
  if (searchType === "news" && !token) throw new Error("Context.dev news requires an API key");

  if (country && searchType !== "news")
    throw new Error("Context.dev country filtering requires news search");
  if (params.contentOptions?.full_page)
    throw new Error("Use Context.dev with /v1/web/fetch for full page content");
}

function domainFilters(domainFilter: string[] = []) {
  const includeDomains: string[] = [];
  const excludeDomains: string[] = [];
  for (const entry of domainFilter) {
    const domain = entry.trim();
    const excluded = domain.startsWith("-");
    const host = domainHost(excluded ? domain.slice(1) : domain);
    if (!host || host.length < 3) throw new Error("Invalid Context.dev domain filter");
    (excluded ? excludeDomains : includeDomains).push(host);
  }
  return { includeDomains, excludeDomains };
}

function searchIndex({ searchType, country, language, timeRange, domainFilter }: Params) {
  const { includeDomains, excludeDomains } = domainFilters(domainFilter);
  const from =
    timeRange === "hour"
      ? new Date(Date.now() - 3_600_000).toISOString()
      : parallelAfterDate(timeRange);
  return {
    id: searchType,
    ...(includeDomains.length && { includeDomains }),
    ...(excludeDomains.length && searchType === "web" && { excludeDomains }),
    ...(from && { date: { from } }),
    ...(language && { languages: [language.toLowerCase().split(/[-_]/)[0]] }),
    ...(country && searchType === "news" && { countries: [country.toLowerCase()] }),
  };
}

export function buildContextdevSearchRequest(config: SearchProviderConfig, params: Params) {
  validateSearch(params);
  const { query, token } = params;
  const index = searchIndex(params);
  return {
    url: config.baseUrl,
    init: {
      method: "POST",
      redirect: "error" as const,
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify({ query, index, limit: Math.min(params.maxResults, token ? 100 : 10) }),
    },
  };
}

const resultSchema = z.object({
  url: z.string(),
  title: z.string().nullish(),
  description: z.string().nullish(),
  published_at: z.string().nullish(),
  highlights: z.array(z.string()).nullish(),
});

type MakeResult = (
  provider: string,
  item: { url: string; title: string; snippet: string; published_at?: string },
  index: number,
  now: string
) => SearchResult;

function parseResult(raw: unknown) {
  const parsed = resultSchema.safeParse(raw);
  if (!parsed.success) return null;
  const { url, title, description, highlights, published_at } = parsed.data;
  const link = URL.parse(url);
  if (!link || !["http:", "https:"].includes(link.protocol) || link.username || link.password)
    return null;
  return {
    url,
    title: title?.trim() || url,
    snippet: description?.trim() || highlights?.join(" ") || "",
    published_at: published_at ?? undefined,
  };
}

export function normalizeContextdevSearchResponse(
  data: unknown,
  makeResult: MakeResult,
  domainFilter?: string[]
) {
  const response = z.object({ results: z.array(z.unknown()) }).safeParse(data);
  if (!response.success) throw new Error("Invalid Context.dev search response");
  const results: SearchResult[] = [];
  const matches = createDomainFilter(domainFilter);
  const now = new Date().toISOString();
  for (const raw of response.data.results) {
    const item = parseResult(raw);
    if (item && matches(item.url)) {
      results.push(makeResult("contextdev-search", item, results.length, now));
    }
  }
  return { results, totalResults: null };
}
