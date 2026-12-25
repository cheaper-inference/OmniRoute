import type { SearchResult } from "../search.ts";
import { createDomainFilter } from "./domainFilter.ts";
import { validSearchResultUrl } from "./resultFilters.ts";

export type MakeSearchResult = (
  providerId: string,
  item: { title: string; url: string; snippet: string },
  index: number,
  now: string
) => SearchResult;

/** Names of the upstream fields that hold a result's link and excerpt. */
interface OrganicFields {
  url: string;
  snippet: string;
}

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

export interface OrganicPage {
  results: SearchResult[];
  totalResults: null;
  /** Results the provider returned, which is what it charges for. */
  billedResults: number;
  /** Cost field of the provider's own answer, unchecked. */
  reportedCostUsd?: unknown;
}

/** Maps an upstream result list. Unusable links and filtered domains are dropped. */
export function normalizeOrganicResults(
  providerId: string,
  items: unknown,
  fields: OrganicFields,
  makeResult: MakeSearchResult,
  domainFilter?: string[]
): OrganicPage {
  const now = new Date().toISOString();
  const matchesDomain = createDomainFilter(domainFilter);
  const results: SearchResult[] = [];

  const list = Array.isArray(items) ? items : [];
  for (const item of list) {
    const url = item?.[fields.url];
    if (!validSearchResultUrl(url) || !matchesDomain(url)) continue;
    results.push(
      makeResult(
        providerId,
        { url, title: text(item.title) || url, snippet: text(item[fields.snippet]) },
        results.length,
        now
      )
    );
  }
  return { results, totalResults: null, billedResults: list.length };
}

/** Language for an API that takes two letters only: "pt-BR" is "pt", and "fil" is not sent. */
export function twoLetterLanguage(language = ""): string | undefined {
  return /^([a-z]{2})(?:-|$)/i.exec(language)?.[1].toLowerCase();
}

/**
 * One-based page that holds `offset` when the upstream page size is fixed at ten. An offset
 * inside a page returns that whole page, so no result is skipped.
 */
export function tenResultPage(offset = 0): number {
  return Math.floor(Math.max(0, offset) / 10) + 1;
}

/** First letter of the time range (h, d, w, m, y), as Google's `qdr` filter writes it. */
export function timeRangeLetter(timeRange?: string): string | undefined {
  return timeRange && timeRange !== "any" ? timeRange[0] : undefined;
}
