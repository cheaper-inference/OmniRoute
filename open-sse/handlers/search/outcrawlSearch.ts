import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import type { SearchResult } from "../search.ts";
import { normalizeOrganicResults, type MakeSearchResult } from "./organicResults.ts";

interface OutcrawlSearchParams {
  query: string;
  maxResults: number;
  country?: string;
  language?: string;
  token?: string;
}

/** https://outcrawl.ai/docs/search/overview. The API has no page or offset parameter. */
export function buildOutcrawlSearchRequest(
  config: SearchProviderConfig,
  { query, maxResults, country, language, token }: OutcrawlSearchParams
): { url: string; init: RequestInit } {
  return {
    url: config.baseUrl,
    init: {
      method: "POST",
      redirect: "error",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        query,
        limit: maxResults,
        ...(country ? { country } : {}),
        // Two letters only: "pt-BR" becomes "pt".
        ...(language ? { lang: language.slice(0, 2).toLowerCase() } : {}),
      }),
    },
  };
}

export function normalizeOutcrawlSearchResponse(
  data: unknown,
  makeResult: MakeSearchResult,
  domainFilter?: string[]
): { results: SearchResult[]; totalResults: null } {
  return normalizeOrganicResults(
    "outcrawl",
    (data as { hits?: unknown } | null)?.hits,
    { url: "url", snippet: "snippet" },
    makeResult,
    domainFilter
  );
}
