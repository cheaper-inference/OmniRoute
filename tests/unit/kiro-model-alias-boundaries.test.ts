import assert from "node:assert/strict";
import test from "node:test";

import {
  resolveKiroModelAlias,
  supportsKiroAdaptiveThinking,
  supportsKiroNativeReasoning,
} from "../../open-sse/translator/request/openai-to-kiro/adaptiveThinking.ts";

test("missing Kiro model names never become literal upstream identifiers", () => {
  for (const model of [undefined, null, ""]) {
    assert.deepEqual(resolveKiroModelAlias(model), { upstream: "", thinking: false });
  }
});

test("native reasoning support does not enable the adaptive thinking alias", () => {
  const native = resolveKiroModelAlias("GPT-5.6-SOL");
  assert.deepEqual(native, { upstream: "gpt-5.6-sol", thinking: false });
  assert.equal(supportsKiroNativeReasoning(native.upstream), true);
  assert.equal(supportsKiroAdaptiveThinking(native.upstream), false);
  assert.throws(
    () => resolveKiroModelAlias("GPT-5.6-SOL-THINKING"),
    /does not support the '-thinking' alias/
  );
});

test("a dated adaptive alias resolves its minor version before checking capabilities", () => {
  const adaptive = resolveKiroModelAlias("Claude-Sonnet-5-5-20260101-THINKING");
  assert.deepEqual(adaptive, { upstream: "claude-sonnet-5.5", thinking: true });
  assert.equal(supportsKiroAdaptiveThinking(adaptive.upstream), true);
  assert.equal(supportsKiroNativeReasoning(adaptive.upstream), false);
});
