import assert from "node:assert/strict";
import test from "node:test";

import {
  copyOpenAICompatibleReasoningFields,
  extractReasoningFields,
  getAnyReasoningValue,
  getReadableReasoningValue,
  getUnsupportedReasoningValue,
  hasAnyReasoningSignal,
  hasUnsupportedReasoningSignal,
} from "../../open-sse/utils/reasoningFields.ts";

test("readable aliases take precedence while vendor text stays separately accessible", () => {
  const input = {
    reasoning_content: "",
    reasoning: "summary",
    reasoning_text: "vendor",
    thinking: "fallback",
  };
  assert.equal(getReadableReasoningValue(input), "summary");
  assert.equal(getUnsupportedReasoningValue(input), "vendor");
  assert.equal(getAnyReasoningValue(input), "summary");
  assert.equal(hasUnsupportedReasoningSignal(input), false);
  assert.equal(hasAnyReasoningSignal(input), true);
});

test("detail text falls back to content per item and skips malformed entries", () => {
  const input = {
    reasoning_details: [
      null,
      { text: "first", content: "duplicate" },
      [],
      { text: 1, content: " second" },
    ],
  };
  assert.deepEqual(extractReasoningFields(input), {
    readable: "",
    unsupported: "first second",
    any: "first second",
    hasUnsupportedSignal: true,
    hasAnySignal: true,
  });
});

test("metadata-only details signal an unsupported field without producing text", () => {
  const input = { reasoning_details: [{ type: "metadata" }] };
  assert.equal(hasUnsupportedReasoningSignal(input), true);
  assert.equal(getAnyReasoningValue(input), "");
  assert.equal(hasAnyReasoningSignal(input), false);
  assert.equal(hasUnsupportedReasoningSignal({ reasoning_details: [] }), false);
});

test("opaque state signals presence without becoming display text", () => {
  const input = { reasoning_opaque: "state" };
  const target = {};
  copyOpenAICompatibleReasoningFields(input, target);
  assert.deepEqual(target, { reasoning_opaque: "state" });
  assert.equal(hasAnyReasoningSignal(input), true);
  assert.equal(getAnyReasoningValue(input), "");
  assert.equal(hasUnsupportedReasoningSignal(input), false);
  assert.equal(hasAnyReasoningSignal({ reasoning_opaque: "" }), false);
});
