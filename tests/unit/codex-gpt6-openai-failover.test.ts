/**
 * Bare `gpt-6-sol` and `gpt-6-luna` go to an active Codex plan first. OpenAI served them
 * before, so it keeps serving them when the plan cannot: no quota, an ended login, a key that
 * may not use the Codex account or its models, a model hidden there, or a request that names the
 * OpenAI account. Other Codex-native ids stay on the plan.
 */

import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("codex-gpt6-openai-failover");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const { BaseExecutor, buildRequest, handleChat, resetStorage, seedApiKey, seedConnection } =
  harness;

type Upstream = "codex" | "openai";
const calls: Upstream[] = [];
const tried = () => [...new Set(calls)];

const outOfQuota = () =>
  Response.json(
    {
      error: {
        type: "usage_limit_reached",
        message: "The usage limit has been reached",
        resets_in_seconds: 7200,
      },
    },
    { status: 429 }
  );

function served(model: string, stream: boolean) {
  const item = {
    id: "msg_1",
    type: "message",
    role: "assistant",
    status: "completed",
    content: [{ type: "output_text", text: "ok", annotations: [] }],
  };
  const response = {
    id: "resp_1",
    object: "response",
    status: "completed",
    model,
    output: [item],
    usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
  };
  if (!stream) return Response.json(response);
  const events = [
    { type: "response.created", response: { ...response, status: "in_progress", output: [] } },
    { type: "response.output_item.added", output_index: 0, item: { ...item, content: [] } },
    { type: "response.output_text.delta", item_id: "msg_1", output_index: 0, delta: "ok" },
    { type: "response.output_item.done", output_index: 0, item },
    { type: "response.completed", response },
  ];
  return new Response(
    events.map((event) => `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`).join(""),
    { status: 200, headers: { "Content-Type": "text/event-stream" } }
  );
}

function stubUpstreams(codexFailure?: () => Response) {
  calls.length = 0;
  globalThis.fetch = (async (url: unknown, init?: RequestInit) => {
    const { hostname, pathname } = new URL(String(url));
    if (!/\/(responses|chat\/completions)$/.test(pathname)) {
      return Response.json({ data: [] }, { status: 404 });
    }
    const upstream: Upstream = hostname === "chatgpt.com" ? "codex" : "openai";
    calls.push(upstream);
    if (upstream === "codex" && codexFailure) return codexFailure();
    const body = JSON.parse(String(init?.body)) as { model: string; stream?: boolean };
    return served(body.model, body.stream === true);
  }) as typeof fetch;
}

const seedCodex = (testStatus = "active") =>
  providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "codex-plan",
    email: "codex@example.com",
    accessToken: "codex-plan-access",
    isActive: true,
    testStatus,
    providerSpecificData: { workspaceId: "ws-codex-plan" },
  });

async function ask(model: string, authKey?: string, headers: Record<string, string> = {}) {
  const response = await handleChat(
    buildRequest({
      authKey,
      headers,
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
});

test.after(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = harness.originalRetryDelayMs;
  await harness.cleanup();
});

for (const model of ["gpt-6-sol", "gpt-6-luna"]) {
  test(`${model}: the plan serves it, and OpenAI does once the plan has no quota`, async () => {
    await seedCodex();
    await seedConnection("openai");

    stubUpstreams();
    const first = await ask(model);
    assert.equal(first.status, 200, first.text);
    assert.deepEqual(tried(), ["codex"]);

    stubUpstreams(outOfQuota);
    const moved = await ask(model);
    assert.equal(moved.status, 200, moved.text);
    assert.deepEqual(tried(), ["codex", "openai"]);

    stubUpstreams(outOfQuota);
    const next = await ask(model);
    assert.equal(next.status, 200, next.text);
    assert.deepEqual(calls, ["openai"], "the plan is not asked again while it has no quota");
  });
}

for (const status of ["expired", "banned", "credits_exhausted"]) {
  test(`an ${status} Codex connection leaves gpt-6-sol with OpenAI`, async () => {
    await seedCodex(status);
    await seedConnection("openai");
    stubUpstreams();
    const answer = await ask("gpt-6-sol");
    assert.equal(answer.status, 200, answer.text);
    assert.deepEqual(calls, ["openai"]);
  });
}

test("a key limited to the OpenAI account keeps using it", async () => {
  await seedCodex();
  const openai = (await seedConnection("openai")) as { id: string };
  const key = (await seedApiKey({ allowedConnections: [openai.id] })) as { key: string };
  stubUpstreams();
  const answer = await ask("gpt-6-sol", key.key);
  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(calls, ["openai"]);
});

test("a key limited to the Codex account never reaches OpenAI", async () => {
  const codex = (await seedCodex()) as { id: string };
  await seedConnection("openai");
  const key = (await seedApiKey({ allowedConnections: [codex.id] })) as { key: string };
  stubUpstreams(outOfQuota);
  const answer = await ask("gpt-6-sol", key.key);
  assert.notEqual(answer.status, 200, answer.text);
  assert.deepEqual(tried(), ["codex"]);
});

async function keyWithBlockedModels(blockedModels: string[]) {
  const key = (await seedApiKey()) as { id: string; key: string };
  await apiKeysDb.updateApiKeyPermissions(key.id, { blockedModels });
  return key.key;
}

test("a key whose model rules block Codex keeps using OpenAI", async () => {
  await seedCodex();
  await seedConnection("openai");
  for (const rule of ["codex/*", "codex/gpt-6-sol"]) {
    const key = await keyWithBlockedModels([rule]);
    stubUpstreams();
    const answer = await ask("gpt-6-sol", key);
    assert.equal(answer.status, 200, answer.text);
    assert.deepEqual(calls, ["openai"]);
  }
});

test("a key whose model rules block both providers reaches neither", async () => {
  await seedCodex();
  await seedConnection("openai");
  const key = await keyWithBlockedModels(["codex/*", "openai/*"]);
  stubUpstreams();
  const answer = await ask("gpt-6-sol", key);
  assert.equal(answer.status, 403, answer.text);
  assert.deepEqual(calls, []);
});

test("gpt-6-sol hidden in Codex stays with OpenAI", async () => {
  await seedCodex();
  await seedConnection("openai");
  modelsDb.mergeModelCompatOverride("codex", "gpt-6-sol", { isHidden: true });
  stubUpstreams();
  const answer = await ask("gpt-6-sol");
  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(calls, ["openai"]);
});

test("a request that names an account uses the provider of that account", async () => {
  const accounts = {
    codex: (await seedCodex()) as { id: string },
    openai: (await seedConnection("openai")) as { id: string },
  };
  for (const provider of ["codex", "openai"] as const) {
    stubUpstreams();
    const answer = await ask("gpt-6-sol", undefined, {
      "x-omniroute-connection": accounts[provider].id,
    });
    assert.equal(answer.status, 200, answer.text);
    assert.deepEqual(calls, [provider]);
  }
});

test("gpt-6.1-sol stays on the plan when the plan has no quota", async () => {
  await seedCodex();
  await seedConnection("openai");
  stubUpstreams(outOfQuota);
  const answer = await ask("gpt-6.1-sol");
  assert.equal(answer.status, 429, answer.text);
  assert.deepEqual(tried(), ["codex"]);
});
