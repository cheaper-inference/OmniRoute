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
  isFailoverOnlyCustomNodeFailure,
  markAmbiguousCustomNodeFailure,
} from "../../src/sse/handlers/chat/customNodeReplayPolicy.ts";
import {
  isNoReplayResponse,
  isNoSameConnectionReplayResponse,
  markNoSameConnectionReplayResponse,
} from "../../open-sse/utils/noReplayResponse.ts";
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

test("definite rejections, failover-only failures and withheld outcomes are classified separately", () => {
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
    assert.equal(isFailoverOnlyCustomNodeFailure(result), false, JSON.stringify(result));
  }
  // No usable answer was produced, but the upstream may have executed the POST: another
  // key or combo target may serve the request; the same connection is not replayed (#23766).
  const failoverOnly = [
    { status: 502 },
    { status: 500, upstreamErrorBody: "   " },
    { status: 503, errorCode: "upstream_503" },
    { status: 502, error: "[502]: fetch failed (cause: UND_ERR_SOCKET: other side closed)" },
    { status: 502, error: "[502]: fetch failed (cause: ECONNRESET: read ECONNRESET)" },
    { status: 502, error: "[502]: fetch failed (cause: EPIPE: broken pipe)" },
    { status: 502, originalError: transportError("ECONNRESET") },
    { status: 502, originalError: transportError("UND_ERR_SOCKET") },
    { status: 502, error: "[502]: fetch failed (cause: UND_ERR_BODY_TIMEOUT: body timeout)" },
  ];
  for (const result of failoverOnly) {
    assert.equal(isDefiniteCustomNodeRejection(result), false, JSON.stringify(result));
    assert.equal(isFailoverOnlyCustomNodeFailure(result), true, JSON.stringify(result));
  }
  const ambiguous = [
    // The upstream answered 2xx but the reply was unusable: it did run the request.
    {
      status: 502,
      errorCode: "invalid_json_payload",
      error: "Invalid JSON response from provider",
    },
    { status: 502, errorCode: "invalid_sse_payload", error: "Invalid SSE response" },
    { status: 502, errorType: "invalid_sse_payload", error: "Invalid SSE response" },
    { status: 502, errorCode: "empty_content", error: "Provider returned empty content" },
    { status: 502, errorCode: "malformed_tool_call_arguments", error: "Malformed tool arguments" },
    { status: 502, errorCode: "upstream_empty_response", error: "Upstream returned nothing" },
    // A 200 that closed before a useful frame, or a readiness timeout: the connection
    // answered, and chat.ts would otherwise re-attempt the same connection (#23766).
    { status: 502, errorCode: "STREAM_EARLY_EOF", error: "stream closed early" },
    { status: 502, errorCode: "empty_response", error: "empty response" },
    { status: 502, errorType: "stream_early_eof", error: "stream closed early" },
    { status: 502, errorCode: "STREAM_READINESS_TIMEOUT", error: "no readiness event" },
    { status: 502, errorType: "stream_timeout", error: "no readiness event" },
    { status: 599, errorCode: "hedge_cancelled" },
    // A timeout is withheld everywhere even when its transport cause is a body break.
    { status: 504, error: "[504]: fetch failed (cause: UND_ERR_BODY_TIMEOUT: body timeout)" },
    { status: 408, error: "[408]: fetch failed (cause: ECONNRESET: read ECONNRESET)" },
    { status: 504, upstreamErrorBody: upstreamBody },
    { status: 408, upstreamErrorBody: upstreamBody },
    { status: 200 },
    {},
  ];
  for (const result of ambiguous) {
    assert.equal(isDefiniteCustomNodeRejection(result), false, JSON.stringify(result));
    assert.equal(isFailoverOnlyCustomNodeFailure(result), false, JSON.stringify(result));
  }
});

test("markAmbiguousCustomNodeFailure marks only ambiguous custom-node failures", () => {
  const assertMarkers = (
    result: { response: Response },
    expected: { noReplay: boolean; failoverOnly: boolean },
    message: string
  ) => {
    assert.equal(isNoReplayResponse(result.response), expected.noReplay, message);
    assert.equal(isNoSameConnectionReplayResponse(result.response), expected.failoverOnly, message);
  };

  const ambiguous = () => ({ success: false, status: 504, response: new Response("x") });
  const custom = ambiguous();
  markAmbiguousCustomNodeFailure("openai-compatible-chat-abc", custom);
  assertMarkers(custom, { noReplay: true, failoverOnly: false }, "timeout is withheld everywhere");

  const unusableReply = {
    success: false,
    status: 502,
    errorCode: "invalid_json_payload",
    response: new Response("x"),
  };
  markAmbiguousCustomNodeFailure("openai-compatible-chat-abc", unusableReply);
  assertMarkers(
    unusableReply,
    { noReplay: true, failoverOnly: false },
    "an answered request with an unusable reply is withheld everywhere"
  );

  const noAnswer5xx = { success: false, status: 502, response: new Response("x") };
  markAmbiguousCustomNodeFailure("openai-compatible-chat-abc", noAnswer5xx);
  assertMarkers(
    noAnswer5xx,
    { noReplay: false, failoverOnly: true },
    "an empty-body 5xx may fail over but must not replay on the same connection"
  );

  const socketReset = {
    success: false,
    status: 502,
    originalError: transportError("ECONNRESET"),
    response: new Response("x"),
  };
  markAmbiguousCustomNodeFailure("openai-compatible-chat-abc", socketReset);
  assertMarkers(
    socketReset,
    { noReplay: false, failoverOnly: true },
    "a socket reset may fail over but must not replay on the same connection"
  );

  const otherProvider = ambiguous();
  markAmbiguousCustomNodeFailure("openai", otherProvider);
  assertMarkers(
    otherProvider,
    { noReplay: false, failoverOnly: false },
    "other providers untouched"
  );

  const rejected = { success: false, status: 429, response: new Response("x") };
  markAmbiguousCustomNodeFailure("openai-compatible-chat-abc", rejected);
  assertMarkers(rejected, { noReplay: false, failoverOnly: false }, "a 429 keeps normal retry");

  const success = { success: true, status: 200, response: new Response("x") };
  markAmbiguousCustomNodeFailure("openai-compatible-chat-abc", success);
  assertMarkers(success, { noReplay: false, failoverOnly: false }, "success is untouched");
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

test("a streamed 5xx with an empty body from a custom node fails over but does not replay on the same connection", async () => {
  const result = await streamedFailure(502, "");
  assert.equal(result.success, false);
  assert.equal(result.status, 502);
  assert.equal(
    result.upstreamHeaders,
    undefined,
    "raw headers must not sit on the field the policy reads"
  );
  assert.equal(isDefiniteCustomNodeRejection(result), false);
  assert.equal(isFailoverOnlyCustomNodeFailure(result), true);
  markAmbiguousCustomNodeFailure("openai-compatible-replay", result);
  assert.equal(isNoReplayResponse(result.response), false);
  assert.equal(isNoSameConnectionReplayResponse(result.response), true);
});

test("the no-same-connection marker survives response wrapping", async () => {
  const { inheritResponsePolicies } =
    await import("../../src/sse/handlers/chat/responsePolicies.ts");
  const source = markNoSameConnectionReplayResponse(new Response("x"));
  const wrapped = inheritResponsePolicies(source, new Response("x"));
  assert.equal(isNoSameConnectionReplayResponse(wrapped), true);
  assert.equal(isNoReplayResponse(wrapped), false);
  const plain = inheritResponsePolicies(new Response("y"), new Response("y"));
  assert.equal(isNoSameConnectionReplayResponse(plain), false);
});

test("the failover-only tracker keeps the marker on the wrapped response", async () => {
  const { createFailoverOnlyTracker } =
    await import("../../src/sse/handlers/chat/failoverOnlyResponse.ts");
  const { inheritResponsePolicies } =
    await import("../../src/sse/handlers/chat/responsePolicies.ts");
  const tracker = createFailoverOnlyTracker();
  const tracked: Array<string | null | undefined> = [];
  const withTelemetry = (response: Response, connectionId: string | null | undefined) => {
    tracked.push(connectionId);
    return inheritResponsePolicies(
      response,
      new Response(response.body, { status: response.status })
    );
  };
  const raw = markNoSameConnectionReplayResponse(new Response("x", { status: 502 }));
  tracker.track(raw, "conn-1", withTelemetry);
  assert.deepEqual(tracked, ["conn-1"]);
  assert.ok(tracker.response);
  assert.equal(isNoSameConnectionReplayResponse(tracker.response), true);
  assert.equal(tracker.matches(raw), true);

  const ordinary = new Response("y", { status: 429 });
  tracker.track(ordinary, "conn-2", withTelemetry);
  assert.equal(tracker.response, null, "a later ordinary failure replaces the stored one");
  assert.equal(tracker.matches(ordinary), false);
  assert.deepEqual(
    [...tracker.connectionIds],
    ["conn-1"],
    "the dispatching connection stays excluded after a later ordinary failure"
  );
});

test("chat.ts keeps failover-only connections out of every request-loop restart", () => {
  const source = fs.readFileSync(
    new URL("../../src/sse/handlers/chat.ts", import.meta.url),
    "utf8"
  );
  assert.match(
    source,
    /for \(const id of failoverOnly\.connectionIds\) excludedConnectionIds\.add\(id\)/
  );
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
