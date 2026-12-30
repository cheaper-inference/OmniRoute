import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("prompt-tag-routing");
const { apiKeysDb, BaseExecutor, buildRequest, combosDb, handleChat, resetStorage } = harness;
const { isFeatureFlagEnabled } = await import("../../src/shared/utils/featureFlags.ts");

const DEFAULT_MODEL = "gpt-4o-mini";
const AUDIT_MODEL = "gpt-4.1-mini";
const TAGGED = "[audit-pro] review the patch";

type Message = Record<string, unknown>;
type Sent = { status: number; model?: string; messages: Message[] };

/** Sends one request through the chat route and returns what reached the provider. */
async function send(
  body: Record<string, unknown>,
  options: { path?: string; authKey?: string; headers?: Record<string, string> } = {}
): Promise<Sent> {
  const dispatched: { model?: string; messages?: Message[] }[] = [];
  globalThis.fetch = async (_url, init: RequestInit = {}) => {
    dispatched.push(init.body ? JSON.parse(String(init.body)) : {});
    return harness.buildOpenAIResponse("prompt tag routed");
  };
  const { path = "/v1/chat/completions", authKey, headers } = options;
  const response = await handleChat(
    buildRequest({
      url: `http://localhost${path}`,
      body: { stream: false, ...body },
      authKey,
      headers,
    })
  );
  await response.text();
  assert.ok(dispatched.length <= 1, "more than one dispatch");
  return {
    status: response.status,
    model: dispatched[0]?.model,
    messages: dispatched[0]?.messages ?? [],
  };
}

const ask = (model: string, content: unknown = TAGGED) => ({
  model,
  messages: [{ role: "user", content }],
});

async function assertTagIgnored(sent: Sent, model = DEFAULT_MODEL) {
  assert.deepEqual([sent.status, sent.model, sent.messages.at(-1)?.content], [200, model, TAGGED]);
}

const createCombo = (name: string, model: string, extra: Record<string, unknown> = {}) =>
  combosDb.createCombo({ name, strategy: "priority", models: [`openai/${model}`], ...extra });

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  process.env.PROMPT_TAG_ROUTING_ENABLED = "true";
  await resetStorage();
  await harness.seedConnection("openai", { apiKey: "sk-test-0000" });
  await createCombo("coding-fast", DEFAULT_MODEL);
  await createCombo("audit-pro", AUDIT_MODEL);
});

test.afterEach(async () => {
  delete process.env.PROMPT_TAG_ROUTING_ENABLED;
  BaseExecutor.RETRY_CONFIG.delayMs = harness.originalRetryDelayMs;
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

for (const model of ["coding-fast", "combo/coding-fast", "auto", "auto/best-fast"]) {
  test(`a tag picks the combo when the request asks for ${model}`, async () => {
    const sent = await send(ask(model));
    assert.deepEqual([sent.status, sent.model], [200, AUDIT_MODEL]);
    assert.equal(sent.messages.at(-1)?.content, "review the patch");
  });
}

test("the tag still routes when the thread ends in a tool message", async () => {
  const call = { name: "read_logs", arguments: "{}" };
  const sent = await send({
    model: "coding-fast",
    messages: [
      { role: "user", content: "[audit-pro] inspect the logs" },
      {
        role: "assistant",
        content: null,
        tool_calls: [{ id: "call_logs", type: "function", function: call }],
      },
      { role: "tool", tool_call_id: "call_logs", content: "done" },
    ],
  });
  assert.deepEqual([sent.status, sent.model], [200, AUDIT_MODEL]);
  assert.equal(sent.messages.find(({ role }) => role === "user")?.content, "inspect the logs");
});

test("a tag after a client reminder routes on /v1/messages and /v1/responses", async () => {
  const parts = (type: string) => [
    { type, text: "<system-reminder>context</system-reminder>" },
    { type, text: TAGGED },
  ];
  const messages = await send(
    { ...ask("coding-fast", parts("text")), max_tokens: 64 },
    { path: "/v1/messages" }
  );
  const responses = await send(
    { model: "coding-fast", input: [{ role: "user", content: parts("input_text") }] },
    { path: "/v1/responses" }
  );
  for (const sent of [messages, responses]) {
    assert.deepEqual([sent.status, sent.model], [200, AUDIT_MODEL]);
    assert.doesNotMatch(JSON.stringify(sent.messages), /\[audit-pro\]/);
  }
});

test("a concrete model wins over the tag", async () => {
  await assertTagIgnored(await send(ask("openai/gpt-4o-mini")));
});

test("text in brackets that names no combo passes through", async () => {
  const sent = await send(ask("coding-fast", "[see the docs] how does this work?"));
  assert.deepEqual([sent.status, sent.model], [200, DEFAULT_MODEL]);
  assert.equal(sent.messages.at(-1)?.content, "[see the docs] how does this work?");
});

test("a tag cannot reach a combo the API key may not use", async () => {
  const key = await harness.seedApiKey({ allowedCombos: ["coding-fast"] });
  await assertTagIgnored(await send(ask("coding-fast"), { authKey: key.key }));
});

test("a tag cannot reach a combo whose name differs from the allowed one by case", async () => {
  await createCombo("Audit-Pro", "gpt-4.1");
  const key = await harness.seedApiKey({ allowedCombos: ["coding-fast", "audit-pro"] });
  const sent = await send(ask("coding-fast", "[Audit-Pro] review"), { authKey: key.key });
  assert.deepEqual([sent.status, sent.model], [200, DEFAULT_MODEL]);
});

test("a tag cannot replace the model the API key is pinned to", async () => {
  const key = await harness.seedApiKey();
  await apiKeysDb.updateApiKeyPermissions(key.id, { forcedModel: "coding-fast" });
  await assertTagIgnored(await send(ask("coding-fast"), { authKey: key.key }));
});

test("a tag cannot replace the combo named by X-Route-Model", async () => {
  const headers = { "X-Route-Model": "coding-fast" };
  await assertTagIgnored(await send(ask("coding-fast"), { headers }));
});

test("a tag cannot replace the model chosen by a reasoning rule", async () => {
  await harness.reasoningRulesDb.createReasoningRoutingRule({
    name: "Prompt tag fixture",
    description: "",
    scope: "global",
    apiKeyId: null,
    comboId: null,
    connectionId: null,
    modelPattern: null,
    sourceEffort: "any",
    requestTags: [],
    tagMatchMode: "any",
    effortMode: "inherit",
    targetEffort: null,
    targetKind: "model",
    targetModel: "openai/gpt-4o",
    targetComboId: null,
    budgetAction: "preserve",
    budgetTokens: null,
    priority: 0,
    enabled: true,
  });
  await assertTagIgnored(await send(ask("coding-fast")), "gpt-4o");
});

test("a tag that names an inactive or empty combo is plain text", async () => {
  await createCombo("paused", AUDIT_MODEL, { isActive: false });
  await createCombo("no-chat", AUDIT_MODEL, { models: [] });
  for (const name of ["paused", "no-chat"]) {
    const sent = await send(ask("coding-fast", `[${name}] review`));
    assert.deepEqual([sent.status, sent.model], [200, DEFAULT_MODEL], name);
    assert.equal(sent.messages.at(-1)?.content, `[${name}] review`);
  }
});

test("the flag is off by default and then the tag stays in the prompt", async () => {
  delete process.env.PROMPT_TAG_ROUTING_ENABLED;
  assert.equal(isFeatureFlagEnabled("PROMPT_TAG_ROUTING_ENABLED"), false);
  await assertTagIgnored(await send(ask("coding-fast")));
});
