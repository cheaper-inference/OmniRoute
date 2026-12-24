import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import {
  normalizeOrganicResults,
  type MakeSearchResult,
  type OrganicPage,
} from "./organicResults.ts";

interface SerplySearchParams {
  query: string;
  maxResults: number;
  offset?: number;
  country?: string;
  token?: string;
}

/** https://serply.io/docs/resources/google-search */
export function buildSerplySearchRequest(
  config: SearchProviderConfig,
  { query, maxResults, offset, country, token }: SerplySearchParams
): { url: string; init: RequestInit } {
  const url = new URL(config.baseUrl);
  url.searchParams.set("q", query);
  url.searchParams.set("num", String(maxResults));
  if (offset) url.searchParams.set("start", String(offset));
  if (country) url.searchParams.set("gl", country.toLowerCase());

  return {
    url: url.toString(),
    init: {
      method: "GET",
      redirect: "error",
      headers: { Accept: "application/json", "X-Api-Key": token ?? "" },
    },
  };
}

export function normalizeSerplySearchResponse(
  data: unknown,
  makeResult: MakeSearchResult,
  domainFilter?: string[]
): OrganicPage {
  return normalizeOrganicResults(
    "serply-search",
    (data as { results?: unknown } | null)?.results,
    { url: "link", snippet: "description" },
    makeResult,
    domainFilter
  );
}
