// A codex 429 rotates A -> B inside the provider pipeline, then B's 200 stream fails.
// The cooldown must land on B, the account that served and failed, not on A (which the
// rotation already cooled). onRequestSuccess already reads the rotated account (F-C3-26).
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("chat-rotation-stream-failure");
const providersDb = await import("../../src/lib/db/providers.ts");
const TOK = { first: "fixture-token-first-a", second: "fixture-token-second-b" };
const FAILURE = "upstream pipeline exploded";
const encoder = new TextEncoder();

// A 200 Responses stream that relays some output, then hits a mid-stream usage limit.
function failingSse(): Response {
  const events = [
    {
      type: "response.created",
      response: { id: "resp_fixture", object: "response", status: "in_progress", output: [] },
    },
    {
      type: "response.output_item.added",
      output_index: 0,
      item: { id: "msg_fixture", type: "message", role: "assistant", content: [] },
    },
    {
      type: "response.output_text.delta",
      item_id: "msg_fixture",
      output_index: 0,
      content_index: 0,
      delta: "hello",
    },
  ];
  let next = 0;
  const body = new ReadableStream<Uint8Array>({
    async pull(controller) {
      if (next < events.length) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(events[next++])}\n\n`));
        return;
      }
      // Let the output reach the client first: error() drops chunks still queued.
      await new Promise((resolve) => setTimeout(resolve, 100));
      controller.error(Object.assign(new Error(FAILURE), { statusCode: 429 }));
    },
  });
  return new Response(body, { status: 200, headers: { "Content-Type": "text/event-stream" } });
}

async function seedCodex(name: string, token: string, priority: number) {
  const c = await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name,
    accessToken: token,
    refreshToken: `${token}-r`,
    expiresAt: new Date(Date.now() + 3600_000).toISOString(),
    isActive: true,
    testStatus: "active",
    priority,
    providerSpecificData: {},
  });
  return String(c.id);
}

const callsTo = { first: 0, second: 0 };

async function codexScopeUntil(id: string): Promise<number> {
  const row = (await providersDb.getProviderConnectionById(id)) as {
    providerSpecificData?: { codexScopeRateLimitedUntil?: { codex?: string } };
  } | null;
  return Date.parse(row?.providerSpecificData?.codexScopeRateLimitedUntil?.codex ?? "") || 0;
}

function chatRequest() {
  return h.buildRequest({
    body: {
      model: "codex/gpt-5.6-luna",
      stream: true,
      messages: [{ role: "user", content: `rotate ${crypto.randomUUID()}` }],
    },
  });
}

test.beforeEach(async () => {
  await h.resetStorage();
  callsTo.first = callsTo.second = 0;
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await h.settingsDb.updateSettings({ requestRetry: 0, maxRetryIntervalSec: 0 });
  globalThis.fetch = async (input, init: RequestInit = {}) => {
    const url = String(input instanceof Request ? input.url : input);
    if (!/chatgpt\.com\/backend-api\/codex\/responses/.test(url)) {
      return new Response("{}", { status: 404, headers: { "Content-Type": "application/json" } });
    }
    const token = (new Headers(init.headers).get("authorization") || "").replace(/^Bearer\s+/i, "");
    if (token === TOK.first) {
      callsTo.first++;
      return new Response(
        JSON.stringify({ error: { type: "usage_limit_reached", message: "limit reached" } }),
        { status: 429, headers: { "Content-Type": "application/json", "Retry-After": "60" } }
      );
    }
    callsTo.second++;
    return failingSse();
  };
});
test.after(() => h.cleanup());

test("after a 429 rotation A -> B, a stream failure on B cools B, not A", async () => {
  const a = await seedCodex("rotation-a", TOK.first, 1);
  const b = await seedCodex("rotation-b", TOK.second, 2);
  const res = await h.handleChat(chatRequest());
  await res.text().catch(() => "");
  assert.equal(res.headers.get("x-omniroute-selected-connection-id"), b, "B served the stream");
  assert.deepEqual(callsTo, { first: 1, second: 1 });
  const aUntilAfterRotation = await codexScopeUntil(a);

  // onStreamFailure is not awaited by the stream, so poll for its write.
  for (let end = Date.now() + 5000; Date.now() < end && (await codexScopeUntil(b)) === 0;) {
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  assert.ok((await codexScopeUntil(b)) > Date.now(), "B hit the 429, so B is cooling");
  assert.equal(await codexScopeUntil(a), aUntilAfterRotation, "A keeps the rotation's cooldown");

  // With both accounts cooling, the next request must not go back to B.
  const next = await h.handleChat(chatRequest());
  await next.text().catch(() => "");
  assert.equal(callsTo.second, 1, "B was not called again while it cools");
});
