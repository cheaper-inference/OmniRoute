/**
 * Epochal Live Search (https://docs.epochal.com/reference/search) for the unified search gateway.
 *
 * POST https://api.epochal.com/v1/search with the `x-api-key` header. Request: `query`,
 * `num_results` (1 to 20, capped at `maxMaxResults`) and optional
 * `domains` / `exclude_domains` (bare hosts). Response: `results[]` with `title`, `url`,
 * `snippet` and `published_at`.
 *
 * The key only ever goes to the fixed Epochal endpoint: no base URL override is honored,
 * and redirects are refused.
 */

import { EPOCHAL_SEARCH_PROVIDER_ID, EPOCHAL_SEARCH_URL } from "../../config/epochal.ts";
import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import type { SearchResult } from "../search.ts";
import { createDomainFilter, domainHost } from "./domainFilter.ts";

interface EpochalSearchParams {
  query: string;
  maxResults: number;
  token?: string;
  domainFilter?: string[];
}

type MakeResult = (
  providerId: string,
  item: {
    title: string;
    url: string;
    snippet: string;
    published_at?: string;
    source_type: string;
  },
  index: number,
  now: string
) => SearchResult;

/** Split a domainFilter into bare-host `domains` and `exclude_domains` lists. */
function epochalDomainLists(domainFilter?: string[]): { includes: string[]; excludes: string[] } {
  const includes: string[] = [];
  const excludes: string[] = [];
  for (const entry of domainFilter ?? []) {
    if (typeof entry !== "string") continue;
    const trimmed = entry.trim();
    const excluded = trimmed.startsWith("-");
    const host = domainHost(excluded ? trimmed.slice(1).trim() : trimmed);
    if (host) (excluded ? excludes : includes).push(host);
  }
  return { includes, excludes };
}

/**
 * Build the Live Search request against the fixed Epochal endpoint.
 * @param config - Registry entry (baseUrl deliberately ignored).
 * @param params - Query, result count (capped at `config.maxMaxResults`), API key and domain filter.
 */
export function buildEpochalSearchRequest(
  config: SearchProviderConfig,
  { query, maxResults, token, domainFilter }: EpochalSearchParams
): { url: string; init: RequestInit } {
  if (!token) throw new Error("Epochal Search requires an API key");
  const numResults = Math.min(Math.max(Math.trunc(maxResults) || 1, 1), config.maxMaxResults);
  const body: Record<string, unknown> = { query, num_results: numResults };
  const { includes, excludes } = epochalDomainLists(domainFilter);
  if (includes.length) body.domains = includes;
  if (excludes.length) body.exclude_domains = excludes;

  return {
    url: EPOCHAL_SEARCH_URL,
    init: {
      method: "POST",
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-api-key": token,
      },
      body: JSON.stringify(body),
    },
  };
}

/** Return the `results` array, or throw so a malformed envelope surfaces as 502, not empty success. */
function epochalResultRows(data: unknown): unknown[] {
  const rows =
    data && typeof data === "object" ? (data as { results?: unknown }).results : undefined;
  if (!Array.isArray(rows)) {
    throw new Error("Epochal Search returned an invalid response");
  }
  return rows;
}

/** Map one upstream row to the shared item shape, dropping non-HTTP(S) URLs. */
function toEpochalItem(row: unknown): {
  title: string;
  url: string;
  snippet: string;
  published_at?: string;
  source_type: string;
} | null {
  if (!row || typeof row !== "object") return null;
  const candidate = row as {
    url?: unknown;
    title?: unknown;
    snippet?: unknown;
    published_at?: unknown;
  };
  if (typeof candidate.url !== "string" || !/^https?:\/\//i.test(candidate.url)) return null;
  if (!URL.canParse(candidate.url)) return null;
  const url = candidate.url;
  return {
    url,
    title: typeof candidate.title === "string" && candidate.title ? candidate.title : url,
    snippet: typeof candidate.snippet === "string" ? candidate.snippet : "",
    published_at:
      typeof candidate.published_at === "string" && candidate.published_at
        ? candidate.published_at
        : undefined,
    source_type: "web",
  };
}

/**
 * Normalize an Epochal Live Search payload, keeping `published_at` and filtering domains.
 * `billedResults` counts every upstream row — what Epochal charges for — so extra-result
 * pricing still applies when a row is dropped here.
 * @param data - Raw parsed JSON from Epochal.
 * @param makeResult - Shared result factory from handlers/search.ts.
 * @param domainFilter - Optional caller domain include/exclude filter.
 */
export function normalizeEpochalSearchResponse(
  data: unknown,
  makeResult: MakeResult,
  domainFilter?: string[]
): { results: SearchResult[]; totalResults: null; billedResults: number } {
  const now = new Date().toISOString();
  const results: SearchResult[] = [];
  // A malformed include must still restrict results, as with the other adapters.
  const matchesDomain = createDomainFilter(domainFilter);
  const rows = epochalResultRows(data);

  for (const row of rows) {
    const item = toEpochalItem(row);
    if (!item || !matchesDomain(item.url)) continue;
    results.push(makeResult(EPOCHAL_SEARCH_PROVIDER_ID, item, results.length, now));
  }

  return { results, totalResults: null, billedResults: rows.length };
}
