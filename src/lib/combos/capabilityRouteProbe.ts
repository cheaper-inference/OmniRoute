/**
 * Combo test probes for capability routes.
 *
 * A combo may serve only non-chat routes (`routes.search`, `routes["web-fetch"]`, …) and hold no
 * chat models. POST /api/combos/test probes chat targets through /v1/chat/completions; these
 * helpers resolve the targets of the routes that have a native probe endpoint and build the
 * request each one is tested with.
 */
import { randomUUID } from "node:crypto";
import { projectComboForEndpoint } from "@omniroute/open-sse/services/combo/endpointCapabilities.ts";
import { resolveNestedComboTargets } from "@omniroute/open-sse/services/combo.ts";
import type { ComboLike, ResolvedComboTarget } from "@omniroute/open-sse/services/combo/types.ts";

/** Capability routes with a probe endpoint of their own. */
export const CAPABILITY_PROBE_ENDPOINTS = ["search", "web-fetch"] as const;
export type CapabilityProbeEndpoint = (typeof CAPABILITY_PROBE_ENDPOINTS)[number];

export type CapabilityRouteTarget = {
  endpoint: CapabilityProbeEndpoint;
  target: ResolvedComboTarget;
};

/** Query sent to /v1/search for a search target. */
export const CAPABILITY_SEARCH_PROBE_QUERY = "OmniRoute combo test";
/** URL sent to /v1/web/fetch for a fetch target. */
export const CAPABILITY_FETCH_PROBE_URL = "https://example.com";

/**
 * Unique probe query. /v1/search caches by query + provider for the provider's cacheTTLMs and
 * reads no no-cache header, so a constant query would be answered from cache on a repeat test.
 */
export function buildCapabilitySearchProbeQuery(): string {
  return `${CAPABILITY_SEARCH_PROBE_QUERY} ${randomUUID().slice(0, 8)}`;
}

/** Every target of the probeable capability routes, in route order. */
export function resolveCapabilityRouteTargets(
  combo: ComboLike,
  allCombos: ComboLike[]
): CapabilityRouteTarget[] {
  const resolved: CapabilityRouteTarget[] = [];
  for (const endpoint of CAPABILITY_PROBE_ENDPOINTS) {
    const projected = projectComboForEndpoint(combo, allCombos, endpoint);
    if (projected.combo.models.length === 0) continue;
    for (const target of resolveNestedComboTargets(projected.combo, projected.allCombos)) {
      resolved.push({ endpoint, target });
    }
  }
  return resolved;
}

/** Path and body of the internal request that probes one capability target. */
export function buildCapabilityProbeRequest(
  endpoint: CapabilityProbeEndpoint,
  target: ResolvedComboTarget
): { path: string; body: Record<string, unknown> } {
  if (endpoint === "search") {
    return {
      path: "/v1/search",
      body: {
        query: buildCapabilitySearchProbeQuery(),
        provider: target.provider,
        max_results: 1,
      },
    };
  }
  return {
    path: "/v1/web/fetch",
    body: { url: CAPABILITY_FETCH_PROBE_URL, provider: target.provider, format: "markdown" },
  };
}

/** Short text describing a healthy probe response, or "" when the body is not a usable answer. */
export function capabilityProbeResponseText(
  endpoint: CapabilityProbeEndpoint,
  body: unknown
): string {
  const record = body && typeof body === "object" ? (body as Record<string, unknown>) : null;
  if (!record) return "";
  if (endpoint === "search") {
    if (!Array.isArray(record.results)) return "";
    return `${record.results.length} result${record.results.length === 1 ? "" : "s"}`;
  }
  if (typeof record.content === "string") return `${record.content.length} chars`;
  if (Array.isArray(record.links)) return `${record.links.length} links`;
  return typeof record.url === "string" ? "ok" : "";
}
