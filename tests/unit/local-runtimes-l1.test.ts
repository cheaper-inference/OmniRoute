import assert from "node:assert/strict";
import test from "node:test";

import { getEmbeddingProvider } from "@omniroute/open-sse/config/embeddingRegistry.ts";
import { DefaultExecutor } from "@omniroute/open-sse/executors/default.ts";
import { handleEmbedding } from "@omniroute/open-sse/handlers/embeddings.ts";
import { resetDbInstance } from "@/lib/db/core.ts";
import { getEligibleFreeOnboardingProviders } from "@/lib/providers/freeOnboarding.ts";
import {
  LOCAL_PROVIDERS,
  getProviderById,
  isLocalProvider,
  isSelfHostedChatProvider,
  providerAllowsOptionalApiKey,
} from "@/shared/constants/providers.ts";
import { resolveLocalProviderBaseUrl } from "@/shared/utils/localProviderBaseUrl.ts";

import { assertMediaWave, type MediaWaveExpectation } from "./_helpers/mediaProviderWave.ts";

const CHAT_RUNTIMES = [
  { id: "jan", url: "http://127.0.0.1:1337/v1", keyless: true },
  { id: "koboldcpp", url: "http://localhost:5001/v1", keyless: true },
  { id: "gpt4all", url: "http://localhost:4891/v1", keyless: true },
  { id: "sglang", url: "http://127.0.0.1:30000/v1", keyless: true },
  { id: "tabbyapi", url: "http://localhost:5000/v1", keyless: true },
];

const INFINITY_BASE_URL = "http://localhost:3000/v1";
const INFINITY_ENDPOINT = `${INFINITY_BASE_URL}/embeddings`;

const L1: MediaWaveExpectation[] = CHAT_RUNTIMES.map(({ id, url, keyless }) => ({
  id,
  alias: id,
  collection: "LOCAL_PROVIDERS",
  endpoints: { "local-llm": { url, authHeader: keyless ? "none" : "bearer" } },
  hasFree: false,
  keyless,
}));

L1.push({
  id: "infinity",
  alias: "infinity",
  collection: "LOCAL_PROVIDERS",
  endpoints: { embedding: { url: INFINITY_ENDPOINT, authHeader: "bearer" } },
  hasFree: false,
  keyless: true,
});

test.after(resetDbInstance);

test("local runtimes match their catalog, endpoint and provenance records", () => {
  assertMediaWave(L1);
});

const eligible = new Set(getEligibleFreeOnboardingProviders().map(({ id }) => id));

for (const { id, url, keyless } of CHAT_RUNTIMES) {
  test(`${id} is self-hosted chat and never one-click`, () => {
    const provider = getProviderById(id);
    assert.ok(isSelfHostedChatProvider(id));
    assert.ok(isLocalProvider(id));
    assert.equal(eligible.has(id), false);
    assert.equal(resolveLocalProviderBaseUrl(id, ""), url);
    assert.equal(provider?.hasFree, false);
    assert.deepEqual(provider?.serviceKinds, ["llm"]);
    assert.equal(provider?.passthroughModels, true);
    if (keyless) assert.equal(providerAllowsOptionalApiKey(id), true);
  });

  test(`${id} uses its local chat endpoint with an empty base URL`, () => {
    const executor = new DefaultExecutor(id);
    assert.equal(
      executor.buildUrl("local-model", false, 0, { providerSpecificData: { baseUrl: "" } }),
      `${url}/chat/completions`
    );
  });
}

test("TabbyAPI accepts an empty key while its hint points to the generated api_tokens.yml", () => {
  assert.equal(providerAllowsOptionalApiKey("tabbyapi"), true);
  assert.match(getProviderById("tabbyapi")?.authHint ?? "", /api_tokens\.yml/);
});

test("Infinity is a local embedding runtime excluded from chat and one-click onboarding", () => {
  assert.deepEqual(LOCAL_PROVIDERS.infinity?.serviceKinds, ["embedding"]);
  assert.equal(getProviderById("infinity")?.hasFree, false);
  assert.ok(isLocalProvider("infinity"));
  assert.equal(isSelfHostedChatProvider("infinity"), false);
  assert.equal(eligible.has("infinity"), false);
  assert.equal(resolveLocalProviderBaseUrl("infinity", ""), INFINITY_BASE_URL);
  assert.equal(getEmbeddingProvider("infinity")?.localDefault, INFINITY_BASE_URL);
  assert.equal(
    getEmbeddingProvider("infinity")?.localDefault,
    LOCAL_PROVIDERS.infinity.localDefault
  );
  assert.equal(
    getEmbeddingProvider("infinity")?.baseUrl,
    `${LOCAL_PROVIDERS.infinity.localDefault}/embeddings`
  );
});

test("Infinity embeddings use the local endpoint with an empty base URL", async (t) => {
  const fetch = t.mock.method(
    globalThis,
    "fetch",
    async (_url: RequestInfo | URL, _options?: RequestInit) =>
      Response.json({
        data: [{ object: "embedding", embedding: [0.25], index: 0 }],
        usage: { prompt_tokens: 1, total_tokens: 1 },
      })
  );

  for (const apiKey of [undefined, "fixture"]) {
    const result = await handleEmbedding({
      body: { model: "infinity/local-model", input: "hello" },
      credentials: { apiKey, providerSpecificData: { baseUrl: "" } },
    });
    assert.equal(result.success, true);
    const [url, options] = fetch.mock.calls.at(-1)?.arguments ?? [];
    assert.equal(String(url), INFINITY_ENDPOINT);
    assert.equal(
      new Headers(options?.headers).get("Authorization"),
      apiKey ? "Bearer fixture" : null
    );
  }
});

test("oobabooga website points at the renamed repository", () => {
  assert.equal(LOCAL_PROVIDERS.oobabooga.website, "https://github.com/oobabooga/textgen");
});
