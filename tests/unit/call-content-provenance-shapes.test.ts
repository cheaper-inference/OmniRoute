import assert from "node:assert/strict";
import test from "node:test";

import {
  hasRenderedContent,
  hasTokenCount,
  isOwnEstimatedUsage,
  resolveUsageProvenance,
} from "../../src/lib/usage/callContentProvenance.ts";

test("usage requires a record and a positive finite numeric token count", () => {
  const tokens = { total_tokens: 4, estimated: true };
  assert.equal(hasTokenCount(tokens), true);
  assert.equal(isOwnEstimatedUsage(tokens), true);
  const array = Object.assign([], tokens);
  assert.equal(hasTokenCount(array), false);
  assert.equal(isOwnEstimatedUsage(array), false);
  assert.equal(hasTokenCount({ input_tokens: "3", output_tokens: Infinity }), false);
});

test("mixed Claude blocks distinguish unknown shapes, thinking and tool use", () => {
  const content = [null, [], { type: 1 }];
  assert.equal(hasRenderedContent({ content }), null);
  assert.equal(hasRenderedContent({ content: [...content, { type: "thinking" }] }), false);
  assert.equal(hasRenderedContent({ content: [...content, { type: "tool_use" }] }), true);
});

test("Responses tool markers must be strings at both item and part level", () => {
  const invalid = { type: ["function_call"] };
  assert.equal(hasRenderedContent({ output: [null, invalid, { content: [invalid] }] }), false);
  assert.equal(
    hasRenderedContent({ output: [invalid, { content: [null, { type: "custom_tool_call" }] }] }),
    true
  );
  assert.equal(hasRenderedContent({ output: [{ type: "function_call" }] }), true);
});

test("reported cache evidence counts without a positive token count", () => {
  const unknown = { source: "unknown" };
  const tokens = {
    input: unknown,
    output: unknown,
    cacheRead: unknown,
    cacheCreation: { source: "reported" },
  };
  assert.equal(
    resolveUsageProvenance({ usageEstimated: false, isSuccess: true, tokens }),
    "reported"
  );
});
