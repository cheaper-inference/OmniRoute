import assert from "node:assert/strict";
import test from "node:test";

import { computeRowSumMirror } from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { isValidModel } from "@/shared/constants/models.ts";

import { assertCatalogWave, assertContributionsMatch } from "./_helpers/freeProviderWave.ts";
import { PROVIDER_EXPECTATIONS } from "./free-provider-coverage.expectations.ts";

const WAVE = ["api-airforce", "cloudflare-ai", "navy", "bluesminds"];

test("W03c rows match the per-provider expectations", () => assertCatalogWave(WAVE));

test("W03c contributions keep Discord-gated tokens separate from public quotas", () => {
  assertContributionsMatch(WAVE);
  assert.deepEqual(
    computeRowSumMirror().byProvider.filter((row) => row.provider === "navy"),
    [{ provider: "navy", liveRows: 1, retiredRows: 0, tokens: 4_500_000 }]
  );
});

test("W03c free and paid-only model IDs are routable and deprecated IDs leave the registry", () => {
  for (const id of WAVE) {
    const provider = REGISTRY[id];
    assert.ok(provider, id);
    for (const { modelId } of PROVIDER_EXPECTATIONS[id].live) {
      if (id === "navy" && modelId === "shared-pool") continue;
      assert.ok(
        provider.models.some((model) => model.id === modelId),
        `${id}/${modelId}`
      );
      assert.ok(isValidModel(provider.alias ?? id, modelId), `${id}/${modelId}`);
    }
  }
  const airforce = REGISTRY["api-airforce"];
  for (const modelId of PROVIDER_EXPECTATIONS["api-airforce"].absent ?? []) {
    assert.ok(
      airforce.models.some((model) => model.id === modelId),
      modelId
    );
    assert.ok(isValidModel(airforce.alias ?? airforce.id, modelId), modelId);
  }
  const cloudflare = REGISTRY["cloudflare-ai"];
  for (const modelId of PROVIDER_EXPECTATIONS["cloudflare-ai"].discontinued ?? []) {
    assert.ok(!cloudflare.models.some((model) => model.id === modelId), modelId);
  }
});
