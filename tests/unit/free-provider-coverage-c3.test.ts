import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { FREE_MODEL_BUDGETS } from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { FREE_TIER_TOS } from "@omniroute/open-sse/config/freeTierCatalog.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { resetDbInstance } from "@/lib/db/core.ts";
import { getEligibleFreeOnboardingProviders } from "@/lib/providers/freeOnboarding.ts";
import { isValidModel } from "@/shared/constants/models.ts";
import {
  APIKEY_PROVIDERS,
  getProviderById,
  NOAUTH_PROVIDERS,
} from "@/shared/constants/providers.ts";

import { parseProviderProvenance } from "../../scripts/quality/providerProvenance.ts";
import {
  assertCatalogWave,
  assertContributionsMatch,
  assertRegistryWave,
  assertRiskNoticeWave,
  type RiskNoticeExpectation,
} from "./_helpers/freeProviderWave.ts";

const PROVIDERS = [
  { id: "cometapi", name: "CometAPI", base: "https://api.cometapi.com/v1", aggregator: true },
  { id: "edenai-run", name: "Eden AI", base: "https://api.edenai.run/v3", aggregator: true },
  {
    id: "crusoecloud",
    name: "Crusoe Cloud",
    base: "https://api.inference.crusoecloud.com/v1",
    aggregator: false,
  },
  {
    id: "gmi-serving",
    name: "GMI Cloud Inference Engine",
    base: "https://api.gmi-serving.com/v1",
    aggregator: false,
  },
  { id: "aiand", name: "ai&", base: "https://api.aiand.com/v1", aggregator: false },
  {
    id: "coralbricks",
    name: "CoralBricks",
    base: "https://inference.coralbricks.ai/v1",
    aggregator: false,
  },
  { id: "cortecs", name: "Cortecs", base: "https://api.cortecs.ai/v1", aggregator: true },
  {
    id: "tensormesh",
    name: "Tensormesh",
    base: "https://serverless.tensormesh.ai/v1",
    aggregator: false,
  },
  {
    id: "runanywhere",
    name: "RunAnywhere",
    base: "https://inference.runanywhere.ai/v1",
    aggregator: false,
  },
];
const WAVE = PROVIDERS.map(({ id }) => id);
const POLICIES: RiskNoticeExpectation[] = [
  { id: "cometapi", tos: "caution", riskNotice: "unofficial-service" },
  { id: "edenai-run", tos: "caution" },
  { id: "crusoecloud", tos: "caution" },
  { id: "gmi-serving", tos: "caution" },
  { id: "aiand", tos: "caution" },
  { id: "coralbricks", tos: "caution" },
  { id: "cortecs", tos: "ok" },
  { id: "tensormesh", tos: "caution" },
  { id: "runanywhere", tos: "caution" },
];

test.after(resetDbInstance);

test("C3 registers API-key-only OpenAI-compatible endpoints with passthrough models", () => {
  assertRegistryWave(
    PROVIDERS.map(({ id, base, aggregator }) => ({
      id,
      alias: id,
      chatUrl: `${base}/chat/completions`,
      modelsUrl: `${base}/models`,
      executor: "default",
      aggregator,
      endpoint: `${base}/chat/completions`,
      noAuth: false,
    }))
  );
  for (const { id, name } of PROVIDERS) {
    assert.ok(Object.hasOwn(APIKEY_PROVIDERS, id), id);
    assert.equal(getProviderById(id)?.name, name, id);
    assert.equal(getProviderById(id)?.passthroughModels, true, id);
    assert.equal(REGISTRY[id].passthroughModels, true, id);
    assert.deepEqual(REGISTRY[id].models, [], id);
    assert.ok(isValidModel(id, "upstream/new-model"), id);
  }
});

test("C3 records promotional credits without any free catalog rows or quota contributions", () => {
  assertCatalogWave(WAVE);
  assertContributionsMatch(WAVE);
  assert.deepEqual(
    FREE_MODEL_BUDGETS.filter(({ provider }) => WAVE.includes(provider)),
    []
  );
  const evidence: { evidence: { provider: string }[] } = JSON.parse(
    readFileSync(
      new URL("../../config/quality/free-catalog-evidence.json", import.meta.url),
      "utf8"
    )
  );
  assert.deepEqual(
    evidence.evidence.filter(({ provider }) => WAVE.includes(provider)),
    []
  );
});

test("C3 providers stay out of keyless access and one-click setup", () => {
  const eligible = new Set(getEligibleFreeOnboardingProviders().map(({ id }) => id));
  for (const id of WAVE) {
    assert.ok(!(id in NOAUTH_PROVIDERS), id);
    assert.equal(eligible.has(id), false, id);
  }
});

test("C3 records terms verdicts, operator notices and official sources dated December 7", () => {
  assertRiskNoticeWave(POLICIES);
  const provenance = parseProviderProvenance(
    JSON.parse(
      readFileSync(
        new URL("../../config/quality/provider-provenance.json", import.meta.url),
        "utf8"
      )
    )
  );
  for (const { id, tos, riskNotice } of POLICIES) {
    assert.equal(FREE_TIER_TOS[id], tos, id);
    const provider = getProviderById(id);
    if (!riskNotice) {
      assert.equal(provider?.subscriptionRisk, undefined, id);
      assert.equal(provider?.riskNoticeVariant, undefined, id);
    }
    const record = provenance.added.find((addition) => addition.providerId === id);
    assert.ok(record, id);
    assert.equal(record.discoveredVia, "provider-page", id);
    assert.equal(record.addedOn, "2026-12-07", id);
    assert.equal(record.checkedAt, "2026-12-07", id);
    assert.equal(record.tos?.checkedAt, "2026-12-07", id);
    assert.ok(record.checkedExcerpt?.trim(), id);
  }
});
