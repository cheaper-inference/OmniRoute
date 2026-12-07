// #21744: the budget raised by a connection's declared `timeoutMs` also times the wait for the
// first real content after the readiness gate has handed the stream off. Driven through
// handleChatCore with short env budgets and a mocked upstream.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const BASE_BUDGET_MS = 500;
const HARD_ACTIVE_CAP_MS = 2_500;
const KEEPALIVE_EVERY_MS = 100;

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-declared-first-content-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.STREAM_READINESS_TIMEOUT_MS = String(BASE_BUDGET_MS);
process.env.STREAM_ACTIVE_TIMEOUT_MS = String(HARD_ACTIVE_CAP_MS);

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const originalFetch = globalThis.fetch;

const chunk = (delta: Record<string, unknown>, finishReason: string | null = null) =>
  `data: ${JSON.stringify({
    id: "chatcmpl-declared",
    object: "chat.completion.chunk",
    created: 1,
    model: "gpt-4o-mini",
    choices: [{ index: 0, delta, finish_reason: finishReason }],
  })}\n\n`;

/** A role-only frame (passes readiness), then keepalive comments, then text if requested. */
function upstream(contentAfterMs?: number): Response {
  const encoder = new TextEncoder();
  let timer: ReturnType<typeof setInterval> | undefined;
  return new Response(
    new ReadableStream<Uint8Array>({
      start(controller) {
        const send = (text: string) => controller.enqueue(encoder.encode(text));
        const startedAt = Date.now();
        send(chunk({ role: "assistant", content: "" }));
        timer = setInterval(() => {
          if (contentAfterMs === undefined || Date.now() - startedAt < contentAfterMs) {
            send(": keepalive\n\n");
            return;
          }
          clearInterval(timer);
          send(chunk({ content: "late answer" }) + chunk({}, "stop") + "data: [DONE]\n\n");
          controller.close();
        }, KEEPALIVE_EVERY_MS);
      },
      cancel() {
        clearInterval(timer);
      },
    }),
    { status: 200, headers: { "content-type": "text/event-stream" } }
  );
}

async function run(declaredTimeoutMs: number, contentAfterMs?: number) {
  globalThis.fetch = async () => upstream(contentAfterMs);
  const body = {
    model: "openai/gpt-4o-mini",
    stream: true,
    messages: [{ role: "user", content: "hi" }],
  };
  const startedAt = Date.now();
  const result = await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider: "openai", model: "gpt-4o-mini", extendedContext: false },
    credentials: {
      apiKey: "sk-test",
      providerSpecificData: { timeoutMs: declaredTimeoutMs },
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body: structuredClone(body),
      headers: new Headers({ accept: "text/event-stream" }),
    },
    userAgent: "unit-test",
  } as unknown as Parameters<typeof handleChatCore>[0]);
  assert.equal(result.success, true, "the stream must pass the readiness gate");
  let text = "";
  try {
    text = await (result as { response: Response }).response.text();
  } catch (error) {
    text = String(error);
  }
  return { text, elapsedMs: Date.now() - startedAt };
}

test.after(async () => {
  globalThis.fetch = originalFetch;
  await closeCallLogSaves();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("text arriving after the base budget but within the declared timeout completes", async () => {
  const { text } = await run(2_000, 1_000);
  assert.match(text, /late answer/);
  assert.match(text, /\[DONE\]/);
  assert.doesNotMatch(text, /stream content stall|stream active timeout/);
});

test("a heartbeat-only stream still expires at the declared timeout", async () => {
  const { text } = await run(1_200);
  assert.match(text, /stream content stall: no model output within 1200ms/);
});

test("a smaller hard total-active cap still wins over the declared timeout", async () => {
  const { text, elapsedMs } = await run(10_000);
  assert.match(text, /stream active timeout/);
  assert.ok(elapsedMs < 10_000, `ended after ${elapsedMs}ms`);
});
