// @ts-nocheck
/**
 * GPT-6.2 never caches a Responses request's top-level `instructions`; the same text as a leading
 * developer message in `input` caches from the second step. When a Chat or Messages client reaches
 * an OpenAI-family Responses route, the system prompt must therefore travel in `input`.
 * GitHub Copilot routes are handled by the translator and the post-translation pass in this change;
 * the OpenAI API route is handled by the default executor's own hoist
 * (hoistOpenAIResponsesInstructionsToInput), so the openai cases pin that result: one provider, one
 * implementation, exactly one leading developer item.
 *
 * Two-call tests: call N and call N+1 (N plus one tool turn) go through handleChatCore and the
 * bytes the upstream cache keys on must stay identical.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-system-developer-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_PLUGINS_DIR = process.env.OMNIROUTE_PLUGINS_DIR;
process.env.DATA_DIR = path.join(TEST_ROOT, "data");
process.env.OMNIROUTE_PLUGINS_DIR = path.join(TEST_ROOT, "plugins");
fs.mkdirSync(process.env.DATA_DIR, { recursive: true });
fs.mkdirSync(process.env.OMNIROUTE_PLUGINS_DIR, { recursive: true });

const core = await import("../../src/lib/db/core.ts");
const { openaiToOpenAIResponsesRequest } =
  await import("../../open-sse/translator/request/openai-responses.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { setSystemPromptConfig } = await import("../../open-sse/services/systemPrompt.ts");

test.after(() => {
  core.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_PLUGINS_DIR === undefined) delete process.env.OMNIROUTE_PLUGINS_DIR;
  else process.env.OMNIROUTE_PLUGINS_DIR = ORIGINAL_PLUGINS_DIR;
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const SYSTEM = "You are a terse build assistant.\n\nAnswer in one line.";
const noop = { debug() {}, info() {}, warn() {}, error() {} };
const RESPONSES_REPLY = {
  id: "resp_1",
  object: "response",
  status: "completed",
  model: "m",
  output: [
    {
      id: "msg_1",
      type: "message",
      role: "assistant",
      content: [{ type: "output_text", text: "ok", annotations: [] }],
    },
  ],
  usage: { input_tokens: 4, output_tokens: 2, total_tokens: 6 },
};

function decodeBody(init) {
  const raw = init.body;
  return JSON.parse(typeof raw === "string" ? raw : Buffer.from(raw).toString("utf8"));
}

// Sends one client request through handleChatCore and returns what the upstream received.
async function send({ provider, model, credentials, endpoint, body }) {
  const originalFetch = globalThis.fetch;
  const seen = [];
  globalThis.fetch = async (url, init = {}) => {
    seen.push({ url: String(url), body: decodeBody(init) });
    return new Response(JSON.stringify(RESPONSES_REPLY), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };
  try {
    await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider, model, extendedContext: false },
      credentials,
      log: noop,
      clientRawRequest: {
        endpoint,
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json" }),
      },
      userAgent: "unit-test",
      isCombo: false,
      reasoningTransportFallback: "drop",
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.ok(seen.length >= 1, "no upstream request was made");
  return seen[0];
}

const schema = { type: "object", properties: { command: { type: "string" } } };
const chatTools = [
  { type: "function", function: { name: "shell", description: "run", parameters: schema } },
];
const chatConversation = (model) => ({
  model,
  stream: false,
  messages: [
    { role: "system", content: SYSTEM },
    { role: "user", content: "list files" },
    {
      role: "assistant",
      content: null,
      tool_calls: [
        {
          id: "call_1",
          type: "function",
          function: { name: "shell", arguments: '{"command":"ls"}' },
        },
      ],
    },
    { role: "tool", tool_call_id: "call_1", content: "a.ts" },
  ],
  tools: chatTools,
});
const withNextTurn = (body) => {
  const next = structuredClone(body);
  next.messages.push(
    {
      role: "assistant",
      content: null,
      tool_calls: [
        {
          id: "call_2",
          type: "function",
          function: { name: "shell", arguments: '{"command":"pwd"}' },
        },
      ],
    },
    { role: "tool", tool_call_id: "call_2", content: "/" }
  );
  return next;
};

const leadingDeveloper = (upstream) => {
  const first = upstream.body.input[0];
  assert.equal(first.role, "developer", "input[0] must be the developer message");
  assert.equal(
    upstream.body.input.filter((item) => item.role === "developer").length,
    1,
    "exactly one developer item"
  );
  return first;
};

async function assertTwoCallsKeepSystemInInput(route) {
  const first = chatConversation(route.model);
  const a = await send({ ...route, body: first });
  const b = await send({ ...route, body: withNextTurn(first) });
  assert.match(a.url, /\/responses$/, "the route must reach the Responses endpoint");

  for (const upstream of [a, b]) {
    assert.equal("instructions" in upstream.body, false, "no top-level instructions");
    assert.equal(leadingDeveloper(upstream).content[0].text, SYSTEM);
  }
  // Call N+1 repeats call N's input byte for byte, then appends the new turn.
  const inputA = JSON.stringify(a.body.input);
  const inputB = b.body.input;
  assert.equal(JSON.stringify(inputB.slice(0, a.body.input.length)), inputA);
  assert.ok(inputB.length > a.body.input.length, "call N+1 appends the new turn");
  const { input: _a, ...restA } = a.body;
  const { input: _b, ...restB } = b.body;
  assert.equal(JSON.stringify(restB), JSON.stringify(restA), "top-level fields stay identical");
}

test("two calls: OpenAI API gpt-6.2-sol keeps the system prompt as the leading developer message", async () => {
  await assertTwoCallsKeepSystemInInput({
    provider: "openai",
    model: "gpt-6.2-sol",
    endpoint: "/v1/chat/completions",
    credentials: { apiKey: "sk-test", providerSpecificData: {} },
  });
});

test("two calls: GitHub Copilot gpt-6-astra keeps the system prompt as the leading developer message", async () => {
  await assertTwoCallsKeepSystemInInput({
    provider: "github",
    model: "gpt-6-astra",
    endpoint: "/v1/chat/completions",
    credentials: {
      accessToken: "gh-token",
      providerSpecificData: {
        copilotToken: "copilot-token",
        copilotTokenExpiresAt: Date.now() + 3600000,
      },
    },
  });
});

test("two calls: a Messages client on the OpenAI API gets the same leading developer message", async () => {
  const route = {
    provider: "openai",
    model: "gpt-6.2-sol",
    endpoint: "/v1/messages",
    credentials: { apiKey: "sk-test", providerSpecificData: {} },
  };
  const first = {
    model: "gpt-6.2-sol",
    max_tokens: 64,
    system: SYSTEM,
    tools: [{ name: "shell", description: "run", input_schema: schema }],
    messages: [
      { role: "user", content: "list files" },
      {
        role: "assistant",
        content: [{ type: "tool_use", id: "toolu_1", name: "shell", input: { command: "ls" } }],
      },
      { role: "user", content: [{ type: "tool_result", tool_use_id: "toolu_1", content: "a.ts" }] },
    ],
  };
  const second = structuredClone(first);
  second.messages.push(
    {
      role: "assistant",
      content: [{ type: "tool_use", id: "toolu_2", name: "shell", input: { command: "pwd" } }],
    },
    { role: "user", content: [{ type: "tool_result", tool_use_id: "toolu_2", content: "/" }] }
  );
  const a = await send({ ...route, body: first });
  const b = await send({ ...route, body: second });
  for (const upstream of [a, b]) {
    assert.equal("instructions" in upstream.body, false);
    assert.equal(leadingDeveloper(upstream).content[0].text, SYSTEM);
  }
  assert.equal(
    JSON.stringify(b.body.input.slice(0, a.body.input.length)),
    JSON.stringify(a.body.input)
  );
});

test("with a global system prompt enabled the developer message carries prefix, system, suffix in order", async () => {
  setSystemPromptConfig({
    enabled: true,
    prefixPrompt: "PREFIX-RULES",
    suffixPrompt: "SUFFIX-RULES",
  });
  try {
    const upstream = await send({
      provider: "openai",
      model: "gpt-6.2-sol",
      endpoint: "/v1/chat/completions",
      credentials: { apiKey: "sk-test", providerSpecificData: {} },
      body: chatConversation("gpt-6.2-sol"),
    });
    assert.equal("instructions" in upstream.body, false);
    assert.equal(upstream.body.input[0].role, "developer");
    assert.equal(
      upstream.body.input[0].content[0].text,
      `PREFIX-RULES\n\n${SYSTEM}\n\nSUFFIX-RULES`
    );
    assert.equal(upstream.body.input[1].role, "user");
  } finally {
    setSystemPromptConfig({ enabled: false, prefixPrompt: "", suffixPrompt: "" });
  }
});

test("a native /v1/responses client on the OpenAI API gets its instructions as the leading developer message", async () => {
  const upstream = await send({
    provider: "openai",
    model: "gpt-6.2-sol",
    endpoint: "/v1/responses",
    credentials: { apiKey: "sk-test", providerSpecificData: {} },
    body: {
      model: "gpt-6.2-sol",
      stream: false,
      instructions: SYSTEM,
      input: [{ type: "message", role: "user", content: [{ type: "input_text", text: "hi" }] }],
    },
  });
  assert.equal("instructions" in upstream.body, false);
  assert.equal(leadingDeveloper(upstream).content[0].text, SYSTEM);
  assert.equal(upstream.body.input[1].role, "user");
});

const translate = (provider, model, messages, extra = {}) =>
  openaiToOpenAIResponsesRequest(model, { messages, ...extra }, true, { _provider: provider });

test("the OpenAI API translation keeps `instructions`: the default executor hoists them (one implementation per provider)", () => {
  const out = translate("openai", "gpt-6.2-sol", [
    { role: "system", content: SYSTEM },
    { role: "user", content: "hi" },
  ]);
  assert.equal(out.instructions, SYSTEM);
  assert.equal(out.input[0].role, "user");
});

test("GitHub Copilot Enterprise (ghe-copilot) gpt models get the developer message too", () => {
  const out = translate("ghe-copilot", "gpt-6.1-sol", [
    { role: "system", content: SYSTEM },
    { role: "user", content: "hi" },
  ]);
  assert.equal("instructions" in out, false);
  assert.equal(out.input[0].role, "developer");
  assert.equal(out.input[0].content[0].text, SYSTEM);
  assert.equal(out.input[1].role, "user");
});

test("text-part system content is joined exactly as before and later system turns stay in order", () => {
  const out = translate("github", "gpt-6.2-astra", [
    {
      role: "system",
      content: [
        { type: "text", text: "Part one." },
        { type: "text", text: "Part two." },
      ],
    },
    { role: "user", content: "hi" },
    { role: "system", content: "Mid-conversation reminder." },
  ]);
  assert.equal(out.input[0].content[0].text, "Part one.\n\nPart two.");
  assert.deepEqual(
    out.input.map((item) => item.role),
    ["developer", "user", "developer"]
  );
  assert.equal(out.input[2].content[0].text, "Mid-conversation reminder.");
});

test("a developer-role first message is moved the same way", () => {
  const out = translate("github", "gpt-6-astra", [
    { role: "developer", content: SYSTEM },
    { role: "user", content: "hi" },
  ]);
  assert.equal("instructions" in out, false);
  assert.equal(out.input[0].content[0].text, SYSTEM);
});

test("system-only conversations still ship a user item after the developer message", () => {
  const out = translate("github", "gpt-6-astra", [{ role: "system", content: SYSTEM }]);
  assert.equal(out.input[0].role, "developer");
  assert.equal(out.input[1].role, "user");
});

test("json_object mode counts the developer message that now carries the system prompt", () => {
  const out = translate(
    "github",
    "gpt-6-astra",
    [
      { role: "system", content: "Reply with a single valid JSON object." },
      { role: "user", content: "Review the draft." },
    ],
    { response_format: { type: "json_object" } }
  );
  assert.equal(out.input.length, 2, "no extra json hint when the developer message says json");
  assert.equal(out.input[0].content[0].text, "Reply with a single valid JSON object.");
});

test("openai with json_object: the executor hoist puts the system text first, the constant JSON hint follows it", async () => {
  // On the OpenAI API route `instructions` stay in the body until the default executor hoists them, so
  // the translator's JSON hint (which only looks at `input`) is added as on the release branch.
  const upstream = await send({
    provider: "openai",
    model: "gpt-6.2-sol",
    endpoint: "/v1/chat/completions",
    credentials: { apiKey: "sk-test", providerSpecificData: {} },
    body: {
      model: "gpt-6.2-sol",
      stream: false,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: "hi" },
      ],
    },
  });
  assert.equal("instructions" in upstream.body, false);
  assert.deepEqual(
    upstream.body.input.map((item) => item.role),
    ["developer", "developer", "user"]
  );
  assert.equal(upstream.body.input[0].content[0].text, SYSTEM);
  assert.match(upstream.body.input[1].content[0].text, /json/i);
  const carriers = upstream.body.input.filter((item) => item.content?.[0]?.text === SYSTEM);
  assert.equal(carriers.length, 1, "the system text is carried exactly once");
});

test("no system message keeps the empty instructions string", () => {
  const out = translate("github", "gpt-6-astra", [{ role: "user", content: "hi" }]);
  assert.equal(out.instructions, "");
  assert.equal(out.input[0].role, "user");
});

test("an empty system message adds no empty developer item", () => {
  const out = translate("github", "gpt-6-astra", [
    { role: "system", content: "" },
    { role: "user", content: "hi" },
  ]);
  assert.equal(out.instructions, "");
  assert.equal(out.input.length, 1);
});

test("other providers and non-GPT models keep `instructions`", () => {
  for (const [provider, model] of [
    ["xai", "grok-4"],
    ["mistral", "mistral-large-latest"],
    ["deepseek", "deepseek-chat"],
    ["openai", "o3"],
    ["openai", "gpt-6.2-sol"], // the default executor hoists for openai
    ["github", "o4-mini"],
    [undefined, "gpt-6.2-sol"],
  ]) {
    const out = translate(provider, model, [
      { role: "system", content: SYSTEM },
      { role: "user", content: "hi" },
    ]);
    assert.equal(out.instructions, SYSTEM, `${provider}/${model}`);
    assert.equal(out.input[0].role, "user", `${provider}/${model}`);
  }
});
