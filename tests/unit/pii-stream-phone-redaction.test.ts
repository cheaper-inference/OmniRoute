// Phone redaction through the real streaming pipeline: assembleStreamingPipeline with its default
// dependencies, PII_RESPONSE_SANITIZATION enabled through the environment and an OpenAI SSE stream
// whose content carries a US phone number. The sanitizer and registry tests cover the regex alone;
// this one proves the chain a streaming chat response actually goes through.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-test-pii-stream-phone-"));
const originalDataDir = process.env.DATA_DIR;
const originalFlag = process.env.PII_RESPONSE_SANITIZATION;
const originalMode = process.env.PII_RESPONSE_SANITIZATION_MODE;
process.env.DATA_DIR = tmpDir;
delete process.env.PII_RESPONSE_SANITIZATION_MODE;

const { assembleStreamingPipeline } =
  await import("../../open-sse/handlers/chatCore/streamingPipeline.ts");

const PHONE = "+1 (415) 555-0142";

function sseChunk(content: string): string {
  return `data: ${JSON.stringify({
    id: "chatcmpl-pii-phone",
    object: "chat.completion.chunk",
    created: 1,
    model: "test-model",
    choices: [{ index: 0, delta: { content }, finish_reason: null }],
  })}\n\n`;
}

function providerResponse(deltas: string[]): Response {
  const encoder = new TextEncoder();
  const frames = [
    ...deltas.map(sseChunk),
    `data: ${JSON.stringify({
      id: "chatcmpl-pii-phone",
      object: "chat.completion.chunk",
      created: 1,
      model: "test-model",
      choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
    })}\n\n`,
    "data: [DONE]\n\n",
  ];
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const frame of frames) controller.enqueue(encoder.encode(frame));
      controller.close();
    },
  });
  return new Response(body, { headers: { "content-type": "text/event-stream" } });
}

function streamController() {
  return {
    signal: new AbortController().signal,
    startTime: Date.now(),
    isConnected: () => true,
    handleDisconnect: () => {},
    handleComplete: () => {},
    markClientTerminalSeen: () => {},
    handleError: () => {},
    abort: () => {},
    clientResponseFormat: "openai",
  };
}

async function runPipeline(deltas: string[]): Promise<string> {
  const finalStream = assembleStreamingPipeline({
    providerResponse: providerResponse(deltas),
    transformStream: new TransformStream<Uint8Array, Uint8Array>(),
    streamController: streamController(),
    createPiiTransform: undefined,
    clientRawRequestHeaders: null,
    clientResponseFormat: "openai",
    echoModel: null,
    responseHeaders: {},
    piiDisabledGuardrails: [],
  } as Parameters<typeof assembleStreamingPipeline>[0]) as ReadableStream<Uint8Array>;
  const reader = finalStream.getReader();
  const decoder = new TextDecoder();
  let out = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    out += decoder.decode(value, { stream: true });
  }
  return out + decoder.decode();
}

function streamedContent(raw: string): string {
  let text = "";
  for (const line of raw.split("\n")) {
    if (!line.startsWith("data: ") || line === "data: [DONE]") continue;
    const parsed = JSON.parse(line.slice(6));
    const content = parsed?.choices?.[0]?.delta?.content;
    if (typeof content === "string") text += content;
  }
  return text;
}

test("flag on: a phone number in one delta is redacted in the client stream", async () => {
  process.env.PII_RESPONSE_SANITIZATION = "true";
  const raw = await runPipeline([`Call me at ${PHONE} today.`]);
  const text = streamedContent(raw);
  assert.ok(!raw.includes("555-0142"), `phone digits reached the client: ${text}`);
  assert.match(text, /\[PHONE_REDACTED\]/);
  assert.match(text, /^Call me at .* today\.$/);
});

test("flag on: a phone number split across deltas is redacted in the client stream", async () => {
  process.env.PII_RESPONSE_SANITIZATION = "true";
  const raw = await runPipeline(["Call me at +1 (415", ") 555-", "0142 today."]);
  const text = streamedContent(raw);
  assert.ok(!text.includes("555-0142"), `phone digits reached the client: ${text}`);
  assert.match(text, /\[PHONE_REDACTED\]/);
});

test("flag off: the same stream reaches the client unchanged", async () => {
  process.env.PII_RESPONSE_SANITIZATION = "false";
  const raw = await runPipeline([`Call me at ${PHONE} today.`]);
  assert.equal(streamedContent(raw), `Call me at ${PHONE} today.`);
});

function claudeResponse(texts: string[]): Response {
  const encoder = new TextEncoder();
  const event = (name: string, data: unknown) =>
    `event: ${name}\ndata: ${JSON.stringify(data)}\n\n`;
  const frames = [
    event("message_start", {
      type: "message_start",
      message: {
        id: "msg_pii",
        type: "message",
        role: "assistant",
        model: "test-model",
        content: [],
      },
    }),
    event("content_block_start", {
      type: "content_block_start",
      index: 0,
      content_block: { type: "text", text: "" },
    }),
    ...texts.map((text) =>
      event("content_block_delta", {
        type: "content_block_delta",
        index: 0,
        delta: { type: "text_delta", text },
      })
    ),
    event("content_block_stop", { type: "content_block_stop", index: 0 }),
    event("message_delta", { type: "message_delta", delta: { stop_reason: "end_turn" } }),
    event("message_stop", { type: "message_stop" }),
  ];
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const frame of frames) controller.enqueue(encoder.encode(frame));
      controller.close();
    },
  });
  return new Response(body, { headers: { "content-type": "text/event-stream" } });
}

test("flag on: a phone number in a Claude-format stream is redacted", async () => {
  process.env.PII_RESPONSE_SANITIZATION = "true";
  const finalStream = assembleStreamingPipeline({
    providerResponse: claudeResponse(["Call me at +1 (415", ") 555-0142 today."]),
    transformStream: new TransformStream<Uint8Array, Uint8Array>(),
    streamController: { ...streamController(), clientResponseFormat: "claude" },
    createPiiTransform: undefined,
    clientRawRequestHeaders: null,
    clientResponseFormat: "claude",
    echoModel: null,
    responseHeaders: {},
    piiDisabledGuardrails: [],
  } as Parameters<typeof assembleStreamingPipeline>[0]) as ReadableStream<Uint8Array>;
  const raw = await new Response(finalStream).text();
  let text = "";
  for (const line of raw.split("\n")) {
    if (!line.startsWith("data: ")) continue;
    const parsed = JSON.parse(line.slice(6));
    if (parsed?.delta?.type === "text_delta") text += parsed.delta.text;
  }
  assert.ok(!text.includes("555-0142"), `phone digits reached the client: ${text}`);
  assert.match(text, /\[PHONE_REDACTED\]/);
});

test("a saved dashboard override of the flag wins over the environment", async () => {
  const { setFeatureFlagOverride, removeFeatureFlagOverride } =
    await import("../../src/lib/db/featureFlags.ts");
  process.env.PII_RESPONSE_SANITIZATION = "true";
  setFeatureFlagOverride("PII_RESPONSE_SANITIZATION", "false");
  try {
    const raw = await runPipeline([`Call me at ${PHONE} today.`]);
    assert.equal(streamedContent(raw), `Call me at ${PHONE} today.`);
  } finally {
    removeFeatureFlagOverride("PII_RESPONSE_SANITIZATION");
  }
  const raw = await runPipeline([`Call me at ${PHONE} today.`]);
  assert.match(streamedContent(raw), /\[PHONE_REDACTED\]/);
});

test.after(async () => {
  const restore = (key: string, value: string | undefined) => {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  };
  restore("PII_RESPONSE_SANITIZATION", originalFlag);
  restore("PII_RESPONSE_SANITIZATION_MODE", originalMode);
  const coreDb = await import("../../src/lib/db/core.ts");
  coreDb.resetDbInstance();
  restore("DATA_DIR", originalDataDir);
  fs.rmSync(tmpDir, { recursive: true, force: true });
});
