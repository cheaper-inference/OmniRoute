import test from "node:test";
import assert from "node:assert/strict";

const { getModelTargetFormat } = await import("../../open-sse/config/providerModels.ts");

test("getModelTargetFormat routes opencode-go muse-ember models to openai-responses (#22684)", () => {
  assert.equal(getModelTargetFormat("opencode-go", "muse-ember-1.1-free"), "openai-responses");
  assert.equal(getModelTargetFormat("opencode-zen", "muse-ember-1.1-free"), "openai-responses");
  assert.equal(getModelTargetFormat("opencode-go", "muse-spark-1.3-free"), "openai-responses");
});
