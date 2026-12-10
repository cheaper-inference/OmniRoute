import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { FREE_MODEL_BUDGETS } from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { FREE_TIER_TOS } from "@omniroute/open-sse/config/freeTierCatalog.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { getExecutor } from "@omniroute/open-sse/executors/index.ts";
import { getAutoRoutableEmulatedNoAuthProviders } from "@omniroute/open-sse/services/autoCombo/emulatedNoAuthAllowlist.ts";
import { resetDbInstance } from "@/lib/db/core.ts";
import { getEligibleFreeOnboardingProviders } from "@/lib/providers/freeOnboarding.ts";
import { isValidModel } from "@/shared/constants/models.ts";
import { getProviderById, NOAUTH_PROVIDERS } from "@/shared/constants/providers.ts";

import { parseProviderProvenance } from "../../scripts/quality/providerProvenance.ts";
import {
  assertCatalogWave,
  assertContributionsMatch,
  assertRegistryWave,
  assertRiskNoticeWave,
} from "./_helpers/freeProviderWave.ts";
import { PROVIDER_EXPECTATIONS } from "./free-provider-coverage.expectations.ts";

const BILIBILI = "bilibili-index-translate";
const BILIBILI_MODELS = ["Index-Translate-35B-A3B", "Index-Translate-9B", "Index-Translate-2B"];
const PROVIDERS = [
  { id: BILIBILI, base: "https://index-translate.bilibili.com/v1", aggregator: false },
  { id: "hanzo", base: "https://api.hanzo.ai/v1", aggregator: true },
  { id: "unisound", base: "https://maas-api.unisound.com/v1", aggregator: true },
  { id: "infini-ai", base: "https://cloud.infini-ai.com/maas/v1", aggregator: true },
  { id: "router9", base: "https://api.router9.com/v1", aggregator: true },
];
const WAVE = PROVIDERS.map(({ id }) => id);
const KEYLESS_WAVE_IDS: readonly string[] = [BILIBILI];

test.after(resetDbInstance);

test("N5 registers OpenAI-compatible endpoints and routes the documented models", () => {
  assertRegistryWave(
    PROVIDERS.map(({ id, base, aggregator }) => ({
      id,
      alias: id,
      chatUrl: `${base}/chat/completions`,
      modelsUrl: `${base}/models`,
      executor: "default",
      aggregator,
      endpoint: `${base}/chat/completions`,
      noAuth: KEYLESS_WAVE_IDS.includes(id),
    }))
  );
  assert.deepEqual(
    REGISTRY[BILIBILI].models.map((model) => model.id),
    BILIBILI_MODELS
  );
  // GET https://index-translate.bilibili.com/v1/models (2026-12-07): context_length, max_output_tokens.
  assert.deepEqual(
    REGISTRY[BILIBILI].models.map(({ contextLength, maxOutputTokens }) => [
      contextLength,
      maxOutputTokens,
    ]),
    [
      [24_576, 4096],
      [32_768, 4096],
      [32_768, 4096],
    ]
  );
  for (const model of BILIBILI_MODELS) {
    assert.ok(isValidModel(BILIBILI, model), model);
  }
  for (const id of WAVE) {
    for (const { modelId } of PROVIDER_EXPECTATIONS[id].live) {
      assert.ok(isValidModel(id, modelId), `${id}/${modelId}`);
    }
  }
});

test("N5 records only the sourced free allowance and its contribution", () => {
  assertCatalogWave(WAVE);
  assertContributionsMatch(WAVE);
});

test("only Bilibili reaches one-click setup and it stays out of emulated tool routing", () => {
  const eligible = new Map(
    getEligibleFreeOnboardingProviders().map((provider) => [provider.id, provider])
  );
  for (const id of KEYLESS_WAVE_IDS) {
    assert.ok(id in NOAUTH_PROVIDERS, id);
    const catalogTos = FREE_MODEL_BUDGETS.find((row) => row.provider === id)?.tos;
    assert.notEqual(FREE_TIER_TOS[id] ?? catalogTos, "avoid", id);
    assert.equal(getProviderById(id)?.hasFree, true, id);
    assert.equal(eligible.get(id)?.defaultModel, BILIBILI_MODELS[0], id);
    assert.equal(getProviderById(id)?.toolCalling, undefined, id);
    assert.equal(getAutoRoutableEmulatedNoAuthProviders().has(id), false, id);
  }
  for (const id of WAVE) {
    if (KEYLESS_WAVE_IDS.includes(id)) continue;
    assert.ok(!(id in NOAUTH_PROVIDERS), id);
    assert.equal(eligible.has(id), false, id);
  }
});

test("N5 records caution terms verdicts and dated official sources", () => {
  assertRiskNoticeWave(WAVE.map((id) => ({ id, tos: "caution" })));
  const provenance = parseProviderProvenance(
    JSON.parse(
      readFileSync(
        new URL("../../config/quality/provider-provenance.json", import.meta.url),
        "utf8"
      )
    )
  );
  for (const id of WAVE) {
    const record = provenance.added.find((addition) => addition.providerId === id);
    assert.ok(record, id);
    assert.equal(record.discoveredVia, "provider-page", id);
    assert.ok(record.checkedAt >= record.addedOn, id);
    assert.equal(getProviderById(id)?.subscriptionRisk, undefined, id);
    assert.equal(getProviderById(id)?.riskNoticeVariant, undefined, id);
  }
});

test("Bilibili chat reaches its public endpoint through the default executor without auth headers", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    Response.json({ choices: [] })
  );
  const model = BILIBILI_MODELS[0];
  const executor = await getExecutor(BILIBILI);
  const result = await executor.execute({
    model,
    body: { model, messages: [{ role: "user", content: "Translate hello into Chinese." }] },
    stream: false,
    credentials: {},
  });

  assert.ok("response" in result);
  assert.equal(result.response.status, 200);
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), "https://index-translate.bilibili.com/v1/chat/completions");
  assert.equal(init?.method, "POST");
  const headers = new Headers(init?.headers);
  assert.equal(headers.has("Authorization"), false);
  assert.equal(headers.has("authorization"), false);
  assert.equal(headers.has("x-api-key"), false);
});
