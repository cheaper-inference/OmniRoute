/**
 * Pricing data — shared per-MTok tier constants (god-file decomposition). Pure data; merged by the barrel.
 */
// Standard API rates up to 272K input tokens (30-minute cache writes).
export const GPT_6_2_SOL_PRICING = {
  input: 2,
  cached: 0.1,
  output: 10,
  reasoning: 10,
  cache_creation: 2.5,
};

export const GPT_6_2_ASTRA_PRICING = {
  input: 8,
  cached: 0.4,
  output: 40,
  reasoning: 40,
  cache_creation: 10,
};

// Public API Standard, 30-minute cache creation. OAuth estimates never add cache writes.
export const GPT_6_3_ASTRA_PRICING = {
  input: 8,
  cached: 0.4,
  output: 40,
  reasoning: 40,
  cache_creation: 10,
};

// OpenAI API Standard; Codex Standard has the same dollar-equivalent rates.
// https://openai.com/index/gpt-6-astra/
export const GPT_6_ASTRA_PRICING = {
  input: 10.0,
  output: 50.0,
  cached: 1.0,
  reasoning: 50.0,
  cache_creation: 12.5,
};

export const GPT_6_SOL_PRICING = {
  input: 2.0,
  output: 10.0,
  cached: 0.1,
  reasoning: 10.0,
  cache_creation: 2.5,
};

export const GPT_6_TERRA_PRICING = {
  input: 1.0,
  output: 5.0,
  cached: 0.05,
  reasoning: 5.0,
  cache_creation: 1.25,
};

export const GPT_5_3_CODEX_PRICING = {
  input: 5.0,
  output: 20.0,
  cached: 2.5,
  reasoning: 20.0,
  cache_creation: 5.0,
};

export const GPT_5_5_PRICING = {
  input: 5.0,
  output: 30.0,
  cached: 0.5,
  reasoning: 30.0,
  cache_creation: 5.0,
};

export const GPT_5_6_SOL_PRICING = {
  input: 5.0,
  output: 30.0,
  cached: 0.5,
  reasoning: 30.0,
  cache_creation: 6.25,
};

// GPT-5.6 Terra and Luna: https://developers.openai.com/api/docs/pricing. The Codex credit
// rates (https://learn.chatgpt.com/docs/pricing) give the same amounts at 25 credits per USD.
export const GPT_5_6_TERRA_PRICING = {
  input: 2.0,
  output: 12.0,
  cached: 0.2,
  reasoning: 12.0,
  cache_creation: 2.5,
};

export const GPT_5_6_LUNA_PRICING = {
  input: 0.2,
  output: 1.2,
  cached: 0.02,
  reasoning: 1.2,
  cache_creation: 0.25,
};

// GPT-5.4 Pro and GPT-5.5 Pro. They have no cached-input discount, so cached tokens cost the
// full input rate: https://developers.openai.com/api/docs/pricing
export const GPT_5_PRO_PRICING = {
  input: 30.0,
  output: 180.0,
  cached: 30.0,
  reasoning: 180.0,
  cache_creation: 30.0,
};

// Gemini 3.7 Flash standard paid-tier pricing since 2027-01-01, $1.50/$7.50/$0.15
// (input/output/cached input). The introductory price has ended; the constant keeps its old name.
// https://cloud.google.com/vertex-ai/generative-ai/pricing
export const GEMINI_3_7_FLASH_PROMO_PRICING = {
  input: 1.5,
  output: 7.5,
  cached: 0.15,
  reasoning: 7.5,
  cache_creation: 1.5,
};

// Gemini 4 Argon: since 2026-12-15 the Gemini API routes this id to Gemini 4 Carbon and bills it
// at the Carbon rates. The constant keeps its old name.
// https://ai.google.dev/gemini-api/docs/changelog
export const GEMINI_4_ARGON_PROMO_PRICING = {
  input: 4.0,
  output: 20.0,
  cached: 0.2,
  reasoning: 20.0,
  cache_creation: 4.0,
};

// Gemini 4 Carbon paid-tier pricing, $4/$20/$0.20 (input/output/cached input). The introductory
// price has ended; the constant keeps its old name. Kept separate from Argon so the two rate
// cards can diverge.
// https://ai.google.dev/gemini-api/docs/pricing
export const GEMINI_4_CARBON_PROMO_PRICING = {
  input: 4.0,
  output: 20.0,
  cached: 0.2,
  reasoning: 20.0,
  cache_creation: 4.0,
};

// Gemini 4 Hydrogen flat paid-tier pricing ($1.50/$7.50/$0.075 input/output/cached input).
// Successor to Gemini 3.8 Flash; no introductory discount.
// https://aistudio.google.com/docs/whats-new-gemini-4-hydrogen
export const GEMINI_4_HYDROGEN_PRICING = {
  input: 1.5,
  output: 7.5,
  cached: 0.075,
  reasoning: 7.5,
  cache_creation: 1.5,
};

// Gemini 4 Neon (2026-11-18) launched at a flat paid-tier price with no introductory
// discount: $3/$15 per 1M input/output tokens, cached input $0.15 (95% off input).
// https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon
// https://aistudio.google.com/docs/pricing
export const GEMINI_4_NEON_PRICING = {
  input: 3.0,
  output: 15.0,
  cached: 0.15,
  reasoning: 15.0,
  cache_creation: 3.0,
};

// Gemini 3.1 Pro, the same list price with a Gemini API key and on Vertex AI (Global region).
// Google bills the whole request at the higher band when the prompt is above 200K tokens. The
// output price includes thinking tokens. Google lists no cache-write price, so a write costs input.
// https://ai.google.dev/gemini-api/docs/pricing
// https://cloud.google.com/vertex-ai/generative-ai/pricing
export const GEMINI_3_1_PRO_PRICING = {
  input: 2.0,
  output: 12.0,
  cached: 0.2,
  reasoning: 12.0,
  cache_creation: 2.0,
  long_context: {
    threshold: 200_000,
    input: 4.0,
    output: 18.0,
    cached: 0.4,
    reasoning: 18.0,
    cache_creation: 4.0,
  },
};

// Gemini 3.8 Flash standard paid-tier pricing since 2027-01-01, $1.50/$7.50/$0.15
// (input/output/cached input). The introductory price has ended; the constant keeps its old name.
// Keep separate from 3.7 so their rates can diverge.
// https://ai.google.dev/gemini-api/docs/pricing
export const GEMINI_3_8_FLASH_PROMO_PRICING = {
  input: 1.5,
  output: 7.5,
  cached: 0.15,
  reasoning: 7.5,
  cache_creation: 1.5,
};

// Fable 5 — https://platform.claude.com/docs/en/about-claude/pricing:
// $10 / $50, cache reads $1, 5-minute cache writes $12.50.
export const CLAUDE_FABLE_5_PRICING = {
  input: 10.0,
  output: 50.0,
  cached: 1.0,
  reasoning: 50.0,
  cache_creation: 12.5,
};

// https://docs.anthropic.com/en/docs/about-claude/pricing
export const CLAUDE_FABLE_5_2_PRICING = {
  input: 8.0,
  output: 40.0,
  cached: 0.2,
  reasoning: 40.0,
  cache_creation: 10.0,
};

export const CLAUDE_FABLE_5_1_PRICING = {
  input: 10.0,
  output: 50.0,
  cached: 0.25,
  reasoning: 50.0,
  cache_creation: 12.5,
};

// Claude Opus 5.5 and 5.6 — https://platform.claude.com/docs/en/about-claude/pricing
export const CLAUDE_OPUS_5_5_PRICING = {
  input: 4.0,
  output: 20.0,
  cached: 0.2,
  reasoning: 20.0,
  cache_creation: 5.0,
};

export const CLAUDE_OPUS_5_PRICING = {
  input: 5.0,
  output: 25.0,
  cached: 0.5,
  reasoning: 25.0,
  cache_creation: 6.25,
};

// Opus 4.6 to 4.8 — https://platform.claude.com/docs/en/about-claude/pricing:
// $5 / $25, cache reads $0.50, 5-minute cache writes $6.25.
export const CLAUDE_OPUS_46_PRICING = {
  input: 5.0,
  output: 25.0,
  cached: 0.5,
  reasoning: 25.0,
  cache_creation: 6.25,
};

// Sonnet 4.6 — same page: $3 / $15, cache reads $0.30, 5-minute cache writes $3.75.
export const CLAUDE_SONNET_46_PRICING = {
  input: 3.0,
  output: 15.0,
  cached: 0.3,
  reasoning: 15.0,
  cache_creation: 3.75,
};

// Claude Sonnet 5 — platform.claude.com, 2026-09-28.
// Published: input $2, output $10, cache reads $0.20, 5-minute cache
// writes $2.50 (prompt-caching docs). reasoning is not published as its
// own rate; $10 follows the output price. Sonnet 5.5 has its own row below.
export const CLAUDE_SONNET_5_PRICING = {
  input: 2.0,
  output: 10.0,
  cached: 0.2,
  reasoning: 10.0,
  cache_creation: 2.5,
};

// Claude Sonnet 5.5 and 5.6 — https://platform.claude.com/docs/en/about-claude/pricing:
// Sonnet 5 rates, except that cache reads are 0.05x the input price ($0.10).
export const CLAUDE_SONNET_5_5_PRICING = {
  ...CLAUDE_SONNET_5_PRICING,
  cached: 0.1,
};

// Claude Haiku 5 / 5.5 — length-tiered pricing, source:
// https://platform.claude.com/docs/en/about-claude/pricing
// Prompts up to 100k tokens: $0.10 in / $0.50 out / $0.01 cache hit / $0.125 5m cache write.
// Prompts over 100k tokens (cache reads/writes count): $0.50 / $2.50 / $0.05 / $0.625,
// applied to the whole request via the `long_context` tier.
export const CLAUDE_HAIKU_5_PRICING = {
  input: 0.1,
  output: 0.5,
  cached: 0.01,
  reasoning: 0.5,
  cache_creation: 0.125,
  long_context: {
    threshold: 100_000,
    input: 0.5,
    output: 2.5,
    cached: 0.05,
    reasoning: 2.5,
    cache_creation: 0.625,
  },
};

export const GLM_PRICING = {
  // GLM-5.3 Flash (2026-08-26, https://models.dev / Z.AI)
  "glm-5.3-flash": {
    input: 0.075,
    output: 0.25,
    cached: 0.015,
    reasoning: 0.25,
    cache_creation: 0.075,
  },
  "glm-5.3-flash-high": {
    input: 0.075,
    output: 0.25,
    cached: 0.015,
    reasoning: 0.25,
    cache_creation: 0.075,
  },
  "glm-5.3-flash-low": {
    input: 0.075,
    output: 0.25,
    cached: 0.015,
    reasoning: 0.25,
    cache_creation: 0.075,
  },
  "glm-5.3-flash-max": {
    input: 0.075,
    output: 0.25,
    cached: 0.015,
    reasoning: 0.25,
    cache_creation: 0.075,
  },
  // GLM-5.3 (2026-08-14): Z.ai hasn't published 5.3 rates yet — mirrored from
  // GLM-5.2 (same base model; 5.1 and 5.2 also share identical rates).
  // Correct when https://docs.z.ai/guides/overview/pricing lists glm-5.3.
  "glm-5.3": {
    input: 1.2,
    output: 5,
    cached: 0.3,
    reasoning: 5,
    cache_creation: 1.2,
  },
  "glm-5.3-high": {
    input: 1.2,
    output: 5,
    cached: 0.3,
    reasoning: 5,
    cache_creation: 1.2,
  },
  "glm-5.3-low": {
    input: 1.2,
    output: 5,
    cached: 0.3,
    reasoning: 5,
    cache_creation: 1.2,
  },
  "glm-5.3-max": {
    input: 1.2,
    output: 5,
    cached: 0.3,
    reasoning: 5,
    cache_creation: 1.2,
  },
  "glm-5.2": {
    input: 1.2,
    output: 5,
    cached: 0.3,
    reasoning: 5,
    cache_creation: 1.2,
  },
  "glm-5.2-high": {
    input: 1.2,
    output: 5,
    cached: 0.3,
    reasoning: 5,
    cache_creation: 1.2,
  },
  "glm-5.2-max": {
    input: 1.2,
    output: 5,
    cached: 0.3,
    reasoning: 5,
    cache_creation: 1.2,
  },
  "glm-5.1": {
    input: 1.2,
    output: 5,
    cached: 0.3,
    reasoning: 5,
    cache_creation: 1.2,
  },
  "glm-5": {
    input: 1.0,
    output: 3.2,
    cached: 0.2,
    reasoning: 4.8,
    cache_creation: 1.0,
  },
  "glm-5-turbo": {
    input: 1.2,
    output: 4.0,
    cached: 0.24,
    reasoning: 4.0,
    cache_creation: 1.2,
  },
  "glm-4.7-flash": {
    input: 0,
    output: 0,
    cached: 0,
    reasoning: 0,
    cache_creation: 0,
  },
  "glm-4.7": {
    input: 0.6,
    output: 2.2,
    cached: 0.11,
    reasoning: 2.2,
    cache_creation: 0.6,
  },
  "glm-4.6": {
    input: 0.6,
    output: 2.2,
    cached: 0.11,
    reasoning: 2.2,
    cache_creation: 0.6,
  },
  "glm-4.6v": {
    input: 0.3,
    output: 0.9,
    cached: 0.05,
    reasoning: 0.9,
    cache_creation: 0.3,
  },
  "glm-4.5v": {
    input: 0.6,
    output: 1.8,
    cached: 0.11,
    reasoning: 1.8,
    cache_creation: 0.6,
  },
  "glm-4.5": {
    input: 0.6,
    output: 2.2,
    cached: 0.11,
    reasoning: 2.2,
    cache_creation: 0.6,
  },
  "glm-4.5-air": {
    input: 0.2,
    output: 1.1,
    cached: 0.03,
    reasoning: 1.1,
    cache_creation: 0.2,
  },
};

type TokenPricingRow = {
  input: number;
  output: number;
  cached: number;
  reasoning: number;
  cache_creation: number;
};

/**
 * Optional long-context override on a pricing row, applied by the cost calculator when the
 * (cache-inclusive) prompt exceeds `threshold` — or reaches it when `inclusive` is true.
 */
export type LongContextPricingTier = Partial<TokenPricingRow> & {
  threshold: number;
  inclusive?: boolean;
};

/**
 * OpenAI: prompts with more than 272K input tokens are priced at 2x input and cache rates and
 * 1.5x output for the full request (https://developers.openai.com/api/docs/models/gpt-5.5,
 * https://developers.openai.com/api/docs/models/gpt-6-sol).
 */
export function withOpenAiLongContextTier<T extends TokenPricingRow>(
  row: T
): T & { long_context: LongContextPricingTier } {
  return {
    ...row,
    long_context: {
      threshold: 272_000,
      input: row.input * 2,
      cached: row.cached * 2,
      cache_creation: row.cache_creation * 2,
      output: row.output * 1.5,
      reasoning: row.reasoning * 1.5,
    },
  };
}
