/**
 * Prices a provider publishes for its own models in `/v1/models`.
 *
 * Read only for providers whose registry entry sets `catalogPricing`: the same `pricing` keys
 * mean USD per token in one catalog and USD per million tokens in another.
 */

/** USD per million tokens, the unit of every OmniRoute pricing table. */
export interface CatalogModelPricing {
  input: number;
  output: number;
  cached?: number;
  cache_creation?: number;
}

type JsonRecord = Record<string, unknown>;

const TOKENS_PER_PRICE_UNIT = 1_000_000;

function asRecord(value: unknown): JsonRecord | null {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;
}

/** A price is a finite number that is not negative, or a string holding one. */
function toPrice(value: unknown): number | undefined {
  const isText = typeof value === "string" && value.trim().length > 0;
  if (typeof value !== "number" && !isText) return undefined;
  const price = Number(value);
  return Number.isFinite(price) && price >= 0 ? price : undefined;
}

/** 0.0000006204 * 1e6 is 0.6203999999999999 in binary floating point. */
function perMillion(price: number | undefined): number | undefined {
  return price === undefined ? undefined : Number((price * TOKENS_PER_PRICE_UNIT).toPrecision(12));
}

function buildPricing(
  input: number | undefined,
  output: number | undefined,
  cached: number | undefined,
  cacheCreation: number | undefined
): CatalogModelPricing | undefined {
  if (input === undefined || output === undefined) return undefined;
  return {
    input,
    output,
    ...(cached !== undefined ? { cached } : {}),
    ...(cacheCreation !== undefined ? { cache_creation: cacheCreation } : {}),
  };
}

/**
 * Read a catalog entry's `pricing` object in the OpenRouter shape (USD per token).
 *
 * Returns undefined unless both token prices are given. A model billed per request has token
 * prices of 0 next to a positive `request` price; the pricing tables have no per-request unit, so
 * it stays unpriced instead of being counted as free.
 */
export function readUsdPerTokenPricing(value: unknown): CatalogModelPricing | undefined {
  const pricing = asRecord(value);
  if (!pricing) return undefined;
  if ((toPrice(pricing.request) ?? 0) > 0) return undefined;
  return buildPricing(
    perMillion(toPrice(pricing.prompt)),
    perMillion(toPrice(pricing.completion)),
    perMillion(toPrice(pricing.input_cache_read)),
    perMillion(toPrice(pricing.input_cache_write))
  );
}

/** Read back a price that was already converted and stored on a synced model row. */
export function readStoredCatalogPricing(value: unknown): CatalogModelPricing | undefined {
  const pricing = asRecord(value);
  if (!pricing) return undefined;
  return buildPricing(
    toPrice(pricing.input),
    toPrice(pricing.output),
    toPrice(pricing.cached),
    toPrice(pricing.cache_creation)
  );
}
