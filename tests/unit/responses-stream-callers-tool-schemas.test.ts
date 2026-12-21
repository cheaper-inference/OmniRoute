import test from "node:test";
import assert from "node:assert/strict";

const { wrapChatCompletionJsonAsResponsesSse, maybeWrapForcedNonStreamingResponsesJson } =
  await import("../../open-sse/handlers/chatCore/responsesJsonToSse.ts");
const { transformChatCompletionSseToResponses } =
  await import("../../src/lib/translator/streamTransform.ts");
const { extractToolSchemaMap } =
  await import("../../open-sse/translator/response/openai-responses/toolSchemas.ts");

// The two other callers of the Chat to Responses converter (the forced non-streaming replay and
// the translator playground) have the request's tools. They must pass the declared schemas, so
// an optional empty argument is still dropped there and a required one is kept.

const tools = [
  {
    type: "function",
    function: {
      name: "write_file",
      parameters: {
        type: "object",
        properties: {
          path: { type: "string" },
          note: { type: "string" },
          content: { type: "string" },
        },
        required: ["path", "content"],
      },
    },
  },
];

const ARGS = '{"path":"a.txt","note":"","content":""}';
const DROPPED = '{"path":"a.txt","content":""}';

function completion(args: string) {
  return {
    id: "chatcmpl-1",
    object: "chat.completion",
    model: "m",
    choices: [
      {
        index: 0,
        finish_reason: "tool_calls",
        message: {
          role: "assistant",
          content: null,
          tool_calls: [
            { id: "call_1", type: "function", function: { name: "write_file", arguments: args } },
          ],
        },
      },
    ],
    usage: { prompt_tokens: 3, completion_tokens: 2, total_tokens: 5 },
  };
}

function completedArguments(sse: string): string | undefined {
  for (const block of sse.split("\n\n")) {
    if (!/^event: response\.completed$/m.test(block)) continue;
    const data = JSON.parse(block.match(/^data: (.+)$/m)![1]);
    return data.response.output.find((item: { type: string }) => item.type === "function_call")
      ?.arguments;
  }
  return undefined;
}

test("the schema map comes from the request tools", () => {
  assert.ok(extractToolSchemaMap({ tools })?.has("write_file"));
});

test("wrapChatCompletionJsonAsResponsesSse drops an optional empty argument and keeps a required one", async () => {
  const response = wrapChatCompletionJsonAsResponsesSse(
    completion(ARGS),
    {},
    extractToolSchemaMap({ tools })
  );
  assert.equal(completedArguments(await response.text()), DROPPED);
});

test("wrapChatCompletionJsonAsResponsesSse keeps every argument when no schema is known", async () => {
  const response = wrapChatCompletionJsonAsResponsesSse(completion(ARGS));
  assert.equal(completedArguments(await response.text()), ARGS);
});

test("maybeWrapForcedNonStreamingResponsesJson passes the request schemas to the converter", async () => {
  const response = maybeWrapForcedNonStreamingResponsesJson({
    clientRequestedResponsesStream: true,
    body: completion(ARGS),
    headers: { "Content-Type": "application/json" },
    toolSchemas: extractToolSchemaMap({ tools }),
  });
  assert.equal(completedArguments(await response.text()), DROPPED);
});

test("the non-streaming leaf hands the client request's tool schemas to the forced SSE wrap", async () => {
  const { readFile } = await import("node:fs/promises");
  const { join } = await import("node:path");
  const leaf = await readFile(
    join(import.meta.dirname, "../../open-sse/handlers/chatCore/nonStreamingResponse.ts"),
    "utf-8"
  );
  const wrap = leaf.slice(leaf.indexOf("maybeWrapForcedNonStreamingResponsesJson({"));
  assert.match(wrap.slice(0, 400), /toolSchemas: extractToolSchemaMap\(body\)/);
});

function sseFor(args: string) {
  const frame = (delta: Record<string, unknown>, finish: string | null = null) =>
    `data: ${JSON.stringify({ id: "c1", model: "m", choices: [{ index: 0, delta, finish_reason: finish }] })}\n\n`;
  return (
    frame({
      role: "assistant",
      tool_calls: [
        {
          index: 0,
          id: "call_1",
          type: "function",
          function: { name: "write_file", arguments: args },
        },
      ],
    }) +
    frame({}, "tool_calls") +
    "data: [DONE]\n\n"
  );
}

test("transformChatCompletionSseToResponses drops an optional empty argument when it gets the tools", async () => {
  const out = await transformChatCompletionSseToResponses(sseFor(ARGS), tools);
  assert.equal(completedArguments(out), DROPPED);
});

test("transformChatCompletionSseToResponses keeps every argument when it gets no tools", async () => {
  const out = await transformChatCompletionSseToResponses(sseFor(ARGS));
  assert.equal(completedArguments(out), ARGS);
});

test("the translator playground route passes the tools of the request body to the converter", async () => {
  const { POST } = await import("../../src/app/api/translator/transform-stream/route.ts");
  const call = async (payload: Record<string, unknown>) => {
    const res = await POST(
      new Request("http://localhost/api/translator/transform-stream", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      })
    );
    assert.equal(res.status, 200);
    return (await res.json()).transformed as string;
  };
  assert.equal(completedArguments(await call({ rawSse: sseFor(ARGS), tools })), DROPPED);
  assert.equal(completedArguments(await call({ rawSse: sseFor(ARGS) })), ARGS);
});
