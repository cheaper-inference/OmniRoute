import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

process.env.REQUIRE_API_KEY = "false";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.OMNIROUTE_RELAY_BACKEND = "ts";
process.env.ENABLE_TLS_FINGERPRINT = "false";
process.env.API_KEY_SECRET = "test-only-model-service-tier";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createApiKey, updateApiKeyPermissions } = await import("../../src/lib/db/apiKeys.ts");
const { createProviderConnection, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { setModelAlias } = await import("../../src/lib/db/models/aliases.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { POST: chat } = await import("../../src/app/api/v1/chat/completions/handler.ts");
const { POST: messages } = await import("../../src/app/api/v1/messages/handler.ts");
const { POST: responses } = await import("../../src/app/api/v1/responses/route.ts");

let openaiConnectionId: string;

test.before(async () => {
  await updateSettings({ semanticCacheEnabled: false });
  const openai = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "openai-test",
    apiKey: "openai-fixture",
    isActive: true,
  });
  assert.ok(typeof openai.id === "string");
  openaiConnectionId = openai.id;
  await createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "codex-test",
    accessToken: "codex-fixture",
    isActive: true,
    providerSpecificData: { requestDefaults: { serviceTier: "priority" } },
  });
  await createProviderConnection({
    provider: "groq",
    authType: "apikey",
    name: "groq-test",
    apiKey: "groq-fixture",
    isActive: true,
  });
  await setModelAlias("sol-api", "openai/gpt-6.1-sol");
});

test.after(async () => {
  assert.ok(await waitForCallLogSaves(5_000));
  resetDbInstance();
});

type WireBody = {
  model: string;
  service_tier?: string;
  reasoning_effort?: string;
  reasoning?: { effort?: string; summary?: string };
};

const upstreamError = { error: { message: "fixture rejection after capture" } };
const model = "gpt-6.1-sol";

async function dispatch(
  t: TestContext,
  endpoint: "chat/completions" | "messages" | "responses",
  requestModel: string,
  body: Record<string, unknown> = {},
  expectedHost = "api.openai.com",
  apiKey?: string
) {
  const calls: WireBody[] = [];
  t.mock.method(globalThis, "fetch", async (url: URL | string, init?: RequestInit) => {
    const target = new URL(url);
    assert.equal(target.hostname, expectedHost);
    if (expectedHost === "chatgpt.com")
      assert.equal(target.pathname, "/backend-api/codex/responses");
    assert.equal(init?.method, "POST");
    calls.push(JSON.parse(String(init.body)));
    return Response.json(upstreamError, { status: 400 });
  });
  const isResponses = endpoint === "responses";
  const request = new Request(`http://localhost/api/v1/${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(isResponses ? { "User-Agent": "codex_cli_rs/0.1.0", originator: "codex_cli_rs" } : {}),
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
    },
    body: JSON.stringify({
      model: requestModel,
      stream: false,
      ...(isResponses
        ? { input: "Hello" }
        : { messages: [{ role: "user", content: "Hello" }], max_tokens: 128 }),
      ...body,
    }),
  });
  const handler = isResponses ? responses : endpoint === "messages" ? messages : chat;
  const result = await handler(request);
  const resultText = await result.text();
  assert.equal(calls.length, 1, resultText);
  return calls[0];
}

test("OpenAI Chat: fast overrides the body tier and keeps body effort", async (t) => {
  const wire = await dispatch(t, "chat/completions", `openai/${model}(fast)`, {
    service_tier: "flex",
    reasoning_effort: "low",
  });
  assert.equal(wire.model, model);
  assert.equal(wire.service_tier, "priority");
  assert.equal(wire.reasoning?.effort ?? wire.reasoning_effort, "low");
});

test("OpenAI Messages pivot: alias accepts either order, case and whitespace", async (t) => {
  const wire = await dispatch(t, "messages", "sol-api( STANDARD , HIGH )", {
    service_tier: "priority",
    reasoning_effort: "low",
  });
  assert.equal(wire.model, model);
  assert.equal(wire.service_tier, "default");
  assert.equal(wire.reasoning?.effort ?? wire.reasoning_effort, "high");
});

test("Codex Responses: fast and effort preserve the native reasoning summary", async (t) => {
  const wire = await dispatch(
    t,
    "responses",
    `cx/${model}(xhigh,fast)`,
    {
      service_tier: "default",
      reasoning_effort: "medium",
      reasoning: { effort: "low", summary: "detailed" },
    },
    "chatgpt.com"
  );
  assert.equal(wire.model, model);
  assert.equal(wire.service_tier, "priority");
  assert.deepEqual(wire.reasoning, { effort: "xhigh", summary: "detailed" });
});

test("Codex Chat pivot: standard wins over body and connection priority", async (t) => {
  const wire = await dispatch(
    t,
    "chat/completions",
    `codex/${model}(standard)`,
    {
      service_tier: "priority",
    },
    "chatgpt.com"
  );
  assert.equal(wire.model, model);
  assert.equal(wire.service_tier, "default");
});

for (const suffix of ["fast,standard", "high,fast,mystery", "fast,", "fast,constructor"]) {
  test(`OpenAI alias: invalid modifiers (${suffix}) preserve the body tier`, async (t) => {
    const wire = await dispatch(t, "chat/completions", `sol-api(${suffix})`, {
      service_tier: "flex",
      reasoning_effort: "low",
    });
    assert.equal(wire.model, model);
    assert.equal(wire.service_tier, "flex");
    assert.equal(wire.reasoning?.effort ?? wire.reasoning_effort, "low");
  });
}

test("OpenAI alias without a modifier preserves the existing tier and effort", async (t) => {
  const wire = await dispatch(t, "chat/completions", "sol-api", {
    service_tier: "flex",
    reasoning_effort: "low",
  });
  assert.equal(wire.model, model);
  assert.equal(wire.service_tier, "flex");
  assert.equal(wire.reasoning?.effort ?? wire.reasoning_effort, "low");
});

test("An exact API-key allowlist admits the base model with a tier modifier", async (t) => {
  const { key } = await createApiKey("restricted", "model-tier-tests", [], {
    allowedModels: [`openai/${model}`],
  });
  const wire = await dispatch(t, "chat/completions", `openai/${model}(fast)`, {}, undefined, key);
  assert.equal(wire.model, model);
  assert.equal(wire.service_tier, "priority");
});

test("Codex API-key tier takes precedence over the model modifier", async (t) => {
  const { id, key } = await createApiKey("forced-tier", "model-tier-tests");
  await updateApiKeyPermissions(id, { codexServiceMode: "default" });
  const wire = await dispatch(t, "responses", `cx/${model}(fast)`, {}, "chatgpt.com", key);
  assert.equal(wire.service_tier, "default");
});

test("A connection that blocks client tier fields also blocks a model tier", async (t) => {
  await updateProviderConnection(openaiConnectionId, {
    providerSpecificData: { blockClientTierFields: true },
  });
  t.after(async () => {
    await updateProviderConnection(openaiConnectionId, { providerSpecificData: {} });
  });
  const wire = await dispatch(t, "chat/completions", `openai/${model}(fast)`);
  assert.equal(wire.model, model);
  assert.equal(wire.service_tier, undefined);
});

test("Other providers receive no tier from the model suffix", async (t) => {
  const wire = await dispatch(
    t,
    "chat/completions",
    "groq/llama-3.3-70b-versatile(fast)",
    {},
    "api.groq.com"
  );
  assert.equal(wire.model, "llama-3.3-70b-versatile");
  assert.equal(wire.service_tier, undefined);
});
