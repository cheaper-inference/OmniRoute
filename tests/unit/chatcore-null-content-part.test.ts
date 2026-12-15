import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-null-content-part-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");

const originalFetch = globalThis.fetch;
const noopLog = { debug() {}, info() {}, warn() {}, error() {} };

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const openaiOk = () =>
  Response.json({
    id: "c1",
    object: "chat.completion",
    model: "m",
    choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
    usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
  });

const claudeOk = () =>
  Response.json({
    id: "m1",
    type: "message",
    role: "assistant",
    model: "c",
    content: [{ type: "text", text: "ok" }],
    stop_reason: "end_turn",
    usage: { input_tokens: 1, output_tokens: 1 },
  });

type Handled = { success?: boolean; status?: number; error?: string };

async function send(
  provider: string,
  model: string,
  endpoint: string,
  content: unknown[],
  upstream: () => Response
) {
  let upstreamCalls = 0;
  globalThis.fetch = (async () => {
    upstreamCalls += 1;
    return upstream();
  }) as typeof fetch;
  const body = {
    model: `${provider}/${model}`,
    max_tokens: 20,
    messages: [{ role: "user", content }],
  };
  const result = (await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider, model, extendedContext: false },
    credentials: { apiKey: "test-key", providerSpecificData: {} },
    log: noopLog,
    clientRawRequest: {
      endpoint,
      body: structuredClone(body),
      headers: new Headers({ accept: "application/json" }),
    },
    userAgent: "test-client/1.0",
  } as never)) as Handled;
  return { result, upstreamCalls };
}

const cases = [
  ["chat -> openai", "openai", "gpt-4.1", "/v1/chat/completions", openaiOk],
  ["chat -> anthropic", "anthropic", "claude-sonnet-4-5", "/v1/chat/completions", claudeOk],
  ["messages -> openai", "openai", "gpt-4.1", "/v1/messages", openaiOk],
] as const;

for (const [name, provider, model, endpoint, upstream] of cases) {
  test(`${name}: a null entry in message content[] is a 400, not a 500`, async () => {
    const { result, upstreamCalls } = await send(
      provider,
      model,
      endpoint,
      [null, { type: "text", text: "hi" }],
      upstream
    );
    assert.equal(result.success, false);
    assert.equal(result.status, 400);
    assert.match(result.error ?? "", /messages\[0\]\.content/);
    assert.equal(upstreamCalls, 0, "a malformed request must not reach the provider");
  });
}

test("a content array of valid parts still reaches the provider", async () => {
  const { result, upstreamCalls } = await send(
    "openai",
    "gpt-4.1",
    "/v1/chat/completions",
    [{ type: "text", text: "hi" }],
    openaiOk
  );
  assert.equal(result.success, true);
  assert.equal(upstreamCalls, 1);
});
