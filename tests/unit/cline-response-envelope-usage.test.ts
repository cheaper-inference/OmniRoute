import assert from "node:assert/strict";
import test from "node:test";

import { unwrapClineNonStreamingEnvelope } from "../../open-sse/handlers/chatCore/clineResponseEnvelope.ts";

test("Cline carries outer usage into a completion without mutating its data", () => {
  const data = Object.freeze({
    id: "completion",
    choices: [{ index: 0, message: { content: "ok" } }],
  });
  const usage = { prompt_tokens: 4, completion_tokens: 2, total_tokens: 6 };
  const envelope = { success: true, data, usage };

  assert.deepEqual(unwrapClineNonStreamingEnvelope("cline", envelope), { ...data, usage });
  assert.equal(unwrapClineNonStreamingEnvelope("openai", envelope), envelope);
});

test("Cline respects explicit completion usage even when the envelope reports a different total", () => {
  for (const usage of [{ total_tokens: 0 }, null]) {
    const data = { choices: [], usage };
    const envelope = { data, usage: { total_tokens: 24 } };
    assert.deepEqual(unwrapClineNonStreamingEnvelope("cline", envelope), data);
  }
});
