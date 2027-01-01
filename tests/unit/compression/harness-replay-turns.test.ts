import assert from "node:assert/strict";
import test from "node:test";

import {
  requestBodiesToTranscripts,
  transcriptsToCorpus,
} from "../../../open-sse/services/compression/harness/replay";

test("replay defaults missing and non-string roles to user and preserves tool roles", () => {
  const [capture] = requestBodiesToTranscripts([
    {
      id: "chat",
      body: {
        messages: [
          { content: "first" },
          { role: 42, content: "second" },
          { role: "tool", content: "result" },
        ],
      },
    },
  ]);
  assert.deepEqual(capture.turns, [
    { role: "user", content: "first" },
    { role: "user", content: "second" },
    { role: "tool", content: "result" },
  ]);
});

test("corpus IDs retain original turn offsets across skipped messages and restart per capture", () => {
  const captures = requestBodiesToTranscripts([
    {
      id: "a",
      body: {
        messages: [
          { role: "user", content: [{ type: "image_url", image_url: { url: "fixture" } }] },
          { role: "assistant", content: "  preserve spacing  " },
          { role: "user", content: "   " },
          { role: "assistant", content: "second" },
        ],
      },
    },
    { id: "b", body: { messages: [{ role: "user", content: "new chat" }] } },
  ]);
  assert.deepEqual(transcriptsToCorpus(captures), [
    { id: "a#1", task: "a", input: "  preserve spacing  " },
    { id: "a#3", task: "a", input: "second" },
    { id: "b#0", task: "b", input: "new chat" },
  ]);
});
