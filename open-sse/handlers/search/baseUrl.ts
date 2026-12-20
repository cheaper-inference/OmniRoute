/**
 * Base-URL resolution for /v1/search — the trust decision, on its own.
 *
 * The two override sources are NOT equally trusted, and reading them through
 * one call is what produced GHSA-3f8g-pfh9-j687:
 *
 *   - `providerSpecificData` is the stored provider connection
 *     (`credentials?.providerSpecificData`) — OPERATOR config. Self-hosted
 *     SearXNG may use loopback/LAN. Firecrawl requires an explicit opt-in for
 *     private hosts. Cloud metadata stays blocked in both cases (GHSA-j7j4).
 *   - `providerOptions` is `body.provider_options` — CALLER input. Honored only
 *     by a provider that is keyless AND opted in via
 *     `allowClientBaseUrlOverride`. A keyed builder attaches the OPERATOR's key
 *     to whatever host this resolves to (`key=`/`api_key=` in the query for
 *     google-pse/searchapi, `X-API-Key`/`Authorization` for
 *     you.com/linkup/nimble/ollama), so a caller-chosen host would collect it —
 *     and a block-metadata check does nothing about that, because the attacker
 *     simply names their own public host.
 *     A caller base URL must also be PUBLIC: /v1/search can be called without a
 *     credential, so a caller host on loopback/LAN would let anyone make the server
 *     fetch internal services and read the answer back. Loopback/LAN instances go
 *     on the stored connection instead. See searchBaseUrlGuard().
 *
 * Full coverage: tests/unit/search-baseurl-client-override-3f8g.test.ts.
 */

import {
  isLoopbackHost,
  parseAndValidateNonMetadataUrl,
  parseAndValidatePublicUrl,
} from "@/shared/network/outboundUrlGuard";
import type { SearchProviderConfig } from "../../config/searchRegistry.ts";
import { getProviderOutboundGuard } from "../../executors/dispatchPin.ts";

interface BaseUrlParams {
  providerOptions?: Record<string, unknown>;
  providerSpecificData?: Record<string, unknown>;
}

type FirecrawlBaseUrlParams = Pick<BaseUrlParams, "providerSpecificData"> & { baseUrl?: string };

function nonBlankString(value: unknown): string | undefined {
  return typeof value === "string" ? value.trim() || undefined : undefined;
}

/** Read one string setting from a single source, so callers can distinguish trust. */
function readSetting(source: Record<string, unknown> | undefined, key: string): string | undefined {
  return nonBlankString(source?.[key]);
}

/** Select the Firecrawl override in request order and record who controls it. */
export function resolveFirecrawlBaseUrl(
  params: FirecrawlBaseUrlParams
): { url: string; operatorConfigured: boolean; fromEnv: boolean } | undefined {
  const envBaseUrl = nonBlankString(process.env.FIRECRAWL_BASE_URL);
  if (envBaseUrl) return { url: envBaseUrl, operatorConfigured: true, fromEnv: true };

  const callerBaseUrl = nonBlankString(params.baseUrl);
  if (callerBaseUrl) return { url: callerBaseUrl, operatorConfigured: false, fromEnv: false };

  const storedBaseUrl = readSetting(params.providerSpecificData, "baseUrl");
  return storedBaseUrl
    ? { url: storedBaseUrl, operatorConfigured: true, fromEnv: false }
    : undefined;
}

/** Refusal for a caller-supplied `provider_options.baseUrl` (GHSA-3f8g-pfh9-j687). */
export class SearchBaseUrlOverrideError extends Error {
  readonly code = "SEARCH_BASE_URL_OVERRIDE_REFUSED";
  constructor(providerId: string, fixedBaseUrl = false) {
    super(
      `provider_options.baseUrl is not accepted for search provider "${providerId}".` +
        (fixedBaseUrl ? "" : " Set the base URL on the provider connection instead.")
    );
    this.name = "SearchBaseUrlOverrideError";
  }
}

export function resolveSearchBaseUrl(config: SearchProviderConfig, params: BaseUrlParams): string {
  if (config.fixedBaseUrl) {
    if (readSetting(params.providerOptions, "baseUrl")) {
      throw new SearchBaseUrlOverrideError(config.id, true);
    }
    return config.baseUrl;
  }
  const operatorOverride = readSetting(params.providerSpecificData, "baseUrl");
  if (operatorOverride) {
    parseAndValidateNonMetadataUrl(operatorOverride);
    return operatorOverride.replace(/\/+$/, "");
  }

  const callerOverride = readSetting(params.providerOptions, "baseUrl");
  if (callerOverride) {
    if (!config.allowClientBaseUrlOverride || config.authType === "apikey") {
      throw new SearchBaseUrlOverrideError(config.id);
    }
    parseAndValidatePublicUrl(callerOverride);
    return callerOverride.replace(/\/+$/, "");
  }

  return config.baseUrl.replace(/\/+$/, "");
}

export type SearchUrlGuard = "public-only" | "local-only" | "block-metadata";

export function firecrawlSearchUrlGuard(): SearchUrlGuard {
  switch (getProviderOutboundGuard({ allowLocalByDefault: false })) {
    case "none":
      return "block-metadata";
    case "block-metadata":
      return "local-only";
    case "public-only":
      return "public-only";
  }
}

/**
 * FIRECRAWL_BASE_URL is set by whoever runs the server, so it follows the provider
 * outbound policy like any provider endpoint: its local-first default keeps a
 * self-hosted Firecrawl on loopback or LAN working without an opt-in, an explicit
 * OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS=false makes it public-only, and cloud metadata
 * stays blocked either way.
 */
function firecrawlEnvUrlGuard(): SearchUrlGuard {
  return getProviderOutboundGuard() === "public-only" ? "public-only" : "block-metadata";
}

/**
 * Guard for every hop of a request. Firecrawl uses public-only for the default
 * endpoint and caller URLs, and firecrawlEnvUrlGuard() for FIRECRAWL_BASE_URL. A URL
 * stored on the connection can opt into loopback or private hosts.
 */
export function searchBaseUrlGuard(
  config: SearchProviderConfig,
  params: BaseUrlParams & FirecrawlBaseUrlParams
): SearchUrlGuard {
  if (config.id === "firecrawl") {
    const selected = resolveFirecrawlBaseUrl(params);
    if (!selected?.operatorConfigured) return "public-only";
    return selected.fromEnv ? firecrawlEnvUrlGuard() : firecrawlSearchUrlGuard();
  }
  if (config.fixedBaseUrl) return "block-metadata";
  if (readSetting(params.providerSpecificData, "baseUrl")) return "block-metadata";
  return readSetting(params.providerOptions, "baseUrl") && config.allowClientBaseUrlOverride
    ? "public-only"
    : "block-metadata";
}

/** Apply the search host policy to a configured endpoint or redirect target. */
export function validateSearchUrl(url: string | URL, guard: SearchUrlGuard): URL {
  const parsedUrl = parseAndValidateNonMetadataUrl(url);
  if (
    guard === "block-metadata" ||
    (guard === "local-only" && isLoopbackHost(parsedUrl.hostname))
  ) {
    return parsedUrl;
  }
  return parseAndValidatePublicUrl(parsedUrl);
}

export function validateSearchRedirectUrl(url: URL, guard: SearchUrlGuard = "block-metadata"): URL {
  return validateSearchUrl(url, guard);
}
