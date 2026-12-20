// @ts-nocheck
/**
 * The history resend for too many images replaces the OLDEST images, in document order: an
 * image inside a tool_result sits where its tool_result sits, before the images that follow it.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-resend-images-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");

const originalFetch = globalThis.fetch;
test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const TOO_MANY = {
  status: 400,
  body: JSON.stringify({
    type: "error",
    error: { type: "invalid_request_error", message: "Too many images" },
  }),
};
const OK = { status: 200, body: JSON.stringify({ id: "msg_ok", type: "message", content: [] }) };

async function send(body, replies) {
  const sent = [];
  globalThis.fetch = async (_url, init = {}) => {
    sent.push(JSON.parse(String(init.body)));
    const reply = replies[Math.min(sent.length - 1, replies.length - 1)];
    return new Response(reply.body, {
      status: reply.status,
      headers: { "content-type": "application/json" },
    });
  };
  try {
    const { response } = await new DefaultExecutor("anthropic-compatible-relay").execute({
      model: "claude-sonnet-4-5",
      body: structuredClone(body),
      stream: false,
      credentials: {
        apiKey: "synthetic-key",
        providerSpecificData: { baseUrl: "https://relay.example/v1" },
      },
    });
    return { sent, status: response.status };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

const user = (text) => ({ role: "user", content: [{ type: "text", text }] });
const image = (id) => ({
  type: "image",
  source: { type: "base64", media_type: "image/png", data: id },
});
const shot = {
  role: "assistant",
  content: [{ type: "tool_use", id: "toolu_1", name: "shot", input: {} }],
};

test("a tool_result image is older than the image that follows it in the same message", async () => {
  // Document order: IMG1 (inside the tool_result), IMG2 (same message, after it). One goes:
  // the older one. Walking a message's own parts before the nested ones took IMG2 instead.
  const body = {
    model: "claude-sonnet-4-5",
    max_tokens: 64,
    messages: [
      user("start"),
      shot,
      {
        role: "user",
        content: [
          { type: "tool_result", tool_use_id: "toolu_1", content: [image("IMG1")] },
          image("IMG2"),
        ],
      },
    ],
  };
  const { sent, status } = await send(body, [TOO_MANY, OK]);
  assert.equal(status, 200);
  const resent = JSON.stringify(sent[1]);
  assert.ok(!resent.includes("IMG1"), "the older, nested image is replaced");
  assert.ok(resent.includes("IMG2"), "the newer image stays");
});

test("the oldest images across messages go first, nested ones included", async () => {
  const body = {
    model: "claude-sonnet-4-5",
    max_tokens: 64,
    messages: [
      user("start"),
      shot,
      {
        role: "user",
        content: [
          { type: "tool_result", tool_use_id: "toolu_1", content: [image("IMG1")] },
          image("IMG2"),
        ],
      },
      { role: "assistant", content: [{ type: "text", text: "ok" }] },
      { role: "user", content: [{ type: "text", text: "more" }, image("IMG3"), image("IMG4")] },
    ],
  };
  const { sent } = await send(body, [TOO_MANY, OK]);
  const resent = JSON.stringify(sent[1]);
  assert.ok(!resent.includes("IMG1") && !resent.includes("IMG2"));
  assert.ok(resent.includes("IMG3") && resent.includes("IMG4"));
});
