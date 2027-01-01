// Default prices against the vendor price pages:
// https://platform.claude.com/docs/en/about-claude/pricing
// https://ai.google.dev/gemini-api/docs/pricing and https://ai.google.dev/gemini-api/docs/changelog
// https://cloud.google.com/vertex-ai/generative-ai/pricing
import test from "node:test";
import assert from "node:assert/strict";
import { getDefaultPricing } from "../../src/shared/constants/pricing.ts";
import { GEMINI_3_8_FLASH_PROMO_PRICING } from "../../src/shared/constants/pricing/shared-tiers.ts";

// provider, model, input, output, cached read, cache write
const ROWS: Array<[string, string, number, number, number, number]> = [
  ["anthropic", "claude-opus-4-5-20251101", 5, 25, 0.5, 6.25],
  ["gemini", "gemini-4-argon", 4, 20, 0.2, 4],
  ["gemini", "gemini-4-carbon", 4, 20, 0.2, 4],
  ["vertex", "gemini-4-argon", 4, 20, 0.2, 4],
  ["antigravity", "gemini-4-argon", 4, 20, 0.2, 4],
  ["antigravity", "gemini-4-carbon-high", 4, 20, 0.2, 4],
];

for (const [provider, model, input, output, cached, cacheWrite] of ROWS) {
  test(`${provider}/${model} is ${input}/${output}`, () => {
    const row = getDefaultPricing()[provider]?.[model];
    assert.ok(row, "row exists");
    assert.equal(row.input, input);
    assert.equal(row.output, output);
    assert.equal(row.reasoning, output);
    assert.equal(row.cached, cached);
    assert.equal(row.cache_creation, cacheWrite);
  });
}

// Google routes this id to 3.8 Flash. The 3.8 Flash price changes on 2027-01-01: the row follows the constant.
test("gemini/gemini-2.5-pro follows the Gemini 3.8 Flash price", () => {
  const row = getDefaultPricing().gemini?.["gemini-2.5-pro"];
  assert.ok(row, "row exists");
  assert.equal(row.input, GEMINI_3_8_FLASH_PROMO_PRICING.input);
  assert.equal(row.output, GEMINI_3_8_FLASH_PROMO_PRICING.output);
  assert.equal(row.reasoning, GEMINI_3_8_FLASH_PROMO_PRICING.reasoning);
  assert.equal(row.cached, GEMINI_3_8_FLASH_PROMO_PRICING.cached);
  assert.equal(row.cache_creation, GEMINI_3_8_FLASH_PROMO_PRICING.cache_creation);
});
