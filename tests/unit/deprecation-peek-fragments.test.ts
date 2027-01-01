import assert from "node:assert/strict";
import test from "node:test";

import {
  asObject,
  isRecord,
  extractFirstChoiceText,
  extractStreamingAssistantTextAndSignal,
} from "../../open-sse/services/combo/deprecationPeek.ts";

test("first-choice text preserves separators for non-text parts without reading later choices", () => {
  const first = { message: { content: [{ text: "one" }, null, { text: 7 }, { text: "two" }] } };
  assert.equal(extractFirstChoiceText({ choices: [first] }), "one   two");
  assert.equal(extractFirstChoiceText({ choices: [null, first] }), "");
});

test("completed Responses skip malformed items but keep text and tool signals", () => {
  const output = [
    null,
    { type: "message", content: [{ text: "one" }, false, { text: "two" }] },
    { type: "function_call" },
  ];
  assert.deepEqual(
    extractStreamingAssistantTextAndSignal({ response: { output } }, "response.completed"),
    { text: "one two", nonTextSignal: true, hasTerminalFinish: true }
  );
});

test("nested Gemini candidates separate thought parts from visible text", () => {
  const parts = [null, { thought: true, text: "hidden" }, { text: "visible" }];
  const candidates = [{ content: { parts }, finishReason: "STOP" }];
  assert.deepEqual(extractStreamingAssistantTextAndSignal({ response: { candidates } }, ""), {
    text: "visible",
    nonTextSignal: true,
    hasTerminalFinish: true,
  });
});

test("nested lookups preserve arrays while record checks reject them", () => {
  const block = [{ text: "one" }];
  assert.equal(asObject({ block }, "block"), block);
  assert.equal(isRecord(block), false);
  assert.equal(asObject({ block: null }, "block"), null);
});
