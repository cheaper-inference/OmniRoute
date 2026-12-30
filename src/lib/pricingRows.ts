import { PROVIDER_ID_TO_ALIAS } from "@omniroute/open-sse/config/providerModels.ts";
import { findModelPricing, findProviderPricing } from "@/lib/db/settings/pricing";
import type { PricingSourceMap } from "@/lib/db/settings/pricing";

type PricingTable = Parameters<typeof findProviderPricing>[0];
export type PricingFilter = { provider?: string; model?: string };

const PRICE_FIELDS = ["input", "output", "cached", "reasoning", "cache_creation"] as const;

/** A price table can be saved under the provider id or under its alias: accept either name. */
function providerNames(provider: string): Set<string> {
  const wanted = provider.toLowerCase();
  const names = new Set([wanted]);
  for (const [id, alias] of Object.entries(PROVIDER_ID_TO_ALIAS)) {
    if (id === wanted) names.add(alias.toLowerCase());
    if (alias.toLowerCase() === wanted) names.add(id);
  }
  return names;
}

function selectModels(pricing: PricingTable, filter: PricingFilter) {
  const names = filter.provider ? providerNames(filter.provider) : null;
  const text = filter.model?.toLowerCase() ?? "";
  return Object.entries(pricing)
    .filter(([provider]) => !names || names.has(provider.toLowerCase()))
    .flatMap(([provider, models]) =>
      Object.entries(models)
        .filter(([model]) => model.toLowerCase().includes(text))
        .map(([model, price]) => ({ provider, model, price }))
    );
}

/** One row per model, in the shape `omniroute pricing list` prints. */
export function listPricingRows(
  pricing: PricingTable,
  sourceMap: PricingSourceMap,
  filter: PricingFilter
) {
  return selectModels(pricing, filter).map(({ provider, model, price }) => ({
    model,
    provider,
    inputPer1M: price.input,
    outputPer1M: price.output,
    cacheReadPer1M: price.cached,
    cacheWritePer1M: price.cache_creation,
    source: sourceMap[provider]?.[model],
  }));
}

/** Prices the user changed. A model with no upstream price has nothing to differ from. */
export function diffPricingRows(
  pricing: PricingTable,
  sourceMap: PricingSourceMap,
  upstreamPricing: PricingTable,
  filter: PricingFilter
) {
  return selectModels(pricing, filter)
    .filter(({ provider, model }) => sourceMap[provider]?.[model] === "user")
    .flatMap(({ provider, model, price }) => {
      const models = findProviderPricing(upstreamPricing, provider);
      const upstream = models && findModelPricing(models, model);
      if (!upstream) return [];
      return PRICE_FIELDS.filter(
        (field) => price[field] !== undefined && price[field] !== upstream[field]
      ).map((field) => ({
        model,
        provider,
        price: field,
        current: price[field],
        upstream: upstream[field] ?? null,
      }));
    });
}
