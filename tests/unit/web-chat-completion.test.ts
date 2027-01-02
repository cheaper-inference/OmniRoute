import assert from "node:assert/strict";
import test from "node:test";

import { buildWebChatCompletion } from "../../open-sse/executors/webChatCompletion.ts";

const reply = {
  id: "chatcmpl-abc",
  created: 123,
  model: "test-model",
  answer: "Result",
  reasoning: "",
  promptTokens: 7,
  completionTokens: 3,
};

test("plain replies preserve provider counts and omit empty reasoning", async () => {
  const response = buildWebChatCompletion(reply);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "application/json");
  assert.deepEqual(await response.json(), {
    id: reply.id,
    object: "chat.completion",
    created: reply.created,
    model: reply.model,
    choices: [
      { index: 0, message: { role: "assistant", content: "Result" }, finish_reason: "stop" },
    ],
    usage: { prompt_tokens: 7, completion_tokens: 3, total_tokens: 10 },
  });
});

test("buffered tool text stays intact and separate from reasoning", async () => {
  const answer = '<tool_call>{"name":"search","arguments":{}}</tool_call>';
  const response = buildWebChatCompletion({ ...reply, answer, reasoning: "Plan" });
  const result = await response.json();
  assert.deepEqual(result.choices[0].message, {
    role: "assistant",
    content: answer,
    reasoning_content: "Plan",
  });
});
