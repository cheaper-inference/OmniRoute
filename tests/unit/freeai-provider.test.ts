import assert from "node:assert/strict";
import test from "node:test";

import "../_setup/isolateDataDir.ts";
import { getProviderModels } from "../../open-sse/config/providerModels.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { freeaiProvider } from "../../open-sse/config/providers/registry/freeai/index.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { deriveConfigFromRegistryModelsUrl } from "../../src/app/api/providers/[id]/models/discoveryConfig.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { PROVIDER_ENDPOINTS } from "../../src/shared/constants/config.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { AGGREGATOR_PROVIDER_IDS, APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";

const ROOT = "https://www.freeai.com/api/v1";
const KEY = "unit-test-placeholder";
const CODING = "auto/coding:free";

test("FreeAI has its own provider, isolated from similarly named gateways", () => {
  assert.equal(REGISTRY.freeai, freeaiProvider);
  assert.equal(REGISTRY.freeai.baseUrl, `${ROOT}/chat/completions`);
  assert.equal(PROVIDER_ENDPOINTS.freeai, REGISTRY.freeai.baseUrl);
  assert.equal(APIKEY_PROVIDERS.freeai.name, "FreeAI");
  assert.equal(APIKEY_PROVIDERS.freeai.website, "https://www.freeai.com");
  assert.equal(APIKEY_PROVIDERS.freeai.hasFree, true);
  assert.ok(AGGREGATOR_PROVIDER_IDS.has("freeai"));
  for (const other of ["free-ai", "freeaiapikey"]) {
    assert.notEqual(REGISTRY[other].baseUrl, REGISTRY.freeai.baseUrl);
    assert.notEqual(REGISTRY[other].alias, REGISTRY.freeai.alias);
  }
});

test("FreeAI preserves nested Auto IDs and accepts future catalog models", () => {
  const ids = [CODING, "auto/chat:free", "auto/reasoning:free"];
  assert.deepEqual(
    getProviderModels("freeai").map((m) => m.id),
    ids
  );
  for (const route of freeaiProvider.models) {
    const parsed = parseModel(`freeai/${route.id}`);
    assert.equal(parsed.provider, "freeai");
    assert.equal(parsed.model, route.id);
    assert.equal(route.requiresProviderPrefix, true);
    assert.equal(route.toolCalling, true);
    assert.equal(route.contextLength, 128_000);
  }
  assert.notEqual(parseModel(CODING).provider, "freeai");
  assert.equal(isValidModel("freeai", "vendor/future-model"), true);
});

test("FreeAI validates the token and discovers models on the same authenticated endpoint", async (t) => {
  const data = [
    { id: CODING, object: "model", free: true },
    { id: "vendor/future-model", free: true },
  ];
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (_url: Parameters<typeof fetch>[0], init?: RequestInit) =>
      new Headers(init?.headers).get("authorization") === `Bearer ${KEY}`
        ? Response.json({ object: "list", data })
        : Response.json({ error: { code: "unauthenticated" } }, { status: 401 })
  );
  assert.equal((await validateProviderApiKey({ provider: "freeai", apiKey: "bad" })).valid, false);
  assert.equal((await validateProviderApiKey({ provider: "freeai", apiKey: KEY })).valid, true);
  assert.equal(fetchMock.mock.calls.length, 2);
  for (const call of fetchMock.mock.calls)
    assert.equal(String(call.arguments[0]), `${ROOT}/models`);
  const discovery = deriveConfigFromRegistryModelsUrl("freeai");
  assert.equal(discovery?.url, `${ROOT}/models`);
  assert.equal(discovery?.authHeader, "Authorization");
  assert.equal(discovery?.authPrefix, "Bearer ");
  assert.deepEqual(discovery?.parseResponse({ object: "list", data }), data);
});

test("FreeAI uses Chat Completions with the original model ID and connection key", async (t) => {
  const request = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ choices: [{ message: { role: "assistant", content: "OK" } }] })
  );
  const executor = await getExecutor("freeai");
  assert.ok(executor instanceof DefaultExecutor);
  const result = await executor.execute({
    model: CODING,
    body: { model: CODING, messages: [{ role: "user", content: "Reply OK" }] },
    credentials: { apiKey: KEY },
    stream: false,
  });
  assert.equal(result.response.status, 200);
  const [url, init] = request.mock.calls[0].arguments;
  assert.equal(String(url), `${ROOT}/chat/completions`);
  assert.equal(init?.method, "POST");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${KEY}`);
  assert.equal(JSON.parse(String(init?.body)).model, CODING);
});
