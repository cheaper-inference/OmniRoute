import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import { SearchEnvelopeError } from "./envelopeError.ts";
import { firecrawlSearchTbs } from "./firecrawlSearch.ts";
import {
  normalizeOrganicResults,
  type MakeSearchResult,
  type OrganicPage,
} from "./organicResults.ts";

interface FastcrwSearchParams {
  query: string;
  maxResults: number;
  language?: string;
  timeRange?: string;
  domainFilter?: string[];
  token?: string;
}

interface FastcrwBody {
  success?: unknown;
  data?: unknown;
}

/** https://docs.fastcrw.com/search */
export function buildFastcrwSearchRequest(
  config: SearchProviderConfig,
  { query, maxResults, language, timeRange, domainFilter = [], token }: FastcrwSearchParams
): { url: string; init: RequestInit } {
  const included = domainFilter.filter((domain) => !domain.startsWith("-"));
  const excluded = domainFilter.filter((domain) => domain.startsWith("-"));
  return {
    url: config.baseUrl,
    init: {
      method: "POST",
      redirect: "error",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        query,
        limit: maxResults,
        lang: language,
        tbs: firecrawlSearchTbs(timeRange),
        // The API takes ten of each. Every exclusion is applied again to the answer.
        includeDomains: included.length ? included.slice(0, 10) : undefined,
        excludeDomains: excluded.length
          ? excluded.slice(0, 10).map((domain) => domain.slice(1))
          : undefined,
      }),
    },
  };
}

export function normalizeFastcrwSearchResponse(
  data: unknown,
  makeResult: MakeSearchResult,
  domainFilter?: string[]
): OrganicPage {
  const body = data as FastcrwBody | null;
  if (body?.success === false) throw new SearchEnvelopeError(502);
  return normalizeOrganicResults(
    "fastcrw",
    body?.data,
    { url: "url", snippet: "snippet" },
    makeResult,
    domainFilter
  );
}
