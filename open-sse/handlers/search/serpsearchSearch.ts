import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import type { SearchResult } from "../search.ts";
import { normalizeOrganicResults, tenResultPage, type MakeSearchResult } from "./organicResults.ts";

interface SerpsearchSearchParams {
  query: string;
  offset?: number;
  country?: string;
  language?: string;
  token?: string;
}

/** https://serpsearch.com/docs (Web Search) */
export function buildSerpsearchSearchRequest(
  config: SearchProviderConfig,
  { query, offset, country, language, token }: SerpsearchSearchParams
): { url: string; init: RequestInit } {
  const url = new URL(config.baseUrl);
  url.searchParams.set("query", query);
  url.searchParams.set("page", String(tenResultPage(offset)));
  if (country) url.searchParams.set("gl", country.toLowerCase());
  if (language) url.searchParams.set("hl", language);

  return {
    url: url.toString(),
    init: {
      method: "GET",
      redirect: "error",
      headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
    },
  };
}

export function normalizeSerpsearchSearchResponse(
  data: unknown,
  makeResult: MakeSearchResult,
  domainFilter?: string[]
): { results: SearchResult[]; totalResults: null } {
  return normalizeOrganicResults(
    "serpsearch-search",
    (data as { organic_results?: unknown } | null)?.organic_results,
    { url: "url", snippet: "description" },
    makeResult,
    domainFilter
  );
}
