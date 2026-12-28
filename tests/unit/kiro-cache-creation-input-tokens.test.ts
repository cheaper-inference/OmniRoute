// The Kiro usage reader took the cache-write count from `cacheWriteInputTokens`,
// `cacheCreationTokens` or `cache_creation_input_tokens`. A frame that spells it
// `cacheCreationInputTokens` reported cache_creation_input_tokens as absent (zero).
import test from "node:test";
import assert from "node:assert/strict";

import { KiroExecutor } from "../../open-sse/executors/kiro.ts";

const enc = new TextEncoder();

function crc32(buf: Uint8Array) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) crc = crc & 1 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
  }
  return (crc ^ 0xffffffff) >>> 0;
}

// AWS EventStream frame with one string header (`:event-type`) and a JSON payload.
function eventFrame(type: string, payload: unknown) {
  const name = enc.encode(":event-type");
  const value = enc.encode(type);
  const headers = new Uint8Array(1 + name.length + 1 + 2 + value.length);
  headers[0] = name.length;
  headers.set(name, 1);
  headers[1 + name.length] = 7;
  headers[2 + name.length] = (value.length >> 8) & 0xff;
  headers[3 + name.length] = value.length & 0xff;
  headers.set(value, 4 + name.length);
  const body = enc.encode(JSON.stringify(payload));
  const total = 12 + headers.length + body.length + 4;
  const out = new Uint8Array(total);
  const view = new DataView(out.buffer);
  view.setUint32(0, total, false);
  view.setUint32(4, headers.length, false);
  view.setUint32(8, crc32(out.slice(0, 8)), false);
  out.set(headers, 12);
  out.set(body, 12 + headers.length);
  view.setUint32(total - 4, crc32(out.slice(0, total - 4)), false);
  return out;
}

async function usageOf(usage: Record<string, number>) {
  const frames = [
    eventFrame("assistantResponseEvent", { content: "reply" }),
    eventFrame("metadataEvent", { stopReason: "END_TURN", usage }),
  ];
  const response = new Response(
    new ReadableStream({
      start(controller) {
        for (const f of frames) controller.enqueue(f);
        controller.close();
      },
    }),
    { status: 200, headers: { "Content-Type": "application/vnd.amazon.eventstream" } }
  );
  const text = await new KiroExecutor().transformEventStreamToSSE(response, "kiro-model").text();
  const chunks = text
    .split("\n")
    .filter((line) => line.startsWith("data: ") && !line.includes("[DONE]"))
    .map((line) => JSON.parse(line.slice(6)));
  return chunks.find((chunk) => chunk.choices?.[0]?.finish_reason)?.usage;
}

test("cacheCreationInputTokens is read as the cache-write count", async () => {
  const usage = await usageOf({ inputTokens: 12, outputTokens: 3, cacheCreationInputTokens: 500 });
  assert.equal(usage.cache_creation_input_tokens, 500);
});

test("cacheCreationInputTokens is kept on a frame without input and output totals", async () => {
  const usage = await usageOf({ cacheReadInputTokens: 64, cacheCreationInputTokens: 500 });
  assert.equal(usage.cache_creation_input_tokens, 500);
  assert.equal(usage.cache_read_input_tokens, 64);
});

test("the spellings read before it still win", async () => {
  const usage = await usageOf({
    inputTokens: 12,
    outputTokens: 3,
    cacheWriteInputTokens: 512,
    cacheCreationInputTokens: 500,
  });
  assert.equal(usage.cache_creation_input_tokens, 512);
});

test("the older snake_case spelling wins over cacheCreationInputTokens", async () => {
  const usage = await usageOf({
    inputTokens: 12,
    outputTokens: 3,
    cacheCreationInputTokens: 500,
    cache_creation_input_tokens: 700,
  });
  assert.equal(usage.cache_creation_input_tokens, 700);
});

test("a frame without any cache-write field reports none", async () => {
  const usage = await usageOf({ inputTokens: 12, outputTokens: 3 });
  assert.equal(usage.cache_creation_input_tokens, undefined);
});
