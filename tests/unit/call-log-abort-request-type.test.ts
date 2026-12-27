/**
 * A combo test whose client goes away mid-stream is saved from the abort listener, outside the
 * AsyncLocalStorage scope that tags the request. The saved row must still carry "combo-test",
 * or "Hide internal" on /dashboard/logs shows the 499.
 */
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-abort-request-type-"));
process.env.DATA_DIR = dataDir;
process.env.APP_LOG_TO_FILE = "false";
// Save the 499 right away instead of after the default 10 s disconnect grace period.
process.env.STREAM_DISCONNECT_GRACE_PERIOD_MS = "50";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const chatRoute = await import("../../src/app/api/v1/chat/completions/handler.ts");
const logs = await import("../../src/lib/usage/callLogs.ts");
const history = await import("../../src/lib/usage/usageHistory.ts");
const { SELF_HOP_HEADER, ownListenerSelfHopToken } =
  await import("../../open-sse/utils/selfHop.ts");

const originalFetch = globalThis.fetch;

test.before(async () => {
  await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "openai-abort",
    apiKey: "sk-abort",
    isActive: true,
    testStatus: "active",
  });
});

test.after(async () => {
  globalThis.fetch = originalFetch;
  history.clearPendingRequests();
  await logs.closeCallLogSaves();
  core.resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** One content chunk, then silence until the caller aborts. */
function stallingUpstream() {
  globalThis.fetch = (async () => {
    const chunk = {
      id: "chatcmpl-abort",
      object: "chat.completion.chunk",
      model: "gpt-4.1",
      choices: [{ index: 0, delta: { role: "assistant", content: "Hello" }, finish_reason: null }],
    };
    return new Response(
      new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode(`data: ${JSON.stringify(chunk)}\n\n`));
        },
      }),
      { headers: { "Content-Type": "text/event-stream" } }
    );
  }) as typeof fetch;
}

async function abortMidStream(correlationId: string, headers: Record<string, string>) {
  stallingUpstream();
  const abort = new AbortController();
  const response: Response = await chatRoute.POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Correlation-Id": correlationId,
        ...headers,
      },
      body: JSON.stringify({
        model: "openai/gpt-4.1",
        messages: [{ role: "user", content: "Reply with OK only." }],
        stream: true,
      }),
      signal: abort.signal,
    })
  );
  assert.equal(response.status, 200);
  const reader = response.body!.getReader();
  const decoder = new TextDecoder();
  let received = "";
  while (!received.includes("Hello")) {
    const { done, value } = await reader.read();
    assert.equal(done, false, `stream ended before the first token: ${received}`);
    received += decoder.decode(value, { stream: true });
  }
  abort.abort();
  await reader.cancel().catch(() => {});

  const deadline = Date.now() + 10_000;
  while (Date.now() < deadline) {
    await logs.waitForCallLogSaves(1_000);
    const [row] = await logs.getCallLogs({ correlationId });
    if (row) return row;
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  throw new Error("the aborted request was never logged");
}

test("a combo test aborted mid-stream keeps its combo-test tag", async () => {
  const row = await abortMidStream("abort-combo-test", {
    "X-Internal-Test": "combo-health-check",
    [SELF_HOP_HEADER]: ownListenerSelfHopToken(),
  });
  assert.equal(row.status, 499);
  assert.equal(row.requestType, "combo-test");
  assert.deepEqual(
    await logs.getCallLogs({ correlationId: "abort-combo-test", hideInternal: true }),
    []
  );
});

test("a user request aborted mid-stream stays untagged and visible", async () => {
  const row = await abortMidStream("abort-user", {});
  assert.equal(row.status, 499);
  assert.equal(row.requestType, null);
  assert.equal(
    (await logs.getCallLogs({ correlationId: "abort-user", hideInternal: true })).length,
    1
  );
});

test("a retried send of an aborted combo test keeps its type and is still hidden", async () => {
  const correlationId = "abort-attempt";
  const send = {
    timestamp: new Date().toISOString(),
    method: "POST",
    path: "chat_completions",
    status: 503,
    model: "gpt-4.1",
    provider: "openai",
    connectionId: null,
    duration: 1,
    error: null,
    correlationId,
    noLog: false,
    upstreamHttp: {
      version: 1 as const,
      groupId: "00000000-0000-4000-8000-000000000001",
      role: "attempt" as const,
    },
  };
  await logs.saveUpstreamHttpAttempt({ ...send, internalRequestType: "combo-test" });
  await logs.saveUpstreamHttpAttempt({ ...send, internalRequestType: null });

  const rows = await logs.getCallLogs({ correlationId });
  assert.deepEqual(
    rows.map((row) => row.requestType),
    ["upstream_http_attempt", "upstream_http_attempt"]
  );
  const visible = await logs.getCallLogs({ correlationId, hideInternal: true });
  assert.deepEqual(
    visible.map((row) => row.sourceFormat),
    [null]
  );
});
