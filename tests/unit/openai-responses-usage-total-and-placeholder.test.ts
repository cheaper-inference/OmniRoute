// A Chat Completions upstream behind a /v1/responses client: the terminal response.completed
// must carry a sane total_tokens and the real trailing usage, not a zero placeholder's absence.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-responses-usage-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const core = await import("../../src/lib/db/core.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const enc = new TextEncoder();
const chunk = (delta: object, finish: string | null = null, extra: object = {}) => ({
  id: "c1",
  object: "chat.completion.chunk",
  created: 1,
  model: "gpt-4.1",
  choices: [{ index: 0, delta, finish_reason: finish }],
  ...extra,
});
const usageOnly = (usage: object) => ({
  id: "c1",
  object: "chat.completion.chunk",
  created: 1,
  model: "gpt-4.1",
  choices: [],
  usage,
});

async function completedEvent(objs: Array<object | string>) {
  const frames = objs.map((o) => `data: ${typeof o === "string" ? o : JSON.stringify(o)}\n\n`);
  const src = new ReadableStream({
    start(c) {
      for (const f of frames) c.enqueue(enc.encode(f));
      c.close();
    },
  });
  const text = await new Response(
    src.pipeThrough(
      createSSEStream({
        mode: "translate",
        targetFormat: "openai",
        sourceFormat: "openai-responses",
        provider: "openai",
        model: "gpt-4.1",
      })
    )
  ).text();
  const events = text
    .split("\n")
    .filter((l) => l.startsWith("data: ") && !l.includes("[DONE]"))
    .map((l) => JSON.parse(l.slice(6)));
  return events.find((e) => e.type === "response.completed");
}

const start = chunk({ role: "assistant", content: "x" });

test("a negative upstream total_tokens becomes input + output in response.completed", async () => {
  const done = await completedEvent([
    start,
    chunk({}, "stop", { usage: { prompt_tokens: 80, completion_tokens: 9, total_tokens: -1 } }),
    "[DONE]",
  ]);
  assert.equal(done.response.usage.total_tokens, 89, JSON.stringify(done.response.usage));
});

test("a zero upstream total_tokens becomes input + output in response.completed", async () => {
  const done = await completedEvent([
    start,
    chunk({}, "stop", { usage: { prompt_tokens: 80, completion_tokens: 9, total_tokens: 0 } }),
    "[DONE]",
  ]);
  assert.equal(done.response.usage.total_tokens, 89, JSON.stringify(done.response.usage));
});

test("a valid upstream total_tokens is kept", async () => {
  const done = await completedEvent([
    start,
    chunk({}, "stop", { usage: { prompt_tokens: 80, completion_tokens: 9, total_tokens: 95 } }),
    "[DONE]",
  ]);
  assert.equal(done.response.usage.total_tokens, 95, JSON.stringify(done.response.usage));
});

test("a zero usage placeholder after finish_reason does not end the response before the real usage", async () => {
  const done = await completedEvent([
    start,
    chunk({}, "stop"),
    usageOnly({ prompt_tokens: 0, completion_tokens: 0 }),
    usageOnly({ prompt_tokens: 10, completion_tokens: 5 }),
    "[DONE]",
  ]);
  assert.equal(done.response.usage?.input_tokens, 10, JSON.stringify(done.response.usage));
  assert.equal(done.response.usage?.output_tokens, 5, JSON.stringify(done.response.usage));
});

test("a trailing usage-only chunk after finish_reason still completes with that usage", async () => {
  const done = await completedEvent([
    start,
    chunk({}, "stop"),
    usageOnly({ prompt_tokens: 10, completion_tokens: 5 }),
    "[DONE]",
  ]);
  assert.equal(done.response.usage?.input_tokens, 10, JSON.stringify(done.response.usage));
});

test("a stream that only ever sends a zero usage placeholder still ends with response.completed", async () => {
  const done = await completedEvent([
    start,
    chunk({}, "stop"),
    usageOnly({ prompt_tokens: 0, completion_tokens: 0 }),
    "[DONE]",
  ]);
  assert.ok(done, "response.completed missing");
  assert.equal(done.response.usage, undefined, JSON.stringify(done.response.usage));
});
