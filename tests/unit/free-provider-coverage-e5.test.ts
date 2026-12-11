import assert from "node:assert/strict";
import test from "node:test";

import {
  FREE_MODEL_BUDGETS,
  grantsFreeAccess,
} from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { usesZaiStandardApi } from "@omniroute/open-sse/executors/default/zaiFormatOverride.ts";
import { isValidModel } from "@/shared/constants/models.ts";
import { getProviderById } from "@/shared/constants/providers.ts";

import {
  assertCatalogWave,
  assertContributionsMatch,
  providerContribution,
} from "./_helpers/freeProviderWave.ts";
import { PROVIDER_EXPECTATIONS } from "./free-provider-coverage.expectations.ts";

const WAVE = [
  "ant-ling",
  "alibaba",
  "alibaba-cn",
  "qwen-cloud",
  "qiniu",
  "byteplus",
  "baichuan",
  "orcarouter",
  "paraloncloud",
  "logfare",
  "gigachat",
  "watsonx",
  "bigmodel",
  "glm",
  "glm-cn",
  "inception",
];

for (const provider of WAVE) {
  test(`W12 lists only the sourced offers for ${provider}`, () => {
    assertCatalogWave([provider]);
    const registry = REGISTRY[provider];
    for (const { modelId } of PROVIDER_EXPECTATIONS[provider].live) {
      assert.ok(isValidModel(registry.alias ?? provider, modelId), modelId);
    }
  });
}

test("gated rows never move the real figure", () => {
  assertContributionsMatch(WAVE);
  for (const provider of WAVE) {
    assert.equal(providerContribution(new Set([provider])).real, 0, provider);
    for (const row of FREE_MODEL_BUDGETS.filter(
      (row) => row.provider === provider && grantsFreeAccess(row.freeType)
    )) {
      assert.ok(row.gates?.length, `${provider}/${row.modelId}`);
    }
  }
});

test("no catalog row uses the deposit gate", () => {
  for (const row of FREE_MODEL_BUDGETS) {
    assert.ok(!row.gates?.includes("deposit"), `${row.provider}/${row.modelId}`);
  }
});

test("Logfare's API and authentication hints explain Discord verification", () => {
  const provider = getProviderById("logfare");
  assert.match(provider?.authHint ?? "", /Discord/);
  assert.match(provider?.apiHint ?? "", /Discord/);
});

test("Z.AI's Flash models still use the standard API independently of the Coding Plans", () => {
  for (const model of ["glm-4.7-flash", "glm-4.5-flash", "glm-4.6v-flash"]) {
    assert.ok(usesZaiStandardApi("zai", model), model);
    assert.ok(!usesZaiStandardApi("glm", model), model);
    assert.ok(!usesZaiStandardApi("glm-cn", model), model);
    assert.ok(
      FREE_MODEL_BUDGETS.some(
        (row) => row.provider === "zai" && row.modelId === model && grantsFreeAccess(row.freeType)
      ),
      model
    );
  }
  assert.equal(REGISTRY.bigmodel.baseUrl, "https://open.bigmodel.cn/api/paas/v4/chat/completions");
});
