import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import { SearchEnvelopeError } from "./envelopeError.ts";
import {
  normalizeOrganicResults,
  timeRangeLetter,
  twoLetterLanguage,
  type MakeSearchResult,
  type OrganicPage,
} from "./organicResults.ts";

interface ApiserpentSearchParams {
  query: string;
  maxResults: number;
  country?: string;
  language?: string;
  timeRange?: string;
  token?: string;
}

interface ApiserpentBody {
  results?: { organic?: unknown[] };
  delivery?: { reason?: string };
}

/** https://apiserpent.com/docs, standard search */
export function buildApiserpentSearchRequest(
  config: SearchProviderConfig,
  { query, maxResults, country, language, timeRange, token }: ApiserpentSearchParams
): { url: string; init: RequestInit } {
  const url = new URL(config.baseUrl);
  url.searchParams.set("q", query);
  url.searchParams.set("num", String(maxResults));
  if (country) url.searchParams.set("country", country.toLowerCase());
  const twoLetters = twoLetterLanguage(language);
  if (twoLetters) url.searchParams.set("language", twoLetters);
  const freshness = timeRangeLetter(timeRange);
  if (freshness) url.searchParams.set("freshness", freshness);

  return {
    url: url.toString(),
    init: {
      method: "GET",
      redirect: "error",
      headers: { Accept: "application/json", "X-API-Key": token ?? "" },
    },
  };
}

export function normalizeApiserpentSearchResponse(
  data: unknown,
  makeResult: MakeSearchResult,
  domainFilter?: string[]
): OrganicPage {
  const body = data as ApiserpentBody | null;
  const organic = body?.results?.organic;
  const reason = body?.delivery?.reason;
  // Only "engine_exhausted" confirms there is nothing to find. An empty answer with any other
  // reason is a search that did not finish, which API Serpent refunds.
  if (!organic?.length && reason && reason !== "engine_exhausted") {
    throw new SearchEnvelopeError(502);
  }
  return normalizeOrganicResults(
    "apiserpent-search",
    organic,
    { url: "url", snippet: "snippet" },
    makeResult,
    domainFilter
  );
}
