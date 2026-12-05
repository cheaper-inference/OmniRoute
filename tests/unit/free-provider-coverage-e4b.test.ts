import assert from "node:assert/strict";
import test from "node:test";

import { FREE_MODEL_BUDGETS } from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { getModelTargetFormat } from "@omniroute/open-sse/config/providerModels.ts";
import { DefaultExecutor } from "@omniroute/open-sse/executors/default.ts";
import { resetDbInstance } from "@/lib/db/core";
import { isValidModel } from "@/shared/constants/models.ts";

import {
  assertCatalogWave,
  assertContributionsMatch,
  assertRiskNoticeWave,
  providerContribution,
} from "./_helpers/freeProviderWave.ts";
import { PROVIDER_EXPECTATIONS } from "./free-provider-coverage.expectations.ts";

const WAVE = [
  "nous-research",
  "opper",
  "tokenrouter",
  "typhoon",
  "zai",
  "dahl",
  "regolo",
  "maritalk",
  "beatapi",
];

test.after(() => resetDbInstance());

for (const id of WAVE) {
  test(`E4b matches the sourced free access for ${id}`, () => {
    assertCatalogWave([id]);
    for (const { modelId } of PROVIDER_EXPECTATIONS[id].live) {
      assert.ok(isValidModel(id, modelId), `${id}/${modelId}`);
    }
  });
}

test("E4b terms verdicts match the reviewed offers", () => {
  assertRiskNoticeWave([
    { id: "opper", tos: "ok" },
    { id: "typhoon", tos: "caution" },
    { id: "zai", tos: "caution" },
    { id: "dahl", tos: "caution" },
    { id: "regolo", tos: "ok" },
  ]);
});

test("E4b adds each signup pool once to the first month", () => {
  assertContributionsMatch(WAVE);
  assert.equal(providerContribution(new Set(WAVE)).firstMonth, 130_000_000);
});

test("uncapped rows never move the real figure", () => {
  const entries = FREE_MODEL_BUDGETS.filter(({ freeType }) => freeType === "recurring-uncapped");
  assert.equal(providerContribution(new Set(WAVE), { entries }).real, 0);
});

test("Z.AI Flash offers use the standard API with bearer authentication", () => {
  const executor = new DefaultExecutor("zai");
  for (const { modelId } of PROVIDER_EXPECTATIONS.zai.live) {
    const format = getModelTargetFormat("zai", modelId);
    assert.equal(format, "openai", modelId);
    const credentials = { apiKey: "test-key", providerSpecificData: { targetFormat: format } };
    assert.equal(
      executor.buildUrl(modelId, false, 0, credentials),
      "https://api.z.ai/api/paas/v4/chat/completions"
    );
    assert.equal(
      executor.buildHeaders(credentials, false, null, modelId).Authorization,
      "Bearer test-key"
    );
  }
});
