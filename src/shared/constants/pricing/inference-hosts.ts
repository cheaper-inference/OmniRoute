/**
 * Pricing data — inference-hosts family (serverless GPU / OSS-model hosts + aggregator gateways).
 * Pure data; merged by default-pricing.ts via spread (god-file decomposition; semantic split).
 */

// Cheaper Inference Claude 5.5 resale rates, USD per 1M tokens.
// Source: the Cheaper Inference "Models & pricing" page, read on 2026-12-05 (KEA-9953);
// input and output are the charged (second) value of each pair on that page.
// The page lists no cache-read or cache-write price and no Haiku tier above 100K
// context, so cached = 0.1 x input and cache_creation = 1.25 x input, the same ratio
// as the newest Cheaper Inference Claude rows (claude-opus-5, claude-sonnet-5).
// `reasoning` mirrors `output`.
export const CHEAPER_INFERENCE_CLAUDE_5_5_PRICING = {
  "claude-haiku-5.5": {
    input: 0.083,
    output: 0.414,
    cached: 0.0083,
    reasoning: 0.414,
    cache_creation: 0.10375,
  },
  "claude-haiku-5.5-batch": {
    input: 0.043,
    output: 0.213,
    cached: 0.0043,
    reasoning: 0.213,
    cache_creation: 0.05375,
  },
  "claude-opus-5.5": {
    input: 3.37,
    output: 16.85,
    cached: 0.337,
    reasoning: 16.85,
    cache_creation: 4.2125,
  },
  "claude-opus-5.5-batch": {
    input: 1.7,
    output: 8.5,
    cached: 0.17,
    reasoning: 8.5,
    cache_creation: 2.125,
  },
  "claude-opus-5.5-fast": {
    input: 5.2,
    output: 26,
    cached: 0.52,
    reasoning: 26,
    cache_creation: 6.5,
  },
  "claude-sonnet-5.5": {
    input: 1.58,
    output: 7.92,
    cached: 0.158,
    reasoning: 7.92,
    cache_creation: 1.975,
  },
  "claude-sonnet-5.5-batch": {
    input: 0.85,
    output: 4.25,
    cached: 0.085,
    reasoning: 4.25,
    cache_creation: 1.0625,
  },
};

export const DEFAULT_PRICING_INFERENCE = {
  typesafe: {
    "jev-latest": { input: 0.042, output: 0, cached: 0.042, reasoning: 0 },
    "jev-preview": { input: 0.042, output: 0, cached: 0.042, reasoning: 0 },
    "jev-1.13.0": { input: 0.042, output: 0, cached: 0.042, reasoning: 0 },
    // Not a published TypeSafe rate: copied from jev-latest, which resolves to jev-1.14.0 (#22901).
    "jev-1.14.0": { input: 0.042, output: 0, cached: 0.042, reasoning: 0 },
  },
  agentrouter: {
    auto: { input: 2.0, output: 8.0 },
  },
  openrouter: {
    auto: {
      input: 2.0,
      output: 8.0,
      cached: 1.0,
      reasoning: 12.0,
      cache_creation: 2.0,
    },
  },
  // Cheaper Inference resale rates — captured from GET /v1/models on 2026-07-31
  // (the catalog reports discount_percent "30.00" against model-maker list price).
  // USD per 1M tokens. `reasoning` mirrors `output`: the gateway bills reasoning
  // tokens at the output rate. Live drift is available via GET /v1/pricing/changes,
  // which is intentionally not auto-synced.
  cheaperinference: {
    "aion-labs.aion-2-0": {
      input: 0.56,
      output: 1.12,
      cached: 0.175,
      reasoning: 1.12,
      cache_creation: 0.56,
    },
    "claude-fable-5": {
      input: 7.0,
      output: 35.0,
      cached: 0.84,
      reasoning: 35.0,
      cache_creation: 10.5,
    },
    "claude-haiku-4.5": {
      input: 1.0,
      output: 5.0,
      cached: 0.1,
      reasoning: 5.0,
      cache_creation: 1.0,
    },
    // claude-*-5.5: Cheaper Inference "Models & pricing" (2026-12-05), see CHEAPER_INFERENCE_CLAUDE_5_5_PRICING.
    "claude-haiku-5.5": CHEAPER_INFERENCE_CLAUDE_5_5_PRICING["claude-haiku-5.5"],
    "claude-haiku-5.5-batch": CHEAPER_INFERENCE_CLAUDE_5_5_PRICING["claude-haiku-5.5-batch"],
    "claude-opus-4-7-fast": {
      input: 21.0,
      output: 105.0,
      cached: 2.1,
      reasoning: 105.0,
      cache_creation: 21.0,
    },
    "claude-opus-4-8-fast": {
      input: 7.0,
      output: 35.0,
      cached: 0.7,
      reasoning: 35.0,
      cache_creation: 7.0,
    },
    "claude-opus-4.5": {
      input: 3.5,
      output: 17.5,
      cached: 0.42,
      reasoning: 17.5,
      cache_creation: 3.5,
    },
    "claude-opus-4.6": {
      input: 3.5,
      output: 17.5,
      cached: 0.42,
      reasoning: 17.5,
      cache_creation: 3.5,
    },
    "claude-opus-4.7": {
      input: 3.5,
      output: 17.5,
      cached: 0.42,
      reasoning: 17.5,
      cache_creation: 3.5,
    },
    "claude-opus-4.8": {
      input: 4.2,
      output: 21.0,
      cached: 0.42,
      reasoning: 21.0,
      cache_creation: 5.25,
    },
    "claude-opus-5": {
      input: 3.5,
      output: 17.5,
      cached: 0.35,
      reasoning: 17.5,
      cache_creation: 4.375,
    },
    "claude-opus-5-fast": {
      input: 7.0,
      output: 35.0,
      cached: 0.7,
      reasoning: 35.0,
      cache_creation: 8.75,
    },
    "claude-opus-5.5": CHEAPER_INFERENCE_CLAUDE_5_5_PRICING["claude-opus-5.5"],
    "claude-opus-5.5-batch": CHEAPER_INFERENCE_CLAUDE_5_5_PRICING["claude-opus-5.5-batch"],
    "claude-opus-5.5-fast": CHEAPER_INFERENCE_CLAUDE_5_5_PRICING["claude-opus-5.5-fast"],
    "claude-sonnet-4.5": {
      input: 2.1,
      output: 10.5,
      cached: 0.2625,
      reasoning: 10.5,
      cache_creation: 3.2812,
    },
    "claude-sonnet-4.6": {
      input: 2.1,
      output: 10.5,
      cached: 0.252,
      reasoning: 10.5,
      cache_creation: 3.15,
    },
    "claude-sonnet-5": {
      input: 1.4,
      output: 7.0,
      cached: 0.14,
      reasoning: 7.0,
      cache_creation: 1.75,
    },
    "claude-sonnet-5.5": CHEAPER_INFERENCE_CLAUDE_5_5_PRICING["claude-sonnet-5.5"],
    "claude-sonnet-5.5-batch": CHEAPER_INFERENCE_CLAUDE_5_5_PRICING["claude-sonnet-5.5-batch"],
    "deepseek-v4-flash": {
      input: 0.098,
      output: 0.196,
      cached: 0.0196,
      reasoning: 0.196,
      cache_creation: 0.098,
    },
    "deepseek-v4-pro": {
      input: 0.3045,
      output: 0.609,
      cached: 0.231,
      reasoning: 0.609,
      cache_creation: 0.3045,
    },
    "gemini-2.5-flash": {
      input: 0.21,
      output: 1.75,
      cached: 0.021,
      reasoning: 1.75,
      cache_creation: 0.0583,
    },
    // Live public catalog rate checked 2026-08-16.
    "gemini-3.7-flash": {
      input: 0.525,
      output: 2.625,
      cached: 0.13125,
      reasoning: 2.625,
      cache_creation: 0.017708,
    },
    "gemini-3-flash-preview": {
      input: 0.35,
      output: 2.1,
      cached: 0.049,
      reasoning: 2.1,
      cache_creation: 0.35,
    },
    "gemini-3.1-flash-lite": {
      input: 0.2485,
      output: 1.4913,
      cached: 0.0249,
      reasoning: 1.4913,
      cache_creation: 0.0828,
    },
    "gemini-3.1-pro": {
      input: 2.0,
      output: 12.0,
      cached: 0.2,
      reasoning: 12.0,
      cache_creation: 0.375,
    },
    "gemini-3.1-pro-preview": {
      input: 1.4,
      output: 8.4,
      cached: 0.4375,
      reasoning: 8.4,
      cache_creation: 1.4,
    },
    "glm-4.5": { input: 0.42, output: 1.54, cached: 0.077, reasoning: 1.54, cache_creation: 0.42 },
    "glm-4.5-air": {
      input: 0.14,
      output: 0.77,
      cached: 0.021,
      reasoning: 0.77,
      cache_creation: 0.14,
    },
    "glm-4.6": { input: 0.42, output: 1.54, cached: 0.21, reasoning: 1.54, cache_creation: 0.42 },
    "glm-4.7": { input: 0.42, output: 1.54, cached: 0.11, reasoning: 1.54, cache_creation: 0.42 },
    "glm-5": { input: 0.7, output: 2.24, cached: 0.2, reasoning: 2.24, cache_creation: 0.7 },
    "glm-5.1": { input: 0.98, output: 3.08, cached: 0.2275, reasoning: 3.08, cache_creation: 0.98 },
    "glm-5.2": { input: 0.77, output: 2.42, cached: 0.11, reasoning: 2.42, cache_creation: 0.77 },
    "google/gemini-3.5-flash-lite": {
      input: 0.3,
      output: 2.5,
      cached: 0.03,
      reasoning: 2.5,
      cache_creation: 0.3,
    },
    "gpt-5.4": {
      input: 1.75,
      output: 10.5,
      cached: 0.2191,
      reasoning: 10.5,
      cache_creation: 1.75,
    },
    "gpt-5.4-mini": {
      input: 0.525,
      output: 3.15,
      cached: 0.0656,
      reasoning: 3.15,
      cache_creation: 0.525,
    },
    "gpt-5.5": { input: 3.5, output: 21.0, cached: 0.4375, reasoning: 21.0, cache_creation: 3.5 },
    "gpt-5.6-luna": { input: 0.4, output: 2.4, cached: 0.05, reasoning: 2.4, cache_creation: 0.4 },
    "gpt-5.6-sol": {
      input: 3.5,
      output: 21.0,
      cached: 0.4375,
      reasoning: 21.0,
      cache_creation: 3.5,
    },
    "gpt-5.6-terra": {
      input: 1.0,
      output: 6.0,
      cached: 0.125,
      reasoning: 6.0,
      cache_creation: 1.0,
    },
    "grok-4.5": { input: 1.4, output: 4.2, cached: 0.35, reasoning: 4.2, cache_creation: 1.4 },
    "kimi-k3": { input: 2.1, output: 10.5, cached: 0.2625, reasoning: 10.5, cache_creation: 2.1 },
    "minimax-m2.7": {
      input: 0.168,
      output: 0.672,
      cached: 0.0525,
      reasoning: 0.672,
      cache_creation: 0.168,
    },
  },
  orcarouter: {
    // Orca's own USD/1M base rates, verified 2026-10-08 at
    // https://www.orcarouter.ai/pricing and /models/<full model id>.
    // These are token-price estimates, not exact billed cost. The current
    // calculator does not apply context tiers or timed multipliers (#15151).
    // GPT >272k uses 10/45/1 upstream; this row is the <=272k base tier.
    "openai/gpt-5.5": { input: 5, output: 30, cached: 0.5 },
    "anthropic/claude-opus-4.8": { input: 5, output: 25, cached: 0.5, cache_creation: 6.25 },
    "grok/grok-4.3": { input: 1.25, output: 2.5, cached: 0.2 },
    // DeepSeek applies 2x at 01:00–04:00 and 06:00–10:00 UTC upstream.
    "deepseek/deepseek-v4-pro": { input: 0.66, output: 1.98, cached: 0.022 },
    "minimax/minimax-m2.7": { input: 0.3, output: 1.2, cached: 0.06, cache_creation: 0.375 },
    "qwen/qwen3.7-max": { input: 1.25, output: 3.75, cached: 0.25, cache_creation: 1.563 },
    "google/gemini-3.6-flash": {
      input: 0.75,
      output: 3.75,
      cached: 0.075,
    },
    // orcarouter/auto has no fixed published rate. Keep it unpriced so budget
    // callers can fail closed; absent cache-write prices are not invented.
  },
  nodecode: {
    // Nodecode's own USD/1M rates, verified 2026-12-15 at https://nodecode.ai/pricing
    // and GET https://api.nodecode.ai/v1/models (nodecode-cyber-v1).
    "nodecode-cyber-v1": { input: 0.33, output: 1.32, cached: 0.009 },
  },
  scenepond: {
    // Scenepond's published USD/1M rates from https://open.scenepond.ai/api/pricing
    // (checked 2026-12-26). DeepSeek models auto-halve during off-peak UTC+8 hours;
    // GPT-6 entries include the published >272k long_context tier.
    "deepseek-flash": { input: 0.198, output: 0.792, cached: 0.00396 },
    "deepseek-v4-pro": { input: 0.8712, output: 2.6136, cached: 0.02904 },
    "gpt-6-luna": {
      input: 0.1,
      output: 0.5,
      cached: 0.01,
      cache_creation: 0.125,
      long_context: {
        threshold: 272_000,
        input: 0.2,
        output: 0.75,
        cached: 0.02,
        cache_creation: 0.25,
      },
    },
    "gpt-6-sol": {
      input: 2,
      output: 10,
      cached: 0.2,
      cache_creation: 2.5,
      long_context: { threshold: 272_000, input: 4, output: 15, cached: 0.4, cache_creation: 5 },
    },
    "gpt-6.1-sol": {
      input: 2,
      output: 10,
      cached: 0.1,
      cache_creation: 2.5,
      long_context: { threshold: 272_000, input: 4, output: 15, cached: 0.2, cache_creation: 5 },
    },
    "gpt-6-astra": {
      input: 10,
      output: 50,
      cached: 1,
      cache_creation: 12.5,
      long_context: { threshold: 272_000, input: 20, output: 75, cached: 2, cache_creation: 25 },
    },
  },
  fastrun: {
    // fastrun's USD/1M rates (consumption tax included), verified 2026-12-23 at
    // https://fastrun.si/api/models. Input is prompt_tokens minus cached_tokens; thinking
    // tokens are billed as output. Prompt caching is automatic and has no cache-write price,
    // so `reasoning` and `cache_creation` keep the calculator's output and input defaults.
    "deepseek/deepseek-v4.1-flash": { input: 0.3, output: 1.2, cached: 0.006 },
    "deepseek/deepseek-v4.1-flash-1017": { input: 0.3, output: 1.2, cached: 0.006 },
    "google/gemma-4-31b-it": { input: 0.5, output: 0.9, cached: 0.1 },
    "z-ai/glm-5.3": { input: 1.5, output: 5, cached: 0.28 },
    "z-ai/glm-5.3-flash": { input: 0.15, output: 0.5, cached: 0.03 },
    "z-ai/glm-5.4": { input: 1.75, output: 5.5, cached: 0.325 },
    "moonshotai/kimi-k3.1-pro": { input: 2.5, output: 12.5, cached: 0.25 },
    "qwen/qwen4-35b-a3b": { input: 0.075, output: 0.45, cached: 0.004 },
  },
  flatkey: {
    // Flatkey's USD/1M rates, checked 2026-12-28 at https://flatkey.ai/api/models/price-index.
    // DeepSeek V4.1 Flash costs double from 01:00 to 04:00 and from 06:00 to 10:00 UTC, Monday to
    // Friday. This table has no time dimension, so its row is the off-peak price, as in the
    // `deepseek` rows. Thinking tokens are billed as output, and a cache write costs the input
    // price, so `reasoning` and `cache_creation` keep the calculator's defaults.
    "deepseek-v4-1-flash-1214": { input: 0.12, output: 0.48, cached: 0.0024 },
    "glm-5.4": { input: 1.12, output: 3.52, cached: 0.208 },
    "kimi-k3.1-pro": { input: 2, output: 10, cached: 0.2 },
    "qwen4-max": { input: 1.2, output: 3.6, cached: 0.06 },
    "MiniMax-M4": { input: 0.64, output: 2.48, cached: 0.04 },
  },
  lxmone: {
    // lxmone.xyz USD/1M rates for live (`available: true`) language models, verified 2026-12-31
    // at https://lxmone.xyz/api/v1/docs/model-catalog?lang=en.
    "gpt-6.2-sol": { input: 0.0441, output: 0.2207 },
    "gemini-4-hydrogen": { input: 0.3309, output: 1.6544 },
    "claude-fable-5-1-kiro": { input: 0.3309, output: 1.4339 },
    "claude-opus-5-5-kiro": { input: 0.5514, output: 1.875 },
    "deepseek-v4.1-flash": { input: 0.0441, output: 0.1764 },
  },

  popnow: {
    // PopNow USD/1M token rates, verified 2026-12-29 at https://popnow.ai/docs/chat.
    "anthropic/claude-sonnet-5.5/chat": {
      input: 1.7,
      output: 8.5,
      cached: 0.17,
      cache_creation: 2.125,
    },
    "anthropic/claude-opus-5.5/chat": {
      input: 3.4,
      output: 17,
      cached: 0.17,
      cache_creation: 4.25,
    },
    "openai/gpt-6.1-sol/chat": {
      input: 2,
      output: 10,
      cached: 0.1,
      cache_creation: 2.5,
      long_context: { threshold: 272_000, input: 4, output: 15, cached: 0.2 },
    },
    "google/gemini-4-argon/chat": { input: 4, output: 20, cached: 0.2 },
    "deepseek/v4-pro/chat": { input: 1.584, output: 4.752, cached: 0.0528 },
    "deepseek/v4.1-flash/chat": { input: 0.14, output: 0.56, cached: 0.004 },
    "deepseek/v4-flash/chat": { input: 0.14, output: 0.56, cached: 0.015 },
    "moonshot/kimi-k3.1-pro/chat": { input: 2, output: 10, cached: 0.2, cache_creation: 2 },
    "moonshot/kimi-k3/chat": { input: 3, output: 15, cached: 0.3 },
  },

  sparkray: {
    // SparkRay USD/1M token rates, verified 2026-12-26 at https://sparkray.ai/api/agent
    // and https://sparkray.ai/models.
    "anthropic/claude-sonnet-5.6/chat": {
      input: 1.6,
      output: 8,
      cached: 0.08,
      cache_creation: 2,
    },
    "anthropic/claude-opus-5.6/chat": {
      input: 3.2,
      output: 16,
      cached: 0.16,
      cache_creation: 4,
    },
    "anthropic/claude-haiku-5.5/chat": {
      input: 0.1,
      output: 0.5,
      cached: 0.01,
      cache_creation: 0.125,
    },
    "openai/gpt-6.3-astra/chat": {
      input: 6.8,
      output: 34,
      cached: 0.34,
      cache_creation: 8.5,
    },
    "openai/gpt-6.2-sol/chat": {
      input: 0.935,
      output: 4.675,
      cached: 0.04675,
      cache_creation: 1.16875,
    },
    "google/gemini-4-neon/chat": { input: 2.1, output: 10.5, cached: 0.105 },
    "deepseek/v4-pro/chat": { input: 0.9504, output: 2.8512, cached: 0.03168 },
    "deepseek/v4.1-flash/chat": { input: 0.091, output: 0.364, cached: 0.0026 },
    "zai/glm-5.4/chat": { input: 1.559712, output: 4.901952, cached: 0.289696 },
    "xai/grok-4.7/chat": { input: 1.1, output: 3.3, cached: 0.275 },
  },
  nodehelix: {
    // NodeHelix standard USD/1M equivalent rates (billed prepaid in IDR), verified
    // 2026-12-19 at https://nodehelix.io/pricing.json. DeepSeek V4.1 Flash models
    // also offer a 50% off-peak discount outside weekday peak windows.
    "deepseek-v4.1-flash-economy": { input: 0.168, output: 0.672, cached: 0.00336 },
    "deepseek-v4.1-flash": { input: 0.21, output: 0.84, cached: 0.0042 },
    "deepseek-v4-pro": { input: 0.792, output: 2.376, cached: 0.0264 },
    "deepseek-v4-flash": { input: 0.528, output: 1.584, cached: 0.0168 },
    "glm-5.4": { input: 1.26, output: 3.96, cached: 0.234 },
    "glm-5.3-flash": { input: 0.15, output: 0.5, cached: 0.03 },
    "glm-5.2": { input: 0.84, output: 2.64, cached: 0.156 },
    "seed-2.1-turbo": { input: 0.45, output: 2.25, cached: 0.09 },
    "seed-2.0-pro": { input: 0.45, output: 2.7, cached: 0.09 },
    "seed-2.0-lite": { input: 0.225, output: 1.8, cached: 0.045 },
    "seed-2.0-mini": { input: 0.09, output: 0.36, cached: 0.018 },
    "seed-2.0-code": { input: 0.6, output: 3.6, cached: 0.12 },
  },

  synthetic: {
    "hf:openai/gpt-oss-120b": {
      input: 0.1,
      output: 0.1,
      cached: 0.1,
      reasoning: 0,
      cache_creation: 0,
    },
    "hf:zai-org/GLM-5.2": {
      input: 1.4,
      output: 4.4,
      cached: 1.4,
      reasoning: 0,
      cache_creation: 0,
    },
    "hf:moonshotai/Kimi-K2.7-Code": {
      input: 0.95,
      output: 4,
      cached: 0.95,
      reasoning: 0,
      cache_creation: 0,
    },
    "hf:Qwen/Qwen3.6-27B": {
      input: 0.45,
      output: 3.6,
      cached: 0.45,
      reasoning: 0,
      cache_creation: 0,
    },
    "hf:MiniMaxAI/MiniMax-M3": {
      input: 0.6,
      output: 1.2,
      cached: 0.6,
      reasoning: 0,
      cache_creation: 0,
    },
    "hf:zai-org/GLM-4.7-Flash": {
      input: 0.1,
      output: 0.5,
      cached: 0.1,
      reasoning: 0,
      cache_creation: 0,
    },
    "hf:nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-NVFP4": {
      input: 0.3,
      output: 1,
      cached: 0.3,
      reasoning: 0,
      cache_creation: 0,
    },
  },
  groq: {
    "openai/gpt-oss-120b": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "gpt-oss-120b": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "llama-3.3-70b-versatile": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "meta-llama/llama-4-maverick-17b-128e-instruct": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "qwen/qwen3-32b": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
  },
  fireworks: {
    "accounts/fireworks/models/gpt-oss-120b": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "gpt-oss-120b": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "accounts/fireworks/models/deepseek-v3p1": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "accounts/fireworks/models/llama-v3p3-70b-instruct": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "accounts/fireworks/models/qwen3-235b-a22b": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
  },
  // #11773: Developer-tier $/1M from cerebras.ai/pricing (2026-09-03).
  // Signup is a one-time $5 credit, not a $0 token grant — keep paid rates
  // so classifyTier cannot treat Cerebras as the free routing tier.
  cerebras: {
    "gpt-oss-120b": { input: 0.35, output: 0.75, cached: 0, reasoning: 0, cache_creation: 0 },
    "gemma-4-31b": { input: 0.4, output: 0.8, cached: 0, reasoning: 0, cache_creation: 0 },
    "zai-glm-4.7": { input: 2.25, output: 2.75, cached: 0, reasoning: 0, cache_creation: 0 },
    "llama-3.3-70b": { input: 0.85, output: 1.2, cached: 0, reasoning: 0, cache_creation: 0 },
    "llama-4-scout-17b-16e-instruct": {
      input: 0.2,
      output: 0.2,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "qwen-3-235b-a22b-instruct-2507": {
      input: 0.6,
      output: 1.2,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "qwen-3-32b": { input: 0.4, output: 0.8, cached: 0, reasoning: 0, cache_creation: 0 },
  },
  nvidia: {
    "nvidia/gpt-oss-120b": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "openai/gpt-oss-120b": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "gpt-oss-120b": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    // #18464: NVIDIA hosted free endpoints. build.nvidia.com rate limits them and lists no
    // per-token price, so they are priced at zero. Without a row, usage is unpriced and
    // USD-limited API keys fail closed (#12341) after one request.
    "meta/muse-glimmer-30b": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "poolside/laguna-xs-2.1": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "google/gemma-4-31b-it": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "google/diffusiongemma-26b-a4b-it": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "nvidia/nemotron-3-ultra-550b-a55b": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "nvidia/nemotron-3.5-lightning-30b-a3b": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    // #18418: emergency fallback default (free endpoint). Without a row, usage is
    // unpriced and USD-limited API keys fail closed (#12341) after one fallback.
    "nvidia/nemotron-3.5-super-vl-120b-a12b": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    // #18604: GPT OSS 20B on the same free hosted endpoint tier (#18464 rationale).
    "openai/gpt-oss-20b": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "moonshotai/kimi-k3.1-pro": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "stepfun-ai/step-5-preview": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
  },
  nebius: {
    "openai/gpt-oss-120b": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "gpt-oss-120b": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "meta-llama/Llama-3.3-70B-Instruct": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
  },
  siliconflow: {
    "openai/gpt-oss-120b": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "gpt-oss-120b": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "deepseek-ai/DeepSeek-V3.2": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "deepseek-ai/DeepSeek-V3.1": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "deepseek-ai/DeepSeek-R1": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "Qwen/Qwen3-235B-A22B-Instruct-2507": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "Qwen/Qwen3-Coder-480B-A35B-Instruct": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "Qwen/Qwen3-32B": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "moonshotai/Kimi-K2.5": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "zai-org/GLM-4.7": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "baidu/ERNIE-4.5-300B-A47B": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
  },
  // OpenCode Go per-1M rates from https://opencode.ai/docs/go/ (2026-10-23). The models.dev
  // sync layer overrides these when it carries the same id.
  "opencode-go": {
    "kimi-k3.1-pro": {
      input: 2.0,
      output: 10.0,
      cached: 0.2,
      reasoning: 10.0,
      cache_creation: 2.0,
    },
  },
  // Cline's free bucket (cline-free/*) bills nothing. Without a row the usage is
  // unpriced, and a USD-limited API key fails closed (#12341) after one request. The paid
  // vendor ids and the stealth/* and :free ids in the same catalog are not listed: they stay unpriced.
  cline: {
    "cline-free/deepseek-v4.1-flash": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "cline-free/mimo-v2.6-flash": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "cline-free/muse-spark-1.3-contributor": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
  },
  hyperbolic: {
    "openai/gpt-oss-120b": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "gpt-oss-120b": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "Qwen/QwQ-32B": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "deepseek-ai/DeepSeek-R1": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "deepseek-ai/DeepSeek-V3": { input: 0, output: 0, cached: 0, reasoning: 0, cache_creation: 0 },
    "meta-llama/Llama-3.3-70B-Instruct": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "meta-llama/Llama-3.2-3B-Instruct": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "Qwen/Qwen2.5-72B-Instruct": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "Qwen/Qwen2.5-Coder-32B-Instruct": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
    "NousResearch/Hermes-3-Llama-3.1-70B": {
      input: 0,
      output: 0,
      cached: 0,
      reasoning: 0,
      cache_creation: 0,
    },
  },
};
