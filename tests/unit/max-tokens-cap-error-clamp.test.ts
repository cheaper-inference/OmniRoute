// @ts-nocheck
/**
 * Two more upstream wordings advertise a max_tokens ceiling, and a floor that OpenAI Responses enforces:
 *   Anthropic:  "max_tokens: 100000 > 64000, which is the maximum allowed number of output tokens for <model>"
 *   DashScope:  "Range of max_tokens should be [1, 32768]"
 *   OpenAI Responses: max_output_tokens below 16 is a 400.
 * The first two feed the learned-cap clamp-and-retry (as "expected a value <= N" already does); the
 * last is raised to 16 on the OpenAI Responses target.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-max-tokens-cap-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const caps = await import("../../open-sse/services/learnedMaxTokensCaps.ts");
const recovery = await import("../../open-sse/executors/base/maxTokensRecovery.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");

const originalFetch = globalThis.fetch;
const noopLog = { debug() {}, info() {}, warn() {}, error() {} };

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const ANTHROPIC =
  "max_tokens: 100000 > 64000, which is the maximum allowed number of output tokens for claude-sonnet-4-6";

test("parse: the Anthropic wording gives the reported maximum", () => {
  assert.equal(caps.parseMaxTokensCeiling(ANTHROPIC), 64000);
  assert.equal(caps.parseMaxTokensCeiling(`messages: ${ANTHROPIC}`), 64000);
  // a real JSON error body (the message sits behind a quote, and ">" may be escaped)
  assert.equal(
    caps.parseMaxTokensCeiling(JSON.stringify({ error: { message: ANTHROPIC } })),
    64000
  );
  assert.equal(
    caps.parseMaxTokensCeiling(
      '{"type":"error","error":{"type":"invalid_request_error","message":"max_tokens: 100000 \u003e 64000, which is the maximum allowed number of output tokens for claude-sonnet-4-6"}}'
    ),
    64000
  );
});

test("parse: the DashScope wording gives the upper end of the range", () => {
  assert.equal(caps.parseMaxTokensCeiling("Range of max_tokens should be [1, 32768]"), 32768);
  assert.equal(
    caps.parseMaxTokensCeiling('{"error":{"message":"Range of max_tokens should be [1, 65536]"}}'),
    65536
  );
});

test("parse: other limits and implausible ceilings are still not learned", () => {
  for (const text of [
    "thinking.budget_tokens: 100000 > 64000, which is the maximum allowed number of output tokens",
    "Range of temperature should be [0, 2]",
    "Range of max_tokens should be [1, 64]",
    "max_tokens: 100000 > 10, which is the maximum allowed number of output tokens for x",
    "max_tokens: 5 is too small",
    "Range of max_tokens should be [1, many]",
    "prompt is too long: 210724 tokens > 200000 maximum",
  ]) {
    assert.equal(caps.parseMaxTokensCeiling(text), null, text);
  }
  // the existing wording keeps working
  assert.equal(
    caps.parseMaxTokensCeiling("The parameter `max_tokens` is invalid: expected a value <= 131072"),
    131072
  );
});

test("recovery: an Anthropic-wording 400 is clamped to the reported maximum and sent once more", async () => {
  caps.__test_resetLearnedMaxTokensCaps();
  const body = { max_tokens: 100000, messages: [] };
  const sent = [];
  const result = await recovery.applyMaxTokensRecovery({
    response: new Response(ANTHROPIC, { status: 400 }),
    url: "https://upstream.example/v1/messages",
    provider: "claude",
    model: "claude-sonnet-4-6",
    body,
    fetchOptions: {},
    fetchFn: async (_url, init) => {
      sent.push(JSON.parse(String(init.body)));
      return new Response("{}", { status: 200 });
    },
  });
  assert.equal(result.retried, true);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].max_tokens, 64000);
  assert.equal(caps.getLearnedMaxTokensCap("claude", "claude-sonnet-4-6"), 64000);
});

// A Claude-format model the catalog has no output ceiling for: the request-side budget leaves
// max_tokens alone, so only the upstream's own 400 can reveal the ceiling.
const MODEL = "claude-relay-model";
const conversation = (maxTokens) => ({
  model: MODEL,
  max_tokens: maxTokens,
  stream: false,
  messages: [{ role: "user", content: [{ type: "text", text: "hello" }] }],
});
const okReply = () =>
  new Response(
    JSON.stringify({
      id: "msg_test",
      type: "message",
      role: "assistant",
      model: "claude-sonnet-4-6",
      content: [{ type: "text", text: "OK" }],
      stop_reason: "end_turn",
      usage: { input_tokens: 4, output_tokens: 1 },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
const refusal = () =>
  new Response(
    JSON.stringify({ type: "error", error: { type: "invalid_request_error", message: ANTHROPIC } }),
    { status: 400, headers: { "Content-Type": "application/json" } }
  );

async function send(body, replies) {
  const calls = [];
  globalThis.fetch = async (_url, init = {}) => {
    calls.push(JSON.parse(String(init.body || "{}")));
    return replies[Math.min(calls.length - 1, replies.length - 1)]();
  };
  try {
    const result = await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: "claude", model: MODEL, extendedContext: false },
      credentials: {
        apiKey: "test-claude-key",
        connectionId: "conn-cap",
        providerSpecificData: {},
      },
      log: noopLog,
      clientRawRequest: {
        endpoint: "/v1/messages",
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json", "content-type": "application/json" }),
      },
    });
    return { result, calls };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("two calls: call N is clamped and resent once, call N+1 is clamped up front", async () => {
  caps.__test_resetLearnedMaxTokensCaps();
  const a = await send(conversation(100000), [refusal, okReply]);
  assert.equal(a.result.success, true, JSON.stringify(a.result).slice(0, 300));
  assert.deepEqual(
    a.calls.map((call) => call.max_tokens),
    [100000, 64000]
  );
  const b = await send(conversation(100000), [okReply]);
  assert.equal(b.result.success, true);
  assert.deepEqual(
    b.calls.map((call) => call.max_tokens),
    [64000],
    "the learned maximum costs no extra round trip"
  );
});

const chat = (extra) => ({
  messages: [
    { role: "system", content: "You are terse." },
    { role: "user", content: "name this chat" },
  ],
  ...extra,
});

// Chat Completions and Responses sources both end on the Responses target.
const toResponses = (sourceFormat, extra, provider = "openai") =>
  translateRequest(
    sourceFormat,
    "openai-responses",
    "gpt-5.5-pro",
    sourceFormat === "openai-responses"
      ? { model: "gpt-5.5-pro", input: "hi", ...extra }
      : chat(extra),
    true,
    { _provider: provider },
    provider
  );

test("responses floor: max_output_tokens below 16 is raised to 16 on the OpenAI targets", () => {
  for (const provider of ["openai", "azure-openai"]) {
    for (const [source, field] of [
      ["openai", "max_tokens"],
      ["openai", "max_completion_tokens"],
      ["openai-responses", "max_output_tokens"],
    ]) {
      for (const value of [1, 5, 15]) {
        const out = toResponses(source, { [field]: value }, provider);
        assert.equal(out.max_output_tokens, 16, `${provider} ${source} ${field}=${value}`);
      }
    }
  }
});

test("responses floor: 16 and above, an absent value, a zero and other providers are left alone", () => {
  assert.equal(toResponses("openai", { max_tokens: 16 }).max_output_tokens, 16);
  assert.equal(toResponses("openai", { max_tokens: 4096 }).max_output_tokens, 4096);
  assert.equal(toResponses("openai", {}).max_output_tokens, undefined);
  assert.equal(toResponses("openai", { max_tokens: 5 }, "xai").max_output_tokens, 5);
  assert.equal(
    toResponses("openai-responses", { max_output_tokens: 5 }, "xai").max_output_tokens,
    5
  );
});

test("responses floor: the wire body of a chat request with max_tokens 5 to an OpenAI Responses model", async () => {
  const sent = [];
  globalThis.fetch = async (url, init = {}) => {
    sent.push({ url: String(url), body: JSON.parse(String(init.body || "{}")) });
    return Response.json({
      id: "resp_1",
      object: "response",
      status: "completed",
      model: "gpt-5.5-pro",
      output: [
        { type: "message", role: "assistant", content: [{ type: "output_text", text: "ok" }] },
      ],
      usage: { input_tokens: 4, output_tokens: 1, total_tokens: 5 },
    });
  };
  try {
    const body = { model: "gpt-5.5-pro", stream: false, max_tokens: 5, ...chat({}) };
    await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: "openai", model: "gpt-5.5-pro", extendedContext: false },
      credentials: { apiKey: "test-openai-key", providerSpecificData: {} },
      log: noopLog,
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body: structuredClone(body),
        headers: new Headers({ "content-type": "application/json" }),
      },
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.equal(sent.length, 1);
  assert.ok(sent[0].url.endsWith("/v1/responses"), sent[0].url);
  assert.equal(sent[0].body.max_output_tokens, 16);
});
