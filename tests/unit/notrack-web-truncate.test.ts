import assert from "node:assert/strict";
import test from "node:test";

import { truncateConversation } from "../../open-sse/executors/notrack-web/truncate.ts";

test("preserves chronological order and named tool output without a user turn", () => {
  const result = truncateConversation(
    [
      { role: "system", content: "  " },
      { role: "assistant", content: " checking " },
      { role: "tool", name: "lookup", content: "42" },
      { role: "assistant", content: null },
    ],
    200
  );
  assert.equal(result, "[Assistant]\nchecking\n\n[Tool(lookup)]\n42");
});

test("reserves the latest user turn before applying the 100-character history cutoff", () => {
  const messages = [
    { role: "assistant", content: "previous" },
    { role: "user", content: "now" },
  ];
  // The latest line takes ten characters plus four reserved for separators.
  assert.equal(truncateConversation(messages, 114), "[User]\nnow");
  assert.equal(truncateConversation(messages, 115), "[Assistant]\nprevious\n\n[User]\nnow");
});

test("skips an oversized turn until the excerpt can retain more than 80 characters", () => {
  const messages = [
    { role: "assistant", content: "older" },
    { role: "assistant", content: "a".repeat(60) + "middle" + "z".repeat(60) },
  ];
  assert.equal(truncateConversation(messages, 110), "[Assistant]\nolder");
  assert.equal(
    truncateConversation(messages, 111),
    "[Assistant]\n" + "a".repeat(48) + "\n[…truncated…]\n" + "z".repeat(32)
  );
});

test("keeps the system prefix and latest user suffix when those alone exceed the budget", () => {
  const result = truncateConversation(
    [
      { role: "system", content: "s".repeat(120) },
      { role: "assistant", content: "old answer" },
      { role: "user", content: "latest ask" },
    ],
    100
  );
  assert.equal(result, "[System]\n" + "s".repeat(61) + "\n[…truncated…]\nlatest ask");
});
