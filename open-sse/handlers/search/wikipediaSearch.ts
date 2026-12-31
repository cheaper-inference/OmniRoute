import pkg from "../../package.json" with { type: "json" };
import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import { stripTags } from "../../services/freeWebSearch.ts";
import { SearchEnvelopeError } from "./envelopeError.ts";
import {
  normalizeOrganicResults,
  type MakeSearchResult,
  type OrganicPage,
} from "./organicResults.ts";

interface WikipediaSearchParams {
  query: string;
  maxResults: number;
  offset?: number;
  language?: string;
}

interface WikipediaSearchBody {
  error?: { code?: unknown };
  query?: {
    general?: { server?: unknown; articlepath?: unknown };
    search?: unknown;
  };
}

// The caller's language becomes a host label, so only its letters are ever used.
const LANGUAGE = /^([a-z]{2,3})(?:-[A-Za-z]{2})?$/;
const WIKIPEDIA_ORIGIN = /^https:\/\/[a-z]{2,3}\.wikipedia\.org$/;
// Error of CirrusSearch, Wikipedia's search engine, which can end in "-with-exemptions":
// https://github.com/wikimedia/mediawiki-extensions-CirrusSearch/blob/master/includes/Parser/QueryStringRegex/QueryStringRegexParser.php
const QUERY_TOO_LONG = "cirrussearch-query-too-long";

/**
 * https://www.mediawiki.org/wiki/API:Search. The answer carries no article URL, so the same
 * call asks for the site's address and article path.
 */
export function buildWikipediaSearchRequest(
  config: SearchProviderConfig,
  { query, maxResults, offset = 0, language }: WikipediaSearchParams
): { url: string; init: RequestInit } {
  const url = new URL(config.baseUrl);
  url.hostname = `${LANGUAGE.exec(language ?? "")?.[1] ?? "en"}.wikipedia.org`;
  url.search = new URLSearchParams({
    action: "query",
    format: "json",
    list: "search",
    srsearch: query,
    srlimit: String(maxResults),
    sroffset: String(offset),
    srprop: "snippet",
    meta: "siteinfo",
    siprop: "general",
  }).toString();

  return {
    url: url.toString(),
    init: {
      method: "GET",
      redirect: "error",
      headers: {
        Accept: "application/json",
        // https://foundation.wikimedia.org/wiki/Policy:Wikimedia_Foundation_User-Agent_Policy
        "User-Agent": `OmniRoute/${pkg.version} (https://github.com/cheaper-inference/OmniRoute)`,
      },
    },
  };
}

export function normalizeWikipediaSearchResponse(
  data: unknown,
  makeResult: MakeSearchResult,
  domainFilter?: string[]
): OrganicPage {
  const { error, query } = (data ?? {}) as WikipediaSearchBody;
  // https://www.mediawiki.org/wiki/API:Errors_and_warnings: a failed call can be an HTTP 200.
  if (error) throw searchError(error.code);
  const { general, search } = query ?? {};
  const pages = Array.isArray(search) ? search : [];
  return normalizeOrganicResults(
    "wikipedia-search",
    pages.map((page) => ({
      title: page?.title,
      url: articleUrl(general, page?.title),
      snippet: stripTags(String(page?.snippet ?? "")),
    })),
    { url: "url", snippet: "snippet" },
    makeResult,
    domainFilter
  );
}

/** A search text over Wikipedia's limit is the request's fault, so it cools no connection. */
function searchError(code: unknown): SearchEnvelopeError {
  return String(code).startsWith(QUERY_TOO_LONG)
    ? new SearchEnvelopeError(400, "the search query is too long for Wikipedia")
    : new SearchEnvelopeError(502);
}

/** Address of an article, or null when the answer does not describe a Wikipedia site. */
function articleUrl(
  general: { server?: unknown; articlepath?: unknown } | undefined,
  title: unknown
): string | null {
  const { server, articlepath } = general ?? {};
  if (typeof server !== "string" || !WIKIPEDIA_ORIGIN.test(server)) return null;
  if (typeof articlepath !== "string" || typeof title !== "string" || !title) return null;
  const path = encodeURI(title.replaceAll(" ", "_")).replace(/[?#]/g, encodeURIComponent);
  return server + articlepath.replace("$1", () => path);
}
