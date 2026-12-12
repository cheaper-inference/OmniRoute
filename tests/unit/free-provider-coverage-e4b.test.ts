import assert from "node:assert/strict";
import test from "node:test";

import { FREE_MODEL_BUDGETS } from "@omniroute/open-sse/config/freeModelCatalog.ts";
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
