import assert from "node:assert/strict";
import test from "node:test";

import { applyCustomSystemPrompt } from "../../open-sse/handlers/chatCore/customSystemPrompt.ts";

const enabled = { customSystemPromptEnabled: true, customSystemPrompt: "Keep it short." };

test("applyCustomSystemPrompt requires an explicit boolean opt-in and a nonempty string", () => {
  const body = { messages: [{ role: "user", content: "Hello" }] };
  for (const settings of [
    { customSystemPrompt: "Unused" },
    { ...enabled, customSystemPromptEnabled: false },
    { ...enabled, customSystemPromptEnabled: "true" },
    { ...enabled, customSystemPrompt: ["Unused"] },
    { ...enabled, customSystemPrompt: "" },
  ]) {
    assert.equal(applyCustomSystemPrompt(body, settings), body);
  }
  assert.deepEqual(body.messages, [{ role: "user", content: "Hello" }]);
});

test("applyCustomSystemPrompt appends to developer instructions without modifying the original turn", () => {
  const instruction = Object.freeze({ role: "developer", content: "Use metric units." });
  const user = { role: "user", content: "How far?" };
  const body = { messages: Object.freeze([instruction, user]) };
  assert.deepEqual(applyCustomSystemPrompt(body, enabled), {
    messages: [{ role: "developer", content: "Use metric units.\n\nKeep it short." }, user],
  });
});

test("applyCustomSystemPrompt respects a request that skips an enabled endpoint prompt", () => {
  const body = { _skipSystemPrompt: true, system: "Original", messages: [] };
  assert.equal(applyCustomSystemPrompt(body, enabled), body);
  assert.equal(body.system, "Original");
});

test("applyCustomSystemPrompt logs activation without including the configured text", (t) => {
  const debug = t.mock.fn();
  const body = { system: "Original", messages: [] };
  const result = applyCustomSystemPrompt(body, enabled, { debug });
  assert.deepEqual(result, { system: "Original\n\nKeep it short.", messages: [] });
  assert.equal(debug.mock.callCount(), 1);
  assert.equal(
    JSON.stringify(debug.mock.calls[0].arguments).includes(enabled.customSystemPrompt),
    false
  );
});
