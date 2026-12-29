// Gemini 3.7 Flash and 3.8 Flash at the standard price, in US$ per million tokens. The vendor
// numbers are checked once, on the shared constants; every provider row follows them.
// https://ai.google.dev/gemini-api/docs/pricing
// https://cloud.google.com/vertex-ai/generative-ai/pricing
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const previousDataDir = process.env.DATA_DIR;
const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-gemini-flash-prices-"));
process.env.DATA_DIR = testDataDir;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { calculateCostDetailed } = await import("../../src/lib/usage/costCalculator.ts");
const { getPricingForModel } = await import("../../src/shared/constants/pricing.ts");
const { GEMINI_3_7_FLASH_PROMO_PRICING, GEMINI_3_8_FLASH_PROMO_PRICING } =
  await import("../../src/shared/constants/pricing/shared-tiers.ts");

test.after(() => {
  resetDbInstance();
  fs.rmSync(testDataDir, { recursive: true, force: true });
  if (previousDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDataDir;
});

const STANDARD = { input: 1.5, output: 7.5, cached: 0.15, reasoning: 7.5, cache_creation: 1.5 };
const ONE_MILLION_EACH = { input: 1_000_000, output: 1_000_000 };

test("Gemini 3.7 Flash and 3.8 Flash constants carry the published standard price", () => {
  assert.deepEqual(GEMINI_3_7_FLASH_PROMO_PRICING, STANDARD);
  assert.deepEqual(GEMINI_3_8_FLASH_PROMO_PRICING, STANDARD);
});

for (const [provider, model, price] of [
  ["gemini", "gemini-3.7-flash", GEMINI_3_7_FLASH_PROMO_PRICING],
  ["gemini", "gemini-3.8-flash", GEMINI_3_8_FLASH_PROMO_PRICING],
  ["vertex", "gemini-3.7-flash", GEMINI_3_7_FLASH_PROMO_PRICING],
] as const) {
  test(`${provider}/${model} follows the shared price`, () => {
    assert.deepEqual(getPricingForModel(provider, model), price);
  });
}

for (const provider of ["ag", "antigravity", "agy"]) {
  test(`${provider} prices every Gemini Flash tier from the shared price`, () => {
    for (const tier of ["-low", "-medium", "-high", "-tiered"]) {
      const model = `gemini-3.7-flash${tier}`;
      assert.deepEqual(getPricingForModel(provider, model), GEMINI_3_7_FLASH_PROMO_PRICING, model);
    }
    for (const tier of ["", "-low", "-medium", "-high", "-tiered"]) {
      const model = `gemini-3.8-flash${tier}`;
      assert.deepEqual(getPricingForModel(provider, model), GEMINI_3_8_FLASH_PROMO_PRICING, model);
    }
  });
}

test("the cost calculator charges the shared price", async () => {
  for (const [provider, model, price] of [
    ["gemini", "gemini-3.7-flash", GEMINI_3_7_FLASH_PROMO_PRICING],
    ["gemini", "gemini-3.8-flash", GEMINI_3_8_FLASH_PROMO_PRICING],
    ["vertex", "gemini-3.7-flash", GEMINI_3_7_FLASH_PROMO_PRICING],
    ["antigravity", "gemini-3.8-flash-high", GEMINI_3_8_FLASH_PROMO_PRICING],
  ] as const) {
    const cost = await calculateCostDetailed(provider, model, ONE_MILLION_EACH);
    assert.equal(cost.priced, true, `${provider}/${model} is priced`);
    assert.equal(cost.costUsd, price.input + price.output, `${provider}/${model}`);
  }
});

// GitHub's price list no longer has a Gemini 3.7 Flash row, so the last known rate stays:
// https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing
test("GitHub Copilot keeps its last known Gemini 3.7 Flash price", () => {
  assert.deepEqual(getPricingForModel("gh", "gemini-3.7-flash"), {
    input: 0.75,
    output: 3.75,
    cached: 0.075,
    reasoning: 3.75,
    cache_creation: 0.75,
  });
});
