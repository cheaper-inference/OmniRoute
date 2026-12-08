import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-empty-content-code-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { isEmptyContentResponse } =
  await import("../../open-sse/services/combo/emptyContentRetry.ts");

const originalFetch = globalThis.fetch;
const noop = { debug() {}, info() {}, warn() {}, error() {} };

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
});

test("a non-streaming empty 200 becomes a 502 with code empty_content that the combo predicate accepts", async () => {
  globalThis.fetch = (async () =>
    Response.json({
      id: "x",
      object: "chat.completion",
      choices: [{ index: 0, message: { role: "assistant", content: "" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 3, completion_tokens: 0, total_tokens: 3 },
    })) as typeof fetch;
  const body = {
    model: "deepseek-chat",
    stream: false,
    messages: [{ role: "user", content: "hi" }],
  };
  const result = (await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider: "deepseek", model: "deepseek-chat", extendedContext: false },
    credentials: { apiKey: "test-key", providerSpecificData: {} },
    log: noop,
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body: structuredClone(body),
      headers: new Headers({ accept: "application/json" }),
    },
    connectionId: "empty-content-code",
  } as never)) as { response: Response };

  const errorBody = await result.response.clone().json();
  assert.equal(result.response.status, 502);
  assert.equal(errorBody.error.code, "empty_content");
  assert.equal(isEmptyContentResponse(result.response, errorBody), true);
});
