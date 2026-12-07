import assert from "node:assert/strict";
import test from "node:test";

import { FREE_MODEL_BUDGETS } from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { isValidModel } from "@/shared/constants/models.ts";

import {
  assertCatalogWave,
  assertContributionsMatch,
  assertRiskNoticeWave,
  providerContribution,
} from "./_helpers/freeProviderWave.ts";
import { PROVIDER_EXPECTATIONS } from "./free-provider-coverage.expectations.ts";

const WAVE = [
  "anyapi",
  "auriko",
  "empiriolabs",
  "hetzner",
  "internlm",
  "literouter",
  "llm-kiwi",
  "mixlayer",
];

for (const id of WAVE) {
  test(`E4a matches the sourced free access for ${id}`, () => {
    assertCatalogWave([id]);
    for (const { modelId } of PROVIDER_EXPECTATIONS[id].live) {
      assert.ok(isValidModel(id, modelId), `${id}/${modelId}`);
    }
  });
}

test("E4a contributions match the sourced allowances", () => {
  assertContributionsMatch(WAVE);
});

test("uncapped rows never move the real figure", () => {
  const entries = FREE_MODEL_BUDGETS.filter(({ freeType }) => freeType === "recurring-uncapped");
  const providers = new Set(entries.map(({ provider }) => provider));
  const real = [...providers].reduce(
    (sum, id) => sum + providerContribution(new Set([id]), { entries }).real,
    0
  );
  assert.equal(real, 0);
});

test("E4a shows the required risk notices and marks LiteRouter's terms as avoid", () => {
  assertRiskNoticeWave([
    { id: "anyapi", tos: "caution", riskNotice: "unofficial-service" },
    { id: "literouter", tos: "avoid", riskNotice: "unofficial-service" },
    { id: "llm-kiwi", tos: "caution", riskNotice: "unofficial-service" },
  ]);
});
