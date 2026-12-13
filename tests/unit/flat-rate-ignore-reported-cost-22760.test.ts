import test from "node:test";
import assert from "node:assert/strict";

const { readReportedCost } = await import("../../src/lib/usage/creditMeteredProviders.ts");
const { computeCostFromPricing } = await import("../../src/lib/usage/costCalculator.ts");

test("readReportedCost ignores reported cost=0 for flat-rate providers like opencode-go (#22760)", () => {
  const flatRate = readReportedCost("opencode-go", { cost_usd: 0 });
  assert.equal(flatRate.providerCostUsd, null);
  assert.equal(flatRate.providerCredits, null);

  const flatRateTicks = readReportedCost("opencode-go", { cost_in_usd_ticks: 0 });
  assert.equal(flatRateTicks.providerCostUsd, null);

  // Metered providers still preserve reported cost
  const metered = readReportedCost("openrouter", { cost_usd: 0.0042 });
  assert.equal(metered.providerCostUsd, 0.0042);

  // Credit-metered providers still preserve reported cost and credits
  const creditMetered = readReportedCost("kiro", {
    cost_in_usd_ticks: 12_000_000,
    provider_credits: 3,
  });
  assert.equal(creditMetered.providerCostUsd, 0.0012);
  assert.equal(creditMetered.providerCredits, 3);
});

test("computeCostFromPricing ignores reported cost_usd=0 for flat-rate providers and prices from tokens (#22760)", () => {
  const pricing = { input: 2.0, output: 10.0 }; // $/1M tokens
  const tokens = { input: 1_000_000, output: 500_000, cost_usd: 0 };

  // With estimates enabled (flatRateAsZero: false), token pricing applies
  const estimated = computeCostFromPricing(pricing, tokens, {
    provider: "opencode-go",
    flatRateAsZero: false,
  });
  assert.equal(estimated, 7.0);

  // With flatRateAsZero: true, display mask still returns 0
  const masked = computeCostFromPricing(pricing, tokens, {
    provider: "opencode-go",
    flatRateAsZero: true,
  });
  assert.equal(masked, 0);

  // Metered provider still trusts exact reported cost_usd
  const metered = computeCostFromPricing(pricing, tokens, {
    provider: "openrouter",
  });
  assert.equal(metered, 0);
});
