import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  FREE_MODEL_BUDGETS,
  resolveFreeQuotaUnit,
} from "@omniroute/open-sse/config/freeModelCatalog.ts";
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
  { id: "merkium", base: "https://chat.merkium.nl/api/v1", aggregator: false },
  { id: "gonka-broker", base: "https://proxy.gonkabroker.com/v1", aggregator: false },
  { id: "moark", base: "https://api.moark.com/v1", aggregator: true },
  { id: "munito", base: "https://api.munito.ai/inference/v1", aggregator: false },
  { id: "experiential-labs", base: "https://api.experientiallabs.ai/v1", aggregator: true },
];
const WAVE = PROVIDERS.map(({ id }) => id);
const byCodeUnit = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
const POLICIES: RiskNoticeExpectation[] = [
  { id: "merkium", tos: "ok", riskNotice: "unofficial-service" },
  { id: "gonka-broker", tos: "ok" },
  { id: "moark", tos: "caution" },
  { id: "munito", tos: "ok" },
  { id: "experiential-labs", tos: "caution" },
];

test.after(resetDbInstance);

test("N4 registers OpenAI-compatible endpoints with live model discovery", () => {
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
  for (const id of WAVE) {
    assert.equal(getProviderById(id)?.passthroughModels, true, id);
    assert.equal(REGISTRY[id].passthroughModels, true, id);
    assert.ok(isValidModel(id, "upstream/new-model"), id);
    const expectedIds = PROVIDER_EXPECTATIONS[id].live.map(({ modelId }) => modelId);
    assert.deepEqual(
      REGISTRY[id].models.map((model) => model.id).sort(byCodeUnit),
      [...expectedIds].sort(byCodeUnit),
      id
    );
    for (const { id: modelId, name } of REGISTRY[id].models) {
      assert.ok(isValidModel(id, modelId), `${id}/${modelId}`);
      const row = FREE_MODEL_BUDGETS.find(
        ({ provider, modelId: catalogId }) => provider === id && catalogId === modelId
      );
      assert.ok(row, `${id}/${modelId}`);
      assert.equal(row.displayName, name, modelId);
      assert.equal(resolveFreeQuotaUnit(row), PROVIDER_EXPECTATIONS[id].unit, modelId);
    }
  }
});

test("N4 lists only Merkium and Gonka Broker, with one phone-gated monthly pool", () => {
  assertCatalogWave(WAVE);
  assertContributionsMatch(WAVE);
  for (const id of ["moark", "munito", "experiential-labs"]) {
    assert.ok(!FREE_MODEL_BUDGETS.some((row) => row.provider === id), id);
  }
  for (const id of WAVE) {
    assert.match(getProviderById(id)?.freeNote ?? "", /\(checked 2026-12-13\)$/);
  }
});

test("N4 providers require API keys and stay out of one-click setup", () => {
  const eligible = new Set(getEligibleFreeOnboardingProviders().map(({ id }) => id));
  for (const id of WAVE) {
    assert.ok(!(id in NOAUTH_PROVIDERS), id);
    assert.equal(eligible.has(id), false, id);
  }
});

test("N4 records terms verdicts, the Merkium notice, and dated official sources", () => {
  assertRiskNoticeWave(POLICIES);
  const provenance = parseProviderProvenance(
    JSON.parse(
      readFileSync(
        new URL("../../config/quality/provider-provenance.json", import.meta.url),
        "utf8"
      )
    )
  );
  for (const { id, riskNotice } of POLICIES) {
    if (!riskNotice) {
      const provider = getProviderById(id);
      assert.equal(provider?.subscriptionRisk, undefined, id);
      assert.equal(provider?.riskNoticeVariant, undefined, id);
    }
    const record = provenance.added.find((addition) => addition.providerId === id);
    assert.ok(record, id);
    assert.equal(record.discoveredVia, "provider-page", id);
    assert.equal(record.addedOn, "2026-12-13", id);
    assert.equal(record.checkedAt, "2026-12-13", id);
    assert.equal(record.tos?.checkedAt, "2026-12-13", id);
    assert.ok(record.checkedExcerpt?.trim(), id);
  }
});
