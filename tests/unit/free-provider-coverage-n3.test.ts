import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { FREE_TIER_TOS } from "@omniroute/open-sse/config/freeTierCatalog.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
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
  type RiskNoticeExpectation,
} from "./_helpers/freeProviderWave.ts";
import { PROVIDER_EXPECTATIONS } from "./free-provider-coverage.expectations.ts";

const PROVIDERS = [
  { id: "wallaby", name: "Wallaby", base: "https://api.wallabytoken.com/v1", aggregator: false },
  { id: "impossibl", name: "Impossibl", base: "https://api.impossibl.com/v1", aggregator: true },
  {
    id: "gonkarouter",
    name: "GonkaRouter",
    base: "https://api.gonkarouter.io/v1",
    aggregator: false,
  },
  { id: "vectoree", name: "Vectoree", base: "https://vectoree.ai/api/v1", aggregator: true },
  { id: "routerplex", name: "RouterPlex", base: "https://api.routerplex.com/v1", aggregator: true },
  {
    id: "standardcompute",
    name: "Standard Compute",
    base: "https://api.stdcmpt.com/v1",
    aggregator: true,
  },
  { id: "hpc-ai", name: "HPC-AI", base: "https://api.hpc-ai.com/inference/v1", aggregator: false },
  { id: "the-grid", name: "The Grid", base: "https://api.thegrid.ai/v1", aggregator: true },
  {
    id: "reflection-ai",
    name: "Reflection AI",
    base: "https://api.reflection.ai/openai/v1",
    aggregator: false,
  },
];
const WAVE = PROVIDERS.map(({ id }) => id);
const POLICIES: RiskNoticeExpectation[] = [
  { id: "wallaby", tos: "caution" },
  { id: "impossibl", tos: "caution" },
  { id: "gonkarouter", tos: "caution", riskNotice: "unofficial-service" },
  { id: "vectoree", tos: "caution" },
  { id: "routerplex", tos: "caution", riskNotice: "unofficial-service" },
  { id: "standardcompute", tos: "ok" },
  { id: "hpc-ai", tos: "caution" },
  { id: "the-grid", tos: "caution" },
  { id: "reflection-ai", tos: "caution" },
];

test.after(resetDbInstance);

test("N3 registers bearer-authenticated OpenAI-compatible endpoints with passthrough models", () => {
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
    assert.equal(getProviderById(id)?.name, name, id);
    assert.equal(getProviderById(id)?.passthroughModels, true, id);
    assert.equal(REGISTRY[id].passthroughModels, true, id);
    assert.deepEqual(REGISTRY[id].models, [], id);
    for (const { modelId } of PROVIDER_EXPECTATIONS[id].live) {
      assert.ok(isValidModel(id, modelId), `${id}/${modelId}`);
    }
  }
});

test("N3 lists one shared signup token pool with no recurring contribution", () => {
  assertCatalogWave(WAVE);
  assertContributionsMatch(WAVE);
});

test("N3 providers require API keys and stay out of one-click setup", () => {
  const eligible = new Set(getEligibleFreeOnboardingProviders().map(({ id }) => id));
  for (const id of WAVE) {
    assert.ok(!(id in NOAUTH_PROVIDERS), id);
    assert.equal(eligible.has(id), false, id);
  }
});

test("N3 records terms verdicts, operator notices and official sources dated December 7", () => {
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
    assert.equal(record.checkedAt, "2026-12-07", id);
    assert.equal(record.tos?.checkedAt, "2026-12-07", id);
    assert.ok(record.checkedExcerpt?.trim(), id);
  }
});
