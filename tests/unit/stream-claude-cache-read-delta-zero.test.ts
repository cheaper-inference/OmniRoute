import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-claude-cache-zero-"));
const core = await import("../../src/lib/db/core.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

test.after(() => {
  core.resetDbInstance();
});

const enc = new TextEncoder();
async function runPassthrough(events: Record<string, unknown>[]) {
  const chunks = [
    ...events.map((event) => `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`),
    "data: [DONE]\n\n",
  ];
  let completed: { usage?: Record<string, unknown> } | null = null;
  const source = new ReadableStream({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(enc.encode(chunk));
      controller.close();
    },
  });
  await new Response(
    source.pipeThrough(
      createSSEStream({
        mode: "passthrough",
        sourceFormat: FORMATS.CLAUDE,
        targetFormat: FORMATS.CLAUDE,
        provider: "anthropic-compatible-454a85c3-82db-4fb1-b03a-0c296560ba4f",
        model: "deepseek-v4.1-flash-1214",
        body: {
          model: "deepseek-v4.1-flash-1214",
          messages: [{ role: "user", content: "cached context ".repeat(4000) }],
          stream: true,
        },
        onComplete(payload: { usage?: Record<string, unknown> }) {
          completed = payload;
        },
      } as never)
    )
  ).text();
  return completed;
}

test("output-only message_delta with 0 cache counters preserves message_start cache_read and cache_creation", async () => {
  const completed = await runPassthrough([
    {
      type: "message_start",
      message: {
        id: "msg_1",
        type: "message",
        role: "assistant",
        model: "deepseek-v4.1-flash-1214",
        content: [],
        usage: {
          input_tokens: 1200,
          cache_read_input_tokens: 18432,
          cache_creation_input_tokens: 512,
          output_tokens: 1,
        },
      },
    },
    {
      type: "content_block_start",
      index: 0,
      content_block: { type: "text", text: "" },
    },
    {
      type: "content_block_delta",
      index: 0,
      delta: { type: "text_delta", text: "ok" },
    },
    {
      type: "message_delta",
      delta: { stop_reason: "end_turn", stop_sequence: null },
      usage: {
        output_tokens: 45,
        cache_read_input_tokens: 0,
        cache_creation_input_tokens: 0,
      },
    },
    { type: "message_stop" },
  ]);

  assert.equal(completed?.usage?.cache_read_input_tokens, 18432);
  assert.equal(completed?.usage?.cache_creation_input_tokens, 512);
});

test("prompt-bearing delta or positive cache count still updates cache counters", async () => {
  const updatedPositive = await runPassthrough([
    {
      type: "message_start",
      message: {
        id: "msg_2",
        type: "message",
        role: "assistant",
        model: "deepseek-v4.1-flash-1214",
        content: [],
        usage: {
          input_tokens: 1200,
          cache_read_input_tokens: 100,
          cache_creation_input_tokens: 50,
          output_tokens: 1,
        },
      },
    },
    { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } },
    { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "ok" } },
    {
      type: "message_delta",
      delta: { stop_reason: "end_turn", stop_sequence: null },
      usage: {
        output_tokens: 12,
        cache_read_input_tokens: 2048,
        cache_creation_input_tokens: 256,
      },
    },
    { type: "message_stop" },
  ]);

  assert.equal(updatedPositive?.usage?.cache_read_input_tokens, 2048);
  assert.equal(updatedPositive?.usage?.cache_creation_input_tokens, 256);

  const updatedPromptBearing = await runPassthrough([
    {
      type: "message_start",
      message: {
        id: "msg_3",
        type: "message",
        role: "assistant",
        model: "deepseek-v4.1-flash-1214",
        content: [],
        usage: {
          input_tokens: 1200,
          cache_read_input_tokens: 100,
          cache_creation_input_tokens: 50,
          output_tokens: 1,
        },
      },
    },
    { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } },
    { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "ok" } },
    {
      type: "message_delta",
      delta: { stop_reason: "end_turn", stop_sequence: null },
      usage: {
        input_tokens: 1500,
        output_tokens: 12,
        cache_read_input_tokens: 0,
        cache_creation_input_tokens: 0,
      },
    },
    { type: "message_stop" },
  ]);

  assert.equal(updatedPromptBearing?.usage?.cache_read_input_tokens, 0);
  assert.equal(updatedPromptBearing?.usage?.cache_creation_input_tokens, 0);
});
