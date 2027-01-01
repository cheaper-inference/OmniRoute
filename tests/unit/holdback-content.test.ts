import assert from "node:assert/strict";
import test from "node:test";

import {
  isPlainChatCompletionsText,
  listedCheckpointProviders,
} from "../../open-sse/services/combo/reasoningHoldbackAttempt.ts";

test("holdback requires every message part to contain plain text", () => {
  const part = { type: "text", text: "hello" };
  const accepts = (content: unknown) =>
    isPlainChatCompletionsText({ messages: [{ role: "user", content }] });
  assert.equal(accepts([part, part]), true);
  assert.equal(accepts("hello"), true);
  for (const other of [
    null,
    [],
    "hello",
    { type: "text", text: 3 },
    { type: "image", text: "caption" },
  ]) {
    assert.equal(accepts([part, other]), false);
  }
});

test("checkpoint providers are normalized and deduplicated only for the enabled option", () => {
  const combo = {
    name: "test",
    models: [],
    config: {
      retainReasoningBeforeAnswer: true,
      reasoningCheckpointProviders: [" A ", null, 42, "a", ["b"], "  ", "C"],
    },
  };
  assert.deepEqual(
    listedCheckpointProviders(combo, "retainReasoningBeforeAnswer"),
    new Set(["a", "c"])
  );
  assert.equal(listedCheckpointProviders(combo, "resumeStreamFromCheckpoint"), null);
  assert.deepEqual(
    listedCheckpointProviders(
      {
        ...combo,
        config: { retainReasoningBeforeAnswer: true, reasoningCheckpointProviders: "A" },
      },
      "retainReasoningBeforeAnswer"
    ),
    new Set()
  );
});
