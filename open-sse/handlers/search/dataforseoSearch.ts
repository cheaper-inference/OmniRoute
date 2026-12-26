import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import { SearchEnvelopeError } from "./envelopeError.ts";
import {
  normalizeOrganicResults,
  timeRangeLetter,
  twoLetterLanguage,
  type MakeSearchResult,
  type OrganicPage,
} from "./organicResults.ts";

interface DataforseoSearchParams {
  query: string;
  country?: string;
  language?: string;
  timeRange?: string;
  token?: string;
}

interface DataforseoTask {
  status_code?: unknown;
  result?: { items?: unknown }[] | null;
}

interface DataforseoBody {
  status_code?: unknown;
  cost?: unknown;
  tasks?: DataforseoTask[] | null;
}

// https://docs.dataforseo.com/v3/appendix/errors/. The answer is HTTP 200 and the code is in
// the body, once for the request and once for its task.
const HTTP_STATUS_BY_CODE = new Map<unknown, number>([
  [20000, 200],
  [40100, 401],
  [40102, 200], // no search results
  [40104, 403], // account not verified
  [40106, 200], // partial results: what was found is delivered
  [40200, 402],
  [40201, 403], // account paused
  [40202, 429],
  [40203, 402], // the account's own cost limit
  [40207, 403], // address not in the account's allowlist
  [40209, 429],
  [40210, 402],
  [40501, 400],
  [40503, 400],
  [40505, 400], // outdated location
]);

/** HTTP status a DataForSEO body stands for: the request's own failure, or its task's. */
export function dataforseoEnvelopeStatus(data: unknown): number {
  const body = data as DataforseoBody | null;
  const codes = [body?.status_code, ...(body?.tasks ?? []).map((task) => task.status_code)];
  return codes.map((code) => HTTP_STATUS_BY_CODE.get(code) ?? 502).find((s) => s !== 200) ?? 200;
}

/** Authorization value for a key stored as `login:password`. */
export function dataforseoAuthorization(token = ""): string {
  if (!/^[^:]+:./.test(token)) {
    throw new Error("The DataForSEO key must be the API login and password, as login:password");
  }
  return `Basic ${Buffer.from(token).toString("base64")}`;
}

/** Language codes are ISO 639-1; only Chinese is told apart by its region. */
function languageCode(language = "en"): string {
  return language.startsWith("zh") ? language : (twoLetterLanguage(language) ?? "en");
}

const UNITED_STATES = { location_code: 2840 };
const countryNames = new Intl.DisplayNames(["en"], { type: "region" });

function searchLocation(country?: string) {
  if (!country) return UNITED_STATES;
  if (!/^[a-z]{2}$/i.test(country)) throw new Error("DataForSEO needs a two-letter country code");
  return { location_name: countryNames.of(country.toUpperCase()) };
}

/** https://docs.dataforseo.com/v3/serp/google/organic/live/advanced/ */
export function buildDataforseoSearchRequest(
  config: SearchProviderConfig,
  { query, country, language, timeRange, token }: DataforseoSearchParams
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
        Authorization: dataforseoAuthorization(token),
      },
      body: JSON.stringify([
        {
          // The API URL-decodes the keyword, so a literal % or + has to be escaped.
          keyword: query.replace(/[%+]/g, encodeURIComponent),
          language_code: languageCode(language),
          ...searchLocation(country),
          depth: 10,
          search_param: range && `&tbs=qdr:${range}`,
        },
      ]),
    },
  };
}

export function normalizeDataforseoSearchResponse(
  data: unknown,
  makeResult: MakeSearchResult,
  domainFilter?: string[]
): OrganicPage {
  const status = dataforseoEnvelopeStatus(data);
  if (status !== 200) throw new SearchEnvelopeError(status);
  const { cost, tasks } = data as DataforseoBody;
  const items = tasks?.[0]?.result?.[0]?.items;
  const page = normalizeOrganicResults(
    "dataforseo-search",
    Array.isArray(items) ? items.filter((item) => item?.type === "organic") : [],
    { url: "url", snippet: "description" },
    makeResult,
    domainFilter
  );
  // Operators such as site: multiply the price, so the registry price is only the fallback.
  return { ...page, reportedCostUsd: cost };
}
