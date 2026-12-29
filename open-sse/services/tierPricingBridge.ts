/**
 * Tier/pricing bridge: pricing writes (src/lib/db/settings/pricing.ts) must
 * clear the tier cache, and tier classification (tierResolver.ts) must read
 * DB pricing — each side registers its half here so neither imports the
 * other. Fail-open: unregistered clear is a no-op, unregistered pricing
 * read falls back to synced/hardcoded pricing in tierResolver.
 */
type JsonRecord = Record<string, unknown>;

export type TierClearCacheFn = () => void;
/** Prices by provider and model, as the providers publish them in their model lists. */
export type TierCatalogPricingFn = () => Record<string, Record<string, object>>;
export type TierDbPricingFn = (provider: string, model: string) => Promise<JsonRecord | null>;

let clearTierCacheFn: TierClearCacheFn | null = null;
let pricingForModelFn: TierDbPricingFn | null = null;
let catalogPricingFn: TierCatalogPricingFn | null = null;

export function registerTierCacheClearer(fn: TierClearCacheFn): void {
  clearTierCacheFn = fn;
}

export function registerTierDbPricingFn(fn: TierDbPricingFn): void {
  pricingForModelFn = fn;
}

export function registerTierCatalogPricingFn(fn: TierCatalogPricingFn): void {
  catalogPricingFn = fn;
}

export function getTierCatalogPricing(): Record<string, Record<string, object>> {
  return catalogPricingFn?.() ?? {};
}

export function notifyTierCacheClear(): void {
  clearTierCacheFn?.();
}

export function getTierDbPricingFn(): TierDbPricingFn | null {
  return pricingForModelFn;
}
