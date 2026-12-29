/**
 * A non-streaming request whose upstream stream sends text and then a 401, 402 or 403. The
 * upstream had already accepted the key, so the call fails as a 502 with the same message, and
 * the account is not parked as expired, out of credit or banned. The route tests drive the real
 * single-model chat pipeline.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("buffered-sse-auth-after-text");
const { BaseExecutor, buildRequest, handleChat, resetStorage, seedConnection, settingsDb } =
  harness;
const providersDb = await import("../../src/lib/db/providers.ts");
const { parseNonStreamingResponseBody } =
  await import("../../open-sse/handlers/chatCore/nonStreamingResponseParse.ts");

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await resetStorage();
  // "Wait For Cooldown" off, so that the upstream call count shows one request's own sends.
  await settingsDb.updateSettings({ requestRetry: 0, maxRetryIntervalSec: 0 });
});

test.after(async () => {
  await harness.cleanup();
});

const frame = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;
const chunk = (delta: Record<string, unknown>, extra: Record<string, unknown> = {}) =>
  frame({
    id: "chatcmpl_x",
    object: "chat.completion.chunk",
    choices: [{ index: 0, delta, finish_reason: null }],
    ...extra,
  });
const sseResponse = (sse: string) =>
  new Response(sse, { headers: { "Content-Type": "text/event-stream" } });

async function send(sse: string) {
  const connection = await seedConnection("openai", { apiKey: "sk-test-neutral" });
  let upstreamCalls = 0;
  globalThis.fetch = async () => {
    upstreamCalls += 1;
    return sseResponse(sse);
  };
  const response = await handleChat(
    buildRequest({
      body: {
        model: "openai/gpt-4o-mini",
        stream: false,
        messages: [{ role: "user", content: "hello" }],
      },
    })
  );
  const body = (await response.json()) as { error?: { message?: string } };
  const account = await providersDb.getProviderConnectionById(connection.id as string);
  return { status: response.status, message: body.error?.message ?? "", upstreamCalls, account };
}

for (const [code, message, frameFields] of [
  [401, "Incorrect API key provided", {}],
  // The same error inside a chunk with an empty `choices` list.
  [402, "Insufficient credits", { object: "chat.completion.chunk", choices: [] }],
  [403, "Access denied for this project", {}],
] as const) {
  test(`text and then a ${code} fails as a 502 and does not park the account`, async () => {
    const result = await send(
      chunk({ content: "The first half" }) +
        frame({ ...frameFields, error: { message, status: code } }) +
        "data: [DONE]\n\n"
    );

    // Only the short cooldown that every 502 gives: not expired, credits_exhausted or banned.
    assert.equal(result.account?.testStatus, "unavailable");
    assert.equal(result.account?.isActive, true);
    assert.equal(result.status, 502);
    assert.match(result.message, new RegExp(message));
    // As for every 502 outside a combo: one more send to the same account.
    assert.equal(result.upstreamCalls, 2);
  });
}

test("a 401 with no text before it keeps its status", async () => {
  const result = await send(
    chunk({ role: "assistant" }) +
      frame({ error: { message: "Incorrect API key provided", status: 401 } }) +
      "data: [DONE]\n\n"
  );

  assert.equal(result.status, 401);
});

test("text and then a Gemini 403 fails as a 502", async () => {
  const result = await parseNonStreamingResponseBody({
    providerResponse: sseResponse(
      frame({ candidates: [{ content: { parts: [{ text: "The first half" }] } }] }) +
        frame({ error: { code: 403, message: "Access denied", status: "PERMISSION_DENIED" } })
    ),
    upstreamStream: false,
    providerHeaders: null,
    finalBody: null,
    targetFormat: "gemini",
    model: "gemini-2.5-flash",
  });

  assert.equal(result.kind, "invalid_sse");
  if (result.kind !== "invalid_sse") return;
  assert.equal(result.status, 502);
  assert.match(result.message, /Access denied/);
});
