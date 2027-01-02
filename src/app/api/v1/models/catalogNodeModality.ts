import {
  classifyModelSupportedEndpoints,
  defaultEndpointsForProviderNodeApiType,
} from "@/shared/constants/modelSupportedEndpoints";
import {
  isProviderNodePrefixReserved,
  mapNodeIdsByPrefix,
  type CompatibleNodeLike,
} from "@/lib/providerNodePrefixes";
import { customEndpointsYieldToDiscovered } from "@/lib/providers/modelMetadataPrecedence";
import type { KeptPrefixOwners } from "@/lib/modelCapabilityResolutionSnapshot";
import { resolveProviderAlias } from "@omniroute/open-sse/services/model";
import { createCanonicalProviderResolver, type AliasMaps } from "./catalogProviderMaps";

// Provider-node modality helpers for the unified model catalog: a node typed
// `embeddings`/`rerank` (or an audio/image type) serves exactly that modality, so its
// model rows must not fall back to the historical `["chat"]` default when they carry no
// endpoint metadata of their own. Kept out of ./catalog.ts to hold its size.

/** Node id → `apiType` for every node that declares one. */
export function indexNodeApiTypes(
  nodes: ReadonlyArray<{ id: string; apiType?: unknown }>
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const node of nodes) {
    if (typeof node.apiType === "string" && node.apiType) out[node.id] = node.apiType;
  }
  return out;
}

const BUILTIN_ROW = Symbol("builtinRow");

/** Marks a row as the built-in's. Copies of the row keep the mark, and the JSON answer drops it. */
export function builtinRow<T extends object>(fields: T): T {
  return { ...fields, [BUILTIN_ROW]: true };
}

/**
 * A built-in's media model. A custom provider that keeps the built-in's name does not own it.
 * Registry rows name no parent; a built-in's other rows do, as the custom provider's do, so the
 * place that lists them marks them.
 */
export function isBuiltinMediaRow(row: Record<string, unknown>): boolean {
  const { type, owned_by } = row;
  return (
    Boolean(type) &&
    type !== "chat" &&
    type !== "llm" &&
    (BUILTIN_ROW in row || !("parent" in row)) &&
    isProviderNodePrefixReserved(owned_by)
  );
}

/** The node behind each prefix, and the provider that owns a row, when a node kept its prefix. */
export function createNodePrefixLookups(
  aliasMaps: AliasMaps,
  nodes: CompatibleNodeLike[],
  providerIdToPrefix: Record<string, string>,
  keptPrefixes: ReadonlySet<string>
) {
  const providerNodeIdByPrefix = mapNodeIdsByPrefix(
    nodes,
    Object.values(providerIdToPrefix),
    keptPrefixes
  );
  const keptPrefixOwners: KeptPrefixOwners = [...keptPrefixes]
    .filter((prefix) => providerNodeIdByPrefix[prefix])
    .map((prefix) => [resolveProviderAlias(prefix) || prefix, providerNodeIdByPrefix[prefix]]);
  return {
    providerNodeIdByPrefix,
    keptPrefixOwners,
    resolveCanonicalProviderId: createCanonicalProviderResolver(
      aliasMaps,
      providerIdToPrefix,
      keptPrefixes
    ),
  };
}

/**
 * Endpoints for a provider-node model row: its own `supportedEndpoints` when present,
 * otherwise the default modality of the node it belongs to.
 */
export function nodeModelEndpoints(
  supportedEndpoints: unknown,
  nodeApiType: string | undefined
): string[] {
  // A synced row's list is passed through as-is (the same trust the catalog already
  // extends to it), so the classifier sees the row's own endpoints, not a narrowed copy.
  return Array.isArray(supportedEndpoints)
    ? (supportedEndpoints as string[])
    : defaultEndpointsForProviderNodeApiType(nodeApiType);
}

/**
 * `supported_endpoints` plus `type`/`subtype` for a custom-model overlay that carries an
 * explicit endpoint list: the list also decides the row's classification (a manual
 * `supportedEndpoints: ["rerank"]` row must not stay typed as chat). Empty when the
 * overlay declares no endpoints, so the synced row's fields stand.
 */
export function overlayEndpoints(endpoints: unknown[] | undefined): {
  supported_endpoints?: unknown[];
  type?: string;
  subtype?: string;
} {
  if (!endpoints) return {};
  const classification = classifyModelSupportedEndpoints(endpoints as string[]);
  return {
    supported_endpoints: endpoints,
    ...(classification.type ? { type: classification.type } : {}),
    ...(classification.subtype ? { subtype: classification.subtype } : {}),
  };
}

/**
 * The endpoint list and apiFormat a custom row overlays on the catalog row of the same
 * model. A placeholder row must not mask what discovery found (#18510), so it contributes
 * no endpoints and not its default apiFormat; `overlayEndpoints` then leaves `type` alone.
 * Catalog rows do not carry provenance, so the emitted list is the discovered evidence.
 */
export function customOverlayEndpointFields(
  custom: { supportedEndpoints?: unknown; endpointCapabilitySource?: unknown; apiFormat?: unknown },
  existing: Record<string, unknown>
): { endpoints?: unknown[]; apiFormat?: string } {
  const yieldsToDiscovered = customEndpointsYieldToDiscovered(custom, {
    supportedEndpoints: existing.supported_endpoints,
  });
  const apiFormat = typeof custom.apiFormat === "string" ? custom.apiFormat : undefined;
  return {
    endpoints:
      !yieldsToDiscovered && Array.isArray(custom.supportedEndpoints)
        ? custom.supportedEndpoints
        : undefined,
    apiFormat: yieldsToDiscovered && apiFormat === "chat-completions" ? undefined : apiFormat,
  };
}
