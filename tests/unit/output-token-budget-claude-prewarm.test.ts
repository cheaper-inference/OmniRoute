import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";
import { enforceFinalOutputTokenBudget } from "../../open-sse/handlers/chatCore/finalOutputBudget.ts";
import { enforceOutputTokenBudget } from "../../open-sse/handlers/chatCore/outputTokenBudget.ts";

const finalBase = {
  finalEstimatedInputTokens: 1_000,
  finalContextLimit: 200_000,
  contextWindowChecksDisabled: false,
  modelOutputCap: null,
  effectiveInputCap: null,
  provider: "anthropic",
  effectiveModel: "claude-sonnet-4-6",
};

function finalBudget(overrides: Record<string, unknown>, maxTokens: number) {
  const result = enforceFinalOutputTokenBudget({
    ...finalBase,
    body: { model: "m", max_tokens: maxTokens },
    sourceFormat: "claude",
    targetFormat: "claude",
    stream: false,
    ...overrides,
  });
  assert.equal(result.ok, true);
  if (!result.ok) throw new Error("unreachable");
  return result.body;
}

test("max_tokens: 0 stays when the caller allows it (Anthropic cache-warm ping)", () => {
  const result = enforceOutputTokenBudget(
    { max_tokens: 0, max_completion_tokens: 0 },
    1_000,
    200_000,
    0,
    null,
    null,
    true
  );
  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal(result.body.max_tokens, 0);
  assert.equal("max_completion_tokens" in result.body, false, "only max_tokens may keep a 0");
});

test("a negative max_tokens is still removed when zero is allowed", () => {
  const result = enforceOutputTokenBudget({ max_tokens: -5 }, 1_000, 200_000, 0, null, null, true);
  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal("max_tokens" in result.body, false);
});

test("Claude to Claude with stream:false keeps max_tokens: 0", () => {
  assert.equal(finalBudget({}, 0).max_tokens, 0);
});

test("max_tokens: 0 is removed when the request streams", () => {
  assert.equal("max_tokens" in finalBudget({ stream: true }, 0), false);
});

test("max_tokens: 0 is removed when the stream flag is unknown", () => {
  assert.equal("max_tokens" in finalBudget({ stream: undefined }, 0), false);
});

test("max_tokens: 0 is removed for a non-Claude target", () => {
  assert.equal("max_tokens" in finalBudget({ targetFormat: "openai" }, 0), false);
});

test("max_tokens: 0 is removed when the client is not Claude-shaped", () => {
  assert.equal("max_tokens" in finalBudget({ sourceFormat: "openai" }, 0), false);
});

test("a negative max_tokens is removed on the Claude non-stream path", () => {
  assert.equal("max_tokens" in finalBudget({}, -1), false);
});

test("a positive max_tokens is unchanged on the Claude non-stream path", () => {
  assert.equal(finalBudget({}, 512).max_tokens, 512);
});

test.after(async () => {
  await waitForCallLogSaves(2_000);
  resetDbInstance();
});

async function sendMessages(
  context: TestContext,
  extra: Record<string, unknown>,
  rawRequest: Record<string, unknown> = {}
) {
  const sent: Array<Record<string, unknown>> = [];
  context.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    sent.push(JSON.parse(String(init.body)));
    return Response.json({
      id: "msg_fixture",
      type: "message",
      model: "claude-sonnet-4-6",
      role: "assistant",
      content: [],
      stop_reason: "max_tokens",
      usage: { input_tokens: 4, output_tokens: 0, cache_read_input_tokens: 4 },
    });
  });
  const body = {
    model: "claude-sonnet-4-6",
    system: "Keep this prefix warm.",
    messages: [{ role: "user", content: [{ type: "text", text: "hello" }] }],
    ...extra,
  };
  await handleChatCore({
    body: { ...body },
    credentials: { apiKey: "fixture-api-key" },
    modelInfo: { provider: "anthropic", model: "claude-sonnet-4-6", extendedContext: false },
    clientRawRequest: {
      endpoint: "/v1/messages",
      headers: new Headers({ "content-type": "application/json" }),
      body: structuredClone(body),
      ...rawRequest,
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
  });
  assert.equal(sent.length, 1);
  return sent[0];
}

test("POST /v1/messages with max_tokens: 0 and stream:false reaches Anthropic with max_tokens: 0", async (context) => {
  const upstream = await sendMessages(context, { max_tokens: 0, stream: false });
  assert.equal(upstream.max_tokens, 0);
});

test("POST /v1/messages with max_tokens: 0 and stream:true does not send a 0", async (context) => {
  const upstream = await sendMessages(context, { max_tokens: 0, stream: true });
  assert.notEqual(upstream.max_tokens, 0);
});

test("a cache-warm request inside a timed combo is not switched to upstream streaming", async (context) => {
  const upstream = await sendMessages(
    context,
    { max_tokens: 0, stream: false },
    { comboFirstOutput: { onFirstOutput() {} } }
  );
  assert.equal(upstream.max_tokens, 0);
  assert.notEqual(upstream.stream, true);
});

test("a client reasoning_effort does not give a cache-warm request an output budget", async (context) => {
  const upstream = await sendMessages(context, {
    max_tokens: 0,
    stream: false,
    reasoning_effort: "high",
  });
  assert.equal(upstream.max_tokens, 0);
});

test("a cache-warm ping without a stream field keeps max_tokens: 0 when it carries an effort", async (context) => {
  const sent = await sendMessages(context, { max_tokens: 0, reasoning_effort: "high" });
  assert.equal(sent.max_tokens, 0);
});
