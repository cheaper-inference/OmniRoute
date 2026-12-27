import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import type { CatalogModelPricing } from "@/shared/utils/catalogModelPricing";
import { readStoredCatalogPricing } from "@/shared/utils/catalogModelPricing";
import { getModelCatalogCacheVersion } from "../cacheInvalidation";
import { getDbInstance } from "../core";

type CatalogPricingByProvider = Record<string, Record<string, CatalogModelPricing>>;

/** Whether the provider's registry entry says its `/v1/models` prices can be used. */
export function usesCatalogPricing(providerId: string | undefined): boolean {
  if (!providerId || !Object.hasOwn(REGISTRY, providerId)) return false;
  return Boolean(REGISTRY[providerId].catalogPricing);
}

/** Accounts can see different prices for one model. Keep the higher one, so spend is not hidden. */
function isHigherPrice(next: CatalogModelPricing, current: CatalogModelPricing | undefined) {
  if (!current) return true;
  return next.input !== current.input ? next.input > current.input : next.output > current.output;
}

function readProviderPrices(providerId: string): Record<string, CatalogModelPricing> {
  const rows = getDbInstance()
    .prepare(
      "SELECT value FROM key_value WHERE namespace = 'syncedAvailableModels' AND key >= ? AND key < ? ORDER BY key"
    )
    .all(`${providerId}:`, `${providerId};`) as Array<{ value?: unknown }>;
  const prices: Record<string, CatalogModelPricing> = {};
  for (const row of rows) {
    let models: unknown;
    try {
      models = JSON.parse(String(row.value));
    } catch {
      continue; // a malformed row has no usable price; the other accounts still count
    }
    if (!Array.isArray(models)) continue;
    for (const model of models as Array<{ id?: unknown; catalogPricing?: unknown } | null>) {
      if (typeof model?.id !== "string") continue;
      const price = readStoredCatalogPricing(model.catalogPricing);
      if (price && isHigherPrice(price, prices[model.id])) prices[model.id] = price;
    }
  }
  return prices;
}

/** The synced price of one model, by provider id or alias. */
export function getSyncedCatalogModelPricing(
  provider: string,
  modelId: string
): CatalogModelPricing | undefined {
  const pricing = getSyncedCatalogPricing();
  const alias = Object.hasOwn(REGISTRY, provider) ? REGISTRY[provider].alias : undefined;
  const prices = pricing[provider] ?? (alias ? pricing[alias] : undefined);
  return prices && Object.hasOwn(prices, modelId) ? prices[modelId] : undefined;
}

let memo: { version: number; value: CatalogPricingByProvider } | null = null;

/**
 * Prices from the synced model lists, keyed by provider alias like the pricing page's own rows.
 * Under the provider id the table would be found first and hide prices saved under the alias.
 */
export function getSyncedCatalogPricing(): CatalogPricingByProvider {
  const version = getModelCatalogCacheVersion();
  if (memo?.version === version) return memo.value;
  const value: CatalogPricingByProvider = {};
  for (const entry of Object.values(REGISTRY)) {
    if (!entry.catalogPricing) continue;
    const prices = readProviderPrices(entry.id);
    if (Object.keys(prices).length > 0) value[entry.alias || entry.id] = prices;
  }
  memo = { version, value };
  return value;
}
