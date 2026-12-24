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
  return provider === "context7" ? CONTEXT7_PROBE_URL : buildCapabilityFetchProbeUrl();
}

/** The steps a combo's route holds before projection, or an empty list. */
function routeSteps(combo: ComboLike, endpoint: CapabilityProbeEndpoint): unknown[] {
  const routes = combo.routes;
  if (!routes || typeof routes !== "object") return [];
  const route = (routes as Record<string, unknown>)[endpoint];
  if (!route || typeof route !== "object") return [];
  const models = (route as Record<string, unknown>).models;
  return Array.isArray(models) ? models : [];
}

export type CapabilityRouteProbeResolution = {
  /** Every target of the probeable routes, in route order. */
  targets: CapabilityRouteTarget[];
  /** A schedule kept at least one step out of its route. */
  hasScheduleExclusions: boolean;
  /** Probeable route endpoints that hold configured steps before projection. */
  configuredEndpoints: CapabilityProbeEndpoint[];
};

/**
 * Resolve the probeable targets and say why a configured route may have none: a schedule
 * window, or steps the endpoint cannot serve.
 */
export function resolveCapabilityRouteProbe(
  combo: ComboLike,
  allCombos: ComboLike[]
): CapabilityRouteProbeResolution {
  const targets: CapabilityRouteTarget[] = [];
  const configuredEndpoints: CapabilityProbeEndpoint[] = [];
  let hasScheduleExclusions = false;
  for (const endpoint of CAPABILITY_PROBE_ENDPOINTS) {
    const raw = routeSteps(combo, endpoint);
    if (raw.length > 0) configuredEndpoints.push(endpoint);
    const projected = projectComboForEndpoint(combo, allCombos, endpoint);
    if (projected.hasScheduleExclusions) hasScheduleExclusions = true;
    if (projected.combo.models.length === 0) continue;
    for (const target of resolveNestedComboTargets(projected.combo, projected.allCombos)) {
      targets.push({ endpoint, target });
    }
  }
  return { targets, hasScheduleExclusions, configuredEndpoints };
}

/** Every target of the probeable capability routes, in route order. */
export function resolveCapabilityRouteTargets(
  combo: ComboLike,
  allCombos: ComboLike[]
): CapabilityRouteTarget[] {
  return resolveCapabilityRouteProbe(combo, allCombos).targets;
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
    body: { url: fetchProbeUrlFor(target.provider), provider: target.provider, format: "markdown" },
  };
}

/** Provider the endpoint says answered, when the body names one. */
export function capabilityProbeResponseProvider(body: unknown): string | null {
  const record = body && typeof body === "object" ? (body as Record<string, unknown>) : null;
  return record && typeof record.provider === "string" && record.provider ? record.provider : null;
}

/**
 * Short text describing a healthy probe response, or "" when the body is not a usable answer.
 *
 * Search: a well-formed `results` array is the health signal. The probe query is nonsense, so a
 * healthy provider may legitimately return zero results; that is not a failure.
 * Fetch: the page body (or its link list) must be non-empty. A response that only echoes the URL
 * says the provider answered but not that it fetched anything.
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
