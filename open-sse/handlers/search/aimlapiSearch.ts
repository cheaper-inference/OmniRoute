import { z } from "zod";

import { AIMLAPI_SEARCH_PROVIDER_ID, AIMLAPI_TOOLBOX_URL } from "../../config/aimlapiToolbox.ts";
import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import { aimlapiCompletedRunSchema, aimlapiToolRequest } from "../../utils/aimlapiToolbox.ts";
import type { SearchResult } from "../search.ts";

const FRESHNESS: Readonly<Record<string, string>> = {
  day: "last_24_hours",
  week: "last_week",
  month: "last_month",
  year: "last_year",
};

interface SearchOptions {
  query: string;
  maxResults: number;
  token?: string;
  country?: string;
  timeRange?: string;
  domainFilter?: string[];
}

type MakeResult = (
  providerId: string,
  item: { url: string; title?: string; snippet?: string; full_text?: string; text_format: string },
  index: number,
  now: string
) => SearchResult;

const searchHitSchema = z.object({
  url: z.httpUrl(),
  title: z.string().optional(),
  description: z.string().optional(),
  markdown: z.object({ markdown: z.string() }).nullish(),
});

const searchRunSchema = aimlapiCompletedRunSchema.extend({
  output: z.object({ results: z.array(z.unknown()) }),
});

export function buildAimlapiSearchRequest(
  { maxMaxResults }: SearchProviderConfig,
  { query, maxResults, country, timeRange, domainFilter = [], token }: SearchOptions
) {
  if (!token) throw new Error("AI/ML API credentials are required");
  const includeDomains = domainFilter.filter((domain) => !domain.startsWith("-"));
  const excludeDomains = domainFilter
    .filter((domain) => domain.startsWith("-"))
    .map((domain) => domain.slice(1));
  const freshness =
    timeRange && Object.hasOwn(FRESHNESS, timeRange) ? FRESHNESS[timeRange] : undefined;
  const input = {
    query,
    numResults: Math.min(maxResults, maxMaxResults),
    includeDomains: includeDomains.length ? includeDomains : undefined,
    excludeDomains: excludeDomains.length ? excludeDomains : undefined,
    country: country?.toLowerCase(),
    freshness,
  };
  return {
    url: AIMLAPI_TOOLBOX_URL,
    init: aimlapiToolRequest("context_dev__web_search", input, token),
  };
}

export function normalizeAimlapiSearchResponse(data: unknown, makeResult: MakeResult) {
  const run = searchRunSchema.safeParse(data);
  if (!run.success) throw new Error("AI/ML API returned an incomplete or invalid search result");

  const results: SearchResult[] = [];
  const now = new Date().toISOString();
  for (const item of run.data.output.results) {
    const hit = searchHitSchema.safeParse(item);
    if (!hit.success) continue;
    const { url, title, description, markdown } = hit.data;
    results.push(
      makeResult(
        AIMLAPI_SEARCH_PROVIDER_ID,
        {
          url,
          title,
          snippet: description,
          full_text: markdown?.markdown,
          text_format: "markdown",
        },
        results.length,
        now
      )
    );
  }
  return { results, totalResults: null };
}
