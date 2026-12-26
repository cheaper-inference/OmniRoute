import { UPAPI_AUTH_HEADER, UPAPI_SEARCH_PROVIDER_ID } from "../../config/upapi.ts";
import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import type { SearchResult } from "../search.ts";
import { createDomainFilter } from "./domainFilter.ts";

const MAX_RESULTS = 100;

// upAPI's `timeLimit` takes d, w, m or y; "any" and unknown values send no limit.
const TIME_LIMITS: Record<string, string> = { day: "d", week: "w", month: "m", year: "y" };

interface UpapiSearchParams {
  query: string;
  maxResults: number;
  token?: string;
  timeRange?: string;
}

type MakeResult = (
  providerId: string,
  item: { title: string; url: string; snippet: string },
  index: number,
  now: string
) => SearchResult;

export function buildUpapiSearchRequest(
  config: SearchProviderConfig,
  { query, maxResults, token, timeRange }: UpapiSearchParams
): { url: string; init: RequestInit } {
  const body: Record<string, unknown> = {
    query,
    maxResults: Math.min(Math.max(Math.trunc(maxResults) || 1, 1), MAX_RESULTS),
  };
  const timeLimit = timeRange ? TIME_LIMITS[timeRange] : undefined;
  if (timeLimit) body.timeLimit = timeLimit;

  return {
    // Always the registry endpoint: the key never follows a caller- or connection-supplied base URL.
    url: config.baseUrl,
    init: {
      method: "POST",
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(token ? { [UPAPI_AUTH_HEADER]: token } : {}),
      },
      body: JSON.stringify(body),
    },
  };
}

export function normalizeUpapiSearchResponse(
  data: unknown,
  makeResult: MakeResult,
  domainFilter?: string[]
): { results: SearchResult[]; totalResults: null } {
  const rows = (data as { results?: unknown } | null)?.results;
  const items = Array.isArray(rows) ? rows : [];
  const now = new Date().toISOString();
  const results: SearchResult[] = [];
  const matchesDomain = createDomainFilter(domainFilter);

  for (const item of items) {
    if (!item || typeof item.url !== "string") continue;
    if (!/^https?:\/\//i.test(item.url) || !URL.canParse(item.url)) continue;
    if (!matchesDomain(item.url)) continue;
    results.push(
      makeResult(
        UPAPI_SEARCH_PROVIDER_ID,
        {
          url: item.url,
          title: typeof item.title === "string" && item.title ? item.title : item.url,
          snippet: typeof item.snippet === "string" ? item.snippet : "",
        },
        results.length,
        now
      )
    );
  }

  return { results, totalResults: null };
}
