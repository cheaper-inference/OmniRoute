import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-custom-node-replay-"));
process.env.DATA_DIR = TEST_DATA_DIR;

import {
  isCustomOpenAICompatibleProvider,
  isDefiniteCustomNodeRejection,
  markAmbiguousCustomNodeFailure,
} from "../../src/sse/handlers/chat/customNodeReplayPolicy.ts";
import { isNoReplayResponse } from "../../open-sse/utils/noReplayResponse.ts";
import {
  PROXY_FETCH_NO_REPLAY,
  canResendAfterTransportError,
  requestHasNonReplayableBody,
} from "../../open-sse/utils/proxyFetchTransportSupport.ts";

const transportError = (code: string) =>
  Object.assign(new TypeError("fetch failed"), { cause: Object.assign(new Error(code), { code }) });

test("only openai-compatible-* provider ids are custom OpenAI-compatible nodes", () => {
  assert.equal(isCustomOpenAICompatibleProvider("openai-compatible-chat-abc"), true);
  assert.equal(isCustomOpenAICompatibleProvider("openai"), false);
  assert.equal(isCustomOpenAICompatibleProvider("anthropic-compatible-abc"), false);
  assert.equal(isCustomOpenAICompatibleProvider(undefined), false);
});

test("definite rejections keep normal replay; ambiguous outcomes do not", () => {
  const upstreamBody = { error: { message: "x" } };
  const definite = [
    { status: 429, upstreamErrorBody: upstreamBody },
    { status: 400, upstreamErrorBody: upstreamBody },
    { status: 401 },
    { status: 403, upstreamHeaders: new Headers() },
    { status: 404, upstreamErrorBody: upstreamBody },
    { status: 413, upstreamErrorBody: "payload too large" },
    { status: 500, upstreamErrorBody: upstreamBody },
    { status: 503, upstreamHeaders: new Headers() },
    { status: 502, error: "[502]: fetch failed (cause: ECONNREFUSED: connect ECONNREFUSED x)" },
    { status: 502, originalError: transportError("ENOTFOUND") },
  ];
  for (const result of definite) {
    assert.equal(isDefiniteCustomNodeRejection(result), true, JSON.stringify(result));
  }
  const ambiguous = [
    { status: 502, error: "[502]: fetch failed (cause: UND_ERR_SOCKET: other side closed)" },
    { status: 502, originalError: transportError("ECONNRESET") },
    {
      status: 502,
      errorCode: "invalid_json_payload",
      error: "Invalid JSON response from provider",
    },
    { status: 502, upstreamErrorBody: "   " },
    { status: 504, upstreamErrorBody: upstreamBody },
    { status: 408, upstreamErrorBody: upstreamBody },
    { status: 200 },
    {},
  ];
  for (const result of ambiguous) {
    assert.equal(isDefiniteCustomNodeRejection(result), false, JSON.stringify(result));
  }
});

test("markAmbiguousCustomNodeFailure marks only ambiguous custom-node failures", () => {
  const ambiguous = () => ({ success: false, status: 502, response: new Response("x") });
  const custom = ambiguous();
  markAmbiguousCustomNodeFailure("openai-compatible-chat-abc", custom);
  assert.equal(isNoReplayResponse(custom.response), true);

  const otherProvider = ambiguous();
  markAmbiguousCustomNodeFailure("openai", otherProvider);
  assert.equal(isNoReplayResponse(otherProvider.response), false);

  const rejected = { success: false, status: 429, response: new Response("x") };
  markAmbiguousCustomNodeFailure("openai-compatible-chat-abc", rejected);
  assert.equal(isNoReplayResponse(rejected.response), false);

  const success = { success: true, status: 200, response: new Response("x") };
  markAmbiguousCustomNodeFailure("openai-compatible-chat-abc", success);
  assert.equal(isNoReplayResponse(success.response), false);
});

test("PROXY_FETCH_NO_REPLAY resends only a transport error raised before sending", () => {
  const url = "http://127.0.0.1:1/v1/chat/completions";
  const marked = { method: "POST", body: "{}", [PROXY_FETCH_NO_REPLAY]: true };
  assert.equal(requestHasNonReplayableBody(url, marked), false, "a string body stays buffered");
  assert.equal(canResendAfterTransportError(url, marked, transportError("ECONNREFUSED")), true);
  assert.equal(canResendAfterTransportError(url, marked, transportError("ENOTFOUND")), true);
  assert.equal(canResendAfterTransportError(url, marked, transportError("ECONNRESET")), false);
  assert.equal(canResendAfterTransportError(url, marked, transportError("UND_ERR_SOCKET")), false);
  assert.equal(canResendAfterTransportError(url, marked, transportError("ETIMEDOUT")), false);
});

// The replay policy reads `upstreamHeaders` as an upstream answer. A streamed failure from a custom
// node must not carry that field for the raw headers, or an empty-bodied 5xx would look answered.
const originalFetch = globalThis.fetch;

test.after(async () => {
  globalThis.fetch = originalFetch;
  const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
  await waitForCallLogSaves(5_000);
  const core = await import("../../src/lib/db/core.ts");
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
});

async function streamedFailure(status: number, body: string) {
  const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
  globalThis.fetch = async () => new Response(body, { status });
  try {
    const requestBody = {
      model: "node-model",
      stream: true,
      messages: [{ role: "user", content: "hi" }],
    };
    return (await handleChatCore({
      body: requestBody,
      modelInfo: { provider: "openai-compatible-replay", model: "node-model" },
      connectionId: "replay-connection",
      credentials: {
        connectionId: "replay-connection",
        apiKey: "sk-replay",
        providerSpecificData: { baseUrl: "https://replay.example.test/v1" },
      },
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body: requestBody,
        headers: new Headers(),
      },
      userAgent: "unit-test",
      skipUpstreamRetry: true,
      log: { debug() {}, info() {}, warn() {}, error() {} },
    } as never)) as Record<string, unknown> & {
      success: boolean;
      status: number;
      response: Response;
    };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("a streamed 5xx with an empty body from a custom node is not replayed", async () => {
  const result = await streamedFailure(502, "");
  assert.equal(result.success, false);
  assert.equal(result.status, 502);
  assert.equal(
    result.upstreamHeaders,
    undefined,
    "raw headers must not sit on the field the policy reads"
  );
  assert.equal(isDefiniteCustomNodeRejection(result), false);
  markAmbiguousCustomNodeFailure("openai-compatible-replay", result);
  assert.equal(isNoReplayResponse(result.response), true);
});

test("a streamed 5xx with an error body from a custom node still keeps the normal replay", async () => {
  const result = await streamedFailure(502, JSON.stringify({ error: { message: "bad gateway" } }));
  assert.equal(result.status, 502);
  assert.equal(isDefiniteCustomNodeRejection(result), true);
});

test("a streamed 429 from a custom node still keeps the normal replay", async () => {
  const result = await streamedFailure(429, "");
  assert.equal(isDefiniteCustomNodeRejection(result), true);
});
