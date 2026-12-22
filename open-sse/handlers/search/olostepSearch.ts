/**
 * Olostep Search (https://docs.olostep.com/features/search) for the unified search gateway.
 *
 * POST https://api.olostep.com/v1/searches with a Bearer key. Request: `query`, `limit`
 * (1 to 25) and optional `include_domains` / `exclude_domains` (bare hosts). Response:
 * `result.links[]` with `url`, `title` and `description`.
 *
 * The key only ever goes to the registry URL: no base URL override is honored, and
 * redirects are refused.
 */

import { OLOSTEP_SEARCH_PROVIDER_ID } from "../../config/olostep.ts";
import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import type { SearchResult } from "../search.ts";
import { createDomainFilter, domainHost } from "./domainFilter.ts";

interface OlostepSearchParams {
  query: string;
  maxResults: number;
  token?: string;
  domainFilter?: string[];
}

type MakeResult = (
  providerId: string,
  item: { title: string; url: string; snippet: string },
  index: number,
  now: string
) => SearchResult;

/** Bare hosts for Olostep's include/exclude lists. Unparseable entries are left out. */
function olostepDomainLists(domainFilter?: string[]): { includes: string[]; excludes: string[] } {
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

export function buildOlostepSearchRequest(
  config: SearchProviderConfig,
  { query, maxResults, token, domainFilter }: OlostepSearchParams
): { url: string; init: RequestInit } {
  const limit = Math.min(Math.max(Math.trunc(maxResults) || 1, 1), config.maxMaxResults);
  const body: Record<string, unknown> = { query, limit };
  const { includes, excludes } = olostepDomainLists(domainFilter);
  if (includes.length) body.include_domains = includes;
  if (excludes.length) body.exclude_domains = excludes;

  return {
    url: config.baseUrl,
    init: {
      method: "POST",
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(body),
    },
  };
}

export function normalizeOlostepSearchResponse(
  data: unknown,
  makeResult: MakeResult,
  domainFilter?: string[]
): { results: SearchResult[]; totalResults: null } {
  const result =
    data && typeof data === "object" && "result" in data && data.result
      ? (data.result as { links?: unknown })
      : null;
  const links = result && Array.isArray(result.links) ? result.links : [];
  const now = new Date().toISOString();
  const results: SearchResult[] = [];
  // A malformed include must still restrict results, as with the other adapters.
  const matchesDomain = createDomainFilter(domainFilter);

  for (const link of links) {
    if (!link || typeof link.url !== "string") continue;
    if (!/^https?:\/\//i.test(link.url) || !URL.canParse(link.url)) continue;
    if (!matchesDomain(link.url)) continue;
    results.push(
      makeResult(
        OLOSTEP_SEARCH_PROVIDER_ID,
        {
          url: link.url,
          title: typeof link.title === "string" && link.title ? link.title : link.url,
          snippet: typeof link.description === "string" ? link.description : "",
        },
        results.length,
        now
      )
    );
  }

  return { results, totalResults: null };
}
