import assert from "node:assert/strict";
import test from "node:test";
import { convertClovaToOpenAI } from "../../open-sse/translator/response/clova-to-openai.ts";

const tool = { toolCalls: [{ function: { name: "lookup" } }] };
const call = {
  tool_calls: [
    { index: 0, id: "call_reply", type: "function", function: { name: "lookup", arguments: "" } },
  ],
};
function expected(delta: Record<string, unknown>) {
  return {
    id: "reply",
    object: "chat.completion.chunk",
    created: 123,
    model: "clova",
    choices: [{ index: 0, delta, finish_reason: null }],
  };
}

test("CLOVA adds the assistant role once across reasoning, tool start and text", () => {
  const state: Record<string, unknown> = { responseId: "reply", created: 123 };
  const token = (message: unknown) => convertClovaToOpenAI({ event: "token", message }, state);
  assert.deepEqual(
    token({ thinkingContent: "plan" }),
    expected({ role: "assistant", reasoning_content: "plan" })
  );
  assert.deepEqual(token(tool), expected(call));
  assert.equal(token(tool), null);
  assert.deepEqual(token({ content: "done" }), expected({ content: "done" }));
  assert.equal(state.chunkIndex, 3);
});

test("CLOVA gives a leading tool call the role but never adds it to argument fragments", () => {
  const state: Record<string, unknown> = { responseId: "reply", created: 123 };
  assert.deepEqual(
    convertClovaToOpenAI({ event: "token", message: tool }, state),
    expected({ role: "assistant", ...call })
  );
  const fragment = { toolCalls: [{ function: { partialJson: "{}" } }] };
  const fresh: Record<string, unknown> = { responseId: "reply", created: 123 };
  assert.deepEqual(
    convertClovaToOpenAI({ event: "token", message: fragment }, fresh),
    expected({ tool_calls: [{ index: 0, function: { arguments: "{}" } }] })
  );
  assert.equal(fresh.chunkIndex, 1);
});
