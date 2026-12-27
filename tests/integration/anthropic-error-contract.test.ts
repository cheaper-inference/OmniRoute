import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// A Claude (/v1/messages) client must never get HTTP 200 for a failure, and every failure
// carries the Anthropic envelope, {"type":"error","error":{"type":...,"message":...}}. A
// legitimate short answer (max_tokens with no content block) stays a 200. A failed stream
// ends with `event: error` followed by the #7699 `message_stop`. The upstream is a fake fetch.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-anthropic-err-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.REQUIRE_API_KEY = "false";
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "test-anthropic-err-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const { initTranslators } = await import("../../open-sse/translator/index.ts");
const { clearInflight } = await import("../../open-sse/services/requestDedup.ts");
const { BaseExecutor } = await import("../../open-sse/executors/base.ts");
const { resetAllCircuitBreakers } = await import("../../src/shared/utils/circuitBreaker.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { clearProviderFailure, clearAllModelLockouts } =
  await import("../../open-sse/services/accountFallback.ts");
const { clearCooldownState } = await import("../../open-sse/services/providerCooldownTracker.ts");
const messagesRoute = await import("../../src/app/api/v1/messages/handler.ts");
const { withEarlyStreamKeepalive, ANTHROPIC_PING_FRAME } =
  await import("../../open-sse/utils/earlyStreamKeepalive.ts");
const { buildStreamErrorChunks } = await import("../../open-sse/utils/streamHandler.ts");
const { toAnthropicErrorResponse } =
  await import("../../src/shared/utils/anthropicErrorEnvelope.ts");

const originalFetch = globalThis.fetch;
const originalRetryDelayMs = BaseExecutor.RETRY_CONFIG.delayMs;

async function resetStorage() {
  globalThis.fetch = originalFetch;
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  clearInflight();
  resetAllCircuitBreakers();
  clearProviderFailure("claude");
  clearAllModelLockouts();
  clearCooldownState();
  apiKeysDb.resetApiKeyState();
  await new Promise((r) => setTimeout(r, 20));
  await waitForCallLogSaves(10_000);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  initTranslators();
}

test.beforeEach(async () => {
  await resetStorage();
  await providersDb.createProviderConnection({
    provider: "claude",
    authType: "apikey",
    name: "claude-primary",
    apiKey: "sk-ant-fixture",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
});

test.after(async () => {
  globalThis.fetch = originalFetch;
  BaseExecutor.RETRY_CONFIG.delayMs = originalRetryDelayMs;
  await waitForCallLogSaves(10_000);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const sse = (events: Array<[string, Record<string, unknown>]>) =>
  events.map(([e, d]) => `event: ${e}\ndata: ${JSON.stringify(d)}\n\n`).join("");
const MSG_START = [
  "message_start",
  {
    type: "message_start",
    message: {
      id: "msg_x",
      type: "message",
      role: "assistant",
      model: "claude-sonnet-4-6",
      content: [],
      usage: { input_tokens: 5, output_tokens: 0 },
    },
  },
] as [string, Record<string, unknown>];

function call(stream: boolean, maxTokens = 1) {
  return messagesRoute.POST(
    new Request("http://localhost/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "anthropic-version": "2023-06-01",
        "x-app": "cli",
      },
      body: JSON.stringify({
        model: "claude/claude-sonnet-4-6",
        max_tokens: maxTokens,
        stream,
        messages: [{ role: "user", content: "ping" }],
      }),
    }),
    {}
  );
}

const mk =
  (body: string, status = 200, ct = "text/event-stream") =>
  async () =>
    new Response(body, { status, headers: { "content-type": ct } });
const DELTA = (reason: string | null) =>
  [
    "message_delta",
    { type: "message_delta", delta: { stop_reason: reason }, usage: { output_tokens: 1 } },
  ] as [string, Record<string, unknown>];
const STOP = ["message_stop", { type: "message_stop" }] as [string, Record<string, unknown>];
const BLOCK_START = [
  "content_block_start",
  { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } },
] as [string, Record<string, unknown>];
const BLOCK_DELTA = [
  "content_block_delta",
  { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "hi" } },
] as [string, Record<string, unknown>];
const MESSAGE = (content: unknown[], stopReason: string | null) =>
  JSON.stringify({
    id: "m",
    type: "message",
    role: "assistant",
    model: "claude-sonnet-4-6",
    content,
    stop_reason: stopReason,
    usage: { input_tokens: 5, output_tokens: 1 },
  });

type ErrorJson = { type?: string; error?: { type?: string; message?: string; code?: unknown } };

function assertAnthropicError(json: unknown, type?: string) {
  const body = json as ErrorJson;
  assert.equal(body.type, "error", `top-level type must be "error": ${JSON.stringify(body)}`);
  assert.equal(typeof body.error?.type, "string");
  assert.equal(typeof body.error?.message, "string");
  if (type) assert.equal(body.error?.type, type);
}

function frames(raw: string) {
  return raw
    .split("\n\n")
    .map((f) => f.trim())
    .filter(Boolean)
    .map((f) => {
      const event = /^event: (.+)$/m.exec(f)?.[1] ?? "";
      const data = /^data: (.+)$/m.exec(f)?.[1];
      return { event, data: data ? JSON.parse(data) : null };
    });
}

// ── (a) failure statuses ──────────────────────────────────────────────────────────────

test("upstream 429 without stream: a 429 with retry-after and an Anthropic error body", async () => {
  globalThis.fetch = mk(
    JSON.stringify({ type: "error", error: { type: "rate_limit_error", message: "slow" } }),
    429,
    "application/json"
  );
  const res = await call(false);
  assert.equal(res.status, 429);
  assert.ok(res.headers.get("retry-after"), "retry-after must reach the client");
  assertAnthropicError(await res.json(), "rate_limit_error");
});

test("upstream 529 without stream: a 529 overloaded_error", async () => {
  globalThis.fetch = mk(
    JSON.stringify({ type: "error", error: { type: "overloaded_error", message: "Overloaded" } }),
    529,
    "application/json"
  );
  const res = await call(false);
  assert.equal(res.status, 529);
  assertAnthropicError(await res.json(), "overloaded_error");
});

test("upstream dropped without a response, no stream: a 5xx, never a 200", async () => {
  globalThis.fetch = async () => {
    throw new TypeError("fetch failed");
  };
  const res = await call(false);
  assert.ok(res.status >= 500 && res.status < 600, `got ${res.status}`);
  assertAnthropicError(await res.json());
});

// ── (b) stream: one Anthropic error event ─────────────────────────────────────────────

test("stream with zero bytes: 502 Anthropic error", async () => {
  globalThis.fetch = mk("");
  const res = await call(true);
  assert.equal(res.status, 502);
  assertAnthropicError(await res.json());
});

test("stream with message_start then an upstream error: ONE error event", async () => {
  globalThis.fetch = mk(
    sse([
      MSG_START,
      ["error", { type: "error", error: { type: "overloaded_error", message: "Overloaded" } }],
    ])
  );
  const res = await call(true);
  const raw = await res.text();
  if (res.status === 200) {
    const f = frames(raw);
    assert.equal(f.filter((x) => x.event === "error").length, 1, raw);
    assertAnthropicError(f.find((x) => x.event === "error")?.data);
  } else {
    assert.ok(res.status >= 400);
    assertAnthropicError(JSON.parse(raw));
  }
});

test("error in the middle of a stream after content: ONE error event", async () => {
  globalThis.fetch = mk(
    sse([
      MSG_START,
      BLOCK_START,
      BLOCK_DELTA,
      ["error", { type: "error", error: { type: "overloaded_error", message: "Overloaded" } }],
    ])
  );
  const res = await call(true);
  assert.equal(res.status, 200, "content already flowed: the status is committed");
  const f = frames(await res.text());
  assert.equal(f.filter((x) => x.event === "error").length, 1, JSON.stringify(f));
  assertAnthropicError(f.find((x) => x.event === "error")?.data);
});

test("error frame of a committed (slow) stream is one Anthropic error", async () => {
  const slow429 = new Promise<Response>((resolve) =>
    setTimeout(
      () =>
        resolve(
          new Response(
            JSON.stringify({ error: { message: "cooling down", type: "rate_limit_error" } }),
            { status: 429, headers: { "content-type": "application/json" } }
          )
        ),
      60
    )
  );
  // The route normalizes the handler result before the keepalive sees it.
  const res = await withEarlyStreamKeepalive(slow429.then(toAnthropicErrorResponse), {
    thresholdMs: 5,
    intervalMs: 250,
    keepaliveFrame: ANTHROPIC_PING_FRAME,
  });
  assert.equal(res.status, 200, "the keepalive already committed the status");
  const f = frames(await res.text());
  const errors = f.filter((x) => x.event === "error");
  assert.equal(errors.length, 1, JSON.stringify(f));
  assertAnthropicError(errors[0].data, "rate_limit_error");
});

test("rejected handler on a committed stream: the default frame is an Anthropic error", async () => {
  const boom = new Promise<Response>((_, reject) => setTimeout(() => reject(new Error("x")), 60));
  const res = await withEarlyStreamKeepalive(boom, {
    thresholdMs: 5,
    intervalMs: 250,
    keepaliveFrame: ANTHROPIC_PING_FRAME,
  });
  const f = frames(await res.text());
  const errors = f.filter((x) => x.event === "error");
  assert.equal(errors.length, 1);
  assertAnthropicError(errors[0].data);
});

test("buildStreamErrorChunks (Claude) is one error event, then the #7699 message_stop", () => {
  const raw = buildStreamErrorChunks("boom", 502, "claude")
    .map((c: Uint8Array) => new TextDecoder().decode(c))
    .join("");
  const f = frames(raw);
  assert.deepEqual(
    f.map((x) => x.event),
    ["error", "message_stop"]
  );
  assertAnthropicError(f[0].data, "api_error");
});

// ── (c) 400 in the Anthropic format ───────────────────────────────────────────────────

test("400 for an invalid body is an Anthropic invalid_request_error", async () => {
  const res = await messagesRoute.POST(
    new Request("http://localhost/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model: "claude/claude-sonnet-4-6", messages: "x" }),
    }),
    {}
  );
  assert.equal(res.status, 400);
  assertAnthropicError(await res.json(), "invalid_request_error");
});

test("400 for malformed JSON and for a missing model are Anthropic errors", async () => {
  for (const body of ["{bad", JSON.stringify({ max_tokens: 1, messages: [] })]) {
    const res = await messagesRoute.POST(
      new Request("http://localhost/v1/messages", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body,
      }),
      {}
    );
    assert.equal(res.status, 400);
    assertAnthropicError(await res.json(), "invalid_request_error");
  }
});

test("415 for a non-JSON Content-Type is an Anthropic error, status kept", async () => {
  const res = await messagesRoute.POST(
    new Request("http://localhost/v1/messages", {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "hi",
    }),
    {}
  );
  assert.equal(res.status, 415);
  assertAnthropicError(await res.json(), "invalid_request_error");
});

// ── (d) non-stream: never a 200 without a Message ─────────────────────────────────────

test("upstream 200 with an error body, no stream: an error status, never a 200", async () => {
  globalThis.fetch = mk(
    JSON.stringify({ type: "error", error: { type: "overloaded_error", message: "Overloaded" } }),
    200,
    "application/json"
  );
  const res = await call(false);
  assert.notEqual(res.status, 200);
  assert.ok(res.status >= 400);
  assertAnthropicError(await res.json());
});

test("upstream 200 empty Message with no stop_reason, no stream: 502, never a 200", async () => {
  globalThis.fetch = mk(MESSAGE([], null), 200, "application/json");
  const res = await call(false, 64);
  assert.equal(res.status, 502);
  assertAnthropicError(await res.json(), "api_error");
});

test("toAnthropicErrorResponse: bodies withAnthropicErrorType leaves alone get the envelope", async () => {
  const plain = await toAnthropicErrorResponse(
    new Response("upstream exploded", {
      status: 503,
      headers: { "content-type": "text/plain", "retry-after": "4" },
    })
  );
  assert.equal(plain.status, 503);
  assert.equal(plain.headers.get("retry-after"), "4");
  const plainBody = (await plain.json()) as ErrorJson;
  assertAnthropicError(plainBody, "api_error");
  assert.equal(plainBody.error?.message, "upstream exploded");
  const bodyless = await toAnthropicErrorResponse(new Response(null, { status: 429 }));
  assert.equal(bodyless.status, 429);
  assertAnthropicError(await bodyless.json(), "rate_limit_error");
  const noErrorObject = await toAnthropicErrorResponse(
    new Response(JSON.stringify({ message: "plain upstream text" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    })
  );
  const noErrorBody = (await noErrorObject.json()) as ErrorJson;
  assertAnthropicError(noErrorBody, "invalid_request_error");
  assert.equal(noErrorBody.error?.message, "plain upstream text");
  // An OmniRoute error keeps every key it has (#22838) and only gains what it lacks.
  const omniroute = await toAnthropicErrorResponse(
    new Response(JSON.stringify({ error: { message: "cooling down", code: "model_cooldown" } }), {
      status: 429,
      headers: { "content-type": "application/json" },
    })
  );
  assert.deepEqual(await omniroute.json(), {
    type: "error",
    error: { message: "cooling down", code: "model_cooldown", type: "rate_limit_error" },
  });
});

test("toAnthropicErrorResponse: a success or a stream is returned unread", async () => {
  const ok = new Response("   ", { status: 200, headers: { "content-type": "application/json" } });
  assert.equal(await toAnthropicErrorResponse(ok), ok);
  assert.equal(ok.bodyUsed, false);
  const sseError = new Response("data: {}\n\n", {
    status: 503,
    headers: { "content-type": "text/event-stream" },
  });
  assert.equal(await toAnthropicErrorResponse(sseError), sseError);
});

test("toAnthropicErrorResponse: the built message goes through sanitizeErrorMessage", async () => {
  const leaky = await toAnthropicErrorResponse(
    new Response("boom\n    at handler (/srv/omniroute/private/app.js:10:5)", {
      status: 500,
      headers: { "content-type": "text/plain" },
    })
  );
  const body = (await leaky.json()) as ErrorJson;
  assertAnthropicError(body, "api_error");
  assert.doesNotMatch(String(body.error?.message), /\/srv\/omniroute\/private/);
});

// ── a legitimate short answer is not an error ─────────────────────────────────────────

test("max_tokens 1 with no content block, no stream: 200, a Message", async () => {
  globalThis.fetch = mk(MESSAGE([], "max_tokens"), 200, "application/json");
  const res = await call(false, 1);
  assert.equal(res.status, 200);
  const json = (await res.json()) as { type?: string; stop_reason?: string };
  assert.equal(json.type, "message");
  assert.equal(json.stop_reason, "max_tokens");
});

test("max_tokens 1 with no content block, stream: 200 and a clean finish, no error", async () => {
  globalThis.fetch = mk(sse([MSG_START, DELTA("max_tokens"), STOP]));
  const res = await call(true, 1);
  assert.equal(res.status, 200);
  const f = frames(await res.text());
  const events = f.map((x) => x.event);
  assert.equal(events.includes("error"), false, JSON.stringify(events));
  assert.deepEqual(
    events.filter((e) => e !== "ping"),
    ["message_start", "message_delta", "message_stop"]
  );
});

test("max_tokens 1 with one text token, stream: 200 with the token", async () => {
  globalThis.fetch = mk(
    sse([
      MSG_START,
      BLOCK_START,
      BLOCK_DELTA,
      ["content_block_stop", { type: "content_block_stop", index: 0 }],
      DELTA("max_tokens"),
      STOP,
    ])
  );
  const res = await call(true, 1);
  assert.equal(res.status, 200);
  const raw = await res.text();
  const f = frames(raw);
  assert.equal(
    f.some((x) => x.event === "error"),
    false,
    raw
  );
  assert.ok(f.some((x) => x.event === "content_block_delta"));
  assert.equal(f.at(-1)?.event, "message_stop");
});

// ── a refused turn is an answer, not an empty-content failure ─────────────────────────

test("empty refusal, stream through the route: 200, no error", async () => {
  globalThis.fetch = mk(sse([MSG_START, DELTA("refusal"), STOP]));
  const res = await call(true, 64);
  assert.equal(res.status, 200);
  const events = frames(await res.text()).map((x) => x.event);
  assert.equal(events.includes("error"), false, JSON.stringify(events));
});
