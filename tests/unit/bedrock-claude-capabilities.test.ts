import assert from "node:assert/strict";
import test from "node:test";

import { bedrockProvider } from "../../open-sse/config/providers/registry/bedrock/index.ts";

test("Bedrock preserves distinct Claude sampling restrictions at the 128k output tier", () => {
  const models = ["fable-5-2", "fable-5-1", "opus-5-5"].map((suffix) => {
    const model = bedrockProvider.models.find((entry) => entry.id === "anthropic.claude-" + suffix);
    assert.ok(model, suffix);
    assert.equal(model.toolCalling, true);
    assert.equal(model.supportsVision, true);
    assert.equal(model.supportsReasoning, true);
    assert.equal(model.supportsXHighEffort, true);
    assert.equal(model.contextLength, 1_000_000);
    assert.equal(model.maxOutputTokens, 128_000);
    assert.deepEqual(model.supportedThinkingEfforts, ["low", "medium", "high", "xhigh", "max"]);
    return model;
  });
  const [fable52, fable51, opus55] = models;
  assert.equal(new Set(models.map((m) => m.supportedThinkingEfforts)).size, 3);
  assert.deepEqual(fable52.unsupportedParams, ["temperature", "top_p", "top_k"]);
  assert.ok(!("unsupportedParams" in fable51));
  assert.deepEqual(opus55.unsupportedParams, fable52.unsupportedParams);
  assert.notEqual(opus55.unsupportedParams, fable52.unsupportedParams);
});
