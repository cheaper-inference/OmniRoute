import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry";
import { getTokenLimit } from "@omniroute/open-sse/services/contextManager";
import { getModelsDevPricing } from "@/lib/modelsDevSync";
import type { CatalogEnrichmentSnapshot } from "@/lib/modelMetadataRegistry";
import type { createModelCapabilityResolutionSnapshot } from "@/lib/modelCapabilityResolutionSnapshot";
import { catalogMetadataLookup } from "./catalogResponse";

type EnrichmentContext = {
  aliasToProviderId: Record<string, string>;
  capabilityResolutionSnapshot: ReturnType<typeof createModelCapabilityResolutionSnapshot>;
  providerNodeIdByPrefix: Record<string, string>;
  textOnlyTransportProviders: Set<string>;
};

/**
 * Model id whose token limit fills a missing `context_length`: the routed model of a
 * `no-think/` alias, else the entry's root, else the last segment of its id.
 */
function contextFallbackModelId(model: Record<string, unknown>): string | undefined {
  return (
    catalogMetadataLookup(model)?.model ||
    (typeof model.root === "string" && model.root) ||
    (typeof model.id === "string" ? model.id.split("/").pop() : undefined)
  );
}

export function createDefaultContextFallback({
  aliasToProviderId,
  providerNodeIdByPrefix,
  capabilityResolutionSnapshot,
}: EnrichmentContext) {
  return (model: Record<string, unknown>): number | undefined => {
    if (typeof model.context_length === "number") return undefined;
    if (model.owned_by === "combo") return undefined;
    if (model.type && model.type !== "chat") return undefined;

    const provider = typeof model.owned_by === "string" ? model.owned_by : null;
    if (!provider) return undefined;
    // The name of a built-in may belong to a custom provider that had it first.
    const builtinId = aliasToProviderId[provider];
    const canonicalId = builtinId ? providerNodeIdByPrefix[provider] || builtinId : provider;

    // #20415: a passthrough provider's default is a placeholder, not a real window.
    const registry = REGISTRY[canonicalId];
    if (registry?.passthroughModels) return undefined;
    if (registry?.defaultContextLength) return registry.defaultContextLength;

    const modelId = contextFallbackModelId(model);
    return modelId
      ? getTokenLimit(canonicalId, modelId, capabilityResolutionSnapshot)
      : getTokenLimit(canonicalId, null, capabilityResolutionSnapshot);
  };
}

export function createCatalogEnrichmentSnapshot({
  capabilityResolutionSnapshot,
  providerNodeIdByPrefix,
  textOnlyTransportProviders,
}: EnrichmentContext): CatalogEnrichmentSnapshot {
  let modelsDevPricing: ReturnType<typeof getModelsDevPricing> | null = null;
  try {
    modelsDevPricing = getModelsDevPricing();
  } catch {
    // Pricing lookup is optional; hardcoded defaults still enrich the response.
  }
  return {
    modelsDevPricing,
    capabilityResolutionSnapshot,
    providerNodeIdsByPrefix: providerNodeIdByPrefix,
    textOnlyTransportProviders,
  };
}
