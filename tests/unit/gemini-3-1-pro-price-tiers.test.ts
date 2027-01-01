// Google list prices in USD per 1M tokens, read on 2027-01-01.
// Gemini API (key): https://ai.google.dev/gemini-api/docs/pricing
// Vertex AI (Standard, Global region): https://cloud.google.com/vertex-ai/generative-ai/pricing
import test from "node:test";
import assert from "node:assert/strict";

import { computeCostFromPricing } from "../../src/lib/usage/costCalculator.ts";
import { getDefaultPricing } from "../../src/shared/constants/pricing.ts";
import { pricingFieldsSchema } from "../../src/shared/validation/schemas/pricing.ts";
import { isFreeModel } from "../../src/shared/utils/freeModels.ts";

type Row = Record<string, unknown>;
const defaults = getDefaultPricing() as Record<string, Record<string, Row>>;

// "prompts <= 200k tokens" and "prompts > 200k tokens". Output includes thinking tokens.
const PRO_3_1 = {
  input: 2,
  output: 12,
  cached: 0.2,
  reasoning: 12,
  cache_creation: 2,
  long_context: {
    threshold: 200_000,
    input: 4,
    output: 18,
    cached: 0.4,
    reasoning: 18,
    cache_creation: 4,
  },
};

const PRO_3_1_ROWS = [
  ["gemini", "gemini-3.1-pro-preview"],
  ["gemini", "gemini-3.1-pro"],
  ["gemini", "gemini-3-1-pro"],
  // Google routes this id to gemini-3.1-pro-preview since 2026-03-09:
  // https://ai.google.dev/gemini-api/docs/changelog
  ["gemini", "gemini-3-pro-preview"],
  ["vertex", "gemini-3.1-pro-preview"],
  ["vertex", "gemini-3.1-pro"],
  ["vertex", "gemini-3-1-pro"],
] as const;

const usd = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} !== ${expected}`);

for (const [provider, model] of PRO_3_1_ROWS) {
  test(`${provider}/${model}: both price bands match Google's page`, () => {
    const row = defaults[provider][model];
    assert.deepEqual(row, PRO_3_1);
    assert.equal(pricingFieldsSchema.safeParse(row).success, true);
  });

  test(`${provider}/${model}: the higher band starts above 200,000 prompt tokens`, () => {
    const row = defaults[provider][model];
    const at = { prompt_tokens: 200_000, completion_tokens: 2_000 };
    const above = { prompt_tokens: 200_001, completion_tokens: 2_000 };
    usd(computeCostFromPricing(row, at), (200_000 * 2 + 2_000 * 12) / 1e6);
    usd(computeCostFromPricing(row, above), (200_001 * 4 + 2_000 * 18) / 1e6);
  });

  test(`${provider}/${model}: cached and thinking tokens follow the band of the request`, () => {
    const row = defaults[provider][model];
    const tokens = (prompt: number) => ({
      prompt_tokens: prompt,
      completion_tokens: 2_000,
      cached_tokens: 100_000,
      reasoning_tokens: 1_500,
    });
    usd(
      computeCostFromPricing(row, tokens(150_000)),
      (50_000 * 2 + 100_000 * 0.2 + 2_000 * 12) / 1e6
    );
    usd(
      computeCostFromPricing(row, tokens(300_000)),
      (200_000 * 4 + 100_000 * 0.4 + 2_000 * 18) / 1e6
    );
  });
}

test("Vertex has its own price for Gemini 3.8 Flash and Gemini 4 Carbon", () => {
  // 3.8 Flash: the price "Starting January 1, 2027". Carbon: "Starting December 1, 2026".
  // Google lists one price for every prompt size on both.
  assert.deepEqual(defaults.vertex["gemini-3.8-flash"], {
    input: 1.5,
    output: 7.5,
    cached: 0.15,
    reasoning: 7.5,
    cache_creation: 1.5,
  });
  assert.deepEqual(defaults.vertex["gemini-4-carbon"], {
    input: 4,
    output: 20,
    cached: 0.2,
    reasoning: 20,
    cache_creation: 4,
  });
});

test("Gemini 3.8 Flash with a Gemini API key stays a free-tier model without a price row", () => {
  assert.equal(defaults.gemini["gemini-3.8-flash"], undefined);
  assert.equal(isFreeModel("gemini", { id: "gemini-3.8-flash" }), true);
});

test("Gemini 2.5 Pro on Vertex keeps its price bands", () => {
  const row = defaults.vertex["gemini-2.5-pro"] as { input: number; long_context: Row };
  assert.equal(row.input, 1.25);
  assert.equal(row.long_context.threshold, 200_000);
  assert.equal(row.long_context.input, 2.5);
});
