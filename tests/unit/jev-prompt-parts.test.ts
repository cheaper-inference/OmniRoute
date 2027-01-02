import assert from "node:assert/strict";
import test from "node:test";

import { extractPromptForJevState } from "../../open-sse/services/combo/jevOrdering.ts";

test("JEV retains only valid text parts in order from the last usable user message", () => {
  const messages = [
    { role: "user", content: "old" },
    {
      role: "user",
      content: [
        null,
        [],
        { type: "text", text: "first" },
        { type: "text", text: 42 },
        { type: "image", text: "ignore" },
        { type: "text", text: "" },
        { type: "input_text", text: "second" },
      ],
    },
    { role: "user", content: [false] },
    { role: "tool", content: "ignored" },
    null,
  ];
  assert.equal(extractPromptForJevState({ messages, input: "fallback" }), "first\nsecond");
  assert.equal(messages[0]?.content, "old");
});

test("JEV falls back to Responses item text when its content has no usable parts", () => {
  const input = [
    { role: "user", content: "older" },
    { role: "user", content: [{ type: "input_text", text: null }], text: "latest" },
    [],
    false,
  ];
  assert.equal(extractPromptForJevState({ messages: [null], input, prompt: "fallback" }), "latest");
});
