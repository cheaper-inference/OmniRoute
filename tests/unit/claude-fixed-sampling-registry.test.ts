import assert from "node:assert/strict";
import test from "node:test";

import { anthropicProvider } from "../../open-sse/config/providers/registry/anthropic/index.ts";
import { claudeProvider } from "../../open-sse/config/providers/registry/claude/index.ts";

test("the two providers keep their own Opus default order and fixed sampling capabilities", () => {
  const efforts = new Set();
  const unsupported = new Set();
  for (const provider of [anthropicProvider, claudeProvider]) {
    const opus = provider.models.filter((model) => model.id.startsWith("claude-opus-5"));
    assert.deepEqual(
      opus.slice(0, 3).map((model) => model.id),
      provider === claudeProvider
        ? ["claude-opus-5", "claude-opus-5-5", "claude-opus-5-6"]
        : ["claude-opus-5-5", "claude-opus-5-6", "claude-opus-5"]
    );
    for (const id of [
      "claude-fable-5",
      "claude-opus-5-6",
      "claude-opus-4-7",
      "claude-sonnet-5-6",
    ]) {
      const row = provider.models.find((m) => m.id === id);
      assert.ok(row);
      assert.equal(row.contextLength, 1000000);
      assert.equal(row.maxOutputTokens, 128000);
      assert.equal(row.supportsXHighEffort, true);
      assert.deepEqual(row.supportedThinkingEfforts, ["low", "medium", "high", "xhigh", "max"]);
      assert.deepEqual(row.unsupportedParams, ["temperature", "top_p", "top_k"]);
      efforts.add(row.supportedThinkingEfforts);
      unsupported.add(row.unsupportedParams);
    }
    assert.equal(
      provider.models.find((m) => m.id === "claude-opus-4-6")?.supportsXHighEffort,
      false
    );
  }
  assert.equal(efforts.size, 8);
  assert.equal(unsupported.size, 8);
});
