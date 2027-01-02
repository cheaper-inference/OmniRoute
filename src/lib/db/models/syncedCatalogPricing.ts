import {
  canonicalMergedProvider,
  mergedProviderNames,
} from "@omniroute/open-sse/config/mergedProviders.ts";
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

/**
 * The names a provider's prices can be saved under, the one the pricing page uses first. Only
 * providers with catalog prices and merged ones have several: for them a table under one name would
 * hide the other.
 */
export function pricingKeysOf(provider: string): string[] {
  const names = mergedProviderNames(canonicalMergedProvider(provider));
  const isMerged = names.length > 1;
  for (const { id, alias, catalogPricing } of Object.values(REGISTRY)) {
    if (isMerged && alias && id === names[0]) return [alias, ...names];
    if (catalogPricing && alias && (provider === id || provider === alias)) return [alias, id];
  }
  return [provider];
}

/** Move prices saved under a provider id to the alias, where the catalog prices are. */
export function withPricingAliases<T extends object>(layer: Record<string, T>): Record<string, T> {
  const result = { ...layer };
  for (const key of Object.keys(layer)) {
    const [alias] = pricingKeysOf(key);
    if (alias === key) continue;
    result[alias] = { ...layer[key], ...result[alias] };
    delete result[key];
  }
  return result;
}

/** Tokens without a rate of their own are charged at the input rate, so compare with that. */
function highestOptionalRate(
  field: "cached" | "cache_creation",
  a: CatalogModelPricing,
  b: CatalogModelPricing
) {
  if (a[field] === undefined && b[field] === undefined) return {};
  return { [field]: Math.max(a[field] ?? a.input, b[field] ?? b.input) };
}

/** Accounts can see different prices for one model. Keep each highest rate: no spend is hidden. */
function highestRates(a: CatalogModelPricing, b: CatalogModelPricing | undefined) {
  if (!b) return a;
  return {
    input: Math.max(a.input, b.input),
    output: Math.max(a.output, b.output),
    ...highestOptionalRate("cached", a, b),
    ...highestOptionalRate("cache_creation", a, b),
  };
}

/** Model ids come from the provider, so the table has no inherited keys such as `constructor`. */
function emptyTable<T>(): Record<string, T> {
  return Object.create(null) as Record<string, T>;
}

function readProviderPrices(providerId: string): Record<string, CatalogModelPricing> {
  // A sync that ends after its connection was deleted leaves a row; it must not set a price.
  const rows = getDbInstance()
    .prepare(
      `SELECT value FROM key_value
       WHERE namespace = 'syncedAvailableModels' AND key >= ? AND key < ?
         AND substr(key, ?) IN (SELECT id FROM provider_connections)
       ORDER BY key`
    )
    .all(`${providerId}:`, `${providerId};`, providerId.length + 2) as Array<{ value?: unknown }>;
  const prices = emptyTable<CatalogModelPricing>();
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
      if (price) prices[model.id] = highestRates(price, prices[model.id]);
    }
  }
  return prices;
}

/** The synced price of one model, by provider id or alias. */
export function getSyncedCatalogModelPricing(
  provider: string,
  modelId: string
): CatalogModelPricing | undefined {
  return getSyncedCatalogPricing()[pricingKeysOf(provider)[0]]?.[modelId];
}

let memo: { version: number; value: CatalogPricingByProvider } | null = null;

/**
 * Prices from the synced model lists, keyed by provider alias like the pricing page's own rows.
 * Under the provider id the table would be found first and hide prices saved under the alias.
 */
export function getSyncedCatalogPricing(): CatalogPricingByProvider {
  const version = getModelCatalogCacheVersion();
  if (memo?.version === version) return memo.value;
  const value: CatalogPricingByProvider = emptyTable();
  for (const entry of Object.values(REGISTRY)) {
    if (!entry.catalogPricing) continue;
    const prices = readProviderPrices(entry.id);
    if (Object.keys(prices).length > 0) value[entry.alias || entry.id] = prices;
  }
  memo = { version, value };
  return value;
}
