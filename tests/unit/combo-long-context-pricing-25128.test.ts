import test from "node:test";
import assert from "node:assert/strict";

import { DEFAULT_WEIGHTS } from "../../open-sse/services/autoCombo/scoring.ts";
import { handleComboChat } from "../../open-sse/services/combo.ts";
import { blend, resolvePoolCosts } from "../../open-sse/services/combo/candidateCost.ts";
import { estimateRequestInputTokens } from "../../open-sse/services/combo/comboStructure.ts";
import {
  getComboFamilyBudget,
  isFamilyRecoveryWithinBudget,
  type ComboFamilyBudget,
} from "../../open-sse/services/combo/familyRecoveryBudget.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { createProviderConnection } from "../../src/lib/db/providers.ts";
import { updatePricing } from "../../src/lib/db/settings/pricing.ts";
import { computeCostFromPricing } from "../../src/lib/usage/costCalculator.ts";

const limit = 272_000;
const tiered = { input: 2, output: 2, cached: 0.5, long_context: { threshold: limit, input: 4 } };
const flat = { input: 3, output: 3 };
const a = "openai/gpt-6.2-sol";
const b = "openai/gpt-6.2-astra";
const log = { info() {}, warn() {}, error() {}, debug() {} };
const weights = {
  ...Object.fromEntries(Object.keys(DEFAULT_WEIGHTS).map((key) => [key, 0])),
  costInv: 1,
} as typeof DEFAULT_WEIGHTS;

test("pool quotes retain the base rate without an estimate or above a malformed threshold", async () => {
  const keys = [
    { provider: "openai", model: "org/tiered" },
    { provider: "openai", model: "flat" },
    { provider: "unknown", model: "unpriced" },
  ];
  const lookup = async (_provider: string, model: string) =>
    model === "tiered" ? tiered : model === "flat" ? flat : null;
  const base = await resolvePoolCosts(keys, lookup);
  assert.equal(base.get("openai/org/tiered"), 2);
  assert.equal(base.get("openai/flat"), 3);
  const long = await resolvePoolCosts(keys, lookup, 300_000);
  assert.equal(long.get("openai/org/tiered"), 3.2);
  assert.equal(long.get("openai/flat"), 3);
  assert.equal(long.get("unknown/unpriced"), 3.1);
  assert.equal(blend({ ...tiered, long_context: { threshold: NaN, input: 99 } }, 300_000), 2);
  assert.equal(blend(tiered, Infinity), 2);
});

test("case boundaries match usage accounting, including cached prompt tokens", () => {
  for (const inclusive of [false, true]) {
    const pricing = {
      ...tiered,
      long_context: { threshold: limit, inclusive, input: 4, cached: 1 },
    };
    for (const total of [limit - 1, limit, limit + 1]) {
      const cached = 100_000;
      const crossed = total > limit || (inclusive && total === limit);
      assert.equal(blend(pricing, total), crossed ? 3.2 : 2);
      const expected = ((total - cached) * (crossed ? 4 : 2) + cached * (crossed ? 1 : 0.5)) / 1e6;
      const usage = { input_tokens: total, input_tokens_details: { cached_tokens: cached } };
      assert.ok(Math.abs(computeCostFromPricing(pricing, usage) - expected) < 1e-10);
    }
  }
});

test("family recovery cannot evade a higher tier by switching models", async () => {
  const getPricing = async () => tiered;
  const budget = { maxEstimatedCost: 0.8, estimatedInputTokens: 300_000, getPricing };
  assert.equal(await isFamilyRecoveryWithinBudget("openai", a, budget), false);
  assert.equal(
    await isFamilyRecoveryWithinBudget("openai", a, {
      ...budget,
      estimatedPricingInputTokens: limit,
    }),
    true
  );
});

type RequestFormat = "openai" | "openai-responses";
function withInput(format: RequestFormat, content: string): Record<string, unknown> {
  return format === "openai"
    ? { messages: [{ role: "user", content }] }
    : { input: [{ role: "user", content: [{ type: "input_text", text: content }] }] };
}

test("real Auto dispatcher prefers the cheaper tier in Chat Completions and Responses", async () => {
  const connection = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "auto-context-cost-test",
    apiKey: "fake-test-key-never-sent",
    isActive: true,
    testStatus: "active",
  });
  const connectionId = String(connection.id);
  // Explicitly remove the bundled tier from the flat-rate fixture.
  await updatePricing({
    openai: { "gpt-6.2-sol": tiered, "gpt-6.2-astra": { ...flat, long_context: null } },
  });

  for (const format of ["openai", "openai-responses"] as const) {
    const overhead = estimateRequestInputTokens(withInput(format, ""));
    for (const tokens of [100_000, limit - 1, limit, limit + 1, 300_000]) {
      const body = withInput(format, "a".repeat(4 * (tokens - overhead)));
      assert.equal(estimateRequestInputTokens(body), tokens);
      const dispatched: string[] = [];
      const response = await handleComboChat({
        body: { ...body, stream: false },
        sourceFormat: format,
        endpointPath: format === "openai" ? "/v1/chat/completions" : "/v1/responses",
        combo: {
          name: `context-cost-${format}-${tokens}`,
          strategy: "auto",
          models: [a, b].map((model) => ({ id: model, model, connectionId })),
          autoConfig: { routerStrategy: "score", explorationRate: 0, weights },
          config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
        },
        allCombos: null,
        isModelAvailable: async () => true,
        handleSingleModel: async (_body, modelStr) => {
          dispatched.push(modelStr);
          return Response.json({ choices: [{ message: { role: "assistant", content: "ok" } }] });
        },
        log,
        settings: { promptCacheAffinityEnabled: false },
      });
      assert.equal(response.status, 200, `${format}/${tokens}: ${await response.text()}`);
      assert.deepEqual(dispatched, [tokens > limit ? b : a], `${format}/${tokens}`);
    }
  }
});

test("Responses instructions participate in Auto pricing and family recovery budgets", async () => {
  const connection = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "responses-instructions-pricing-test",
    apiKey: "fake-test-key-never-sent",
    isActive: true,
    testStatus: "active",
  });
  const connectionId = String(connection.id);
  await updatePricing({
    openai: { "gpt-6.2-sol": tiered, "gpt-6.2-astra": { ...flat, long_context: null } },
  });

  // Both the standalone instructions field and the short user input reach the dispatcher.
  const input = "hello";
  for (const budgetCap of [undefined, 0.93]) {
    const instructions = "a".repeat(1_200_000);
    const body = { input, instructions, stream: false };
    const dispatched: string[] = [];
    let familyBudget: ComboFamilyBudget | undefined;
    const response = await handleComboChat({
      body,
      sourceFormat: "openai-responses",
      endpointPath: "/v1/responses",
      combo: {
        name: "context-cost-responses-instructions-" + (budgetCap ?? "unbounded"),
        strategy: "auto",
        models: [a, b].map((model) => ({ id: model, model, connectionId })),
        autoConfig: { routerStrategy: "score", explorationRate: 0, weights },
        config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
      },
      relayOptions: budgetCap === undefined ? undefined : { budgetCap, budgetFallback: "strict" },
      allCombos: null,
      isModelAvailable: async () => true,
      handleSingleModel: async (_body, modelStr) => {
        dispatched.push(modelStr);
        familyBudget = getComboFamilyBudget();
        return Response.json({ choices: [{ message: { role: "assistant", content: "ok" } }] });
      },
      log,
      settings: { promptCacheAffinityEnabled: false },
    });
    assert.equal(response.status, 200, await response.text());
    assert.deepEqual(dispatched, [b], "long Responses instructions must raise A's price");
    const estimatedInputTokens = estimateRequestInputTokens(body);
    assert.ok(estimatedInputTokens >= 300_000 && estimatedInputTokens < 300_100);
    if (budgetCap !== undefined) {
      assert.ok(familyBudget, "the strict budget must be carried to family recovery");
      assert.equal(familyBudget.estimatedInputTokens, estimatedInputTokens);
      assert.equal(await isFamilyRecoveryWithinBudget("openai", a, familyBudget), false);
      assert.equal(await isFamilyRecoveryWithinBudget("openai", b, familyBudget), true);
    }
  }

  const withoutInstructions = estimateRequestInputTokens({ input });
  assert.equal(estimateRequestInputTokens({ input, instructions: "" }), withoutInstructions);
  assert.equal(estimateRequestInputTokens({ input, instructions: null }), withoutInstructions);
  assert.equal(
    estimateRequestInputTokens({ input, instructions: { invalid: true } }),
    withoutInstructions
  );
});

test.after(() => resetDbInstance());
