/**
 * A key limited to some connections picks the provider of a bare model id among the
 * providers of those connections.
 *
 * Provider inference used to choose without knowing the key, and the key's connection
 * list was applied afterwards, when a credential was selected. A key whose connections
 * belong to another provider of the same model got a 403 although a provider it may use
 * serves the model. The rule these tests pin: with several providers connected, the key
 * gets the same answer as if only its own connections existed. An explicit
 * `provider/model` and a model alias still decide the provider on their own.
 */

import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("key-scope-bare-model-provider");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const { resolveModelOrError } = await import("../../src/sse/handlers/chatHelpers.ts");
const responsesRoute = await import("../../src/app/api/v1/responses/route.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const poolsDb = await import("../../src/lib/db/quotaPools.ts");
const groupsDb = await import("../../src/lib/db/quotaGroups.ts");
const { BaseExecutor, apiKeysDb, buildRequest, handleChat, resetStorage, seedConnection } = harness;
const { combosDb, settingsDb } = harness;

// Both fireworks and cerebras serve this id; deepseek does not.
const MODEL = "gpt-oss-120b";
// Codex and OpenAI both list this id, and inference prefers Codex while it is connected.
const CODEX_PREFERRED_MODEL = "gpt-5.5";
type Upstream = "fireworks" | "cerebras" | "openai" | "codex" | "deepseek" | "nanogpt";
const calls: Upstream[] = [];
const tried = () => [...new Set(calls)];

function upstreamOf(url: unknown): Upstream | null {
  const target = String(url);
  if (target.includes("fireworks")) return "fireworks";
  if (target.includes("cerebras")) return "cerebras";
  if (target.includes("chatgpt.com")) return "codex";
  if (target.includes("api.openai.com")) return "openai";
  if (target.includes("deepseek")) return "deepseek";
  if (target.includes("nano-gpt")) return "nanogpt";
  return null;
}

const served = (upstream: Upstream) =>
  Response.json({
    id: `chatcmpl-${upstream}`,
    object: "chat.completion",
    choices: [
      { index: 0, message: { role: "assistant", content: upstream }, finish_reason: "stop" },
    ],
    usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
  });
const rateLimited = () =>
  Response.json(
    { error: { message: "Rate limit exceeded", type: "rate_limit_error" } },
    { status: 429 }
  );

function stubUpstreams(failing: Partial<Record<Upstream, () => Response>> = {}) {
  calls.length = 0;
  globalThis.fetch = (async (url: unknown) => {
    const upstream = upstreamOf(url);
    if (!upstream) return Response.json({ data: [] });
    calls.push(upstream);
    return failing[upstream]?.() ?? served(upstream);
  }) as typeof fetch;
}

function chatRequest(model: string, apiKey?: string) {
  return buildRequest({
    authKey: apiKey,
    body: {
      model,
      messages: [{ role: "user", content: `Reply with OK only. ${crypto.randomUUID()}` }],
      max_tokens: 16,
      stream: false,
    } as Record<string, unknown>,
  });
}

async function answerOf(response: Response) {
  const text = await response.text();
  const body = JSON.parse(text) as {
    choices?: { message?: { content?: string } }[];
    error?: { message?: string; code?: string };
  };
  return {
    status: response.status,
    content: body.choices?.[0]?.message?.content,
    code: body.error?.code,
    message: body.error?.message ?? "",
    text,
  };
}

async function connect(provider: Upstream): Promise<string> {
  const connection = (await seedConnection(provider)) as { id: unknown };
  return String(connection.id);
}

let keyCount = 0;
async function keyWith(permissions: Record<string, unknown>) {
  const key = await apiKeysDb.createApiKey(`key scope ${++keyCount}`, "machine-key-scope");
  await apiKeysDb.updateApiKeyPermissions(key.id, permissions);
  return key;
}

/** Connects both providers of MODEL and reports which one inference picks first today. */
async function twoProviders() {
  const ids = { fireworks: await connect("fireworks"), cerebras: await connect("cerebras") };
  stubUpstreams();
  const response = await handleChat(chatRequest(MODEL));
  assert.equal(response.status, 200, await response.clone().text());
  const first = calls[0] as "fireworks" | "cerebras";
  const other = first === "fireworks" ? "cerebras" : "fireworks";
  return { first, other, firstId: ids[first], otherId: ids[other] } as const;
}

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await resetStorage();
  clearAllModelLockouts();
  await settingsDb.updateSettings({ requestRetry: 0 });
});

test.afterEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = harness.originalRetryDelayMs;
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

test("a key limited to the second provider's connection is served by that provider", async () => {
  const { other, otherId } = await twoProviders();
  const key = await keyWith({ allowedConnections: [otherId] });

  stubUpstreams();
  const answer = await answerOf(await handleChat(chatRequest(MODEL, key.key)));

  assert.equal(answer.status, 200, answer.text);
  assert.equal(answer.content, other);
  assert.deepEqual(tried(), [other]);
});

test("a failure of the key's only provider does not move to a provider outside its connections", async () => {
  const { first, other, otherId } = await twoProviders();
  const key = await keyWith({ allowedConnections: [otherId] });

  stubUpstreams({ [other]: rateLimited });
  const answer = await answerOf(await handleChat(chatRequest(MODEL, key.key)));

  assert.equal(answer.status, 429, answer.text);
  assert.ok(!tried().includes(first), `${first} was called: ${calls}`);
});

test("a key that may use both providers keeps today's order and fails over inside its connections", async () => {
  const { first, other, firstId, otherId } = await twoProviders();
  const key = await keyWith({ allowedConnections: [otherId, firstId] });

  stubUpstreams({ [first]: rateLimited });
  const answer = await answerOf(await handleChat(chatRequest(MODEL, key.key)));

  assert.equal(answer.status, 200, answer.text);
  assert.equal(answer.content, other);
  assert.deepEqual(tried(), [first, other]);
});

test("a combo step that is a bare id is chosen inside the key's connections too", async () => {
  const { other, otherId } = await twoProviders();
  const deepseekId = await connect("deepseek");
  // The second step is served only when the first one is skipped as unavailable.
  await combosDb.createCombo({
    name: "key-scope-combo",
    strategy: "priority",
    models: [MODEL, "deepseek/deepseek-v4-flash"],
  });
  const key = await keyWith({ allowedConnections: [otherId, deepseekId] });

  stubUpstreams();
  const answer = await answerOf(await handleChat(chatRequest("key-scope-combo", key.key)));

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(tried(), [other]);
});

test("the key's model rules apply to the provider that is chosen", async () => {
  const { other, otherId } = await twoProviders();
  const key = await keyWith({
    allowedConnections: [otherId],
    blockedModels: [`${other}/${MODEL}`],
  });

  stubUpstreams();
  const answer = await answerOf(await handleChat(chatRequest(MODEL, key.key)));

  assert.equal(answer.status, 403, answer.text);
  // The model rule refuses it, not the connection list.
  assert.notEqual(answer.code, "blocked_by_key_policy");
  assert.deepEqual(tried(), []);
});

test("Codex and OpenAI connected: a key limited to the OpenAI connection is served by OpenAI", async () => {
  const openaiId = await connect("openai");
  await connect("codex");
  const key = await keyWith({ allowedConnections: [openaiId] });

  stubUpstreams();
  const answer = await answerOf(await handleChat(chatRequest(CODEX_PREFERRED_MODEL, key.key)));

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(tried(), ["openai"]);
});

/** A Responses request for the id Codex and OpenAI share, as the Codex CLI sends it when asked. */
function responsesRequest(apiKey: string, { codexClient = false } = {}) {
  return buildRequest({
    url: "http://localhost/v1/responses",
    authKey: apiKey,
    headers: codexClient ? { "user-agent": "codex_cli_rs/0.50.0 (Mac OS 15.0; arm64)" } : {},
    body: {
      model: CODEX_PREFERRED_MODEL,
      input: `Reply with OK only. ${crypto.randomUUID()}`,
      stream: false,
    } as Record<string, unknown>,
  });
}

test("a Codex client request stays on the OpenAI connection of a key limited to it", async () => {
  const openaiId = await connect("openai");
  await connect("codex");
  const key = await keyWith({ allowedConnections: [openaiId] });

  stubUpstreams();
  const response = await handleChat(responsesRequest(key.key, { codexClient: true }));

  assert.equal(response.status, 200, await response.clone().text());
  assert.deepEqual(tried(), ["openai"]);
});

test("the Responses route leaves a bare id to the connections of a key without Codex", async () => {
  const openaiId = await connect("openai");
  const codexId = await connect("codex");
  const key = await keyWith({ allowedConnections: [openaiId] });

  stubUpstreams();
  const response = await responsesRoute.POST(responsesRequest(key.key));

  assert.equal(response.status, 200, await response.clone().text());
  assert.deepEqual(tried(), ["openai"]);

  // A key that has a Codex connection keeps the route's preference for Codex.
  const codexKey = await keyWith({ allowedConnections: [codexId] });
  const preferred = await responsesRoute.withCodexPreferredModel(responsesRequest(codexKey.key));
  assert.equal(preferred.body.model, `codex/${CODEX_PREFERRED_MODEL}`);
});

test("a model Codex does not serve is sent on inside the key's connections", async () => {
  // `codex/<a DeepSeek model>` is resolved again as a bare id, because Codex does not serve it.
  const model = "codex/deepseek-v4-pro";
  const ids = { fireworks: await connect("fireworks"), deepseek: await connect("deepseek") };
  stubUpstreams();
  const open = await answerOf(await handleChat(chatRequest(model)));
  assert.equal(open.status, 200, open.text);
  const first = calls[0] as "fireworks" | "deepseek";
  const other = first === "fireworks" ? "deepseek" : "fireworks";
  const key = await keyWith({ allowedConnections: [ids[other]] });

  stubUpstreams();
  const answer = await answerOf(await handleChat(chatRequest(model, key.key)));

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(tried(), [other]);
});

test("a key limited by a quota pool chooses among the pool's connections", async () => {
  const { first, other, otherId } = await twoProviders();
  const group = groupsDb.createGroup("Key scope pool");
  const pool = poolsDb.createPool({ connectionId: otherId, name: "Other", groupId: group.id });
  const body = { model: MODEL, messages: [{ role: "user", content: "hi" }] };

  const open = await resolveModelOrError(MODEL, body, "/v1/chat/completions", null, null, null);
  const scoped = await resolveModelOrError(MODEL, body, "/v1/chat/completions", null, null, {
    id: "key-scope-pool-key",
    allowedQuotas: [pool.id],
  });

  assert.equal((open as { provider?: string }).provider, first);
  assert.equal((scoped as { provider?: string }).provider, other);
});

test("no provider of the model inside the key's connections: the same answer as without the others", async () => {
  const deepseekId = await connect("deepseek");
  stubUpstreams();
  const alone = await answerOf(await handleChat(chatRequest(MODEL)));

  await connect("fireworks");
  await connect("cerebras");
  const key = await keyWith({ allowedConnections: [deepseekId] });
  stubUpstreams();
  const scoped = await answerOf(await handleChat(chatRequest(MODEL, key.key)));

  assert.notEqual(alone.status, 200, alone.text);
  assert.equal(scoped.status, alone.status, scoped.text);
  assert.equal(scoped.message, alone.message);
  assert.deepEqual(tried(), []);
});

test("a live catalog outside the key's connections does not change the answer", async () => {
  const deepseekId = await connect("deepseek");
  stubUpstreams();
  const alone = await answerOf(await handleChat(chatRequest(MODEL)));

  // fireworks is connected outside the key, and its live catalog does not list the model.
  const fireworksId = await connect("fireworks");
  await modelsDb.replaceSyncedAvailableModelsForConnection("fireworks", fireworksId, [
    { id: "another-model", name: "another-model" },
  ]);
  const key = await keyWith({ allowedConnections: [deepseekId] });
  stubUpstreams();
  const scoped = await answerOf(await handleChat(chatRequest(MODEL, key.key)));

  assert.equal(scoped.status, alone.status, scoped.text);
  assert.equal(scoped.message, alone.message);
  assert.deepEqual(tried(), []);
});

test("an OpenAI live catalog outside the key's connections leaves the model to the key's provider", async () => {
  // OpenAI and nanogpt both list this id. The live catalog of the OpenAI account does not.
  const model = "gpt-4o-mini";
  const nanogptId = await connect("nanogpt");
  const openaiId = await connect("openai");
  await modelsDb.replaceSyncedAvailableModelsForConnection("openai", openaiId, [
    { id: "another-model", name: "another-model" },
  ]);
  const key = await keyWith({ allowedConnections: [nanogptId] });

  stubUpstreams();
  const response = await handleChat(chatRequest(model, key.key));

  assert.equal(response.status, 200, await response.clone().text());
  assert.deepEqual(tried(), ["nanogpt"]);
});

for (const [label, request] of [
  ["a provider/model request", (first: string) => `${first}/${MODEL}`],
  ["a model alias that points", () => "key-scope-alias"],
] as const) {
  test(`${label} outside the key's connections is still refused, without naming the provider`, async () => {
    const { first, otherId } = await twoProviders();
    await modelsDb.setModelAlias("key-scope-alias", `${first}/${MODEL}`);
    const key = await keyWith({ allowedConnections: [otherId] });

    stubUpstreams();
    const answer = await answerOf(await handleChat(chatRequest(request(first), key.key)));

    assert.equal(answer.status, 403, answer.text);
    assert.equal(answer.code, "blocked_by_key_policy");
    assert.match(answer.message, /connection allowlist/);
    assert.ok(!answer.message.includes(first), answer.message);
    assert.doesNotMatch(answer.message, /\d/, "no count, whatever the wording");
    assert.deepEqual(tried(), []);
  });
}
