import { toNumber } from "./numeric.ts";

/**
 * Long-context pricing tier: a row may carry `long_context: { threshold, inclusive?, ...rates }`
 * (e.g. OpenAI bills prompts above 272K input tokens at 2x input / 1.5x output for the whole
 * request; xAI switches at >= 200K). The threshold compares the total, cache-inclusive prompt
 * size. When it is crossed, the tier's rates replace the flat ones for the whole request; any
 * rate the tier omits keeps its flat value. Malformed tiers are ignored.
 */
export function applyLongContextTier(
  pricing: Record<string, unknown>,
  inputTokens: number
): Record<string, unknown> {
  const tier = pricing.long_context;
  if (!tier || typeof tier !== "object" || Array.isArray(tier)) return pricing;
  const { threshold, inclusive, ...tierRates } = tier as Record<string, unknown>;
  const limit = toNumber(threshold, Number.NaN);
  if (!Number.isFinite(limit) || limit <= 0) return pricing;
  const crossed = inclusive === true ? inputTokens >= limit : inputTokens > limit;
  return crossed ? { ...pricing, ...tierRates } : pricing;
}
