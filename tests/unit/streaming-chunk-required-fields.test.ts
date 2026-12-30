/**
 * A chat-completion chunk needs `id`, `object`, `created` and `model` for strict clients that
 * parse each chunk into a typed struct (a missing key aborts the whole stream). The non-streaming
 * path defaults `created`; the streaming sanitizer copied it only when the upstream sent it, so a
 * chunk from a compatible upstream that omits it reached the client without it.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { sanitizeStreamingChunk } = await import("../../open-sse/handlers/responseSanitizer.ts");
const { createPassthroughStreamWithLogger } = await import("../../open-sse/utils/stream.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

type Chunk = Record<string, unknown>;

function contentChunk(extra: Chunk = {}): Chunk {
  return {
    id: "chatcmpl-1",
    object: "chat.completion.chunk",
    choices: [{ index: 0, delta: { content: "hi" }, finish_reason: null }],
    ...extra,
  };
}

test("a chunk without created gets a numeric created in seconds", () => {
  const before = Math.floor(Date.now() / 1000);
  const out = sanitizeStreamingChunk(contentChunk({ model: "m" })) as Chunk;
  const after = Math.floor(Date.now() / 1000);
  assert.equal(Number.isInteger(out.created), true);
  assert.ok((out.created as number) >= before && (out.created as number) <= after);
});

test("a usage-only chunk without created gets created too", () => {
  const out = sanitizeStreamingChunk({
    id: "chatcmpl-1",
    object: "chat.completion.chunk",
    model: "m",
    choices: [],
    usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
  }) as Chunk;
  assert.equal(typeof out.created, "number");
});

test("a created the upstream sent is kept", () => {
  const out = sanitizeStreamingChunk(contentChunk({ created: 42, model: "m" })) as Chunk;
  assert.equal(out.created, 42);
});

test("a missing model takes the fallback model when one is given", () => {
  const out = sanitizeStreamingChunk(contentChunk(), "fallback-model") as Chunk;
  assert.equal(out.model, "fallback-model");
});

test("a model the upstream sent wins over the fallback model", () => {
  const out = sanitizeStreamingChunk(contentChunk({ model: "upstream-model" }), "fb") as Chunk;
  assert.equal(out.model, "upstream-model");
});

test("a missing model stays missing when no fallback model is known", () => {
  const out = sanitizeStreamingChunk(contentChunk()) as Chunk;
  assert.equal("model" in out, false);
});

test("a numeric id is still turned into a string", () => {
  const out = sanitizeStreamingChunk(contentChunk({ id: 7, model: "m" })) as Chunk;
  assert.equal(typeof out.id, "string");
});

test("the passthrough stream sends created and the request model on a chunk that lacks them", async () => {
  const transform = createPassthroughStreamWithLogger(
    "openai",
    null,
    null,
    "request-model",
    null,
    { stream: true },
    null,
    null,
    null,
    FORMATS.OPENAI
  );
  const frame = (chunk: Chunk) => `data: ${JSON.stringify(chunk)}\n\n`;
  const upstream = new ReadableStream<Uint8Array>({
    start(controller) {
      const enc = new TextEncoder();
      controller.enqueue(enc.encode(frame(contentChunk())));
      controller.enqueue(
        enc.encode(
          frame({
            id: "chatcmpl-1",
            object: "chat.completion.chunk",
            choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
          })
        )
      );
      controller.enqueue(enc.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });

  const writer = transform.writable.getWriter();
  const pump = (async () => {
    const reader = upstream.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      await writer.write(value);
    }
    await writer.close();
  })();
  const reader = transform.readable.getReader();
  const parts: Buffer[] = [];
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(Buffer.from(value));
  }
  await pump;

  const chunks = Buffer.concat(parts)
    .toString("utf8")
    .split("\n")
    .filter((line) => line.startsWith("data: ") && line !== "data: [DONE]")
    .map((line) => JSON.parse(line.slice(6)) as Chunk)
    .filter((chunk) => Array.isArray(chunk.choices) && chunk.choices.length > 0);

  assert.ok(chunks.length >= 1, "the stream must forward the content chunk");
  for (const chunk of chunks) {
    assert.equal(typeof chunk.created, "number", "every forwarded chunk carries created");
    assert.equal(chunk.model, "request-model", "every forwarded chunk carries a model");
  }
});
