/**
 * synthesizeOpenAiSseFromJson replays a whole chat-completion JSON body as OpenAI SSE (an upstream
 * that ignores `stream: true`, a cached non-stream reply for a streaming client). It replayed role,
 * reasoning, content and tool_calls but never `message.refusal`, so a refusal reached the streaming
 * client as an empty `stop`. A streamed refusal arrives as `delta.refusal`; the replay must do the same.
 */
import assert from "node:assert/strict";
import test from "node:test";

import { synthesizeOpenAiSseFromJson } from "../../open-sse/utils/jsonToSse.ts";
import { maybeConvertJsonBodyToSse } from "../../open-sse/handlers/chatCore/jsonBodyToSse.ts";

const REFUSAL = "I can't help with that request.";

const completion = (message: Record<string, unknown>) =>
  JSON.stringify({
    id: "chatcmpl-refusal",
    object: "chat.completion",
    created: 1,
    model: "gpt-4o-mini",
    choices: [{ index: 0, message, finish_reason: "stop" }],
    usage: { prompt_tokens: 3, completion_tokens: 8, total_tokens: 11 },
  });

type Delta = Record<string, unknown>;
function deltasOf(sse: string): Delta[] {
  return sse
    .split("\n\n")
    .filter((block) => block.startsWith("data: ") && !block.includes("[DONE]"))
    .map((block) => JSON.parse(block.slice(6)).choices[0].delta as Delta);
}

test("a refusal-only message is replayed as a delta.refusal chunk", () => {
  const sse = synthesizeOpenAiSseFromJson(
    completion({ role: "assistant", content: null, refusal: REFUSAL })
  );
  const refusals = deltasOf(sse).filter((delta) => delta.refusal !== undefined);
  assert.deepEqual(refusals, [{ refusal: REFUSAL }]);
  assert.match(sse, /data: \[DONE\]\n\n$/);
});

test("the refusal comes after the content and before the tool calls", () => {
  const toolCall = { id: "call_1", type: "function", function: { name: "f", arguments: "{}" } };
  const sse = synthesizeOpenAiSseFromJson(
    completion({ role: "assistant", content: "partial", refusal: REFUSAL, tool_calls: [toolCall] })
  );
  const kinds = deltasOf(sse)
    .filter((delta) => Object.keys(delta).length > 0) // the closing chunk carries an empty delta
    .map((delta) => Object.keys(delta)[0]);
  assert.deepEqual(kinds, ["role", "content", "refusal", "tool_calls"]);
});

test("a message without a refusal produces no refusal chunk", () => {
  const sse = synthesizeOpenAiSseFromJson(completion({ role: "assistant", content: "Hello" }));
  assert.ok(deltasOf(sse).every((delta) => delta.refusal === undefined));
  for (const empty of [null, ""]) {
    const none = synthesizeOpenAiSseFromJson(
      completion({ role: "assistant", content: "Hello", refusal: empty })
    );
    assert.ok(deltasOf(none).every((delta) => delta.refusal === undefined));
  }
});

test("a JSON body answered to a streaming request keeps the refusal text", async () => {
  const upstream = new Response(
    completion({ role: "assistant", content: null, refusal: REFUSAL }),
    {
      headers: { "content-type": "application/json" },
    }
  );
  const out = await maybeConvertJsonBodyToSse(upstream, {
    log: undefined,
    provider: "openai",
    model: "gpt-4o-mini",
  });
  assert.equal(out.headers.get("content-type"), "text/event-stream");
  assert.match(await out.text(), /I can't help with that request\./);
});

test("a streaming chat request receives the refusal of a JSON reply", async () => {
  const { createChatPipelineHarness } = await import("../integration/_chatPipelineHarness.ts");
  const harness = await createChatPipelineHarness("json-to-sse-refusal");
  try {
    await harness.seedConnection("openai", { apiKey: "sk-test-0000" });
    globalThis.fetch = async () =>
      new Response(completion({ role: "assistant", content: null, refusal: REFUSAL }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });

    const response = await harness.handleChat(
      harness.buildRequest({
        body: {
          model: "openai/gpt-4o-mini",
          stream: true,
          messages: [{ role: "user", content: "hi" }],
        },
      })
    );
    const body = await response.text();

    assert.equal(response.status, 200, body);
    assert.ok(body.includes(REFUSAL), body.slice(0, 600));
  } finally {
    await harness.cleanup();
  }
});
