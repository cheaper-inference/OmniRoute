// Over the Codex WebSocket transport, a full context window must stay context_length_exceeded.
// Codex compacts only on that code.
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("codex-ws-error-status");
const providersDb = await import("../../src/lib/db/providers.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/route.ts");
const responsesRoute = await import("../../src/app/api/v1/responses/route.ts");
const { __setCodexWebSocketTransportForTesting } =
  await import("../../open-sse/executors/codex.ts");
const { _setEgressProbeForTests } = await import("../../src/lib/proxyEgress.ts");

// Background reads of the chat route can run past a test: the fake fetch stays for the whole file.
const fakeFetch = (async () => Response.json({})) as typeof fetch;
_setEgressProbeForTests(async () => ({ ip: "192.0.2.1", latencyMs: 0 }));

/** The harness puts the real fetch back before its first await: replace it at once. */
async function keepFakeFetch(step: () => Promise<unknown>) {
  const done = step();
  globalThis.fetch = fakeFetch;
  await done;
}

test.beforeEach(() => keepFakeFetch(harness.resetStorage));
test.after(async () => {
  __setCodexWebSocketTransportForTesting(undefined);
  await keepFakeFetch(harness.cleanup);
});

/** The WebSocket upstream answers the request with one event. */
async function upstreamSends(event: Record<string, unknown>) {
  await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "codex-ws",
    accessToken: "sk-test-0000",
    refreshToken: "sk-test-refresh-0000",
    expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
    providerSpecificData: { accountId: "test-account", codexTransport: "websocket" },
    isActive: true,
    testStatus: "active",
  });
  const sent = { count: 0 };
  __setCodexWebSocketTransportForTesting(async () => {
    const ws = {
      send() {
        sent.count += 1;
        queueMicrotask(() => ws.onmessage?.({ data: JSON.stringify(event) }));
      },
      close() {},
      onmessage: null as ((message: { data: unknown }) => void) | null,
      onerror: null,
      onclose: null,
    };
    return ws;
  });
  return sent;
}

const failed = (code: string) => ({
  type: "response.failed",
  response: { id: "resp_ws", status: "failed", error: { code, message: "upstream detail" } },
});

async function chat() {
  const response = await chatRoute.POST(
    harness.buildRequest({
      body: {
        model: "cx/gpt-6.1-sol",
        stream: false,
        messages: [{ role: "user", content: "hi" }],
      },
    })
  );
  const body = await response.json();
  return { status: response.status, code: body.error?.code };
}

test("context_length_exceeded is a 400, not a retryable 502", async () => {
  await upstreamSends(failed("context_length_exceeded"));
  const answer = await chat();
  assert.equal(answer.status, 400, JSON.stringify(answer));
});

test("a Responses client gets the context_length_exceeded code", async () => {
  await upstreamSends(failed("context_length_exceeded"));
  const response = await responsesRoute.POST(
    harness.buildRequest({
      url: "http://localhost/v1/responses",
      body: { model: "cx/gpt-6.1-sol", stream: true, input: "hi" },
    })
  );
  const text = await response.text();
  assert.match(text, /context_length_exceeded/);
});

test("an unknown code stays a 502", async () => {
  await upstreamSends(failed("something_new"));
  const answer = await chat();
  assert.equal(answer.status, 502, JSON.stringify(answer));
});
