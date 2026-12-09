// @ts-nocheck
/**
 * GPT-6.2 never caches a Responses request's top-level `instructions`; the same text as the
 * leading developer message of `input` caches. A native /v1/responses client that still sends
 * `instructions` to the OpenAI API or GitHub Copilot gets the same shape, and an enabled global
 * system prompt wraps that developer message. Two-call tests: call N and call N+1 (N plus one
 * turn) go through handleChatCore and the bytes the upstream cache keys on must stay identical.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-native-instructions-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_PLUGINS_DIR = process.env.OMNIROUTE_PLUGINS_DIR;
process.env.DATA_DIR = path.join(TEST_ROOT, "data");
process.env.OMNIROUTE_PLUGINS_DIR = path.join(TEST_ROOT, "plugins");
fs.mkdirSync(process.env.DATA_DIR, { recursive: true });
fs.mkdirSync(process.env.OMNIROUTE_PLUGINS_DIR, { recursive: true });

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { setSystemPromptConfig } = await import("../../open-sse/services/systemPrompt.ts");
const { moveResponsesInstructionsToDeveloper, sendsInstructionsAsDeveloper } =
  await import("../../open-sse/utils/responsesInstructionsAsDeveloper.ts");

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
const REPLY = {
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
const ROUTES = {
  openai: {
    provider: "openai",
    model: "gpt-6.2-sol",
    credentials: { apiKey: "sk-test", providerSpecificData: {} },
  },
  github: {
    provider: "github",
    model: "gpt-6-astra",
    credentials: {
      accessToken: "gh-token",
      providerSpecificData: {
        copilotToken: "copilot-token",
        copilotTokenExpiresAt: Date.now() + 3600000,
      },
    },
  },
  "ghe-copilot": {
    provider: "ghe-copilot",
    model: "gpt-6.1-sol",
    credentials: {
      accessToken: "gh-token",
      providerSpecificData: {
        copilotToken: "copilot-token",
        copilotTokenExpiresAt: Date.now() + 3600000,
        copilotApiUrl: "https://ghe.example.test",
        gheUrl: "https://ghe.example.test",
      },
    },
  },
};

async function send({ provider, model, credentials }, endpoint, body) {
  const originalFetch = globalThis.fetch;
  const seen = [];
  globalThis.fetch = async (url, init = {}) => {
    const raw = init.body;
    seen.push({
      url: String(url),
      body: JSON.parse(typeof raw === "string" ? raw : Buffer.from(raw).toString("utf8")),
    });
    return new Response(JSON.stringify(REPLY), {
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

const user = (text) => ({ type: "message", role: "user", content: [{ type: "input_text", text }] });
const turn1 = (route, extra = {}) => ({
  model: route.model,
  stream: false,
  instructions: SYSTEM,
  input: [user("list files")],
  ...extra,
});
const turn2 = (route, extra = {}) => {
  const next = turn1(route, extra);
  next.input.push(
    { type: "message", role: "assistant", content: [{ type: "output_text", text: "a.ts" }] },
    user("and the size?")
  );
  return next;
};

async function assertTwoCalls(route, { text = SYSTEM, endpoint = "/v1/responses" } = {}) {
  const a = await send(route, endpoint, turn1(route));
  const b = await send(route, endpoint, turn2(route));
  assert.match(a.url, /\/responses$/, "the route must reach the Responses endpoint");
  for (const upstream of [a, b]) {
    assert.equal("instructions" in upstream.body, false, "no top-level instructions");
    assert.equal(upstream.body.input[0].role, "developer", "input[0] is the developer message");
    assert.equal(upstream.body.input[0].content[0].text, text);
  }
  assert.equal(
    JSON.stringify(b.body.input.slice(0, a.body.input.length)),
    JSON.stringify(a.body.input)
  );
  assert.ok(b.body.input.length > a.body.input.length, "call N+1 appends the new turn");
  const { input: _a, ...restA } = a.body;
  const { input: _b, ...restB } = b.body;
  assert.equal(JSON.stringify(restB), JSON.stringify(restA), "top-level fields stay identical");
  return a;
}

for (const name of ["openai", "github", "ghe-copilot"]) {
  test(`two calls: a native /v1/responses client on ${name} gets its instructions as the leading developer message`, async () => {
    await assertTwoCalls(ROUTES[name]);
  });
}

test("the model test covers the gpt-*-latest aliases and a provider-prefixed id, and nothing else", () => {
  for (const model of [
    "gpt-6.2-sol",
    "gpt-6-astra",
    "gpt-latest",
    "gpt-sol-latest",
    "gpt-astra-latest",
    "gpt-terra-latest",
    "ghe-copilot/gpt-6.1-sol",
  ]) {
    assert.equal(sendsInstructionsAsDeveloper("openai", model), true, model);
  }
  for (const [provider, model] of [
    ["openai", "o3"],
    ["openai", "claude-sonnet-5"],
    ["codex", "gpt-6.2-sol"],
    ["xai", "gpt-6.2-sol"],
    ["openai", ""],
    ["openai", undefined],
  ]) {
    assert.equal(sendsInstructionsAsDeveloper(provider, model), false, `${provider}/${model}`);
  }
});

test("a leading additional_tools item stays first, the developer message follows it", () => {
  const tools = { type: "additional_tools", role: "developer", tools: [] };
  const out = move("openai", "gpt-6.2-sol", { instructions: SYSTEM, input: [tools, user("hi")] });
  assert.deepEqual(
    out.input.map((i) => (i.type === "message" ? i.role : i.type)),
    ["additional_tools", "developer", "user"]
  );
});

test("two calls with a global system prompt: prefix and suffix wrap the leading developer message", async () => {
  setSystemPromptConfig({
    enabled: true,
    prefixPrompt: "PREFIX-RULES",
    suffixPrompt: "SUFFIX-RULES",
  });
  try {
    const wrapped = `PREFIX-RULES\n\n${SYSTEM}\n\nSUFFIX-RULES`;
    await assertTwoCalls(ROUTES.openai, { text: wrapped });
    await assertTwoCalls(ROUTES.github, { text: wrapped });
  } finally {
    setSystemPromptConfig({ enabled: false, prefixPrompt: "", suffixPrompt: "" });
  }
});

test("two calls with a global system prompt: a Chat client reaches the same wrapped developer message", async () => {
  setSystemPromptConfig({
    enabled: true,
    prefixPrompt: "PREFIX-RULES",
    suffixPrompt: "SUFFIX-RULES",
  });
  try {
    const chat = (extra = []) => ({
      model: "gpt-6.2-sol",
      stream: false,
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: "list files" },
        ...extra,
      ],
    });
    const a = await send(ROUTES.openai, "/v1/chat/completions", chat());
    const b = await send(
      ROUTES.openai,
      "/v1/chat/completions",
      chat([
        { role: "assistant", content: "a.ts" },
        { role: "user", content: "and the size?" },
      ])
    );
    for (const upstream of [a, b]) {
      assert.equal("instructions" in upstream.body, false);
      assert.equal(upstream.body.input[0].role, "developer");
      assert.equal(
        upstream.body.input[0].content[0].text,
        `PREFIX-RULES\n\n${SYSTEM}\n\nSUFFIX-RULES`
      );
    }
    assert.equal(
      JSON.stringify(b.body.input.slice(0, a.body.input.length)),
      JSON.stringify(a.body.input)
    );
  } finally {
    setSystemPromptConfig({ enabled: false, prefixPrompt: "", suffixPrompt: "" });
  }
});

test("a global prompt with no client instructions still reaches GPT-6.2 as a developer message", async () => {
  setSystemPromptConfig({ enabled: true, prefixPrompt: "PREFIX-RULES", suffixPrompt: "" });
  try {
    const body = { model: "gpt-6.2-sol", stream: false, input: [user("hi")] };
    const upstream = await send(ROUTES.openai, "/v1/responses", body);
    assert.equal("instructions" in upstream.body, false);
    assert.equal(upstream.body.input[0].content[0].text, "PREFIX-RULES");
    assert.equal(upstream.body.input[1].role, "user");
  } finally {
    setSystemPromptConfig({ enabled: false, prefixPrompt: "", suffixPrompt: "" });
  }
});

// The OpenAI API route is left out: the default executor already hoists `instructions` of every
// stateless Responses body there (hoistOpenAIResponsesInstructionsToInput), compact included.
for (const name of ["github", "ghe-copilot"]) {
  test(`/responses/compact keeps its instructions on ${name}`, async () => {
    const body = turn1(ROUTES[name]);
    const upstream = await send(ROUTES[name], "/v1/responses/compact", body);
    assert.equal(upstream.body.instructions, SYSTEM);
    assert.equal(upstream.body.input[0].role, "user");
  });
}

test("a chain the upstream keeps (openaiStoreEnabled) keeps instructions: the stored history must not gain a developer item per turn", async () => {
  const stateful = {
    ...ROUTES.openai,
    credentials: { apiKey: "sk-test", providerSpecificData: { openaiStoreEnabled: true } },
  };
  const upstream = await send(stateful, "/v1/responses", {
    ...turn1(stateful),
    previous_response_id: "resp_prev",
  });
  assert.equal(upstream.body.previous_response_id, "resp_prev");
  assert.equal(upstream.body.instructions, SYSTEM);
  assert.equal(upstream.body.input[0].role, "user");
});

test("a chain the state policy strips (stateless connection) is a plain request again, so the move applies", async () => {
  const upstream = await send(ROUTES.openai, "/v1/responses", {
    ...turn1(ROUTES.openai),
    previous_response_id: "resp_prev",
  });
  assert.equal("previous_response_id" in upstream.body, false);
  assert.equal("instructions" in upstream.body, false);
  assert.equal(upstream.body.input[0].role, "developer");
});

const move = (provider, model, body, endpoint = "/v1/responses") =>
  moveResponsesInstructionsToDeveloper(body, {
    provider,
    model,
    targetFormat: "openai-responses",
    endpoint,
  });

test("a string input becomes a user item after the developer message", () => {
  const out = move("openai", "gpt-6.2-sol", { instructions: SYSTEM, input: "hi" });
  assert.deepEqual(
    out.input.map((i) => i.role),
    ["developer", "user"]
  );
  assert.equal(out.input[1].content[0].text, "hi");
  assert.equal("instructions" in out, false);
});

test("other providers, non-GPT models, other formats, empty instructions and codex are left alone", () => {
  const body = { instructions: SYSTEM, input: [user("hi")] };
  for (const [provider, model, extra] of [
    ["xai", "grok-4"],
    ["mistral", "mistral-large-latest"],
    ["codex", "gpt-6.2-sol"],
    ["openai", "o3"],
    ["github", "o4-mini"],
    ["openai", "gpt-6.2-sol", { targetFormat: "openai" }],
  ]) {
    const out = moveResponsesInstructionsToDeveloper(body, {
      provider,
      model,
      targetFormat: "openai-responses",
      endpoint: "/v1/responses",
      ...extra,
    });
    assert.equal(out, body, `${provider}/${model}`);
  }
  for (const odd of [
    { instructions: "  ", input: [user("hi")] },
    { instructions: SYSTEM },
    { instructions: SYSTEM, input: [] },
    { instructions: SYSTEM, input: [user("hi")], previous_response_id: "resp_prev" },
  ]) {
    assert.equal(move("openai", "gpt-6.2-sol", odd), odd, JSON.stringify(odd));
  }
});

test("the function does not modify the body it receives", () => {
  const body = { instructions: SYSTEM, input: [user("hi")] };
  const before = JSON.stringify(body);
  const out = move("github", "gpt-6-astra", body);
  assert.equal(JSON.stringify(body), before);
  assert.notEqual(out, body);
});
