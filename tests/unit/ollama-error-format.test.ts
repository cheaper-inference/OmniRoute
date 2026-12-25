// Ollama reports an error as text: {"error":"<message>"}. In a stream that line is the last one,
// and a done:true after it would tell the client that the answer is complete.
import test from "node:test";
import assert from "node:assert/strict";

const { transformToOllama } = await import("../../open-sse/utils/ollamaTransform.ts");

const DONE = "data: [DONE]\n\n";
const frame = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;
const chat = (delta: unknown, finish_reason: string | null = null) =>
  frame({ object: "chat.completion.chunk", choices: [{ index: 0, delta, finish_reason }] });
const TEXT = chat({ role: "assistant", content: "partial" });
const PROVIDER_ERROR = frame({
  error: { message: "slow down", type: "rate_limit_error", code: "rate_limit_exceeded" },
});
// The frame OmniRoute writes itself when the connection to the provider breaks.
const PIPE_ERROR = frame({
  object: "chat.completion.chunk",
  choices: [{ index: 0, delta: {}, finish_reason: "error" }],
  error: { message: "terminated", type: "server_error", code: "server_error" },
});
const TEXT_LINE = { model: "m", message: { role: "assistant", content: "partial" }, done: false };
const DONE_LINE = { model: "m", message: { role: "assistant", content: "" }, done: true };

async function ollamaLines(...parts: string[]): Promise<unknown[]> {
  const upstream = new Response(parts.join(""), {
    headers: { "Content-Type": "text/event-stream" },
  });
  const text = await (await transformToOllama(upstream, "m")).text();
  return text
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}

test("a provider error in the middle of the answer ends the Ollama stream", async () => {
  assert.deepEqual(await ollamaLines(TEXT, PROVIDER_ERROR, DONE), [
    TEXT_LINE,
    { error: "slow down" },
  ]);
});

test("a broken connection ends the Ollama stream with an error", async () => {
  assert.deepEqual(await ollamaLines(TEXT, PIPE_ERROR, DONE), [TEXT_LINE, { error: "terminated" }]);
});

test("only the first error reaches the client", async () => {
  assert.deepEqual(await ollamaLines(TEXT, PROVIDER_ERROR, PIPE_ERROR, DONE), [
    TEXT_LINE,
    { error: "slow down" },
  ]);
});

test("text in the same event as the error is not sent after it", async () => {
  const both = frame({
    error: { message: "slow down" },
    choices: [{ delta: { content: "late" } }],
  });
  assert.deepEqual(await ollamaLines(TEXT, both, DONE), [TEXT_LINE, { error: "slow down" }]);
});

test("an error sent as text, or without its final newline, is still an error", async () => {
  assert.deepEqual(await ollamaLines(TEXT, frame({ error: "slow down" })), [
    TEXT_LINE,
    { error: "slow down" },
  ]);
  assert.deepEqual(await ollamaLines(TEXT, PROVIDER_ERROR.trimEnd()), [
    TEXT_LINE,
    { error: "slow down" },
  ]);
});

test("an empty error field is not an error", async () => {
  for (const error of [null, "", {}, { message: "" }, { message: null }]) {
    assert.deepEqual(
      await ollamaLines(frame({ error, choices: [{ delta: { content: "partial" } }] }), DONE),
      [TEXT_LINE, DONE_LINE],
      JSON.stringify(error)
    );
  }
});

const RAW = "boom\n    at run (/srv/app/dist/server.js:10:5)";

test("the error text carries no stack trace", async () => {
  assert.deepEqual(await ollamaLines(frame({ error: { message: RAW } })), [{ error: "boom" }]);
});
