import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { APIKEY_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { REGISTRY: providerRegistry } = await import("../../open-sse/config/providerRegistry.ts");
const { isValidModel } = await import("../../src/shared/constants/models.ts");
const { DefaultExecutor, getExecutor } = await import("../../open-sse/executors/index.ts");
const { getModelInfoCore } = await import("../../open-sse/services/model.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => resetDbInstance());

const ANUBIS_CHAT_URL = "https://api.anubisrouter.com/v1/chat/completions";
const ANUBIS_MODELS_URL = "https://api.anubisrouter.com/v1/models";
const ANUBIS_TEST_KEY = "anubis-test-key";
const SEED_IDS = [
  "anthropic/claude-sonnet-5.5",
  "anthropic/claude-haiku-5.5",
  "openai/gpt-6.2-sol",
  "google/gemini-4-argon",
  "deepseek/deepseek-v4.1-flash",
];

test("anubis-router is registered as an API-key gateway provider in the UI catalog", () => {
  const entry = APIKEY_PROVIDERS["anubis-router"];
  assert.ok(entry, "APIKEY_PROVIDERS['anubis-router'] must be defined");
  assert.equal(entry.id, "anubis-router");
  assert.equal(entry.alias, "anubis");
  assert.equal(entry.name, "Anubis Router");
  assert.equal(entry.website, "https://anubisrouter.com");
  assert.equal(entry.apiKeyUrl, "https://anubisrouter.com/console/keys");
  assert.equal(entry.color, "#C9A227");
  assert.equal(entry.passthroughModels, true);
  assert.match(entry.apiHint ?? "", /https:\/\/api\.anubisrouter\.com\/v1\b/);
});

test("anubis-router registry entry uses OpenAI format with bearer API-key auth", () => {
  const entry = providerRegistry["anubis-router"];
  assert.ok(entry, "providerRegistry['anubis-router'] must be defined");
  assert.equal(entry.id, "anubis-router");
  assert.equal(entry.alias, "anubis");
  assert.equal(entry.format, "openai");
  assert.equal(entry.executor, "default");
  assert.equal(entry.authType, "apikey");
  assert.equal(entry.authHeader, "bearer");
  assert.equal(entry.baseUrl, ANUBIS_CHAT_URL);
  assert.equal(entry.modelsUrl, ANUBIS_MODELS_URL);
  assert.equal(entry.passthroughModels, true);
});

test("anubis-router seeds the initial catalog and accepts other ids via passthrough", () => {
  const ids = providerRegistry["anubis-router"].models.map((m: { id: string }) => m.id);
  assert.deepEqual(ids, SEED_IDS);
  assert.equal(new Set(ids).size, ids.length, "seed ids must be unique");
  assert.equal(isValidModel("anubis-router", "anthropic/claude-sonnet-5.5"), true);
  assert.equal(isValidModel("anubis-router", "some-account-scoped-model"), true);
});

test("anubis-router default executor targets the Anubis Router chat completions endpoint", async () => {
  assert.ok((await getExecutor("anubis-router")) instanceof DefaultExecutor);
  assert.equal(
    new DefaultExecutor("anubis-router").buildUrl("anthropic/claude-sonnet-5.5", false),
    ANUBIS_CHAT_URL
  );
  assert.equal(
    new DefaultExecutor("anubis-router").buildUrl("anthropic/claude-sonnet-5.5", true),
    ANUBIS_CHAT_URL
  );
});

test("anubis-router sends Chat Completions requests with Bearer auth and returns the upstream answer", async (t) => {
  const model = "deepseek/deepseek-v4.1-flash";
  const answer = {
    id: "chatcmpl-anubis",
    object: "chat.completion",
    model,
    choices: [
      { index: 0, message: { role: "assistant", content: "Hello" }, finish_reason: "stop" },
    ],
  };
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json(answer)
  );
  const executor = await getExecutor("anubis-router");

  const { response } = await executor.execute({
    model,
    body: { model, messages: [{ role: "user", content: "Hi" }] },
    stream: false,
    credentials: { apiKey: ANUBIS_TEST_KEY },
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), answer);
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), ANUBIS_CHAT_URL);
  assert.equal(init?.method, "POST");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${ANUBIS_TEST_KEY}`);
  const sent = JSON.parse(String(init?.body));
  assert.equal(sent.model, model);
  assert.deepEqual(sent.messages, [{ role: "user", content: "Hi" }]);
});

test("anubis-router preserves an upstream authentication error and its response body", async (t) => {
  const model = "deepseek/deepseek-v4.1-flash";
  const error = { error: { message: "Invalid API key", type: "authentication_error" } };
  const fetchMock = t.mock.method(globalThis, "fetch", async () =>
    Response.json(error, { status: 401 })
  );
  const executor = await getExecutor("anubis-router");

  const { response } = await executor.execute({
    model,
    body: { model, messages: [{ role: "user", content: "Hi" }] },
    stream: false,
    credentials: { apiKey: ANUBIS_TEST_KEY },
  });

  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), error);
  assert.equal(fetchMock.mock.callCount(), 1);
});

test("anubis-router is reached only by explicit prefix", () => {
  const entry = providerRegistry["anubis-router"];
  assert.equal(entry.manualRoutingOnly, true);
  for (const model of entry.models) {
    assert.equal(model.requiresProviderPrefix, true, model.id);
  }
});

test("a bare seed id does not route to anubis-router, a prefixed one does", async () => {
  for (const id of SEED_IDS) {
    const bare = await getModelInfoCore(id, null);
    assert.notEqual(bare.provider, "anubis-router", id);
    for (const prefix of ["anubis-router", "anubis"]) {
      const prefixed = await getModelInfoCore(`${prefix}/${id}`, null);
      assert.equal(prefixed.provider, "anubis-router", `${prefix}/${id}`);
      assert.equal(prefixed.model, id, `${prefix}/${id}`);
    }
  }
});

test("anubis-router is listed in provider provenance", () => {
  const provenance = JSON.parse(
    readFileSync(new URL("../../config/quality/provider-provenance.json", import.meta.url), "utf8")
  ) as { contributorPending?: string[] };
  assert.ok(provenance.contributorPending?.includes("anubis-router"));
});
