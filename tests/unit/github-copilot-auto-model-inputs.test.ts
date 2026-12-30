import assert from "node:assert/strict";
import test from "node:test";

import {
  CopilotAutoSessionCache,
  extractAutoPrompt,
  parseAutoDecision,
} from "../../open-sse/executors/github/autoModel.ts";

test("auto prompts keep text order across mixed parts and skip tool-only turns", () => {
  const messages = [
    null,
    {
      role: "user",
      content: [
        { type: "input_text", text: "first" },
        null,
        2,
        [],
        { type: "text", text: false },
        { type: "text", text: "second" },
      ],
    },
    { role: "user", content: [{ type: "tool_result", text: "ignored" }] },
  ];
  assert.equal(extractAutoPrompt({ messages }), "first\nsecond");
  assert.equal(extractAutoPrompt({ input: messages }), "first\nsecond");
  assert.equal(extractAutoPrompt({ messages: [false, []], input: " fallback " }), "fallback");
});

test("auto decisions reject array-shaped model records", () => {
  const selected_model = Object.assign([], { id: "model" });
  assert.equal(parseAutoDecision({ selected_model, session_token: "fixture" }), null);
});

test("reading a usable auto decision protects it from eviction at capacity", () => {
  const cache = new CopilotAutoSessionCache(2);
  const decision = {
    model: "model",
    sessionToken: "fixture",
    expiresAtMs: 3600000,
    supportsVision: false,
  };
  cache.set("first", decision, 0);
  cache.set("", decision, 0);
  assert.equal(cache.getUsable("first", false, 1), decision);
  cache.set("new", decision, 2);
  assert.equal(cache.size, 2);
  assert.equal(cache.getUsable("", false, 3), null);
  assert.equal(cache.getUsable("first", false, 3), decision);
  assert.equal(cache.getUsable("new", false, 3), decision);
});
