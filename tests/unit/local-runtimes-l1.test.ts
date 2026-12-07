import assert from "node:assert/strict";
import test from "node:test";

import { DefaultExecutor } from "@omniroute/open-sse/executors/default.ts";
import { getEligibleFreeOnboardingProviders } from "@/lib/providers/freeOnboarding.ts";
import {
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
  { id: "tabbyapi", url: "http://localhost:5000/v1", keyless: false },
];

const L1: MediaWaveExpectation[] = CHAT_RUNTIMES.map(({ id, url, keyless }) => ({
  id,
  alias: id,
  collection: "LOCAL_PROVIDERS",
  endpoints: { "local-llm": { url, authHeader: keyless ? "none" : "bearer" } },
  hasFree: false,
  ...(keyless ? { keyless: true } : {}),
}));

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

test("TabbyAPI requires the key from its generated api_tokens.yml by default", () => {
  assert.equal(providerAllowsOptionalApiKey("tabbyapi"), false);
  assert.match(getProviderById("tabbyapi")?.authHint ?? "", /api_tokens\.yml/);
});
