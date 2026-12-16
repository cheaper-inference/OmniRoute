import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  FREE_MODEL_BUDGETS,
  FREE_TIER_BOOSTS,
} from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { FREE_TIER_TOS } from "@omniroute/open-sse/config/freeTierCatalog.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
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

const PROVIDERS = [
  { id: "cheapllm-shop", base: "https://cheapllm.shop/v1", aggregator: false },
  { id: "gizmo", base: "https://api.gizmoplatforms.com/api/v1", aggregator: true },
  { id: "kiosapi", base: "https://api.kiosapi.id/v1", aggregator: true },
  { id: "plugsky", base: "https://api.plugsky.com/v1", aggregator: true },
  { id: "septor", base: "https://api.septorlabs.com/v1", aggregator: true },
];
const WAVE = PROVIDERS.map(({ id }) => id);
const KEYLESS_WAVE_IDS: readonly string[] = [];

test("N1 registers OpenAI-compatible endpoints and routes the sourced models", () => {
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
  for (const id of WAVE) {
    for (const { modelId } of PROVIDER_EXPECTATIONS[id].live) {
      assert.ok(isValidModel(id, modelId), `${id}/${modelId}`);
    }
  }
});

test("N1 rows and contributions match the expectations", () => {
  assertCatalogWave(WAVE);
  assertContributionsMatch(WAVE);
  const boost = FREE_TIER_BOOSTS["septor-free"];
  assert.equal(boost?.provider, "septor");
  assert.equal(boost?.gate, "deposit");
  assert.equal(boost?.boostMonthlyTokens, 4_800_000);
});

test("only official, eligible keyless providers from the wave can reach one-click setup", () => {
  const eligible = new Set(getEligibleFreeOnboardingProviders().map((provider) => provider.id));
  for (const id of KEYLESS_WAVE_IDS) {
    assert.ok(id in NOAUTH_PROVIDERS, id);
    const catalogTos = FREE_MODEL_BUDGETS.find((row) => row.provider === id)?.tos;
    assert.notEqual(FREE_TIER_TOS[id] ?? catalogTos, "avoid", id);
    assert.equal(eligible.has(id), getProviderById(id)?.hasFree === true, id);
  }
  for (const id of WAVE) {
    if (KEYLESS_WAVE_IDS.includes(id)) continue;
    assert.ok(!(id in NOAUTH_PROVIDERS), id);
    assert.equal(eligible.has(id), false, id);
  }
  // https://vlm.run/terms-of-service (2026-11-27), sections 3 and 7.
  assert.equal(eligible.has("vlm-run"), false);
  assert.ok(!REGISTRY["vlm-run"]);
});

test("N1 records the terms verdicts and shows the required risk notices", () => {
  assertRiskNoticeWave([
    { id: "cheapllm-shop", tos: "avoid", riskNotice: "unofficial-service" },
    { id: "gizmo", tos: "caution" },
    { id: "kiosapi", tos: "caution" },
    { id: "plugsky", tos: "caution" },
    { id: "septor", tos: "caution", riskNotice: "unofficial-service" },
  ]);
});

test("every wave provider has a dated provenance record from its official site", () => {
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
  }
});
