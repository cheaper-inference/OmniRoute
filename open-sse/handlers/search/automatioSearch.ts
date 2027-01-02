import { AUTOMATIO_SEARCH_PROVIDER_ID } from "../../config/automatio.ts";
import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import type { SearchResult } from "../search.ts";
import { createDomainFilter } from "./domainFilter.ts";
import { SearchEnvelopeError } from "./envelopeError.ts";

interface AutomatioSearchParams {
  query: string;
  token?: string;
  offset?: number;
  country?: string;
  language?: string;
}

type MakeResult = (
  providerId: string,
  item: { title: string; url: string; snippet: string },
  index: number,
  now: string
) => SearchResult;

/** The API takes two-letter codes only, so "en-US" is sent as "en" and anything else is left out. */
function twoLetterCode(value?: string): string | undefined {
  return value
    ?.trim()
    .match(/^([a-z]{2})(?:[-_]|$)/i)?.[1]
    .toLowerCase();
}

export function buildAutomatioSearchRequest(
  config: SearchProviderConfig,
  { query, token, offset = 0, country, language }: AutomatioSearchParams
): { url: string; init: RequestInit } {
  // The API has no page or offset: a later page would be the first one again, paid twice.
  if (offset !== 0) throw new Error("Automatio Search does not support offset");

  const countryCode = twoLetterCode(country);
  const languageCode = twoLetterCode(language);

  return {
    // Always the registry endpoint: the key never follows a caller- or connection-supplied base URL.
    url: config.baseUrl,
    init: {
      method: "POST",
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        query,
        ...(countryCode ? { country: countryCode } : {}),
        ...(languageCode ? { language: languageCode } : {}),
      }),
    },
  };
}

export function normalizeAutomatioSearchResponse(
  data: unknown,
  makeResult: MakeResult,
  domainFilter?: string[]
): { results: SearchResult[]; totalResults: null } {
  const body = data as { success?: unknown; data?: { results?: unknown } | null } | null;
  // A failed search is not an empty result page.
  if (body?.success === false) throw new SearchEnvelopeError(502);
  const rows = body?.data?.results;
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
        AUTOMATIO_SEARCH_PROVIDER_ID,
        {
          url: item.url,
          title: typeof item.title === "string" && item.title ? item.title : item.url,
          snippet: typeof item.description === "string" ? item.description : "",
        },
        results.length,
        now
      )
    );
  }

  return { results, totalResults: null };
}
