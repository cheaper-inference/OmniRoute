/**
 * Cost Calculator — extracted from usageDb.js (T-15)
 *
 * Pure function for calculating request cost based on model pricing.
 * No DB interaction — pricing is fetched from localDb.
 *
 * @module lib/usage/costCalculator
 */

import { parseEnvBoolean } from "@/shared/utils/envBoolean";
import { isFreeNoSignInProvider } from "@/shared/utils/noAuthProviders";
import { toNumber } from "@/shared/utils/numeric";
import { splitCodexReasoningSuffix } from "@omniroute/open-sse/executors/codex/reasoningSuffix.ts";
import { resolveClaudeEffortVariantBase } from "@omniroute/open-sse/handlers/chatCore/claudeEffortVariant.ts";
import { readCacheWriteUsage } from "@omniroute/open-sse/utils/cacheWriteUsage.ts";
import { isCreditMeteredProvider } from "./creditMeteredProviders";
import { isFlatRateProvider } from "./flatRateProviders";

/**
 * Normalize model name — strip provider path prefixes.
 * Examples:
 *   "openai/gpt-oss-120b" → "gpt-oss-120b"
 *   "accounts/fireworks/models/gpt-oss-120b" → "gpt-oss-120b"
 *   "deepseek-ai/DeepSeek-R1" → "DeepSeek-R1"
 *   "gpt-oss-120b" → "gpt-oss-120b" (no-op)
 *
 */
export function normalizeModelName(model: string): string {
  if (!model || !model.includes("/")) return model;
  const parts = model.split("/");
  return parts[parts.length - 1];
}

export type CostCalculationOptions = {
  provider?: string | null;
  model?: string | null;
  serviceTier?: string | null;
  /**
   * When true, return $0 for flat-rate (subscription / cookie-web) providers
   * instead of the per-token estimate (#5552). Opt-in so only analytics/display
   * surfaces zero out; budget / quota / routing keep estimating. Requires
   * `provider` to be set.
   */
  flatRateAsZero?: boolean;
  /**
   * When true, the token counts are a SUM over many requests (e.g. the GROUP BY
   * rows of usage analytics), so the per-request long-context pricing tier is
   * skipped: the summed input would falsely trip its threshold (#19429).
   * Trade-off: a genuine single long-context request inside such a sum is then
   * billed at the base rates, since the sum cannot tell the cases apart.
   * Not to be confused with the row-level `isAggregated` (rollup) field.
   */
  aggregatedTokens?: boolean;
};

/**
 * xAI reports the exact provider-billed cost of a request in the chat-completions
 * `usage` object via `cost_in_usd_ticks` (port of decolua/9router#2453, capability
 * A — @ryanngit). Per the official docs — both
 * https://docs.x.ai/developers/cost-tracking and the API reference's usage schema
 * ("TICKS_IN_USD_CENT: i64 = 100_000_000") — there are 10_000_000_000 (1e10) ticks
 * per USD. Example from the docs: 37756000 ticks ≈ $0.0038.
 *
 * NOTE: this divisor is intentionally 1e10, not the 1e12 used by the upstream PR
 * (which under-reports cost 100x) — verified directly against the xAI docs.
 */
const USD_TICKS_PER_DOLLAR = 10_000_000_000;

type CostTokenDetails = {
  cached_tokens?: number;
  cache_creation_tokens?: number;
  cache_write_tokens?: number;
  cache_creation_in_prompt?: boolean;
  reasoning_tokens?: number;
};

/** Numeric aliases and nested details accepted from normalized or raw usage. */
interface CostTokenUsage extends Record<string, unknown> {
  input?: number;
  prompt_tokens?: number;
  input_tokens?: number;
  cacheRead?: number;
  cached_tokens?: number;
  cache_read_input_tokens?: number;
  cacheCreation?: number;
  cache_creation_input_tokens?: number;
  output?: number;
  completion_tokens?: number;
  output_tokens?: number;
  reasoning?: number;
  reasoning_tokens?: number;
  cost_in_usd_ticks?: number;
  prompt_tokens_details?: CostTokenDetails;
  input_tokens_details?: CostTokenDetails;
  completion_tokens_details?: CostTokenDetails;
  output_tokens_details?: CostTokenDetails;
}

/**
 * Extract an exact, provider-reported USD cost from a token/usage record when one
 * is present, so callers can trust it over the token × pricing estimate. Handles
 * xAI's `cost_in_usd_ticks` (see comment above) first, then the normalized
 * `cost_usd` carried from OpenRouter's `usage.cost` (bare USD number).
 */
function extractExactCostUsd(tokens: CostTokenUsage | null | undefined): number | null {
  const ticks = tokens?.cost_in_usd_ticks;
  if (typeof ticks === "number" && Number.isFinite(ticks) && ticks >= 0) {
    return ticks / USD_TICKS_PER_DOLLAR;
  }
  const costUsd = tokens?.cost_usd;
  if (typeof costUsd === "number" && Number.isFinite(costUsd) && costUsd >= 0) {
    return costUsd;
  }
  return null;
}

function normalizeServiceTier(value: unknown): string {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function stripCodexEffortSuffix(model: string): string {
  return model.replace(/-(?:ultra|max|xhigh|high|medium|low|none)$/i, "");
}

/**
 * Effort-free pricing keys for a Codex model id, most specific first. The Codex
 * executor also accepts a parenthesized override (`gpt-6-luna(max)`), which the
 * pricing tables only list in its hyphen form (`gpt-6-luna-max`), so try that tier
 * key before the bare base model.
 */
function getCodexEffortlessPricingKeys(model: string): string[] {
  const lowered = model.toLowerCase();
  const { baseModel, effort } = splitCodexReasoningSuffix(lowered);
  if (effort && lowered.endsWith(`(${effort})`)) {
    return [`${baseModel}-${effort}`, baseModel];
  }
  const stripped = stripCodexEffortSuffix(model);
  return stripped !== model ? [stripped] : [];
}

function isCodexProvider(provider: string | null | undefined): boolean {
  const providerKey = normalizeServiceTier(provider);
  return providerKey === "codex" || providerKey === "cx";
}

/**
 * Model ids to look up, in order, when pricing (provider, model): exact id first (so
 * a user override on an annotated id wins), then the prefix-free id, then — for
 * Codex — the id with its reasoning-effort suffix removed, and — for a Claude effort
 * variant that chatCore dispatches as its base model (#18754) — that base model.
 * Lanes that send the suffixed id upstream literally get no base fallback. Exported so the
 * `/v1/models` catalog prices entries with the same fallbacks as cost accounting.
 */
export function getPricingLookupModels(provider: string, model: string): string[] {
  const keys = [model];
  // #18676: a prefixed nested id (`openrouter/black-forest-labs/flux.2-pro`) is priced
  // under its provider-local id; the last path segment alone would miss it.
  const providerPrefix = provider ? `${provider}/` : "";
  if (providerPrefix && model.startsWith(providerPrefix)) {
    keys.push(model.slice(providerPrefix.length));
  }
  const normalized = normalizeModelName(model);
  if (!keys.includes(normalized)) keys.push(normalized);
  if (isCodexProvider(provider)) {
    keys.push(...getCodexEffortlessPricingKeys(normalized));
  } else {
    const claudeVariant = resolveClaudeEffortVariantBase(provider, normalized);
    if (claudeVariant && !keys.includes(claudeVariant.baseModel)) {
      keys.push(claudeVariant.baseModel);
    }
  }
  return keys;
}

/** What a free provider without sign-in charges. Its catalog changes, so no per-model row exists. */
const FREE_NO_SIGN_IN_PRICING = { input: 0, output: 0 } as const;

/**
 * Pricing row for (provider, model), trying {@link getPricingLookupModels} in order. A model of a
 * free provider without sign-in has a known price of zero when no row, typed or synced, names it.
 */
export async function resolvePricingRow(provider: string, model: string) {
  const { getPricingForModel } = await import("@/lib/db/settings");
  for (const key of getPricingLookupModels(provider, model)) {
    const pricing = await getPricingForModel(provider, key);
    if (pricing) return pricing;
  }
  return isFreeNoSignInProvider(provider) ? { ...FREE_NO_SIGN_IN_PRICING } : null;
}

/**
 * GPT-6 Fast multiplier (the id without hyphens), or null for another model. 6.1 Terra, 6.2 and
 * 6.3 are 2x, the other GPT-6 ids 2.5x.
 * https://learn.chatgpt.com/docs/pricing, "Speed multipliers"
 */
function getGpt6FastMultiplier(compactModelKey: string): number | null {
  if (/^gpt6(?:\.1terra|\.2sol|\.2astra|\.3astra)$/.test(compactModelKey)) return 2;
  return /^gpt6(?:\.1)?(?:astra|sol|terra|luna)$/.test(compactModelKey) ? 2.5 : null;
}

export function getCodexFastCostMultiplier(
  provider: string | null | undefined,
  model: string | null | undefined,
  serviceTier: string | null | undefined
): number {
  const providerKey = normalizeServiceTier(provider);
  const tier = normalizeServiceTier(serviceTier);
  if (providerKey !== "codex" && providerKey !== "cx") {
    return 1;
  }

  // OpenAI Flex Processing is billed at a 50% token discount, like Batch,
  // while still using the Responses API with service_tier="flex".
  if (tier === "flex") return 0.5;

  if (tier !== "priority" && tier !== "fast") return 1;

  const modelKey = stripCodexEffortSuffix(
    splitCodexReasoningSuffix(normalizeModelName(String(model || "")).toLowerCase()).baseModel
  );
  const compactModelKey = modelKey.replace(/-/g, "");
  const gpt6 = getGpt6FastMultiplier(compactModelKey);
  if (gpt6) return gpt6;
  if (
    /^gpt-5\.6-(?:sol|terra|luna)$/.test(modelKey) ||
    /^gpt5\.6(?:sol|terra|luna)$/.test(compactModelKey)
  ) {
    return 1.5;
  }
  if (modelKey === "gpt-5.5" || compactModelKey === "gpt5.5") return 2.5;
  if (modelKey === "gpt-5.4" || compactModelKey === "gpt5.4") return 2;
  return 1;
}

/**
 * Claude fast mode, stored as the priority tier: twice the standard price on each model that has
 * it. https://platform.claude.com/docs/en/about-claude/pricing#fast-mode-pricing
 */
function getClaudeFastCostMultiplier(options: CostCalculationOptions): number {
  const fast =
    ["anthropic", "claude", "cc"].includes(normalizeServiceTier(options.provider)) &&
    normalizeServiceTier(options.serviceTier) === "priority" &&
    /^claude-(?:opus-5(?:[-.]5)?|(?:fable|mythos)-5[-.]2)(?:$|-(?!\d{1,2}\b))/.test(
      normalizeModelName(String(options.model ?? ""))
    );
  return fast ? 2 : 1;
}

/**
 * Long-context pricing tier: a row may carry `long_context: { threshold, inclusive?, ...rates }`
 * (e.g. OpenAI bills prompts above 272K input tokens at 2x input / 1.5x output for the whole
 * request; xAI switches at >= 200K). The threshold compares the total, cache-inclusive prompt
 * size. When it is crossed, the tier's rates replace the flat ones for the whole request; any
 * rate the tier omits keeps its flat value. Malformed tiers are ignored.
 */
function applyLongContextTier(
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

/**
 * Extra cost of provider-reported 1-hour cache writes over the single `cache_creation` price
 * (the 5-minute rate). Opt-in: nothing is added unless `OMNIROUTE_BILL_CACHE_WRITE_1H` is on,
 * because the premium changes what every Claude request costs against key budgets and quotas
 * (tier pricing stays out of billing by default, see `cacheWriteEstimate.ts`). When on, an
 * explicit `cache_creation_1h` rate wins; native Claude otherwise bills 2x input. Other routes
 * keep the single price. An unsplit remainder stays 5-minute, and invalid or inconsistent
 * tier counters price nothing extra.
 */
function oneHourCacheWritePremium(
  rates: Record<string, unknown>,
  tokens: CostTokenUsage,
  cacheCreationTokens: number,
  cacheCreationPrice: number,
  options: CostCalculationOptions
): number {
  if (cacheCreationTokens <= 0) return 0;
  if (!parseEnvBoolean(process.env.OMNIROUTE_BILL_CACHE_WRITE_1H, false)) return 0;
  const { oneHour, status } = readCacheWriteUsage(tokens);
  if (!oneHour || status === "invalid" || status === "inconsistent") return 0;
  const explicit = rates.cache_creation_1h;
  const claude =
    ["anthropic", "claude", "cc"].includes(normalizeServiceTier(options.provider)) &&
    normalizeModelName(String(options.model ?? "")).startsWith("claude-");
  const price =
    typeof explicit === "number" && Number.isFinite(explicit) && explicit >= 0
      ? explicit
      : claude
        ? toNumber(rates.input, 0) * 2
        : cacheCreationPrice;
  return (Math.min(oneHour, cacheCreationTokens) * (price - cacheCreationPrice)) / 1_000_000;
}

/**
 * Calculate cost for a usage entry.
 *
 * @param {string} provider
 * @param {string} model
 * @param {Object} tokens
 * @returns {Promise<number>} Cost in USD
 */
/**
 * Compute cost synchronously from a pre-fetched pricing record.
 * Use this when pricing has already been loaded (e.g. in batch analytics).
 */
export function computeCostFromPricing(
  pricing: Record<string, unknown> | null | undefined,
  tokens: CostTokenUsage | null | undefined,
  options: CostCalculationOptions = {}
): number {
  if (!tokens) return 0;
  // #22760: a flat-rate subscription reports `usage.cost = 0` to mean "not billed
  // per call". The exact-cost shortcut must not turn that into a stored/returned
  // $0 that outranks the pricing table — drop only the zero (a positive reported
  // cost is still authoritative) so the flat-rate paths below apply.
  const reportedCostUsd = extractExactCostUsd(tokens);
  const exactCostUsd =
    reportedCostUsd === 0 && isFlatRateProvider(options.provider) ? null : reportedCostUsd;
  if (exactCostUsd !== null) return exactCostUsd;
  if (!pricing) return 0;
  // Flat-rate (subscription / cookie-web) providers don't bill per token — their
  // per-token pricing rows exist only for estimation, so display surfaces opt in
  // to show $0 instead of an inflated estimate (#5552).
  if (options.flatRateAsZero && isFlatRateProvider(options.provider)) return 0;
  // A credit-metered provider bills in credits, reported per request as the exact
  // cost handled above. Its per-token rows describe no real tariff, so they are
  // never a cost basis: pricing them would bill the request a second time.
  if (isCreditMeteredProvider(options.provider)) return 0;
  const inputTokens = tokens.input ?? tokens.prompt_tokens ?? tokens.input_tokens ?? 0;
  const rates = options.aggregatedTokens ? pricing : applyLongContextTier(pricing, inputTokens);
  const inputPrice = toNumber(rates.input, 0);
  const cachedPrice = toNumber(rates.cached, inputPrice);
  const outputPrice = toNumber(rates.output, 0);
  const reasoningPrice = toNumber(rates.reasoning, outputPrice);
  const cacheCreationPrice = toNumber(rates.cache_creation, inputPrice);

  let cost = 0;
  const promptDetails = tokens.prompt_tokens_details;
  const inputDetails = tokens.input_tokens_details;
  const cachedTokens =
    tokens.cacheRead ??
    tokens.cached_tokens ??
    tokens.cache_read_input_tokens ??
    promptDetails?.cached_tokens ??
    inputDetails?.cached_tokens ??
    0;
  const cacheCreationTokens =
    tokens.cacheCreation ??
    tokens.cache_creation_input_tokens ??
    promptDetails?.cache_creation_tokens ??
    inputDetails?.cache_creation_tokens ??
    promptDetails?.cache_write_tokens ??
    inputDetails?.cache_write_tokens ??
    0;
  const cacheCreationInPrompt =
    inputDetails?.cache_creation_in_prompt ?? promptDetails?.cache_creation_in_prompt;

  // prompt_tokens from extractors already includes cache_read + cache_creation,
  // so we must subtract BOTH cache types to avoid pricing cache at the full
  // input rate in addition to their dedicated cache_* rates below.
  // Translated usage can explicitly keep cache creation outside that total.
  const includedCacheCreation = cacheCreationInPrompt === false ? 0 : cacheCreationTokens;
  const nonCachedInput = Math.max(0, inputTokens - cachedTokens - includedCacheCreation);
  cost += nonCachedInput * (inputPrice / 1_000_000);
  if (cachedTokens > 0) cost += cachedTokens * (cachedPrice / 1_000_000);

  const outputTokens = tokens.output ?? tokens.completion_tokens ?? tokens.output_tokens ?? 0;
  cost += outputTokens * (outputPrice / 1_000_000);

  // completion_tokens is reasoning-inclusive. Reasoning is already billed at
  // the output rate above, so a dedicated price contributes only its premium.
  const reasoningTokens =
    tokens.reasoning ??
    tokens.reasoning_tokens ??
    tokens.completion_tokens_details?.reasoning_tokens ??
    tokens.output_tokens_details?.reasoning_tokens ??
    0;
  if (reasoningTokens > outputTokens) {
    // Reasoning exceeding completion is impossible when completion is inclusive,
    // so the provider reports separate buckets (#15496): bill reasoning on top.
    cost += reasoningTokens * (reasoningPrice / 1_000_000);
  } else if (reasoningTokens > 0 && rates.reasoning !== undefined && rates.reasoning !== null) {
    cost += reasoningTokens * ((reasoningPrice - outputPrice) / 1_000_000);
  }
  cost = Math.max(0, cost);

  if (cacheCreationTokens > 0) cost += cacheCreationTokens * (cacheCreationPrice / 1_000_000);
  cost += oneHourCacheWritePremium(rates, tokens, cacheCreationTokens, cacheCreationPrice, options);

  const codex = getCodexFastCostMultiplier(options.provider, options.model, options.serviceTier);
  return cost * codex * getClaudeFastCostMultiplier(options);
}

/**
 * Result of a cost calculation that also reports whether the number is backed by
 * a real pricing row. Budget-enforcement callers (#12341) must be able to tell
 * "$0, priced" (a genuinely free/flat-rate model) apart from "$0, unpriced" (no
 * pricing row was ever found — e.g. a routing alias like `auto`) so they can fail
 * closed on the latter instead of letting it silently pass a hard budget cap.
 */
export interface CostCalculationResult {
  costUsd: number;
  /** false when no pricing row (direct, normalized, or codex-effortless) was found. */
  priced: boolean;
  /**
   * true when the lookup or calculation itself threw (pricing store unreadable,
   * malformed row). Distinct from a genuinely missing price: callers that relax
   * enforcement for unpriced models must still fail closed on this.
   */
  failed?: boolean;
}

export async function calculateCostDetailed(
  provider: string,
  model: string,
  tokens: CostTokenUsage | null | undefined,
  options: CostCalculationOptions = {}
): Promise<CostCalculationResult> {
  if (!tokens || !provider || !model) return { costUsd: 0, priced: true };

  // Short-circuit before any pricing DB lookup when an exact, provider-reported
  // cost is present (xAI ticks or OpenRouter's USD cost — see extractExactCostUsd).
  const exactCostUsd = extractExactCostUsd(tokens);
  if (exactCostUsd !== null) return { costUsd: exactCostUsd, priced: true };

  try {
    const pricing = await resolvePricingRow(provider, model);
    // No pricing row anywhere — this is the #12341 case (e.g. a provider's own
    // routing alias such as "auto" that has no catalog price). Report it as
    // unpriced rather than a bare $0 so budget enforcement can fail closed.
    if (!pricing) return { costUsd: 0, priced: false };

    const pricingRecord =
      pricing && typeof pricing === "object" && !Array.isArray(pricing)
        ? (pricing as Record<string, unknown>)
        : {};
    const costUsd = computeCostFromPricing(pricingRecord, tokens, {
      provider,
      model,
      ...options,
    });
    return { costUsd, priced: true };
  } catch (error) {
    console.error("Error calculating cost:", error);
    return { costUsd: 0, priced: false, failed: true };
  }
}

export async function calculateCost(
  provider: string,
  model: string,
  tokens: CostTokenUsage | null | undefined,
  options: CostCalculationOptions = {}
): Promise<number> {
  const result = await calculateCostDetailed(provider, model, tokens, options);
  return result.costUsd;
}

type ModalPricing = Record<string, unknown>;

/** Per-image cost: flat per-image × n. 0 when pricing/usage absent. */
export function computeImageCost(
  pricing: ModalPricing | null | undefined,
  usage: { n?: number }
): number {
  if (!pricing) return 0;
  const perImage = toNumber(pricing.output_cost_per_image ?? pricing.input_cost_per_image, 0);
  const n = Math.max(0, Math.floor(toNumber(usage.n, 0)));
  return perImage * n;
}

/** Audio cost: per-second (transcription) OR per-character (TTS). 0 when no dimension. */
export function computeAudioCost(
  pricing: ModalPricing | null | undefined,
  usage: { seconds?: number; characters?: number }
): number {
  if (!pricing) return 0;
  const seconds = toNumber(usage.seconds, 0);
  if (seconds > 0) {
    const perSecond = toNumber(pricing.input_cost_per_second ?? pricing.output_cost_per_second, 0);
    if (perSecond > 0) return perSecond * seconds;
  }
  const characters = toNumber(usage.characters, 0);
  if (characters > 0) {
    const perChar = toNumber(
      pricing.input_cost_per_character ?? pricing.output_cost_per_character,
      0
    );
    // Round to 10 decimals to drop binary-FP artifacts (e.g. 0.000015 * 1000).
    if (perChar > 0) return Math.round(perChar * characters * 1e10) / 1e10;
  }
  return 0;
}

/** Rerank cost: per search unit (Cohere-style billed_units.search_units). */
export function computeRerankCost(
  pricing: ModalPricing | null | undefined,
  usage: { searchUnits?: number }
): number {
  if (!pricing) return 0;
  const perUnit = toNumber(pricing.search_unit_cost ?? pricing.input_cost_per_query, 0);
  const units = Math.max(0, toNumber(usage.searchUnits, 0));
  return perUnit * units;
}

/** Video cost: per video-second. */
export function computeVideoCost(
  pricing: ModalPricing | null | undefined,
  usage: { seconds?: number }
): number {
  if (!pricing) return 0;
  const perSecond = toNumber(
    pricing.output_cost_per_video_per_second ?? pricing.input_cost_per_video_per_second,
    0
  );
  const seconds = toNumber(usage.seconds, 0);
  return perSecond * seconds;
}

export type Modality = "image" | "audio" | "rerank" | "video";
export type ModalUsage = {
  n?: number;
  seconds?: number;
  characters?: number;
  searchUnits?: number;
};

/**
 * Load pricing for (provider, model) and dispatch to the per-modality cost
 * function. Like `calculateCost` for tokens: returns 0 (never throws) when
 * pricing is missing.
 */
export async function calculateModalCost(
  modality: Modality,
  provider: string,
  model: string,
  usage: ModalUsage
): Promise<number> {
  if (!provider || !model) return 0;
  try {
    const pricing = await resolvePricingRow(provider, model);
    if (!pricing) return 0;
    const rec = pricing as Record<string, unknown>;
    switch (modality) {
      case "image":
        return computeImageCost(rec, usage);
      case "audio":
        return computeAudioCost(rec, usage);
      case "rerank":
        return computeRerankCost(rec, usage);
      case "video":
        return computeVideoCost(rec, usage);
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating modal cost:", error);
    return 0;
  }
}
