import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import { SearchEnvelopeError } from "./envelopeError.ts";
import {
  normalizeOrganicResults,
  tenResultPage,
  timeRangeLetter,
  type MakeSearchResult,
  type OrganicPage,
} from "./organicResults.ts";

interface SerpbaseSearchParams {
  query: string;
  offset?: number;
  country?: string;
  language?: string;
  timeRange?: string;
  token?: string;
}

interface SerpbaseBody {
  status?: unknown;
  organic?: unknown;
}

// https://serpbase.dev/docs/responses-and-errors. Every answer is HTTP 200; these are the body's codes.
const HTTP_STATUS_BY_CODE = new Map<unknown, number>([
  [0, 200],
  [1000, 400],
  [1001, 401],
  [1003, 401],
  [1020, 402],
  [1029, 429],
]);

/** HTTP status a SerpBase body stands for. */
export function serpbaseEnvelopeStatus(data: unknown): number {
  return HTTP_STATUS_BY_CODE.get((data as SerpbaseBody | null)?.status) ?? 502;
}

/** https://serpbase.dev/docs/google_web_search */
export function buildSerpbaseSearchRequest(
  config: SearchProviderConfig,
  { query, offset, country, language, timeRange, token }: SerpbaseSearchParams
): { url: string; init: RequestInit } {
  const range = timeRangeLetter(timeRange);
  return {
    url: config.baseUrl,
    init: {
      method: "POST",
      redirect: "error",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-API-Key": token ?? "",
      },
      body: JSON.stringify({
        q: query,
        page: tenResultPage(offset),
        gl: country?.toLowerCase(),
        hl: language,
        tbs: range && `qdr:${range}`,
      }),
    },
  };
}

export function normalizeSerpbaseSearchResponse(
  data: unknown,
  makeResult: MakeSearchResult,
  domainFilter?: string[]
): OrganicPage {
  const status = serpbaseEnvelopeStatus(data);
  if (status !== 200) throw new SearchEnvelopeError(status);
  return normalizeOrganicResults(
    "serpbase-search",
    (data as SerpbaseBody).organic,
    { url: "link", snippet: "snippet" },
    makeResult,
    domainFilter
  );
}
