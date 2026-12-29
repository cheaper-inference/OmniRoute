import assert from "node:assert/strict";
import test from "node:test";

import { hasRenderedContent } from "../../src/lib/usage/callContentProvenance.ts";

test("legacy text choices distinguish blank completions from unrecognized frames", () => {
  assert.equal(hasRenderedContent({ choices: [null, { index: 0 }] }), null);
  assert.equal(hasRenderedContent({ choices: [{ finish_reason: "stop" }] }), false);
  assert.equal(hasRenderedContent({ choices: [{ text: "  " }] }), false);
  assert.equal(hasRenderedContent({ choices: [{ text: "" }, { text: "answer" }] }), true);
});

test("stream deltas count visible text and function calls independently of reasoning", () => {
  const rendered = (delta: unknown) => hasRenderedContent({ choices: [{ delta }] });
  assert.equal(rendered({ reasoning: "internal", function_call: null }), false);
  assert.equal(rendered({ text: "visible" }), true);
  assert.equal(rendered({ function_call: { name: "lookup" } }), true);
  assert.equal(rendered({ tool_uses: [{ name: "lookup" }] }), true);
  assert.equal(rendered({ audio: {} }), null);
});

test("Responses output skips malformed items and finds nested custom tool calls", () => {
  assert.equal(hasRenderedContent({ output: [null, {}] }), null);
  assert.equal(hasRenderedContent({ output: [{ type: "reasoning" }] }), false);
  assert.equal(hasRenderedContent({ output: [null, { content: "answer" }] }), true);
  assert.equal(
    hasRenderedContent({
      output: [
        { type: "reasoning" },
        { type: "message", content: [null, { type: "custom_tool_call", name: "lookup" }] },
      ],
    }),
    true
  );
});

test("Claude content ignores malformed blocks without treating them as empty replies", () => {
  assert.equal(hasRenderedContent({ content: [null, 42, {}] }), null);
  assert.equal(hasRenderedContent({ content: [null, { type: "thinking" }] }), false);
  assert.equal(hasRenderedContent({ content: [null, { type: "text", text: "answer" }] }), true);
});

test("stream summaries preserve uncertainty for media deltas and self references", () => {
  const summary = { choices: [null, { index: 0 }, { delta: { audio: {} } }] };
  assert.equal(hasRenderedContent({ _streamed: true, summary }), null);
  const envelope: Record<string, unknown> = { _streamed: true };
  envelope.summary = envelope;
  assert.equal(hasRenderedContent(envelope), null);
});

test("top-level calls count as rendered content even without a text body", () => {
  assert.equal(hasRenderedContent({ function_call: { name: "lookup" } }), true);
  assert.equal(hasRenderedContent({ tool_calls: [{ name: "lookup" }] }), true);
  assert.equal(hasRenderedContent({ tool_calls: [], function_call: null }), null);
});
