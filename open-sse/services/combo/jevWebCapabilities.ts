/**
 * Helpers for Jev decision routing on `/v1/search` and `/v1/web/fetch` capability routes (#23979).
 *
 * Keeps web-endpoint state extraction and static provider descriptions free of secrets,
 * fetched page bodies, and `src/` imports (preserving the open-sse → src boundary ratchet).
 */

import { SEARCH_PROVIDERS } from "../../config/searchRegistry.ts";

export type WebJevEndpoint = "search" | "web-fetch";

const SECRET_QUERY_PARAM_RE =
  /^(?:api[_-]?key|access[_-]?token|auth[_-]?token|token|secret|password|passwd|pwd|key|sig|signature|x-api-key|authorization|client_secret)$/i;

const WEB_FETCH_PROVIDER_DESCRIPTIONS: Readonly<Record<string, string>> = Object.freeze({
  firecrawl: "Firecrawl — full-page web scraping and JS-rendered markdown/HTML extraction",
  "jina-reader": "Jina Reader — fast clean markdown extraction for articles and docs",
  "tavily-search": "Tavily Extract — structured web page content extraction",
  tinyfish: "TinyFish — high-volume URL fetching and page extraction",
  "anysearch-search": "AnySearch — general web page fetch and text extraction",
  context7: "Context7 — library and framework documentation reference fetch",
  "nimble-search": "Nimble — live web page retrieval and structured parsing",
  "parallel-search": "Parallel — parallel web page content extraction",
  "keenable-search": "Keenable — enterprise web page fetch and indexing",
  "deepseek-search": "DeepSeek Fetch — markdown-only web content extraction",
  aimlapi: "AI/ML API — toolbox web page fetch and extraction",
});

export function isWebJevEndpoint(endpoint: unknown): endpoint is WebJevEndpoint {
  return endpoint === "search" || endpoint === "web-fetch";
}

/**
 * Strip URL userinfo credentials and redact secret-looking query parameters so a
 * fetch URL sent to the decision model never leaks embedded tokens or passwords.
 */
export function sanitizeFetchUrlForJevState(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    parsed.username = "";
    parsed.password = "";
    for (const key of [...parsed.searchParams.keys()]) {
      if (SECRET_QUERY_PARAM_RE.test(key)) {
        parsed.searchParams.set(key, "[REDACTED]");
      }
    }
    return parsed.toString();
  } catch {
    // Fallback if a non-standard URL string reaches here: strip userinfo before `@` in authority.
    return trimmed.replace(/^([a-zA-Z][a-zA-Z0-9+.-]*:\/\/)[^/@\s]+@/, "$1");
  }
}

/**
 * Build a bounded, secret-free decision state from a `/v1/search` or `/v1/web/fetch` body.
 * Reads only the search query (+ optional `search_type`) or sanitized fetch URL (+ optional `format`).
 * Never reads `provider_options`, API keys, headers, or fetched page contents.
 */
export function extractWebJevState(body: Record<string, unknown>): string | null {
  if (typeof body.query === "string") {
    const query = body.query.trim();
    if (!query) return null;
    const searchType =
      typeof body.search_type === "string" && body.search_type.trim().length > 0
        ? body.search_type.trim()
        : null;
    return searchType ? `[search:${searchType}] ${query}` : query;
  }

  if (typeof body.url === "string") {
    const cleanUrl = sanitizeFetchUrlForJevState(body.url);
    if (!cleanUrl) return null;
    const format =
      typeof body.format === "string" && body.format.trim().length > 0 ? body.format.trim() : null;
    return format ? `[web-fetch:${format}] ${cleanUrl}` : cleanUrl;
  }

  return null;
}

export type WebJevTargetLike = {
  provider?: string | null;
  providerId?: string | null;
  modelStr: string;
  label?: string | null;
};

/**
 * Describe a search or web-fetch route target using only its provider ID and a short
 * static capability/operator description — never connection IDs or credentials.
 */
export function describeWebJevCandidateLabel(
  target: WebJevTargetLike,
  endpoint: WebJevEndpoint
): string {
  const providerId = (
    target.providerId ||
    target.provider ||
    target.modelStr.split("/")[0] ||
    target.modelStr
  ).trim();
  const customLabel = typeof target.label === "string" ? target.label.trim() : "";
  if (customLabel) {
    return customLabel.startsWith(providerId) ? customLabel : `${providerId} — ${customLabel}`;
  }

  if (endpoint === "search") {
    const entry = Object.hasOwn(SEARCH_PROVIDERS, providerId)
      ? SEARCH_PROVIDERS[providerId]
      : undefined;
    if (entry) {
      const types = entry.searchTypes.length > 0 ? entry.searchTypes.join(", ") : "web";
      const cost = entry.costPerQuery > 0 ? `$${entry.costPerQuery}/query` : "free or self-hosted";
      return `${entry.id} — ${entry.name} (types: ${types}; ${cost})`;
    }
    return `${providerId} — web search provider`;
  }

  return (
    (Object.hasOwn(WEB_FETCH_PROVIDER_DESCRIPTIONS, providerId)
      ? WEB_FETCH_PROVIDER_DESCRIPTIONS[providerId]
      : undefined) ?? `${providerId} — web-fetch provider`
  );
}
