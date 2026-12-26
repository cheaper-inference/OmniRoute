import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import { SearchEnvelopeError } from "./envelopeError.ts";
import {
  normalizeOrganicResults,
  twoLetterLanguage,
  type MakeSearchResult,
  type OrganicPage,
} from "./organicResults.ts";
import { timeRangeStart } from "./providerOptionsPassthrough.ts";

interface MojeekSearchParams {
  query: string;
  maxResults: number;
  offset?: number;
  country?: string;
  language?: string;
  timeRange?: string;
  token?: string;
}

interface MojeekReply {
  response?: { status?: string; results?: unknown };
}

/** HTTP status of an answer: Mojeek writes "OK" or "ERROR: <message>" in the body. */
export function mojeekEnvelopeStatus(data: unknown): number {
  const status = (data as MojeekReply | null)?.response?.status;
  if (status === "OK") return 200;
  return /limit/i.test(String(status)) ? 429 : 502;
}

/** https://docs.mojeek.com/request-parameters: the key only travels in the query. */
export function buildMojeekSearchRequest(
  config: SearchProviderConfig,
  { query, maxResults, offset = 0, country, language, timeRange, token }: MojeekSearchParams
): { url: string; init: RequestInit } {
  const since = timeRangeStart(timeRange)?.toISOString().slice(0, 10).replaceAll("-", "");
  const languageCode = twoLetterLanguage(language)?.toUpperCase();
  const params = new URLSearchParams({
    q: query,
    fmt: "json",
    t: String(maxResults),
    s: String(offset + 1),
    ...(since && { since }),
    // The boosts are the ones Mojeek recommends.
    ...(languageCode && { lb: languageCode, lbb: "100" }),
    ...(country && { rb: country.toUpperCase(), rbb: "10" }),
    api_key: token ?? "",
  });
  return {
    url: `${config.baseUrl}?${params}`,
    init: { method: "GET", redirect: "error", headers: { Accept: "application/json" } },
  };
}

export function normalizeMojeekSearchResponse(
  data: unknown,
  makeResult: MakeSearchResult,
  domainFilter?: string[]
): OrganicPage {
  const status = mojeekEnvelopeStatus(data);
  if (status !== 200) throw new SearchEnvelopeError(status);
  return normalizeOrganicResults(
    "mojeek-search",
    (data as MojeekReply).response?.results,
    { url: "url", snippet: "desc" },
    makeResult,
    domainFilter
  );
}
