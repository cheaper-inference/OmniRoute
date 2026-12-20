// In translation mode `createSSEStream` hands the translator the JSON of each `data:` line, tagged
// with the name of its `event:` line. A CLOVA stream that sends only `event: result` (no
// `event: token` frames) must still deliver its answer through that path, and a stream with tokens
// must still yield the answer once.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-clova-stream-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const core = await import("../../src/lib/db/core.ts");

const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
await import("../../open-sse/translator/index.ts");

const encoder = new TextEncoder();

async function run(
  frames: string[],
  onFailure?: (payload: { status?: number; type?: string }) => void
): Promise<string> {
  const source = new ReadableStream({
    start(controller) {
      for (const frame of frames) controller.enqueue(encoder.encode(frame));
      controller.close();
    },
  });
  const transform = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.CLOVA,
    sourceFormat: FORMATS.OPENAI,
    clientResponseFormat: FORMATS.OPENAI,
    provider: "clova-studio",
    model: "HCX-007",
    body: { messages: [{ role: "user", content: "hi" }] },
    onFailure: onFailure ? (payload) => void onFailure(payload as never) : null,
  });
  return new Response(source.pipeThrough(transform)).text();
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const usage = { promptTokens: 2, completionTokens: 3, totalTokens: 5 };
const frame = (event: string, data: unknown) =>
  `id: a\nevent: ${event}\ndata: ${JSON.stringify(data)}\n\n`;

function parse(text: string) {
  return text
    .split("\n")
    .filter((line) => line.startsWith("data:") && !line.includes("[DONE]"))
    .map((line) => JSON.parse(line.slice(5)) as Record<string, unknown>);
}

function answerOf(chunks: Array<Record<string, unknown>>): string {
  return chunks
    .map((chunk) => {
      const choice = (chunk.choices as Array<{ delta?: { content?: string } }> | undefined)?.[0];
      return choice?.delta?.content ?? "";
    })
    .join("");
}

function finishOf(chunks: Array<Record<string, unknown>>): unknown {
  for (const chunk of chunks) {
    const choice = (chunk.choices as Array<{ finish_reason?: string | null }> | undefined)?.[0];
    if (choice?.finish_reason) return choice.finish_reason;
  }
  return null;
}

test("a result-only CLOVA stream delivers its answer through the stream layer", async () => {
  const text = await run([
    frame("result", {
      message: { role: "assistant", content: "hello" },
      finishReason: "stop",
      usage,
    }),
  ]);
  const chunks = parse(text);
  assert.equal(answerOf(chunks), "hello", text);
  assert.equal(finishOf(chunks), "stop", text);
});

test("a CLOVA token stream followed by event: result yields the answer once", async () => {
  const text = await run([
    frame("token", { message: { role: "assistant", content: "he" }, finishReason: null }),
    frame("token", { message: { role: "assistant", content: "llo" }, finishReason: null }),
    frame("result", {
      message: { role: "assistant", content: "hello" },
      finishReason: "stop",
      usage,
    }),
  ]);
  const chunks = parse(text);
  assert.equal(answerOf(chunks), "hello", text);
  assert.equal(finishOf(chunks), "stop", text);
});

const resultData = JSON.stringify({
  message: { role: "assistant", content: "hello" },
  finishReason: "stop",
  usage,
});

// The upstream may close the connection right after the last frame, with no closing blank line.
const unterminated: Record<string, string[]> = {
  "a whole frame with no closing blank line": [`id: a\nevent: result\ndata: ${resultData}`],
  "an event name split across chunks": ["id: a\nevent: res", `ult\ndata: ${resultData}`],
  "the event line and a data line with no newline at all": [
    "id: a\nevent: result\n",
    `data: ${resultData}`,
  ],
};
for (const [name, frames] of Object.entries(unterminated)) {
  test(`a result-only CLOVA stream with ${name} still delivers`, async () => {
    const chunks = parse(await run(frames));
    assert.equal(answerOf(chunks), "hello");
    assert.equal(finishOf(chunks), "stop");
  });
}

// A blank line ends a frame, so its event name must not apply to the next frame. A data-only
// frame that carries a `result` envelope is read as a result; if the previous `token` name leaked
// onto it, it would be read as a token and the stream would never finish.
test("the event name of one frame does not leak into the next frame", async () => {
  const text = await run([
    frame("token", { message: { role: "assistant", content: "hel" }, finishReason: null }),
    `data: ${JSON.stringify({
      result: { message: { role: "assistant", content: "hello" }, finishReason: "stop", usage },
    })}\n\n`,
  ]);
  const chunks = parse(text);
  assert.equal(answerOf(chunks), "hel", text);
  assert.equal(finishOf(chunks), "stop", text);
});

// The upstream failure ends the stream with an error; the status the stream layer reports is the
// mapped one.
test("a CLOVA in-stream 429 code is reported as a 429 rate-limit failure", async () => {
  const failures: Array<{ status?: number; type?: string }> = [];
  await assert.rejects(
    run(
      [frame("result", { status: { code: "42901", message: "too many requests" }, result: null })],
      (payload) => failures.push(payload)
    )
  );
  assert.equal(failures.length, 1);
  assert.equal(failures[0].status, 429);
  assert.equal(failures[0].type, "rate_limit_error");
});
