import { PROVIDER_ID_TO_ALIAS } from "@omniroute/open-sse/config/providerModels.ts";
import { resolveProviderAlias } from "@omniroute/open-sse/services/providerAlias.ts";

type PricingByProvider = Record<string, Record<string, unknown> | undefined>;
type ProviderNodeLike = { apiType?: unknown; name?: unknown } | null | undefined;

/**
 * Keys a combo step's price can sit under in `/api/pricing`. Built-in providers are
 * keyed by their short alias (`kg`) while a step may name the full id
 * (`kilo-gateway/...`), or the other way round, so both are tried like the
 * server's `findProviderPricing` does. A custom node adds its apiType and name.
 */
function getComboPricingProviderKeys(
  providerIdentifier: string,
  providerNode?: ProviderNodeLike
): string[] {
  const providerId = resolveProviderAlias(providerIdentifier) || providerIdentifier;
  const keys = [providerIdentifier, providerId, PROVIDER_ID_TO_ALIAS[providerId]];
  if (providerNode?.apiType) keys.push(String(providerNode.apiType));
  if (providerNode?.name) keys.push(String(providerNode.name).toLowerCase());
  return [...new Set(keys.filter(Boolean))];
}

export function hasComboModelPricing(
  pricingByProvider: PricingByProvider | null | undefined,
  providerIdentifier: string,
  modelId: string,
  providerNode?: ProviderNodeLike
): boolean {
  return getComboPricingProviderKeys(providerIdentifier, providerNode).some(
    (key) => !!pricingByProvider?.[key]?.[modelId]
  );
}
