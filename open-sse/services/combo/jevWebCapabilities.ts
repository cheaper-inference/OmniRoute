/**
 * Helpers for Jev decision routing on `/v1/search` and `/v1/web/fetch` capability routes (#23979).
 *
 * Keeps web-endpoint state extraction and static provider descriptions free of secrets,
 * fetched page bodies, and `src/` imports (preserving the open-sse → src boundary ratchet).
 */

import { SEARCH_PROVIDERS } from "../../config/searchRegistry.ts";
import { extractPromptForJevState } from "./jevOrdering.ts";

type WebJevEndpoint = "search" | "web-fetch";

const SAFE_FETCH_QUERY_PARAM_RE =
  /^(?:page|p|section|tab|lang|locale|hl|gl|version|v|ver|id|slug|format|sort|order|offset|limit|cursor|q|query|search|topic|category|tag|filter|view|mode)$/i;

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

function isWebJevEndpoint(endpoint: unknown): endpoint is WebJevEndpoint {
  return endpoint === "search" || endpoint === "web-fetch";
}

/**
 * Drop the userinfo, the fragment and every query parameter that is not on the allowlist from a
 * fetch URL before it goes to the decision model. The path and the allowed parameters are sent as
 * they are, so a secret placed there still goes out.
 */
function sanitizeFetchUrlForJevState(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    parsed.username = "";
    parsed.password = "";
    parsed.hash = "";
    for (const key of [...parsed.searchParams.keys()]) {
      if (!SAFE_FETCH_QUERY_PARAM_RE.test(key)) {
        parsed.searchParams.delete(key);
      }
    }
    return parsed.toString();
  } catch {
    // Fallback if a non-standard URL string reaches here: strip userinfo, query, and fragment.
    return trimmed
      .replace(/^([a-zA-Z][a-zA-Z0-9+.-]*:\/\/)[^/@\s]+@/, "$1")
      .replace(/[?#][\s\S]*$/, "");
  }
}

/**
 * Build a bounded, secret-free decision state from a `/v1/search` or `/v1/web/fetch` body.
 * Reads only the search query (+ optional `search_type`) or sanitized fetch URL (+ optional `format`).
 * Never reads `provider_options`, API keys, headers, or fetched page contents.
 */
export function extractWebJevState(body: Record<string, unknown>): string | null {
  if (typeof body.query === "string") {
    return webState("search", body.search_type, body.query.trim());
  }
  if (typeof body.url === "string") {
    return webState("web-fetch", body.format, sanitizeFetchUrlForJevState(body.url));
  }
  return null;
}

function webState(endpoint: WebJevEndpoint, detail: unknown, text: string): string | null {
  if (!text) return null;
  const tag = typeof detail === "string" ? detail.trim() : "";
  return tag ? `[${endpoint}:${tag}] ${text}` : text;
}

type WebJevTargetLike = {
  provider?: string | null;
  providerId?: string | null;
  modelStr: string;
  label?: string | null;
};

/**
 * Describe a search or web-fetch route target using only its provider ID and a short
 * static capability/operator description — never connection IDs, account labels, or credentials.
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

type JevQuestion = {
  /** Text sent to the decision model. Empty means there is nothing to judge, so no call is made. */
  state: string;
  describeCandidate?: (target: WebJevTargetLike) => string;
  retainDeclaredFallbacks: boolean;
};

/**
 * What a Jev combo asks for this request. `capabilityRoute` is set only when the combo has its own
 * plan for the endpoint (`comboForEndpoint`). A combo that chose Jev just for chat reads only the
 * chat fields, so its searches and page fetches have nothing to send and keep the saved order.
 */
export function buildJevQuestion(
  capabilityRoute: unknown,
  body: Record<string, unknown>
): JevQuestion {
  if (!isWebJevEndpoint(capabilityRoute)) {
    return { state: extractPromptForJevState(body), retainDeclaredFallbacks: false };
  }
  return {
    state: extractWebJevState(body) ?? "",
    describeCandidate: (target) =>
      target.modelStr.startsWith("combo:")
        ? target.modelStr
        : describeWebJevCandidateLabel(target, capabilityRoute),
    retainDeclaredFallbacks: true,
  };
}
