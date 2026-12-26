import test from "node:test";
import assert from "node:assert/strict";

import { calculateCostDetailed } from "../../src/lib/usage/costCalculator.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { sparkrayProvider } from "../../open-sse/config/providers/registry/sparkray/index.ts";

// Source: https://sparkray.ai/api/agent and https://sparkray.ai/models/claude-sonnet-5-6
// (USD per 1M tokens, checked 2026-12-26).
const SONNET_INPUT = 1.6;
const SONNET_OUTPUT = 8;
const SONNET_CACHED = 0.08;

// The pricing lookup opens the SQLite singleton; close it so the runner can exit.
test.after(resetDbInstance);

function near(actual: number, expected: number) {
  assert.ok(Math.abs(actual - expected) < 1e-10, `expected ${expected}, got ${actual}`);
}

test("sparkray registry entry exposes OpenAI-compatible config and seed models", () => {
  assert.equal(sparkrayProvider.id, "sparkray");
  assert.equal(sparkrayProvider.baseUrl, "https://api.sparkray.ai/v1/chat/completions");
  assert.equal(sparkrayProvider.authType, "apikey");
  assert.equal(sparkrayProvider.authHeader, "bearer");
  assert.equal(sparkrayProvider.passthroughModels, true);
  const model = sparkrayProvider.models.find((m) => m.id === "anthropic/claude-sonnet-5.6/chat");
  assert.ok(model, "anthropic/claude-sonnet-5.6/chat missing from the registry seed");
  assert.equal(model.contextLength, 1000000);
  assert.equal(model.maxOutputTokens, 128000);
  assert.equal(model.toolCalling, true);
  assert.equal(model.supportsVision, true);
});

test("anthropic/claude-sonnet-5.6/chat has a nonzero base estimate, including published cache-read rate", async () => {
  const result = await calculateCostDetailed("sparkray", "anthropic/claude-sonnet-5.6/chat", {
    input: 100000,
    output: 10000,
  });
  assert.equal(result.priced, true);
  near(result.costUsd, 0.1 * SONNET_INPUT + 0.01 * SONNET_OUTPUT);

  const withCache = await calculateCostDetailed("sparkray", "anthropic/claude-sonnet-5.6/chat", {
    input: 100000,
    cacheRead: 50000,
    output: 10000,
  });
  assert.equal(withCache.priced, true);
  near(withCache.costUsd, 0.05 * SONNET_INPUT + 0.05 * SONNET_CACHED + 0.01 * SONNET_OUTPUT);
});

test("unknown sparkray models stay unpriced", async () => {
  const result = await calculateCostDetailed("sparkray", "sparkray/unknown-model-v0/chat", {
    input: 100000,
    output: 10000,
  });
  assert.equal(result.priced, false);
  assert.equal(result.costUsd, 0);
});
