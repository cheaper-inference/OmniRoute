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
  parseAndValidateNonMetadataUrl,
  parseAndValidatePublicUrl,
} from "@/shared/network/outboundUrlGuard";
import { getProviderOutboundGuard } from "@/shared/network/outboundUrlGuardPolicy";
import type { SearchProviderConfig } from "../../config/searchRegistry.ts";

interface BaseUrlParams {
  providerOptions?: Record<string, unknown>;
  providerSpecificData?: Record<string, unknown>;
}

/** Read one string setting from a SINGLE source, so callers can distinguish trust. */
function readSetting(source: Record<string, unknown> | undefined, key: string): string | undefined {
  const value = source?.[key];
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined;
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

export type SearchUrlGuard = "public-only" | "block-metadata";

export function firecrawlSearchUrlGuard(): SearchUrlGuard {
  // Require an explicit opt-in for Firecrawl and keep the search metadata block in either mode.
  return getProviderOutboundGuard({ allowLocalByDefault: false }) === "public-only"
    ? "public-only"
    : "block-metadata";
}

/**
 * Guard for every hop of a request. Caller-supplied URLs use public-only;
 * Firecrawl also uses it unless an operator opts into private hosts.
 */
export function searchBaseUrlGuard(
  config: SearchProviderConfig,
  params: BaseUrlParams
): SearchUrlGuard {
  if (config.id === "firecrawl") return firecrawlSearchUrlGuard();
  if (config.fixedBaseUrl) return "block-metadata";
  if (readSetting(params.providerSpecificData, "baseUrl")) return "block-metadata";
  return readSetting(params.providerOptions, "baseUrl") && config.allowClientBaseUrlOverride
    ? "public-only"
    : "block-metadata";
}

/** Apply the search host policy to a configured endpoint or redirect target. */
export function validateSearchUrl(url: string | URL, guard: SearchUrlGuard): URL {
  return guard === "public-only"
    ? parseAndValidatePublicUrl(url)
    : parseAndValidateNonMetadataUrl(url);
}
