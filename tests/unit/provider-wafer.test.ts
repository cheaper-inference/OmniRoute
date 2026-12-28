import { test } from "node:test";
import assert from "node:assert/strict";
import { waferProvider } from "../../open-sse/config/providers/registry/wafer/index.ts";
import { getDiscoveryClass } from "../../src/lib/providerModels/discoveryClass.ts";

// The ids GET https://pass.wafer.ai/v1/models listed on 2026-12-27. Each one answered 200 on
// POST https://pass.wafer.ai/v1/messages that day.
const SERVED_MODEL_IDS = [
  "DeepSeek-V4-Pro",
  "Ergo",
  "GLM-5.2",
  "GLM-5.3",
  "GLM-5.4",
  "Kimi-K3",
  "Qwen3.8-27B",
  "GLM-5.3-Flash",
  "Kimi-K3.1-Pro",
  "Qwen4-35B-A3B",
  "Kimi-K3.1-Pro-US",
  "DeepSeek-V4.1-Flash",
  "DeepSeek-V4.1-Flash-1017",
  "DeepSeek-V4.1-Flash-1214",
  "DeepSeek-V4-Flash-0731-Fast",
];

// Listed in this entry before. The same POST answered 404 not_found_error for each of them.
const RETIRED_MODEL_IDS = ["MiniMax-M2.7", "Qwen3.5-397B-A17B", "GLM-5.1"];

test("wafer provider is Anthropic-compatible with Bearer auth", () => {
  assert.equal(waferProvider.id, "wafer");
  assert.equal(waferProvider.format, "claude");
  assert.equal(waferProvider.baseUrl, "https://pass.wafer.ai/v1/messages");
  assert.equal(waferProvider.authHeader, "bearer"); // NOT x-api-key → executor sends Authorization: Bearer
  assert.ok(Array.isArray(waferProvider.models) && waferProvider.models.length > 0);
});

test("wafer catalog is the list of ids Wafer serves", () => {
  const ids = waferProvider.models.map((model) => model.id);
  assert.deepEqual(ids, SERVED_MODEL_IDS);
  for (const model of waferProvider.models) {
    assert.equal(typeof model.name, "string");
    assert.ok(model.name.length > 0, `${model.id} must carry a display name`);
  }
});

test("wafer catalog has none of the ids Wafer stopped serving", () => {
  for (const model of waferProvider.models) {
    assert.ok(!RETIRED_MODEL_IDS.includes(model.id), `${model.id} is no longer served`);
  }
});

test("wafer model sync reads the current ids from /v1/models", () => {
  assert.equal(waferProvider.modelsUrl, "https://pass.wafer.ai/v1/models");
  assert.equal(getDiscoveryClass("wafer"), "openai-compat");
});
