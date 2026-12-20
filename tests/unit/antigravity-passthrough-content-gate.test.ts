import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// A same-format `/v1/antigravity` stream (sourceFormat = antigravity,
// clientResponseFormat = antigravity) takes the passthrough lane with no
// translation, so it falls into the Chat Completions sanitization branch of
// `createSSEStream`. That branch gates each forward on `hasValuableContent`.
// A Cloud Code envelope has no top-level `choices`, so judging it as OpenAI
// drops every event and the client receives HTTP 200 with a 0-byte body.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ag-passthrough-gate-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const core = await import("../../src/lib/db/core.ts");

const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const textEncoder = new TextEncoder();

async function readTransformed(
  chunks: string[],
  options: Record<string, unknown>
): Promise<string> {
  const source = new ReadableStream({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(textEncoder.encode(chunk));
      }
      controller.close();
    },
  });
  return new Response(source.pipeThrough(createSSEStream(options as never))).text();
}

test.after(() => {
  core.resetDbInstance();
  if (fs.existsSync(TEST_DATA_DIR)) {
    fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

const envelope = (text: string) =>
  `data: ${JSON.stringify({ response: { candidates: [{ content: { role: "model", parts: [{ text }] } }] } })}\n\n`;

const options = {
  mode: "passthrough",
  sourceFormat: FORMATS.ANTIGRAVITY,
  targetFormat: FORMATS.ANTIGRAVITY,
  clientResponseFormat: FORMATS.ANTIGRAVITY,
  provider: "antigravity",
  model: "gemini-3.8-flash-high",
  body: { contents: [{ role: "user", parts: [{ text: "hi" }] }] },
};

test("antigravity passthrough forwards Cloud Code envelopes instead of dropping them as empty", async () => {
  const text = await readTransformed([envelope("Hi")], options);

  assert.match(
    text,
    /"text":"Hi"/,
    `expected the Cloud Code envelope to be forwarded; got: ${text}`
  );
  assert.equal(
    envelope("Hi"),
    `data: ${JSON.stringify({ response: { candidates: [{ content: { role: "model", parts: [{ text: "Hi" }] } }] } })}\n\n`,
    "sanity check envelope shape"
  );
});

test("antigravity passthrough keeps a bare Cloud Code candidate without content parts", async () => {
  const bare = `data: ${JSON.stringify({ response: { candidates: [{ finishReason: "STOP" }] } })}\n\n`;
  const text = await readTransformed([bare], options);

  assert.match(
    text,
    /"finishReason":"STOP"/,
    `expected the Cloud Code finish candidate to be forwarded; got: ${text}`
  );
});

test("antigravity passthrough forwards an envelope whose parts are empty", async () => {
  const empty = `data: ${JSON.stringify({
    response: {
      candidates: [{ content: { role: "model", parts: [] } }],
      responseId: "resp-empty-parts",
    },
  })}\n\n`;
  const text = await readTransformed([empty], options);

  assert.match(
    text,
    /"responseId":"resp-empty-parts"/,
    `expected the envelope with empty parts to be forwarded; got: ${text}`
  );
});

test("antigravity passthrough forwards a thought signature that has no text", async () => {
  const signature = `data: ${JSON.stringify({
    response: {
      candidates: [
        { content: { role: "model", parts: [{ text: "", thoughtSignature: "sig-opaque" }] } },
      ],
    },
  })}\n\n`;
  const text = await readTransformed([signature], options);

  assert.match(
    text,
    /"thoughtSignature":"sig-opaque"/,
    `expected the signature-only part to be forwarded; got: ${text}`
  );
});

test("a passthrough client other than Antigravity keeps the OpenAI content gate", async () => {
  const text = await readTransformed(
    [
      `data: ${JSON.stringify({
        id: "chatcmpl_empty_gemini_client",
        object: "chat.completion.chunk",
        choices: [{ index: 0, delta: { content: "" }, finish_reason: null }],
      })}\n\n`,
    ],
    {
      mode: "passthrough",
      clientResponseFormat: FORMATS.GEMINI,
      provider: "gemini",
      model: "gemini-3.8-flash",
      body: { contents: [{ role: "user", parts: [{ text: "hi" }] }] },
    }
  );

  assert.ok(
    !text.includes("chatcmpl_empty_gemini_client"),
    `expected the empty chunk to be dropped; got: ${text}`
  );
});

test("OpenAI passthrough still drops an empty OpenAI choice chunk", async () => {
  const text = await readTransformed(
    [
      `data: ${JSON.stringify({
        id: "chatcmpl_empty",
        object: "chat.completion.chunk",
        choices: [{ index: 0, delta: { content: "" }, finish_reason: null }],
      })}\n\n`,
      `data: [DONE]\n\n`,
    ],
    {
      mode: "passthrough",
      clientResponseFormat: FORMATS.OPENAI,
      provider: "openai",
      model: "gpt-4.1-mini",
      body: { messages: [{ role: "user", content: "hi" }] },
    }
  );

  assert.ok(!text.includes("chatcmpl_empty"), `expected empty chunk to be dropped; got: ${text}`);
});
