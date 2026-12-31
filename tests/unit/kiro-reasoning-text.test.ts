import assert from "node:assert/strict";
import test from "node:test";

import { readKiroReasoningText } from "../../open-sse/executors/kiro/reasoning.ts";

const event = "reasoningContentEvent";

test("Kiro prefers nested reasoning text and preserves whitespace across deltas", () => {
  assert.equal(
    readKiroReasoningText(event, {
      reasoningText: { text: " first ", Text: "alternate" },
      text: "fallback",
    }),
    " first "
  );
  assert.equal(
    readKiroReasoningText(event, {
      reasoningText: { text: null, Text: "second" },
    }),
    "second"
  );
  assert.equal(readKiroReasoningText(event, { reasoningText: "third", text: "fallback" }), "third");
  assert.equal(readKiroReasoningText(event, { text: "fourth" }), "fourth");
});

test("Kiro ignores absent or malformed reasoning without emitting an empty delta", () => {
  assert.equal(readKiroReasoningText(event, undefined), undefined);
  assert.equal(readKiroReasoningText(event, { reasoningText: { Text: 42 } }), undefined);
  assert.equal(readKiroReasoningText(event, { reasoningText: "", signature: "  " }), undefined);
});

test("only opaque reasoning activity produces an empty delta", () => {
  const payload = { signature: "opaque" };
  assert.equal(readKiroReasoningText(event, payload), "");
  assert.equal(readKiroReasoningText("assistantResponseEvent", payload), undefined);
  assert.equal(readKiroReasoningText(event, { ...payload, text: "visible" }), "visible");
});
