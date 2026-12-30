import assert from "node:assert/strict";
import test from "node:test";

import { gheCopilotProvider } from "../../open-sse/config/providers/registry/ghe-copilot/index.ts";

test("GHE Claude models keep independent effort lists and model-specific sampling restrictions", () => {
  const ids = [
    "claude-fable-5",
    "claude-opus-5",
    "claude-opus-4.8-fast",
    "claude-opus-4.8",
    "claude-opus-4.7",
  ];
  const models = ids.map((id) => {
    const model = gheCopilotProvider.models.find((entry) => entry.id === id);
    assert.ok(model, id);
    assert.equal(model.targetFormat, "claude");
    assert.equal(model.contextLength, 1_000_000);
    assert.equal(model.maxOutputTokens, 64_000);
    assert.equal(model.supportsReasoning, true);
    assert.equal(model.supportsXHighEffort, true);
    assert.deepEqual(model.supportedThinkingEfforts, ["low", "medium", "high", "xhigh", "max"]);
    return model;
  });
  assert.equal(new Set(models.map((model) => model.supportedThinkingEfforts)).size, ids.length);
  const restricted = models.filter((model) => "unsupportedParams" in model);
  assert.deepEqual(
    restricted.map((model) => model.id),
    ["claude-opus-5", "claude-opus-4.8-fast", "claude-opus-4.8"]
  );
  for (const model of restricted) {
    assert.deepEqual(model.unsupportedParams, ["temperature", "top_p", "top_k"]);
  }
  assert.equal(new Set(restricted.map((model) => model.unsupportedParams)).size, restricted.length);
});
