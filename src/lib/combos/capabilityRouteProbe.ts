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
import { resolveComboProviderId } from "@omniroute/open-sse/services/combo/comboStructure.ts";
import type { ComboLike, ResolvedComboTarget } from "@omniroute/open-sse/services/combo/types.ts";

/** Capability routes with a probe endpoint of their own. */
export const CAPABILITY_PROBE_ENDPOINTS = ["search", "web-fetch"] as const;
export type CapabilityProbeEndpoint = (typeof CAPABILITY_PROBE_ENDPOINTS)[number];

export type CapabilityRouteTarget = {
  endpoint: CapabilityProbeEndpoint;
  target: ResolvedComboTarget;
};

const CAPABILITY_SEARCH_PROBE_QUERY = "OmniRoute combo test";
const CAPABILITY_FETCH_PROBE_URL = "https://example.com";
/** context7 takes a library reference, not a page URL (see executors/context7-fetch.ts). */
const CONTEXT7_PROBE_URL = "https://context7.com/reactjs/react.dev";

/**
 * Unique probe query. /v1/search caches by query + provider for the provider's cacheTTLMs and
 * reads no no-cache header, so a constant query would be answered from cache on a repeat test.
 */
function buildCapabilitySearchProbeQuery(): string {
  return `${CAPABILITY_SEARCH_PROBE_QUERY} ${randomUUID().slice(0, 8)}`;
}

/** Unique fetch URL: a provider may cache a page by URL, so vary a harmless query parameter. */
function buildCapabilityFetchProbeUrl(): string {
  return `${CAPABILITY_FETCH_PROBE_URL}/?omniroute-probe=${randomUUID().slice(0, 8)}`;
}

function fetchProbeUrlFor(provider: string): string {
  return resolveComboProviderId(provider) === "context7"
    ? CONTEXT7_PROBE_URL
    : buildCapabilityFetchProbeUrl();
}

export type CapabilityRouteProbeResolution = {
  /** Every target of the probeable routes, in route order. */
  targets: CapabilityRouteTarget[];
  /** A schedule kept at least one step out of its route. */
  hasScheduleExclusions: boolean;
};

/** Resolve the probeable targets and say whether a schedule emptied any route. */
export function resolveCapabilityRouteProbe(
  combo: ComboLike,
  allCombos: ComboLike[]
): CapabilityRouteProbeResolution {
  const targets: CapabilityRouteTarget[] = [];
  let hasScheduleExclusions = false;
  for (const endpoint of CAPABILITY_PROBE_ENDPOINTS) {
    const projected = projectComboForEndpoint(combo, allCombos, endpoint);
    if (projected.hasScheduleExclusions) hasScheduleExclusions = true;
    if (projected.combo.models.length === 0) continue;
    for (const target of resolveNestedComboTargets(projected.combo, projected.allCombos)) {
      targets.push({ endpoint, target });
    }
  }
  return { targets, hasScheduleExclusions };
}

/** Path and body of the internal request that probes one capability target. */
export function buildCapabilityProbeRequest(
  endpoint: CapabilityProbeEndpoint,
  provider: string
): { path: string; body: Record<string, unknown> } {
  if (endpoint === "search") {
    return {
      path: "/v1/search",
      body: {
        query: buildCapabilitySearchProbeQuery(),
        provider,
        max_results: 1,
      },
    };
  }
  return {
    path: "/v1/web/fetch",
    // /v1/web/fetch validates provider against WEB_FETCH_PROVIDERS (z.enum), so an alias
    // such as `keenable` must be canonicalized to `keenable-search` like normal dispatch.
    body: {
      url: fetchProbeUrlFor(provider),
      provider: resolveComboProviderId(provider),
      format: "markdown",
    },
  };
}

/** Provider the endpoint says answered, when the body names one. */
export function capabilityProbeResponseProvider(body: unknown): string | null {
  const record = body && typeof body === "object" ? (body as Record<string, unknown>) : null;
  return record && typeof record.provider === "string" && record.provider ? record.provider : null;
}

/**
 * Short text describing a healthy probe response, or "" when the body is not a usable answer.
 * An empty `results` array is healthy — the probe query is nonsense; a fetch that only echoes
 * its URL is not.
 */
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
  if (typeof record.content === "string" && record.content.trim().length > 0) {
    return `${record.content.length} chars`;
  }
  if (Array.isArray(record.links) && record.links.length > 0) {
    return `${record.links.length} links`;
  }
  return "";
}
