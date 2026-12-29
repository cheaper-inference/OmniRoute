import test from "node:test";
import assert from "node:assert/strict";

import { calculateCostDetailed } from "../../src/lib/usage/costCalculator.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { nodecodeProvider } from "../../open-sse/config/providers/registry/nodecode/index.ts";

// Source: https://nodecode.ai/pricing and GET https://api.nodecode.ai/v1/models
// (USD per 1M tokens, checked 2026-12-15).
const BASE_INPUT = 0.33;
const BASE_OUTPUT = 1.32;
const BASE_CACHED = 0.009;

// The pricing lookup opens the SQLite singleton; close it so the runner can exit.
test.after(resetDbInstance);

function near(actual: number, expected: number) {
  assert.ok(Math.abs(actual - expected) < 1e-10, `expected ${expected}, got ${actual}`);
}

test("nodecode registry entry exposes the Cyber v1 catalog", () => {
  assert.equal(nodecodeProvider.id, "nodecode");
  assert.equal(nodecodeProvider.baseUrl, "https://api.nodecode.ai/v1/chat/completions");
  assert.equal(nodecodeProvider.authType, "apikey");
  assert.equal(nodecodeProvider.authHeader, "bearer");
  const model = nodecodeProvider.models.find((m) => m.id === "nodecode-cyber-v1");
  assert.ok(model, "nodecode-cyber-v1 missing from the registry seed");
  assert.equal(model.contextLength, 1048576);
  assert.equal(model.maxOutputTokens, 131072);
  assert.equal(model.toolCalling, true);
  assert.equal(model.supportsVision, true);
});

test("nodecode-cyber-v1 has a nonzero base estimate, including its published cache-read rate", async () => {
  const result = await calculateCostDetailed("nodecode", "nodecode-cyber-v1", {
    input: 100000,
    output: 10000,
  });
  assert.equal(result.priced, true);
  near(result.costUsd, 0.1 * BASE_INPUT + 0.01 * BASE_OUTPUT);

  const withCache = await calculateCostDetailed("nodecode", "nodecode-cyber-v1", {
    input: 100000,
    cacheRead: 50000,
    output: 10000,
  });
  assert.equal(withCache.priced, true);
  near(withCache.costUsd, 0.05 * BASE_INPUT + 0.05 * BASE_CACHED + 0.01 * BASE_OUTPUT);
});

test("unknown nodecode models stay unpriced", async () => {
  const result = await calculateCostDetailed("nodecode", "nodecode-decide-v1", {
    input: 100000,
    output: 10000,
  });
  assert.equal(result.priced, false);
  assert.equal(result.costUsd, 0);
});
