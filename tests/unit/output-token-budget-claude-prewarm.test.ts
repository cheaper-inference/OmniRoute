import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import { createProviderConnection } from "../../src/lib/db/providers.ts";
import { POST as postMessages } from "../../src/app/api/v1/messages/route.ts";
import { POST as postChat } from "../../src/app/api/v1/chat/completions/route.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";
import {
  enforceFinalOutputTokenBudget,
  gateFinalOutput,
} from "../../open-sse/handlers/chatCore/finalOutputBudget.ts";
import { enforceOutputTokenBudget } from "../../open-sse/handlers/chatCore/outputTokenBudget.ts";
import { isContextOverflowText } from "../../open-sse/services/accountFallback.ts";
import { handleComboChat } from "../../open-sse/services/combo.ts";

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

test("the gate refuses a cache-warm ping without an overflow code, and an oversized prompt with one", () => {
  const request = {
    ...finalBase,
    body: { model: "m", max_tokens: 0 },
    sourceFormat: "claude",
    targetFormat: "claude",
  };
  const ping = gateFinalOutput({ ...request, stream: true });
  assert.equal(ping.ok, false);
  if (ping.ok === false) {
    assert.match(ping.message, /cache warm-up/);
    assert.equal(ping.code, undefined);
    assert.equal(ping.type, undefined);
  }
  const oversized = gateFinalOutput({
    ...request,
    finalEstimatedInputTokens: 300_000,
    stream: false,
  });
  assert.equal(oversized.ok, false);
  if (oversized.ok === false) {
    assert.equal(oversized.code, "context_length_exceeded");
    assert.equal(oversized.type, "invalid_request_error");
  }
  const accepted = gateFinalOutput({ ...request, stream: false });
  assert.equal(accepted.ok === true && accepted.body.max_tokens, 0);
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

test("chatCore sends max_tokens: 0 with stream:false to Anthropic unchanged", async (context) => {
  const upstream = await sendMessages(context, { max_tokens: 0, stream: false });
  assert.equal(upstream.max_tokens, 0);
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

/** Send a body through a real route handler; returns the status and what reached the provider. */
async function sendThroughRoute(
  context: TestContext,
  handler: (request: Request) => Promise<Response>,
  path: string,
  body: Record<string, unknown>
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
      usage: { input_tokens: 4, output_tokens: 0, cache_creation_input_tokens: 2048 },
    });
  });
  const requireApiKey = process.env.REQUIRE_API_KEY;
  process.env.REQUIRE_API_KEY = "false";
  try {
    const response = await handler(
      new Request(`http://localhost${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [{ role: "user", content: "hello" }], ...body }),
      })
    );
    return { status: response.status, reply: await response.json(), sent };
  } finally {
    if (requireApiKey === undefined) delete process.env.REQUIRE_API_KEY;
    else process.env.REQUIRE_API_KEY = requireApiKey;
  }
}

test("the /v1/messages route lets a cache-warm ping through to Anthropic", async (context) => {
  await createProviderConnection({
    provider: "anthropic",
    authType: "apikey",
    name: "warm",
    apiKey: "fixture-api-key",
  });
  for (const extra of [{ stream: false }, {}]) {
    const { status, reply, sent } = await sendThroughRoute(context, postMessages, "/v1/messages", {
      model: "anthropic/claude-sonnet-4-6",
      max_tokens: 0,
      ...extra,
    });
    assert.equal(status, 200);
    assert.equal(sent.length, 1);
    assert.equal(sent[0].max_tokens, 0);
    assert.deepEqual(reply.content, []);
    assert.equal(reply.usage.cache_creation_input_tokens, 2048);
    context.mock.restoreAll();
  }
});

test("max_tokens: 0 is still a 400 when it cannot be a warm-up", async (context) => {
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "other-target",
    apiKey: "fixture-api-key",
  });
  const claude = "anthropic/claude-sonnet-4-6";
  const cases = [
    [postMessages, "/v1/messages", { model: claude, max_tokens: 0, stream: true }],
    [postMessages, "/v1/messages", { model: claude, max_tokens: -1 }],
    [postMessages, "/v1/messages", { model: "openai/gpt-5.5", max_tokens: 0 }],
    [postChat, "/v1/chat/completions", { model: claude, max_tokens: 0 }],
  ] as const;
  for (const [handler, path, body] of cases) {
    const { status, sent } = await sendThroughRoute(context, handler, path, body);
    assert.equal(status, 400, `${path} ${JSON.stringify(body)}`);
    assert.equal(sent.length, 0, "nothing may reach the provider");
    context.mock.restoreAll();
  }
});

/** A cache-warm ping through handleChatCore for one target; returns the status and what was sent. */
async function warmPing(
  context: TestContext,
  modelInfo: { provider: string; model: string },
  credentials: Record<string, unknown>
) {
  const sent: Array<Record<string, unknown>> = [];
  context.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit = {}) => {
    sent.push(JSON.parse(String(init.body)));
    return Response.json({ id: "msg_fixture", type: "message", role: "assistant", content: [] });
  });
  const body = {
    model: modelInfo.model,
    max_tokens: 0,
    stream: false,
    messages: [{ role: "user", content: [{ type: "text", text: "hello" }] }],
  };
  const result = await handleChatCore({
    body: { ...body },
    credentials,
    modelInfo: { ...modelInfo, extendedContext: false },
    clientRawRequest: {
      endpoint: "/v1/messages",
      headers: new Headers({ "content-type": "application/json" }),
      body: structuredClone(body),
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
  });
  return { status: result.status, error: String(result.error), sent };
}

const ALWAYS_STREAMING_TARGETS = [
  ["an anthropic-compatible-cc- connection", "anthropic-compatible-cc-test", "claude-sonnet-4-6"],
  ["agentrouter", "agentrouter", "claude-opus-4-8"],
  ["a Claude model of ghe-copilot", "ghe-copilot", "claude-sonnet-4.6"],
] as const;

for (const [name, provider, model] of ALWAYS_STREAMING_TARGETS) {
  test(`max_tokens: 0 is a 400 for ${name}, which always streams upstream`, async (context) => {
    const { status, sent } = await warmPing(
      context,
      { provider, model },
      { apiKey: "fixture-api-key", providerSpecificData: { baseUrl: "https://relay.example.test" } }
    );
    assert.equal(status, 400);
    assert.equal(sent.length, 0, "nothing may reach the provider");
  });
}

test("the 400 for a cache-warm ping does not read as a context overflow", async (context) => {
  const { status, error } = await warmPing(
    context,
    { provider: "openai", model: "gpt-5.5" },
    { apiKey: "fixture-api-key" }
  );
  assert.equal(status, 400);
  assert.equal(isContextOverflowText(error), false, error);
});

test("a combo moves on to the Claude target after the 400 for a cache-warm ping", async (context) => {
  const refused = await warmPing(
    context,
    { provider: "openai", model: "gpt-5.5" },
    { apiKey: "fixture-api-key" }
  );
  assert.equal(refused.status, 400);
  const called: string[] = [];
  const result = await handleComboChat({
    body: { model: "warm", max_tokens: 0, messages: [{ role: "user", content: "hello" }] },
    combo: {
      name: "warm-combo",
      strategy: "priority",
      models: [{ model: "openai/gpt-5.5" }, { model: "anthropic/claude-sonnet-4-6" }],
    },
    handleSingleModel: async (_body: unknown, modelStr: string) => {
      called.push(modelStr);
      return modelStr.startsWith("openai/")
        ? Response.json({ error: { message: refused.error } }, { status: 400 })
        : Response.json({ choices: [{ message: { role: "assistant", content: "done" } }] });
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
    settings: {},
    allCombos: [],
  });
  assert.deepEqual(called, ["openai/gpt-5.5", "anthropic/claude-sonnet-4-6"]);
  assert.equal(result.status, 200);
});
