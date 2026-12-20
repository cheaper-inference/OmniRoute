/**
 * Issue #22049 — the Combo Builder's cost-optimized readiness check missed prices that
 * `/api/pricing` stores under a built-in provider's short alias (`kg`) when the step
 * names the full provider id (`kilo-gateway/<model>`), so saving stayed blocked.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { hasComboModelPricing } = await import("../../src/lib/combos/pricingCoverage.ts");

const price = { input: 0.05, output: 0.4 };

test("#22049 a full provider id step finds pricing stored under its alias", () => {
  const pricing = { kg: { "openai/gpt-5-nano": price } };
  assert.equal(hasComboModelPricing(pricing, "kilo-gateway", "openai/gpt-5-nano"), true);
  assert.equal(
    hasComboModelPricing(pricing, "kilo-gateway", "google/gemini-2.5-flash-lite"),
    false
  );
});

test("#22049 an alias step finds pricing stored under the full provider id", () => {
  const pricing = { "kilo-gateway": { "openai/gpt-5-nano": price } };
  assert.equal(hasComboModelPricing(pricing, "kg", "openai/gpt-5-nano"), true);
});

test("#22049 custom provider nodes still match by apiType and name", () => {
  const nodeId = "openai-compatible-chat-1";
  const node = { apiType: "openai", name: "My Proxy" };
  assert.equal(hasComboModelPricing({ openai: { "gpt-4o": price } }, nodeId, "gpt-4o", node), true);
  assert.equal(
    hasComboModelPricing({ "my proxy": { "gpt-4o": price } }, nodeId, "gpt-4o", node),
    true
  );
  assert.equal(hasComboModelPricing({}, nodeId, "gpt-4o", node), false);
  assert.equal(hasComboModelPricing(null, "kilo-gateway", "openai/gpt-5-nano"), false);
});
