import test from "node:test";
import assert from "node:assert/strict";

import {
  OPENAI_KEEPALIVE_FRAME,
  OPENAI_STARTUP_FRAME,
  withEarlyStreamKeepalive,
} from "../../open-sse/utils/earlyStreamKeepalive.ts";

const decoder = new TextDecoder();
const REAL_STREAM =
  'data: {"id":"chatcmpl-abc","object":"chat.completion.chunk","created":42,"model":"real-model",' +
  '"choices":[{"index":0,"delta":{"role":"assistant","content":"hi"},"finish_reason":null}]}\n\n' +
  "data: [DONE]\n\n";

type Chunk = {
  id?: unknown;
  object?: unknown;
  model?: unknown;
  created?: unknown;
  choices: unknown[];
};

function parse(frame: Uint8Array): Chunk {
  return JSON.parse(decoder.decode(frame).trim().slice("data: ".length));
}

// What the chat route sends when the handler outlives the threshold, then the real stream.
async function slowStreamChunks(): Promise<Chunk[]> {
  const handler = new Promise<Response>((resolve) =>
    setTimeout(
      () =>
        resolve(new Response(REAL_STREAM, { headers: { "content-type": "text/event-stream" } })),
      60
    )
  );
  const response = await withEarlyStreamKeepalive(handler, {
    thresholdMs: 10,
    intervalMs: 250,
    keepaliveFrame: OPENAI_KEEPALIVE_FRAME,
    startupFrame: OPENAI_STARTUP_FRAME,
  });
  return (await response.text())
    .split("\n\n")
    .filter((entry) => entry.startsWith("data: ") && entry !== "data: [DONE]")
    .map((entry) => JSON.parse(entry.slice("data: ".length)));
}

test("a reader that keeps the first chunk id and model ends with the real stream's values", async () => {
  const chunks = await slowStreamChunks();
  assert.ok(chunks.length >= 2, "the slow path must send the startup frame before the real chunk");

  // The rule the pi and omp OpenAI Chat clients apply to every chunk, before they skip empty choices.
  let responseId: unknown;
  let responseModel: unknown;
  for (const chunk of chunks) {
    responseId ||= chunk.id;
    responseModel ||= chunk.model;
  }
  assert.equal(responseId, "chatcmpl-abc");
  assert.equal(responseModel, "real-model");
});

for (const [name, frame] of [
  ["startup", OPENAI_STARTUP_FRAME],
  ["recurring", OPENAI_KEEPALIVE_FRAME],
] as const) {
  test(`the ${name} keepalive frame carries no truthy id, model or created`, () => {
    const chunk = parse(frame);
    assert.ok(!chunk.id, `id must be empty, got ${JSON.stringify(chunk.id)}`);
    assert.ok(!chunk.model, `model must be empty, got ${JSON.stringify(chunk.model)}`);
    assert.ok(
      !chunk.created,
      "created must be 0: the AI SDK takes metadata from the first truthy field"
    );
  });

  test(`the ${name} keepalive frame keeps the fields a typed Chat Completions parser requires`, () => {
    const chunk = parse(frame);
    assert.equal(chunk.object, "chat.completion.chunk");
    assert.equal(typeof chunk.id, "string", "a typed parser fails on a missing id");
    assert.equal(typeof chunk.model, "string", "a typed parser fails on a missing model");
    assert.equal(typeof chunk.created, "number");
    assert.deepEqual(chunk.choices, [], "no choice, so LangChain starts no message (#18410)");
  });
}
