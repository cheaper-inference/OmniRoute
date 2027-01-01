// Web-search provider key validators + their per-provider request configs (serper, tavily, jina-reader,
// …). Extracted from validation.ts (god-file decomposition) — top-level functions/data with no
// dispatcher-state captures; behavior is byte-identical to the original inline defs.
import { SAFE_OUTBOUND_FETCH_PRESETS, safeOutboundFetch } from "@/shared/network/safeOutboundFetch";
import { FetchTimeoutError } from "@/shared/utils/fetchTimeout";
import { DEEPSEEK_SEARCH_URL } from "@omniroute/open-sse/config/deepseekSearch.ts";
import { EPOCHAL_SEARCH_URL } from "@omniroute/open-sse/config/epochal.ts";
import {
  dataforseoAuthorization,
  dataforseoEnvelopeStatus,
} from "@omniroute/open-sse/handlers/search/dataforseoSearch.ts";
import { mojeekEnvelopeStatus } from "@omniroute/open-sse/handlers/search/mojeekSearch.ts";
import { serpbaseEnvelopeStatus } from "@omniroute/open-sse/handlers/search/serpbaseSearch.ts";
import { getProviderOutboundGuard } from "@/shared/network/outboundUrlGuardPolicy";
import { withCustomUserAgent } from "./headers";
import { toValidationErrorResult, validationWrite } from "./transport";
import { recordValidationResponse } from "./upstreamRejection";
import {
  NIMBLE_CLIENT_SOURCE,
  NIMBLE_CLIENT_SOURCE_HEADER,
} from "@omniroute/open-sse/config/nimble.ts";
import {
  KEENABLE_API_BASE,
  KEENABLE_APP_TITLE,
  KEENABLE_TITLE_HEADER,
} from "@omniroute/open-sse/config/keenable.ts";
import {
  DESEARCH_API_BASE,
  DESEARCH_AUTH_HEADER,
  DESEARCH_SEARCH_PROVIDER_ID,
} from "@omniroute/open-sse/config/desearch.ts";
import {
  OLOSTEP_API_BASE,
  OLOSTEP_SEARCH_PROVIDER_ID,
} from "@omniroute/open-sse/config/olostep.ts";
import {
  AUTOMATIO_SEARCH_PROVIDER_ID,
  AUTOMATIO_SEARCH_URL,
} from "@omniroute/open-sse/config/automatio.ts";
import {
  UPAPI_AUTH_HEADER,
  UPAPI_SEARCH_PROVIDER_ID,
  UPAPI_SEARCH_URL,
} from "@omniroute/open-sse/config/upapi.ts";

// Providers whose HTTP 400 means "bad credentials", not a request-shape quirk. Google Custom
// Search answers 400 for an invalid API key (API_KEY_INVALID) and for an unknown Search Engine ID
// ("Request contains an invalid argument"), so the lenient < 500 policy below would report a wrong
// key/cx as valid. 429 stays valid on purpose: an exhausted quota still proves the key + cx work.
// Fixed messages only — the upstream body is never echoed (error sanitization rule).
const STRICT_BAD_REQUEST_ERRORS: Record<string, string> = {
  "google-pse-search": "Google PSE validation failed. Check the API key and Search Engine ID (cx).",
};

// Providers probed at a base URL the operator can save on the connection. A 404 there means the
// address is wrong, so the lenient < 500 policy below must not report it as a working key. (A
// redirect already fails: the probe never follows one.) Fixed messages only.
const STRICT_ENDPOINT_ERRORS: Record<string, string> = {
  "google-pse-search": "Google PSE validation failed. Check the base URL.",
  // The upAPI address is fixed, so a 404 means the endpoint moved, not that the key works.
  [UPAPI_SEARCH_PROVIDER_ID]: "upAPI validation failed. The search endpoint was not found.",
  // The Automatio address is fixed too, so a 404 never proves a key.
  [AUTOMATIO_SEARCH_PROVIDER_ID]: "Automatio validation failed. The search endpoint was not found.",
};

// Providers whose 403 can refuse where the request came from instead of the key. The key check is
// a search, and outside Fetch Epochal uses this type only for that:
// https://docs.epochal.com/docs/resources/errors. Fixed messages only.
const LOCATION_REFUSALS: Record<string, { type: string; error: string }> = {
  "epochal-search": {
    type: "url_not_allowed",
    error:
      "Epochal only serves requests from the United States for now, so it refused this request without checking the key.",
  },
};

/** The error for a 401 or 403: a rejected key, unless the provider refused the location. */
async function rejectedKeyError(response: Response, providerId = ""): Promise<string> {
  const refusal = response.status === 403 ? LOCATION_REFUSALS[providerId] : undefined;
  const body = refusal ? await response.json().catch(() => null) : null;
  return refusal && body?.error?.type === refusal.type ? refusal.error : "Invalid API key";
}

// Providers that answer HTTP 200 to every request and put the outcome in the body.
const ENVELOPE_STATUS: Record<string, (data: unknown) => number> = {
  "serpbase-search": serpbaseEnvelopeStatus,
  "dataforseo-search": dataforseoEnvelopeStatus,
  "mojeek-search": mojeekEnvelopeStatus,
};

/** The status an answer stands for, read from the body when the provider keeps it there. */
async function answerStatus(response: Response, url: string, providerId = ""): Promise<number> {
  const readEnvelope = response.ok ? ENVELOPE_STATUS[providerId] : undefined;
  if (!readEnvelope) return response.status;
  const body = await response.json().catch((error: Error) => {
    // A body that is not JSON has no status to read, which the readers count as a 502.
    if (error.name !== "AbortError") return null;
    const { timeoutMs } = SAFE_OUTBOUND_FETCH_PRESETS.validationWrite;
    throw new FetchTimeoutError(`Request to ${url} timed out after ${timeoutMs}ms`, timeoutMs, url);
  });
  return readEnvelope(body);
}

// Fixed message for a status the provider's strict policy rejects (400 bad request, 404 wrong
// endpoint), or undefined when the lenient policy below applies.
function strictStatusError(status: number, providerId?: string): string | undefined {
  if (!providerId) return undefined;
  if (status === 400) return STRICT_BAD_REQUEST_ERRORS[providerId];
  if (status === 404) return STRICT_ENDPOINT_ERRORS[providerId];
  return undefined;
}

// Base URL saved on the connection (trimmed, no trailing slashes), or the default.
function savedBaseUrlOr(providerSpecificData: any, fallback: string): string {
  const saved = providerSpecificData?.baseUrl;
  return typeof saved === "string" && saved.trim() ? saved.trim().replace(/\/+$/, "") : fallback;
}

export async function validateSearchProvider(
  url: string,
  init: RequestInit,
  providerSpecificData: any = {},
  isLocal: boolean = false,
  providerId?: string
): Promise<{ valid: boolean; error: string | null; unsupported: false }> {
  try {
    const response = await safeOutboundFetch(url, {
      ...SAFE_OUTBOUND_FETCH_PRESETS.validationWrite,
      guard: isLocal ? "none" : getProviderOutboundGuard(),
      ...withCustomUserAgent(init, providerSpecificData),
      // The preset's own timeout ends at the headers; this one also covers the body.
      signal: AbortSignal.timeout(SAFE_OUTBOUND_FETCH_PRESETS.validationWrite.timeoutMs),
    });
    // Uses its own outbound guard, so it bypasses fetchWithProxyFallback —
    // record the response explicitly for verdict refinement + the log line.
    await recordValidationResponse(url, response);
    const status = await answerStatus(response, url, providerId);
    if (status >= 200 && status < 300) return { valid: true, error: null, unsupported: false };
    if (status === 401 || status === 403) {
      const error = await rejectedKeyError(response, providerId);
      return { valid: false, error, unsupported: false };
    }
    const strictError = strictStatusError(status, providerId);
    if (strictError) return { valid: false, error: strictError, unsupported: false };
    // For provider setup we only need to confirm authentication passed.
    // Search providers may return non-auth statuses for exhausted credits,
    // rate limiting, or request-shape quirks while still accepting the key.
    if (status < 500 && providerId !== "aimlapi") {
      return { valid: true, error: null, unsupported: false };
    }
    return { valid: false, error: `Validation failed: ${status}`, unsupported: false };
  } catch (error: any) {
    return toValidationErrorResult(error);
  }
}

export const SEARCH_VALIDATOR_CONFIGS: Record<
  string,
  (apiKey: string, providerSpecificData?: any) => { url: string; init: RequestInit }
> = {
  "deepseek-search": (apiKey) => ({
    url: DEEPSEEK_SEARCH_URL,
    init: {
      method: "POST",
      redirect: "error",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ query: "DeepSeek", count: 1 }),
    },
  }),
  // One-result search so a wrong key cannot pass on an unexpected empty-query answer.
  "epochal-search": (apiKey) => ({
    url: EPOCHAL_SEARCH_URL,
    init: {
      method: "POST",
      redirect: "error",
      headers: { "Content-Type": "application/json", "x-api-key": apiKey },
      body: JSON.stringify({ query: "Epochal", num_results: 1 }),
    },
  }),
  // This endpoint checks the connection's key without running a billable tool.
  aimlapi: (apiKey) => ({
    url: "https://api.aimlapi.com/v1/key",
    init: {
      method: "GET",
      headers: { Accept: "application/json", Authorization: `Bearer ${apiKey}` },
    },
  }),
  "serper-search": (apiKey) => ({
    url: "https://google.serper.dev/search",
    init: {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-API-Key": apiKey },
      body: JSON.stringify({ q: "test", num: 1 }),
    },
  }),
  "brave-search": (apiKey) => ({
    url: "https://api.search.brave.com/res/v1/web/search?q=test&count=1",
    init: {
      method: "GET",
      headers: { Accept: "application/json", "X-Subscription-Token": apiKey },
    },
  }),
  "perplexity-search": (apiKey) => ({
    url: "https://api.perplexity.ai/search",
    init: {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ query: "test", max_results: 1 }),
    },
  }),
  "exa-search": (apiKey) => ({
    url: "https://api.exa.ai/search",
    init: {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": apiKey },
      body: JSON.stringify({ query: "test", numResults: 1 }),
    },
  }),
  "anysearch-search": (apiKey) => ({
    url: "https://api.anysearch.com/v1/search",
    init: {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ query: "test", max_results: 1 }),
    },
  }),
  "tavily-search": (apiKey) => ({
    url: "https://api.tavily.com/search",
    init: {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ query: "test", max_results: 1 }),
    },
  }),
  context7: (apiKey) => ({
    url: "https://context7.com/api/v1/search?query=test",
    init: {
      method: "GET",
      headers: { Accept: "application/json", Authorization: `Bearer ${apiKey}` },
    },
  }),
  "google-pse-search": (apiKey, providerSpecificData = {}) => {
    const cx = providerSpecificData?.cx;
    if (!cx || typeof cx !== "string") {
      throw new Error("Programmable Search Engine ID (cx) is required");
    }
    // Probe the address the search handler calls: a base URL saved on the connection
    // (providerSpecificData.baseUrl) replaces the default, as resolveSearchBaseUrl does at runtime.
    const baseUrl = savedBaseUrlOr(
      providerSpecificData,
      "https://www.googleapis.com/customsearch/v1"
    );
    return {
      url: `${baseUrl}?key=${encodeURIComponent(apiKey)}&cx=${encodeURIComponent(cx)}&q=test&num=1`,
      init: {
        method: "GET",
        headers: { Accept: "application/json" },
      },
    };
  },
  "nimble-search": (apiKey) => ({
    url: "https://sdk.nimbleway.com/v1/search",
    init: {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        [NIMBLE_CLIENT_SOURCE_HEADER]: NIMBLE_CLIENT_SOURCE,
      },
      body: JSON.stringify({
        query: "test",
        max_results: 1,
        search_depth: "lite",
      }),
    },
  }),
  // Deliberately incomplete body (no search_queries/objective) so the probe never runs a
  // real search: an accepted key answers with a request-validation 4xx (< 500 → valid),
  // a rejected key with 401/403. validateSearchProvider never follows redirects.
  "parallel-search": (apiKey) => ({
    url: "https://api.parallel.ai/v1/search",
    init: {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": apiKey },
      body: JSON.stringify({ mode: "fast" }),
    },
  }),
  "contextdev-search": (apiKey) => ({
    url: "https://api.context.dev/v1/search",
    init: {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ query: "test", limit: 1 }),
    },
  }),
  // Keyed endpoint only: an invalid key answers 401, a valid one runs a 1-result search.
  // The key goes to the fixed Keenable host; validateSearchProvider never follows redirects.
  "keenable-search": (apiKey) => ({
    url: `${KEENABLE_API_BASE}/v1/search`,
    init: {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": apiKey,
        [KEENABLE_TITLE_HEADER]: KEENABLE_APP_TITLE,
      },
      body: JSON.stringify({ query: "test", max_results: 1 }),
    },
  }),
  [DESEARCH_SEARCH_PROVIDER_ID]: (apiKey) => ({
    url: `${DESEARCH_API_BASE}/desearch/balance`,
    init: {
      method: "GET",
      headers: { Accept: "application/json", [DESEARCH_AUTH_HEADER]: apiKey },
    },
  }),
  // Body without a query, so the probe never runs (or bills) a search: an accepted key
  // answers 400 validation_error (< 500 → valid), a rejected key 401.
  [OLOSTEP_SEARCH_PROVIDER_ID]: (apiKey) => ({
    url: `${OLOSTEP_API_BASE}/v1/searches`,
    init: {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({}),
    },
  }),
  // A one-result search (1 upAPI unit): an invalid key answers 401, a valid one runs it.
  // The key goes to the fixed upAPI host; validateSearchProvider never follows redirects.
  [UPAPI_SEARCH_PROVIDER_ID]: (apiKey) => ({
    url: UPAPI_SEARCH_URL,
    init: {
      method: "POST",
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        [UPAPI_AUTH_HEADER]: apiKey,
      },
      body: JSON.stringify({ query: "test", maxResults: 1 }),
    },
  }),
  // One search (1 Automatio credit): an invalid key answers 401, a valid one runs it.
  // The key goes to the fixed Automatio host; validateSearchProvider never follows redirects.
  [AUTOMATIO_SEARCH_PROVIDER_ID]: (apiKey) => ({
    url: AUTOMATIO_SEARCH_URL,
    init: {
      method: "POST",
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ query: "test" }),
    },
  }),
  "linkup-search": (apiKey) => ({
    url: "https://api.linkup.so/v1/search",
    init: {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        q: "test",
        depth: "standard",
        outputType: "searchResults",
        maxResults: 1,
      }),
    },
  }),
  "searchapi-search": (apiKey) => ({
    url: `https://www.searchapi.io/api/v1/search?engine=google&q=test&api_key=${encodeURIComponent(
      apiKey
    )}`,
    init: {
      method: "GET",
      headers: { Accept: "application/json" },
    },
  }),
  "youcom-search": (apiKey) => ({
    url: "https://ydc-index.io/v1/search?query=test&count=1",
    init: {
      method: "GET",
      headers: { Accept: "application/json", "X-API-Key": apiKey },
    },
  }),
  "searxng-search": (apiKey, providerSpecificData = {}) => {
    const baseUrl =
      typeof providerSpecificData?.baseUrl === "string" && providerSpecificData.baseUrl.trim()
        ? providerSpecificData.baseUrl.trim().replace(/\/+$/, "")
        : "http://localhost:8888/search";
    const searchUrl = baseUrl.endsWith("/search") ? baseUrl : `${baseUrl}/search`;
    const headers: Record<string, string> = { Accept: "application/json" };
    if (apiKey) {
      headers["Authorization"] = `Bearer ${apiKey}`;
    }
    return {
      url: `${searchUrl}?q=test&format=json`,
      init: {
        method: "GET",
        headers,
      },
    };
  },
  "ollama-search": (apiKey) => ({
    url: "https://ollama.com/api/web_search",
    init: {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ query: "test", max_results: 1 }),
    },
  }),
  "x-search": (apiKey) => ({
    url: "https://api.x.ai/v1/responses",
    init: {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: "grok-4.6",
        stream: false,
        input: "test",
        tools: [{ type: "x_search" }],
      }),
    },
  }),
  "xquik-search": (apiKey) => ({
    url: "https://xquik.com/api/v1/x/tweets/search?q=test&limit=1",
    init: {
      method: "GET",
      headers: { Accept: "application/json", "x-api-key": apiKey },
    },
  }),
  "zai-search": (apiKey, providerSpecificData = {}) => {
    const baseUrl =
      typeof providerSpecificData?.baseUrl === "string" && providerSpecificData.baseUrl.trim()
        ? providerSpecificData.baseUrl.trim().replace(/\/+$/, "")
        : "https://api.z.ai/api/mcp/web_search_prime/mcp";
    return {
      url: baseUrl,
      init: {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          jsonrpc: "2.0",
          method: "tools/call",
          params: { name: "web_search_prime", arguments: { search_query: "test" } },
          id: 1,
        }),
      },
    };
  },
  "serpsearch-search": (apiKey) => ({
    url: "https://api.serpsearch.com/api/v1/search?query=test",
    init: {
      method: "GET",
      headers: { Accept: "application/json", Authorization: `Bearer ${apiKey}` },
    },
  }),
  // Reads the credit balance, so the check never spends credits.
  outcrawl: (apiKey) => ({
    url: "https://api.outcrawl.ai/v1/credits",
    init: {
      method: "GET",
      headers: { Accept: "application/json", Authorization: `Bearer ${apiKey}` },
    },
  }),
  // Reads the credit balance, so the check never spends credits.
  "serpbase-search": (apiKey) => ({
    url: "https://api.serpbase.dev/account/credits",
    init: { method: "GET", headers: { Accept: "application/json", "X-API-Key": apiKey } },
  }),
  fastcrw: (apiKey) => ({
    url: "https://api.fastcrw.com/v1/search",
    init: {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ query: "test", limit: 1 }),
    },
  }),
  // Reports the key's own status, so the check never spends credits.
  "apiserpent-search": (apiKey) => ({
    url: "https://apiserpent.com/api/status",
    init: { method: "GET", headers: { Accept: "application/json", "X-API-Key": apiKey } },
  }),
  // Reads the account data, which DataForSEO does not charge for.
  "dataforseo-search": (apiKey) => ({
    url: "https://api.dataforseo.com/v3/appendix/user_data",
    init: {
      method: "GET",
      headers: { Accept: "application/json", Authorization: dataforseoAuthorization(apiKey) },
    },
  }),
  // Mojeek documents no route that only reads the account: the check is a search for one result.
  "mojeek-search": (apiKey) => ({
    url: `https://api.mojeek.com/search?${new URLSearchParams({ q: "test", fmt: "json", t: "1", api_key: apiKey })}`,
    init: { method: "GET", headers: { Accept: "application/json" } },
  }),
  // ── Web-fetch providers (#4401) ──
  // firecrawl / jina-reader were added as webFetch-kind providers in #2645 with their
  // own executors but no validator, so the dashboard "Validate" step returned
  // "Provider validation not supported" and accounts could not be added through the UI.
  // Probe each provider's real fetch endpoint with the same Bearer auth the executor
  // uses; validateSearchProvider maps 200/<500 → valid, 401/403 → invalid key,
  // >=500 → failure (a credit-exhausted / rate-limited key still validates).
  firecrawl: (apiKey, providerSpecificData = {}) => {
    const envBase = process.env.FIRECRAWL_BASE_URL?.trim();
    const baseUrl = envBase
      ? envBase.replace(/\/+$/, "")
      : typeof providerSpecificData?.baseUrl === "string" && providerSpecificData.baseUrl.trim()
        ? providerSpecificData.baseUrl.trim().replace(/\/+$/, "")
        : "https://api.firecrawl.dev";
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (apiKey) {
      headers["Authorization"] = `Bearer ${apiKey}`;
    }
    return {
      url: `${baseUrl}/v2/scrape`,
      init: {
        method: "POST",
        headers,
        body: JSON.stringify({ url: "https://example.com", formats: ["markdown"] }),
      },
    };
  },
  "jina-reader": (apiKey) => ({
    url: "https://r.jina.ai/https://example.com",
    init: {
      method: "GET",
      headers: { Authorization: `Bearer ${apiKey}` },
    },
  }),
  tinyfish: (apiKey) => ({
    url: "https://api.fetch.tinyfish.ai",
    init: {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-API-Key": apiKey },
      body: JSON.stringify({ urls: ["https://example.com"], format: "markdown" }),
    },
  }),
};
