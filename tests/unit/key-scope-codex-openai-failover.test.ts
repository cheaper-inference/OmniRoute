/**
 * Bare `gpt-6-sol` and `gpt-6-luna` prefer an active Codex plan and keep OpenAI as the next
 * provider. For a key limited to some connections, the preference and the next provider count
 * only those connections: a plan outside the key is never asked, and it does not stand in for
 * an ended plan inside the key.
 */

import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("key-scope-codex-openai-failover");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const { getModelInfo } = await import("../../src/sse/services/model.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { BaseExecutor, buildRequest, handleChat, resetStorage, seedApiKey, seedConnection } =
  harness;

// fireworks, cerebras and sambanova serve this id; none of them is Codex or OpenAI.
const SHARED_MODEL = "gpt-oss-120b";
const HOSTS = {
  "chatgpt.com": "codex",
  "api.openai.com": "openai",
  "api.fireworks.ai": "fireworks",
  "api.cerebras.ai": "cerebras",
  "api.sambanova.ai": "sambanova",
} as Record<string, string>;

const calls: string[] = [];
const tried = () => [...new Set(calls)];

const rateLimited = () =>
  Response.json(
    { error: { message: "Rate limit exceeded", type: "rate_limit_error" } },
    { status: 429 }
  );

const chatAnswer = () =>
  Response.json({
    id: "chatcmpl-1",
    object: "chat.completion",
    choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
    usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
  });

/** OpenAI serves the GPT-6 ids on its Responses endpoint. */
const responsesAnswer = () =>
  Response.json({
    id: "resp_1",
    object: "response",
    status: "completed",
    output: [
      {
        id: "msg_1",
        type: "message",
        role: "assistant",
        status: "completed",
        content: [{ type: "output_text", text: "ok", annotations: [] }],
      },
    ],
    usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
  });

function stubUpstreams(failing: Record<string, () => Response> = {}) {
  calls.length = 0;
  globalThis.fetch = (async (url: unknown) => {
    const { hostname, pathname } = new URL(String(url));
    const upstream = HOSTS[hostname];
    if (!upstream) return Response.json({ data: [] });
    calls.push(upstream);
    if (failing[upstream]) return failing[upstream]();
    return pathname.endsWith("/responses") ? responsesAnswer() : chatAnswer();
  }) as typeof fetch;
}

async function connect(provider: string): Promise<string> {
  return String(((await seedConnection(provider)) as { id: unknown }).id);
}

async function connectCodex(name: string, testStatus = "active"): Promise<string> {
  const connection = await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name,
    email: `${name}@example.com`,
    accessToken: `${name}-access`,
    isActive: true,
    testStatus,
    providerSpecificData: { workspaceId: `ws-${name}` },
  });
  return String(connection?.id);
}

async function ask(model: string, allowedConnections: string[]) {
  const key = (await seedApiKey({ allowedConnections })) as { key: string };
  const response = await handleChat(
    buildRequest({
      authKey: key.key,
      body: {
        model,
        messages: [{ role: "user", content: `Reply with OK only. ${crypto.randomUUID()}` }],
        stream: false,
      },
    })
  );
  return { status: response.status, text: await response.text() };
}

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await resetStorage();
  clearAllModelLockouts();
  await harness.settingsDb.updateSettings({ requestRetry: 0 });
});

test.after(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = harness.originalRetryDelayMs;
  await harness.cleanup();
});

for (const model of ["gpt-6-sol", "gpt-6-luna"]) {
  test(`${model}: a key limited to OpenAI is never sent to a Codex plan outside it`, async () => {
    await connectCodex("plan-outside");
    const openaiId = await connect("openai");

    const open = await getModelInfo(model);
    assert.equal(open.provider, "codex", "without a key the plan is preferred");
    const scoped = await getModelInfo(model, [openaiId]);
    assert.equal(scoped.provider, "openai", "the plan is not even chosen for this key");
    assert.equal(scoped.failoverTargets, undefined);

    stubUpstreams();
    const answer = await ask(model, [openaiId]);
    assert.equal(answer.status, 200, answer.text);
    assert.deepEqual(calls, ["openai"]);

    stubUpstreams({ openai: rateLimited });
    const failed = await ask(model, [openaiId]);
    assert.equal(failed.status, 429, failed.text);
    assert.deepEqual(tried(), ["openai"]);
  });
}

test("an ended plan in the key goes to the key's OpenAI, although a plan outside still works", async () => {
  await connectCodex("plan-outside");
  const endedId = await connectCodex("plan-ended", "expired");
  const openaiId = await connect("openai");

  stubUpstreams();
  const answer = await ask("gpt-6-sol", [endedId, openaiId]);

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(calls, ["openai"]);
});

test("OpenAI outside the key is not the next provider of a plan inside it", async () => {
  const planId = await connectCodex("plan-inside");
  await connect("openai");

  const scoped = await getModelInfo("gpt-6-sol", [planId]);
  assert.equal(scoped.provider, "codex");
  assert.equal(scoped.failoverTargets, undefined);

  stubUpstreams({ codex: rateLimited });
  const answer = await ask("gpt-6-sol", [planId]);
  assert.equal(answer.status, 429, answer.text);
  assert.deepEqual(tried(), ["codex"]);
});

test("a model hidden at a provider outside the key does not skip the key's first provider", async () => {
  const ids: Record<string, string> = {};
  for (const provider of ["fireworks", "cerebras", "sambanova"])
    ids[provider] = await connect(provider);
  const outside = await getModelInfo(SHARED_MODEL);
  const allowed = Object.keys(ids)
    .filter((provider) => provider !== outside.provider)
    .map((provider) => ids[provider]);
  modelsDb.mergeModelCompatOverride(String(outside.provider), String(outside.model), {
    isHidden: true,
  });
  const first = await getModelInfo(SHARED_MODEL, allowed);
  assert.equal(first.failoverTargets?.length, 1, "the key has a second provider to move to");

  stubUpstreams();
  const answer = await ask(SHARED_MODEL, allowed);

  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(calls, [first.provider]);
});
