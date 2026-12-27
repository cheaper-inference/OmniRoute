import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

process.env.REQUIRE_API_KEY = "false";
process.env.OMNIROUTE_RELAY_BACKEND = "ts";
process.env.ENABLE_TLS_FINGERPRINT = "false";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { getModelLockoutInfo } = await import("../../open-sse/services/accountFallback.ts");
const { getCircuitBreaker, STATE } = await import("../../src/shared/utils/circuitBreaker.ts");
const { POST } = await import("../../src/app/api/v1/chat/completions/handler.ts");

const endpoint = "https://api.scaledown.ai/v1/chat/completions";
const apiKey = "test-scaledown-key";
let connectionId: string;

test.before(async () => {
  await updateSettings({
    autoRoutingEnabled: false,
    semanticCacheEnabled: false,
    resilienceSettings: { modelLockout: { enabled: true } },
  });
  const connection = await createProviderConnection({
    provider: "scaledown",
    authType: "apikey",
    apiKey,
    isActive: true,
    testStatus: "active",
  });
  assert.ok(typeof connection.id === "string");
  connectionId = connection.id;
});

test.after(async () => {
  try {
    assert.ok(await waitForCallLogSaves(5_000));
  } finally {
    resetDbInstance();
  }
});

async function chat(
  t: TestContext,
  model: string,
  options: Record<string, unknown>,
  respond: (body: Record<string, unknown>) => Response
) {
  const upstream = t.mock.method(
    globalThis,
    "fetch",
    async (url: URL | string, init?: RequestInit) => {
      if (String(url) !== endpoint || init?.method !== "POST") {
        return Response.json(
          { error: { message: "Unexpected upstream request" } },
          { status: 400 }
        );
      }
      return respond(JSON.parse(String(init.body)));
    }
  );
  const response = await POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: `scaledown/${model}`,
        stream: false,
        messages: [{ role: "user", content: "Acme shipped the order." }],
        ...options,
      }),
    })
  );
  const text = await response.text();
  assert.equal(upstream.mock.callCount(), 1, text);
  const {
    arguments: [url, init],
  } = upstream.mock.calls[0];
  assert.equal(String(url), endpoint);
  assert.equal(init?.method, "POST");
  const body = JSON.parse(String(init?.body)) as Record<string, unknown>;
  return { response, text, body, upstreamHeaders: new Headers(init?.headers) };
}

function completion(model: string, content: string) {
  return Response.json({
    id: "chatcmpl-scaledown-test",
    object: "chat.completion",
    created: 1760000000,
    model,
    choices: [{ index: 0, message: { role: "assistant", content }, finish_reason: "stop" }],
    usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
  });
}

test("ScaleDown routes summarize to the .ai endpoint using the raw x-api-key", async (t) => {
  const { response, text, body, upstreamHeaders } = await chat(t, "summarize", {}, () =>
    completion("summarize", '{"summary":"Order shipped."}')
  );
  assert.equal(response.status, 200, text);
  assert.equal(body.model, "summarize");
  assert.equal(body.stream, false);
  assert.equal(upstreamHeaders.get("x-api-key"), apiKey);
  assert.equal(upstreamHeaders.get("authorization"), null);
});

test("ScaleDown forwards extract JSON schema unchanged", async (t) => {
  const responseFormat = {
    type: "json_schema",
    json_schema: {
      name: "order",
      schema: {
        type: "object",
        properties: { vendor: { type: "string", description: "Vendor on the order" } },
        required: ["vendor"],
        additionalProperties: false,
      },
    },
  };
  const { response, text, body } = await chat(
    t,
    "extract",
    { response_format: responseFormat },
    () => completion("extract", '{"structured_result":{"vendor":"Acme"}}')
  );
  assert.equal(response.status, 200, text);
  assert.equal(body.model, "extract");
  assert.deepEqual(body.response_format, responseFormat);
});

test("ScaleDown's JSON completion is replayed as SSE when the upstream returns it", async (t) => {
  const { response, text } = await chat(t, "summarize", { stream: true }, () =>
    completion("summarize", '{"summary":"Order shipped."}')
  );
  assert.equal(response.status, 200, text);
  assert.match(response.headers.get("content-type") ?? "", /^text\/event-stream\b/);
  assert.match(text, /Order shipped\./);
  assert.match(text, /data: \[DONE\]/);
});

test("ScaleDown's streaming refusal returns a sanitized 400 without penalizing the model or provider", async (t) => {
  const message = "Streaming is unsupported";
  const stackFrame = "at Object.<anonymous> (/srv/app/x.js:1:1)";
  const breaker = getCircuitBreaker("scaledown");
  const { response, text, body } = await chat(
    t,
    "summarize",
    { stream: true, stream_options: { include_usage: true } },
    (wire) =>
      wire.stream === true
        ? Response.json({ error: { message: `${message}\n    ${stackFrame}` } }, { status: 400 })
        : completion("summarize", '{"summary":"Order shipped."}')
  );
  const contentType = response.headers.get("content-type")?.split(";")[0];
  const lockout = getModelLockoutInfo("scaledown", connectionId, "summarize");
  const { state, failureCount, lastFailureTime } = breaker.getStatus();
  const breakerStatus = { state, failureCount, lastFailureTime };
  t.diagnostic(
    JSON.stringify({
      upstream: body,
      client: { status: response.status, contentType, body: text },
      lockout,
      breaker: breakerStatus,
    })
  );
  assert.equal(body.stream, true);
  assert.equal(response.status, 400);
  assert.equal(contentType, "application/json");
  assert.doesNotMatch(text, /Object\.<anonymous>|\/srv\/app\/x\.js/);
  assert.deepEqual(JSON.parse(text), {
    error: {
      message: `[400]: ${message}`,
      type: "invalid_request_error",
      code: "bad_request",
    },
    upstream_details: { error: { message } },
  });
  assert.deepEqual(breakerStatus, { state: STATE.CLOSED, failureCount: 0, lastFailureTime: null });
  assert.equal(lockout, null);
});
