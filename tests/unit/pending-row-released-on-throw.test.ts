import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// DATA_DIR must be set before the first import that reaches the DB module.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-pending-throw-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { getPendingRequests, getPendingById, clearPendingRequests, trackPendingRequest } =
  await import("../../src/lib/usage/usageHistory.ts");

const noopLog = { debug() {}, info() {}, warn() {}, error() {} };

test.before(async () => {
  await core.ensureDbInitialized();
});

test.afterEach(() => {
  clearPendingRequests();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function openRows(connectionId: string): number {
  const byModel = getPendingRequests().byAccount[connectionId] ?? {};
  return Object.values(byModel).reduce((sum, count) => sum + count, 0);
}

// "gemini-cli" is a retired provider: resolving its executor throws (code PROVIDER_RETIRED)
// AFTER handleChatCore has registered the pending-request row. The throw must not leave the row.
test("an exception after the pending row is registered does not leave the row", async () => {
  const connectionId = "conn-pending-throw";
  const body = {
    model: "gemini-cli/x",
    stream: false,
    messages: [{ role: "user", content: "hi" }],
  };
  await assert.rejects(
    () =>
      handleChatCore({
        body: structuredClone(body),
        modelInfo: { provider: "gemini-cli", model: "x", extendedContext: false },
        credentials: { apiKey: "unit-test-key", providerSpecificData: {} },
        log: noopLog,
        clientRawRequest: {
          endpoint: "/v1/chat/completions",
          body: structuredClone(body),
          headers: new Headers({ accept: "application/json" }),
        },
        connectionId,
        userAgent: "unit-test",
      } as never),
    (error: unknown) => (error as { code?: string }).code === "PROVIDER_RETIRED"
  );
  assert.equal(openRows(connectionId), 0, "the counter must be back to zero");
  const stillListed = [...getPendingById().values()].filter((d) => d.connectionId === connectionId);
  assert.equal(stillListed.length, 0, "no detail row may stay on the dashboard");
});

test("the original error is rethrown unchanged", async () => {
  const body = {
    model: "gemini-cli/x",
    stream: false,
    messages: [{ role: "user", content: "hi" }],
  };
  let caught: { code?: string; status?: number } | null = null;
  try {
    await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: "gemini-cli", model: "x", extendedContext: false },
      credentials: { apiKey: "unit-test-key", providerSpecificData: {} },
      log: noopLog,
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json" }),
      },
      connectionId: "conn-pending-throw-2",
      userAgent: "unit-test",
    } as never);
  } catch (error) {
    caught = error as { code?: string; status?: number };
  }
  assert.equal(caught?.code, "PROVIDER_RETIRED");
  assert.equal(caught?.status, 410);
});

// Without a connection id there is no detail row to check: only the per-model counter moves, so a
// second release for the same request takes a count that belongs to another request.
test("a throw after the non-streaming leg already released the row releases it once", async (t) => {
  const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
  let upstreamAnswered = false;
  t.mock.method(DefaultExecutor.prototype, "execute", async () => {
    upstreamAnswered = true;
    return {
      response: new Response(
        JSON.stringify({
          choices: [{ message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
          usage: { prompt_tokens: 1, completion_tokens: 1 },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      ),
      url: "https://example.invalid/chat",
      headers: {},
      transformedBody: {},
    };
  });
  // Once the upstream answered, the next log call fails: the leg releases the row in its own catch
  // and rethrows into handleChatCore, which must not release the same row a second time.
  const failingLog = () => {
    if (upstreamAnswered) throw new Error("log sink failed");
  };
  const body = {
    model: "openai/gpt-4o",
    stream: false,
    messages: [{ role: "user", content: "hi" }],
  };
  const modelKey = "gpt-4o (openai)";
  // Another request of the same model is still open and holds one count.
  trackPendingRequest("gpt-4o", "openai", null, true);
  assert.equal(getPendingRequests().byModel[modelKey], 1);
  await assert.rejects(
    () =>
      handleChatCore({
        body: structuredClone(body),
        modelInfo: { provider: "openai", model: "gpt-4o", extendedContext: false },
        credentials: { apiKey: "unit-test-key", providerSpecificData: {} },
        log: { debug: failingLog, info: failingLog, warn: failingLog, error: failingLog },
        clientRawRequest: {
          endpoint: "/v1/chat/completions",
          body: structuredClone(body),
          headers: new Headers({ accept: "application/json" }),
        },
        userAgent: "unit-test",
      } as never),
    /log sink failed/
  );
  assert.equal(
    getPendingRequests().byModel[modelKey],
    1,
    "the failed request gives back its own count once and leaves the other request's count"
  );
});

// The stream controller has its own release guard (`clearPendingRequest`) and lowers the counter
// when the client disconnects. A disconnect followed by an error that reaches the handler's catch
// must still give the count back once, not once per guard.
test("a client disconnect followed by a throw releases the row once", async (t) => {
  const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
  const client = new AbortController();
  let upstreamAnswered = false;
  t.mock.method(DefaultExecutor.prototype, "execute", async () => {
    upstreamAnswered = true;
    return {
      response: new Response(
        JSON.stringify({
          choices: [{ message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
          usage: { prompt_tokens: 1, completion_tokens: 1 },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      ),
      url: "https://example.invalid/chat",
      headers: {},
      transformedBody: {},
    };
  });
  // Once the upstream answered, the next log call is the moment the client goes away, and then it
  // fails: the controller releases the row on the disconnect, the error reaches handleChatCore.
  const disconnectThenFail = () => {
    if (!upstreamAnswered) return;
    client.abort("client_gone");
    throw new Error("log sink failed");
  };
  const body = {
    model: "openai/gpt-4o",
    stream: false,
    messages: [{ role: "user", content: "hi" }],
  };
  const modelKey = "gpt-4o (openai)";
  // Another request of the same model is still open and holds one count.
  trackPendingRequest("gpt-4o", "openai", null, true);
  assert.equal(getPendingRequests().byModel[modelKey], 1);
  await assert.rejects(
    () =>
      handleChatCore({
        body: structuredClone(body),
        modelInfo: { provider: "openai", model: "gpt-4o", extendedContext: false },
        credentials: { apiKey: "unit-test-key", providerSpecificData: {} },
        log: {
          debug: disconnectThenFail,
          info: disconnectThenFail,
          warn: disconnectThenFail,
          error: disconnectThenFail,
        },
        clientRawRequest: {
          endpoint: "/v1/chat/completions",
          body: structuredClone(body),
          headers: new Headers({ accept: "application/json" }),
          signal: client.signal,
        },
        userAgent: "unit-test",
      } as never),
    /log sink failed/
  );
  assert.equal(client.signal.aborted, true, "the client disconnect was delivered");
  assert.equal(
    getPendingRequests().byModel[modelKey],
    1,
    "the failed request gives back its own count once and leaves the other request's count"
  );
});
