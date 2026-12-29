/**
 * Pricing data — frontier-labs family (first-party frontier model labs).
 * Pure data; merged by default-pricing.ts via spread (god-file decomposition; semantic split).
 */
import { GEMINI_DECISIONS_INPUT_PRICE_PER_MILLION } from "@omniroute/open-sse/config/systemOneRegistry.ts";
import {
  GPT_6_2_ASTRA_PRICING,
  GPT_6_2_SOL_PRICING,
  GPT_6_ASTRA_PRICING,
  GPT_6_SOL_PRICING,
  GPT_6_TERRA_PRICING,
  GEMINI_3_7_FLASH_PROMO_PRICING,
  GEMINI_3_8_FLASH_PROMO_PRICING,
  GEMINI_4_ARGON_PROMO_PRICING,
  GEMINI_4_CARBON_PROMO_PRICING,
  GEMINI_4_HYDROGEN_PRICING,
  GEMINI_4_NEON_PRICING,
  GPT_5_5_PRICING,
  GPT_5_6_LUNA_PRICING,
  GPT_5_6_SOL_PRICING,
  GPT_5_6_TERRA_PRICING,
  GPT_5_PRO_PRICING,
  CLAUDE_FABLE_5_2_PRICING,
  CLAUDE_FABLE_5_1_PRICING,
  CLAUDE_FABLE_5_PRICING,
  CLAUDE_OPUS_5_5_PRICING,
  CLAUDE_OPUS_5_PRICING,
  CLAUDE_OPUS_46_PRICING,
  CLAUDE_SONNET_46_PRICING,
  CLAUDE_SONNET_5_PRICING,
  CLAUDE_SONNET_5_5_PRICING,
  CLAUDE_HAIKU_5_PRICING,
  withOpenAiLongContextTier,
} from "./shared-tiers";

export const DEFAULT_PRICING_FRONTIER = {
  openai: {
    "gpt-6.2-sol": withOpenAiLongContextTier(GPT_6_2_SOL_PRICING),
    "gpt-6.2-astra": withOpenAiLongContextTier(GPT_6_2_ASTRA_PRICING),
    // Same Standard and >272K rates: https://developers.openai.com/api/docs/models/gpt-6.3-astra
    "gpt-6.3-astra": withOpenAiLongContextTier(GPT_6_2_ASTRA_PRICING),
    // Rows below that OpenAI prices with a >272K long-context tier carry it via
    // withOpenAiLongContextTier (see shared-tiers.ts for the source).
    "gpt-6-astra": withOpenAiLongContextTier(GPT_6_ASTRA_PRICING),
    // Sol/Luna mirror the dollar-equivalent Codex Standard rates already used for the
    // codex provider (oauth-subscriptions.ts) until OpenAI publishes distinct API rates;
    // without these rows the openai registry entries resolved to $0 (catalog pricing gate).
    "gpt-6-sol": withOpenAiLongContextTier({
      input: 2.0,
      output: 10.0,
      cached: 0.2,
      reasoning: 10.0,
      cache_creation: 2.5,
    }),
    "gpt-6-luna": withOpenAiLongContextTier({
      input: 0.1,
      output: 0.5,
      cached: 0.01,
      reasoning: 0.5,
      cache_creation: 0.125,
    }),
    "gpt-6.1-sol": withOpenAiLongContextTier(GPT_6_SOL_PRICING),
    "gpt-6.1-terra": withOpenAiLongContextTier(GPT_6_TERRA_PRICING),
    "gpt-5.6": withOpenAiLongContextTier(GPT_5_6_SOL_PRICING),
    "gpt-5.6-sol": withOpenAiLongContextTier(GPT_5_6_SOL_PRICING),
    "gpt-5.6-terra": withOpenAiLongContextTier(GPT_5_6_TERRA_PRICING),
    "gpt-5.6-luna": withOpenAiLongContextTier(GPT_5_6_LUNA_PRICING),
    "gpt-5.5": withOpenAiLongContextTier(GPT_5_5_PRICING),
    // Without the -pro rows the openai provider's gpt-5.x-pro models (in the registry)
    // resolved to $0 and tripped the catalog pricing gate.
    "gpt-5.5-pro": withOpenAiLongContextTier(GPT_5_PRO_PRICING),
    // gpt-5.4 family (public API tier, with a lower nano tier). Without these rows the openai
    // provider's gpt-5.4* models resolved to $0.
    // gpt-5.4 standard rates: https://developers.openai.com/api/docs/models/gpt-5.4
    "gpt-5.4": withOpenAiLongContextTier({
      input: 2.5,
      output: 15.0,
      cached: 0.25,
      reasoning: 15.0,
      cache_creation: 2.5,
    }),
    "gpt-5.4-pro": withOpenAiLongContextTier(GPT_5_PRO_PRICING),
    // https://developers.openai.com/api/docs/models/gpt-5.4-mini
    "gpt-5.4-mini": {
      input: 0.75,
      output: 4.5,
      cached: 0.075,
      reasoning: 4.5,
      cache_creation: 0.75,
    },
    // https://developers.openai.com/api/docs/models/gpt-5.4-nano
    "gpt-5.4-nano": {
      input: 0.2,
      output: 1.25,
      cached: 0.02,
      reasoning: 1.25,
      cache_creation: 0.2,
    },
    "gpt-4.1": {
      input: 2.0,
      output: 8.0,
      cached: 0.5,
      reasoning: 12.0,
      cache_creation: 2.0,
    },
    "gpt-4.1-mini": {
      input: 0.4,
      output: 1.6,
      cached: 0.1,
      reasoning: 2.4,
      cache_creation: 0.4,
    },
    "gpt-4.1-nano": {
      input: 0.1,
      output: 0.4,
      cached: 0.025,
      reasoning: 0.6,
      cache_creation: 0.1,
    },
    "gpt-4o": {
      input: 2.5,
      output: 10.0,
      cached: 1.25,
      reasoning: 15.0,
      cache_creation: 2.5,
    },
    "gpt-4o-2024-11-20": {
      input: 2.5,
      output: 10.0,
      cached: 1.25,
      reasoning: 15.0,
      cache_creation: 2.5,
    },
    "gpt-4o-mini": {
      input: 0.15,
      output: 0.6,
      cached: 0.075,
      reasoning: 0.9,
      cache_creation: 0.15,
    },
    o3: {
      input: 2.0,
      output: 8.0,
      cached: 0.5,
      reasoning: 12.0,
      cache_creation: 2.0,
    },
    "o3-mini": {
      input: 1.1,
      output: 4.4,
      cached: 0.55,
      reasoning: 6.6,
      cache_creation: 1.1,
    },
    "o4-mini": {
      input: 1.1,
      output: 4.4,
      cached: 0.275,
      reasoning: 6.6,
      cache_creation: 1.1,
    },
    "gpt-4-turbo": {
      input: 10.0,
      output: 30.0,
      cached: 5.0,
      reasoning: 45.0,
      cache_creation: 10.0,
    },
    o1: {
      input: 15.0,
      output: 60.0,
      cached: 7.5,
      reasoning: 90.0,
      cache_creation: 15.0,
    },
    "o1-mini": {
      input: 3.0,
      output: 12.0,
      cached: 1.5,
      reasoning: 18.0,
      cache_creation: 3.0,
    },
    // US$ 0.0045 per minute of audio and no token rate:
    // https://developers.openai.com/api/docs/models/gpt-transcribe
    "gpt-transcribe": { input_cost_per_second: 0.000075 },
  },
  anthropic: {
    // Retired models stay priced for historical usage accounting: older
    // usage_history rows may carry no stored cost snapshot, so deleting a
    // rate would silently turn their archived cost into zero.
    "claude-sonnet-4-20250514": {
      input: 3.0,
      output: 15.0,
      cached: 1.5,
      reasoning: 15.0,
      cache_creation: 3.0,
    },
    "claude-opus-4-20250514": {
      input: 15.0,
      output: 75.0,
      cached: 7.5,
      reasoning: 112.5,
      cache_creation: 15.0,
    },
    "claude-3-5-sonnet-20241022": {
      input: 3.0,
      output: 15.0,
      cached: 1.5,
      reasoning: 15.0,
      cache_creation: 3.0,
    },
    "claude-opus-4-5-20251101": CLAUDE_OPUS_46_PRICING,
    "claude-sonnet-4-5-20250929": {
      input: 3.0,
      output: 15.0,
      cached: 1.5,
      reasoning: 15.0,
      cache_creation: 3.0,
    },
    "claude-sonnet-4": {
      input: 3.0,
      output: 15.0,
      cached: 1.5,
      reasoning: 15.0,
      cache_creation: 3.0,
    },
    "claude-opus-4": {
      input: 15.0,
      output: 75.0,
      cached: 7.5,
      reasoning: 112.5,
      cache_creation: 15.0,
    },
    // Claude 4.5 Haiku — modelo eco mais recente da Anthropic (2025-10)
    // Cache read $0.10 / 5-minute cache write $1.25 per MTok:
    // https://platform.claude.com/docs/en/about-claude/pricing
    "claude-haiku-4-5-20251001": {
      input: 1.0,
      output: 5.0,
      cached: 0.1,
      reasoning: 5.0,
      cache_creation: 1.25,
    },
    "claude-haiku-4.5": {
      input: 1.0,
      output: 5.0,
      cached: 0.1,
      reasoning: 5.0,
      cache_creation: 1.25,
    },
    "claude-sonnet-4-6-20251031": CLAUDE_SONNET_46_PRICING,
    "claude-sonnet-4.6": CLAUDE_SONNET_46_PRICING,
    "claude-opus-4-6-20251031": CLAUDE_OPUS_46_PRICING,
    "claude-opus-4.6": CLAUDE_OPUS_46_PRICING,
    // Common model IDs (without dates) used across providers
    // Intentional duplicates of dot-notation variants (e.g. claude-opus-4.6)
    // to cover hyphen-notation IDs (claude-opus-4-6) used by some clients
    "claude-fable-5-2": CLAUDE_FABLE_5_2_PRICING,
    "claude-fable-5-1": CLAUDE_FABLE_5_1_PRICING,
    "claude-fable-5": CLAUDE_FABLE_5_PRICING,
    "claude-opus-5-6": CLAUDE_OPUS_5_5_PRICING,
    "claude-opus-5-5": CLAUDE_OPUS_5_5_PRICING,
    "claude-opus-5": CLAUDE_OPUS_5_PRICING,
    "claude-sonnet-5": CLAUDE_SONNET_5_PRICING,
    "claude-sonnet-5-5": CLAUDE_SONNET_5_5_PRICING,
    "claude-sonnet-5-6": CLAUDE_SONNET_5_5_PRICING,
    "claude-haiku-5-5": CLAUDE_HAIKU_5_PRICING,
    "claude-haiku-5.5": CLAUDE_HAIKU_5_PRICING,
    "claude-opus-4.8": CLAUDE_OPUS_46_PRICING,
    "claude-opus-4-8": CLAUDE_OPUS_46_PRICING,
    "claude-opus-4-7": CLAUDE_OPUS_46_PRICING,
    "claude-opus-4-6": CLAUDE_OPUS_46_PRICING,
    "claude-sonnet-4-6": CLAUDE_SONNET_46_PRICING,
  },
  gemini: {
    "gemini-4-argon": GEMINI_4_ARGON_PROMO_PRICING,
    "gemini-4-carbon": GEMINI_4_CARBON_PROMO_PRICING,
    "gemini-4-hydrogen": GEMINI_4_HYDROGEN_PRICING,
    "gemini-4-neon": GEMINI_4_NEON_PRICING,
    "gemini-3.7-flash": GEMINI_3_7_FLASH_PROMO_PRICING,
    // Gemini 3.1 Pro — new Google flagship (2026-03-17)
    // Context: 1,050,000 tokens | Max Output: 65,536
    "gemini-3.1-pro": {
      input: 2.0,
      output: 12.0,
      cached: 0.25,
      reasoning: 18.0,
      cache_creation: 2.0,
    },
    "gemini-3-1-pro": {
      input: 2.0,
      output: 12.0,
      cached: 0.25,
      reasoning: 18.0,
      cache_creation: 2.0,
    },
    "gemini-3-pro-preview": {
      input: 2.0,
      output: 12.0,
      cached: 0.25,
      reasoning: 18.0,
      cache_creation: 2.0,
    },
    "gemini-3.1-pro-preview": {
      input: 2.0,
      output: 12.0,
      cached: 0.25,
      reasoning: 18.0,
      cache_creation: 2.0,
    },
    // The Gemini API routes this id to 3.8 Flash and bills it at those rates (1.50/7.50 from
    // 2027-01-01): https://ai.google.dev/gemini-api/docs/changelog
    "gemini-2.5-pro": GEMINI_3_8_FLASH_PROMO_PRICING,
    "gemini-2.5-flash": {
      input: 0.3,
      output: 2.5,
      cached: 0.03,
      reasoning: 3.75,
      cache_creation: 0.3,
    },
    // Gemini 2.5 Flash Lite — preco corrigido: $0.10/$0.40 (ClawRouter)
    "gemini-2.5-flash-lite": {
      input: 0.1,
      output: 0.4,
      cached: 0.025,
      reasoning: 0.6,
      cache_creation: 0.1,
    },
    // Gemini Decisions API — input-only billing ($0.10 / 1M input tokens, $0 output)
    "gemini-decision-1": {
      input: GEMINI_DECISIONS_INPUT_PRICE_PER_MILLION,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "gemini-decision-2": {
      input: GEMINI_DECISIONS_INPUT_PRICE_PER_MILLION,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
  },
  vertex: {
    // Vertex has its own price list and no newer rate is recorded for it: unchanged.
    "gemini-4-argon": {
      input: 2.0,
      output: 10.0,
      cached: 0.1,
      reasoning: 10.0,
      cache_creation: 2.0,
    },
    "gemini-3.7-flash": GEMINI_3_7_FLASH_PROMO_PRICING,
    "gemini-3.1-pro": {
      input: 2.0,
      output: 12.0,
      cached: 0.25,
      reasoning: 18.0,
      cache_creation: 2.0,
    },
    "gemini-3-1-pro": {
      input: 2.0,
      output: 12.0,
      cached: 0.25,
      reasoning: 18.0,
      cache_creation: 2.0,
    },
    // Gemini 3 Flash is a Flash-tier model: $0.50 in / $3 out (thinking billed as output) /
    // $0.05 cached (https://cloud.google.com/vertex-ai/generative-ai/pricing).
    "gemini-3-flash-preview": {
      input: 0.5,
      output: 3.0,
      cached: 0.05,
      reasoning: 3.0,
      cache_creation: 0.5,
    },
    "gemini-3.1-pro-preview": {
      input: 2.0,
      output: 12.0,
      cached: 0.25,
      reasoning: 18.0,
      cache_creation: 2.0,
    },
    // Gemini 2.5 Pro: $1.25 in / $10 out / $0.125 cached for prompts up to 200K tokens;
    // prompts over 200K are billed $2.50 / $15 / $0.25 for the whole request.
    "gemini-2.5-pro": {
      input: 1.25,
      output: 10.0,
      cached: 0.125,
      reasoning: 10.0,
      cache_creation: 1.25,
      long_context: {
        threshold: 200_000,
        input: 2.5,
        output: 15.0,
        cached: 0.25,
        reasoning: 15.0,
        cache_creation: 2.5,
      },
    },
    "gemini-2.5-flash": {
      input: 0.3,
      output: 2.5,
      cached: 0.03,
      reasoning: 3.75,
      cache_creation: 0.3,
    },
    "gemini-2.5-flash-lite": {
      input: 0.1,
      output: 0.4,
      cached: 0.01,
      reasoning: 0.6,
      cache_creation: 0.1,
    },
  },
  deepseek: {
    "deepseek-chat": {
      input: 0.28,
      output: 0.42,
      cached: 0.014,
      reasoning: 0.42,
      cache_creation: 0.28,
    },
    "deepseek-v3": {
      input: 0.28,
      output: 0.42,
      cached: 0.014,
      reasoning: 0.42,
      cache_creation: 0.28,
    },
    "deepseek-v3.2": {
      input: 0.28,
      output: 0.42,
      cached: 0.014,
      reasoning: 0.42,
      cache_creation: 0.28,
    },
    "deepseek-reasoner": {
      input: 0.55,
      output: 2.19,
      cached: 0.14,
      reasoning: 2.19,
      cache_creation: 0.55,
    },
    "deepseek-r1": {
      input: 0.55,
      output: 2.19,
      cached: 0.14,
      reasoning: 2.19,
      cache_creation: 0.55,
    },
    // DeepSeek official API list prices, checked 2026-08-23. Superseded the
    // prior 2026-08-13 flat prices below: DeepSeek switched v4-pro/v4-flash to
    // peak/off-peak dynamic pricing on 2026-08-17 (peak = exactly 2x off-peak;
    // peak hours 01:00-04:00 and 06:00-10:00 UTC, Monday through Friday — the
    // whole weekend is off-peak, see
    // https://api-docs.deepseek.com/quick_start/pricing/). That weekday clause
    // is easy to miss: the Chinese page states it in Beijing time
    // (「高峰时段为北京时间周一至周五 9:00 - 12:00、14:00 - 18:00」) while the English
    // one attaches UTC to the hours and leaves the weekday unqualified. Peak is
    // therefore 35 hours a week, not 49. This static table has
    // no time-of-day dimension, so these are the OFF-PEAK (lower-bound) prices —
    // a deliberate, documented undercount, never an overcount, and it now applies
    // to 21% of the week rather than 29%. True peak-awareness would need a time
    // dimension threaded through getPricingForModel() and every call site; out of
    // scope for this fix.
    "deepseek-v4-pro": {
      input: 0.66,
      output: 1.98,
      cached: 0.022,
      reasoning: 1.98,
      cache_creation: 0.66,
    },
    "deepseek-v4-flash": {
      input: 0.22,
      output: 0.66,
      cached: 0.007,
      reasoning: 0.66,
      cache_creation: 0.22,
    },
  },
  blackbox: {
    "gpt-4o": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "gemini-2.5-flash": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "claude-sonnet-4": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "deepseek-v3": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    blackboxai: { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "blackboxai-pro": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
  },
  xai: {
    // Prompts reaching 200K tokens are billed at the long-context rate
    // (https://docs.x.ai/developers/pricing). xAI's provider-reported
    // cost_in_usd_ticks, when present, still takes precedence over this estimate.
    "grok-4.6": {
      input: 2.0,
      output: 6.0,
      cached: 0.5,
      reasoning: 6.0,
      cache_creation: 2.0,
      long_context: {
        threshold: 200_000,
        inclusive: true,
        input: 4.0,
        cached: 1.0,
        cache_creation: 4.0,
        output: 12.0,
        reasoning: 12.0,
      },
    },
    "grok-3": {
      input: 3.0,
      output: 15.0,
      cached: 1.5,
      reasoning: 22.5,
      cache_creation: 3.0,
    },
    "grok-3-mini": {
      input: 0.3,
      output: 0.5,
      cached: 0.15,
      reasoning: 0.75,
      cache_creation: 0.3,
    },
    // Grok-4 Fast Family — ultrabaratos ($0.20/$0.50/M)
    "grok-4-fast-non-reasoning": {
      input: 0.2,
      output: 0.5,
      cached: 0.1,
      reasoning: 0.0,
      cache_creation: 0.2,
    },
    "grok-4-fast-reasoning": {
      input: 0.2,
      output: 0.5,
      cached: 0.1,
      reasoning: 0.75,
      cache_creation: 0.2,
    },
    "grok-4-1-fast-non-reasoning": {
      input: 0.2,
      output: 0.5,
      cached: 0.1,
      reasoning: 0.0,
      cache_creation: 0.2,
    },
    "grok-4-1-fast-reasoning": {
      input: 0.2,
      output: 0.5,
      cached: 0.1,
      reasoning: 0.75,
      cache_creation: 0.2,
    },
    "grok-4-0709": {
      input: 0.2,
      output: 1.5,
      cached: 0.1,
      reasoning: 2.25,
      cache_creation: 0.2,
    },
  },
};
