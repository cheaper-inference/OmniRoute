import test from "node:test";
import assert from "node:assert/strict";

import { parseNonStreamingResponseBody } from "@omniroute/open-sse/handlers/chatCore/nonStreamingResponseParse.ts";

// A non-streaming client gets a buffered event stream. When the upstream fails in the middle of
// it, with an error frame that has no choices, the call is a failure with the frame's status:
// the text that came before it does not turn the failure into an empty success.

function makeResponse(body: string): Response {
  return {
    headers: {
      get: (name: string) => (name.toLowerCase() === "content-type" ? "text/event-stream" : null),
    },
    text: async () => body,
    body: null,
  } as unknown as Response;
}

const baseOpts = {
  upstreamStream: false,
  providerHeaders: null,
  finalBody: null,
  targetFormat: "openai",
  model: "gpt-4o-mini",
};

const frame = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;
const textChunk = (content: string) =>
  frame({
    id: "chatcmpl_x",
    object: "chat.completion.chunk",
    created: 1,
    model: "gpt-4o-mini",
    choices: [{ index: 0, delta: { content }, finish_reason: null }],
  });

async function parse(sse: string) {
  return parseNonStreamingResponseBody({ ...baseOpts, providerResponse: makeResponse(sse) });
}

test("text, then a 429 frame, then [DONE]: the call fails with the 429", async () => {
  const res = await parse(
    textChunk("partial") + frame({ statusCode: 429, message: "slow down" }) + "data: [DONE]\n\n"
  );
  assert.equal(res.kind, "invalid_sse");
  if (res.kind !== "invalid_sse") return;
  assert.equal(res.status, 429);
  assert.match(res.message, /slow down/);
});

test("text, then an informational frame, then a finish: the call still succeeds", async () => {
  const res = await parse(
    textChunk("hello") +
      frame({ message: "processing" }) +
      frame({
        id: "chatcmpl_x",
        object: "chat.completion.chunk",
        created: 1,
        model: "gpt-4o-mini",
        choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
      }) +
      "data: [DONE]\n\n"
  );
  assert.equal(res.kind, "ok");
});

test("a usage-only chunk with an empty choices array after text is not an error", async () => {
  const res = await parse(
    textChunk("hello") +
      frame({
        id: "chatcmpl_x",
        object: "chat.completion.chunk",
        created: 1,
        model: "gpt-4o-mini",
        choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
      }) +
      frame({
        id: "chatcmpl_x",
        object: "chat.completion.chunk",
        created: 1,
        model: "gpt-4o-mini",
        choices: [],
        usage: { prompt_tokens: 7, completion_tokens: 3, total_tokens: 10 },
      }) +
      "data: [DONE]\n\n"
  );
  assert.equal(res.kind, "ok");
});

test("a buffered Responses failure keeps its own error body, as before", async () => {
  const res = await parseNonStreamingResponseBody({
    ...baseOpts,
    targetFormat: "openai-responses",
    providerResponse: makeResponse(
      frame({
        type: "response.created",
        response: { id: "resp_f", object: "response", output: [] },
      }) + frame({ error: { message: "Responses failed" } })
    ),
  });
  assert.equal(res.kind, "ok");
  if (res.kind !== "ok") return;
  assert.equal(res.responseBody.status, "failed");
});
