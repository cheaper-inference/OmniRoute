import test from "node:test";
import assert from "node:assert/strict";

import { calculateCostDetailed } from "../../src/lib/usage/costCalculator.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { popnowProvider } from "../../open-sse/config/providers/registry/popnow/index.ts";

// Source: https://popnow.ai/docs/chat (USD per 1M tokens, checked 2026-12-27).
const SONNET_INPUT = 1.7;
const SONNET_OUTPUT = 8.5;
const SONNET_CACHED = 0.17;

test.after(resetDbInstance);

function near(actual: number, expected: number) {
  assert.ok(Math.abs(actual - expected) < 1e-10, `expected ${expected}, got ${actual}`);
}

test("popnow registry entry exposes OpenAI-compatible config and seed models", () => {
  assert.equal(popnowProvider.id, "popnow");
  assert.equal(popnowProvider.baseUrl, "https://api.popnow.ai/v1/chat/completions");
  assert.equal(popnowProvider.authType, "apikey");
  assert.equal(popnowProvider.authHeader, "bearer");
  assert.equal(popnowProvider.passthroughModels, true);
  assert.equal(popnowProvider.models.length, 9);
  const model = popnowProvider.models.find((m) => m.id === "anthropic/claude-sonnet-5.5/chat");
  assert.ok(model, "anthropic/claude-sonnet-5.5/chat missing from registry seed");
  assert.equal(model.contextLength, 1000000);
  assert.equal(model.maxOutputTokens, 128000);
  assert.equal(model.toolCalling, true);
  assert.equal(model.supportsVision, true);
});

test("anthropic/claude-sonnet-5.5/chat has a nonzero base estimate, including published cache-read rate", async () => {
  const result = await calculateCostDetailed("popnow", "anthropic/claude-sonnet-5.5/chat", {
    input: 100000,
    output: 10000,
  });
  assert.equal(result.priced, true);
  near(result.costUsd, 0.1 * SONNET_INPUT + 0.01 * SONNET_OUTPUT);

  const withCache = await calculateCostDetailed("popnow", "anthropic/claude-sonnet-5.5/chat", {
    input: 100000,
    cacheRead: 50000,
    output: 10000,
  });
  assert.equal(withCache.priced, true);
  near(withCache.costUsd, 0.05 * SONNET_INPUT + 0.05 * SONNET_CACHED + 0.01 * SONNET_OUTPUT);
});

test("GPT-6.1 Sol applies PopNow long-context rates only above 272K input tokens", async () => {
  const model = "openai/gpt-6.1-sol/chat";
  const atLimit = await calculateCostDetailed("popnow", model, {
    input: 272_000,
    cacheRead: 72_000,
    output: 10_000,
  });
  near(atLimit.costUsd, 0.2 * 2 + 0.072 * 0.1 + 0.01 * 10);

  const overLimit = await calculateCostDetailed("popnow", model, {
    input: 272_001,
    cacheRead: 72_001,
    output: 10_000,
  });
  near(overLimit.costUsd, 0.2 * 4 + 0.072001 * 0.2 + 0.01 * 15);

  const longPrompt = await calculateCostDetailed("popnow", model, {
    input: 300_000,
    output: 10_000,
  });
  near(longPrompt.costUsd, 1.35);
});

test("unknown popnow models stay unpriced", async () => {
  const result = await calculateCostDetailed("popnow", "popnow/nonexistent-model/chat", {
    input: 100000,
    output: 10000,
  });
  assert.equal(result.priced, false);
});
