import { DESEARCH_SEARCH_PROVIDER_ID } from "../../config/desearch.ts";
import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import type { SearchResult } from "../search.ts";
import { createDomainFilter } from "./domainFilter.ts";

interface DesearchSearchParams {
  query: string;
  offset?: number;
  token?: string;
}

type MakeResult = (
  providerId: string,
  item: { title: string; url: string; snippet: string },
  index: number,
  now: string
) => SearchResult;

export function buildDesearchSearchRequest(
  config: SearchProviderConfig,
  { query, offset = 0, token }: DesearchSearchParams
): { url: string; init: RequestInit } {
  if (!Number.isInteger(offset) || offset < 0 || offset > 100) {
    throw new Error("Desearch search offset must be an integer between 0 and 100");
  }

  const url = new URL(config.baseUrl);
  url.searchParams.set("query", query);
  if (offset > 0) url.searchParams.set("start", String(offset));

  return {
    url: url.toString(),
    init: {
      method: "GET",
      redirect: "error",
      headers: {
        Accept: "application/json",
        ...(token ? { [config.authHeader]: token } : {}),
      },
    },
  };
}

export function normalizeDesearchSearchResponse(
  data: unknown,
  makeResult: MakeResult,
  domainFilter?: string[]
): { results: SearchResult[]; totalResults: null } {
  const items =
    data && typeof data === "object" && "data" in data && Array.isArray(data.data) ? data.data : [];
  const now = new Date().toISOString();
  const results: SearchResult[] = [];
  const matchesDomain = createDomainFilter(domainFilter);

  for (const item of items) {
    if (!item || typeof item.link !== "string") continue;
    if (!/^https?:\/\//i.test(item.link) || !URL.canParse(item.link)) continue;
    if (!matchesDomain(item.link)) continue;
    results.push(
      makeResult(
        DESEARCH_SEARCH_PROVIDER_ID,
        {
          url: item.link,
          title: typeof item.title === "string" && item.title ? item.title : item.link,
          snippet: typeof item.snippet === "string" ? item.snippet : "",
        },
        results.length,
        now
      )
    );
  }

  return { results, totalResults: null };
}
