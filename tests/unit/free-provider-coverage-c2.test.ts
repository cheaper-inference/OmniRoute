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
import { getProviderById } from "@/shared/constants/providers.ts";

import { catalogFingerprint } from "../../scripts/check/freeCatalogEvidence.mjs";
import { parseProviderProvenance } from "../../scripts/quality/providerProvenance.ts";
import {
  assertCatalogWave,
  assertContributionsMatch,
  assertRegistryWave,
  assertRiskNoticeWave,
} from "./_helpers/freeProviderWave.ts";

const PROVIDERS = [
  { id: "nabh-cloud", base: "https://api.nabh.cloud/v1", aggregator: true },
  { id: "libertai", base: "https://api.libertai.io/v1", aggregator: false },
  { id: "apertis", base: "https://api.apertis.ai/v1", aggregator: true },
  { id: "modelverse", base: "https://api.umodelverse.ai/v1", aggregator: true },
  { id: "kymaapi", base: "https://kymaapi.com/v1", aggregator: true },
  { id: "atria-asi", base: "https://discovery-api.intern-ai.org.cn/v1", aggregator: false },
];
const WAVE = PROVIDERS.map(({ id }) => id);

test.after(resetDbInstance);

test("C2 registers the Bearer chat and discovery endpoints and the sourced model IDs", () => {
  assertRegistryWave(
    PROVIDERS.map(({ id, base, aggregator }) => ({
      id,
      alias: id,
      chatUrl: `${base}/chat/completions`,
      modelsUrl: `${base}/models`,
      executor: "default",
      aggregator,
      endpoint: `${base}/chat/completions`,
    }))
  );

  for (const [id, modelId] of [
    ["nabh-cloud", "gpt-oss-20b"],
    ["atria-asi", "Atria-Dawn"],
  ]) {
    assert.ok(REGISTRY[id].models.some((model) => model.id === modelId));
    assert.ok(isValidModel(id, modelId), `${id}/${modelId}`);
  }
  assert.equal(getProviderById("atria-asi")?.name, "Atria Dawn");
  assert.match(getProviderById("modelverse")?.apiHint ?? "", /https:\/\/api\.modelverse\.cn\/v1/);
});

test("C2 only adds a recurring Nabh Cloud catalog row and contributes no token quota", () => {
  const ids = WAVE;
  assertCatalogWave(ids);
  assertContributionsMatch(ids);
  const rows = FREE_MODEL_BUDGETS.filter(({ provider }) => ids.includes(provider));
  assert.equal(rows.length, 1);
  assert.equal(rows[0].provider, "nabh-cloud");
  // Units name a quota the catalog counts. This row has none (monthlyTokens 0), so it has no unit;
  // the request limits stay in the evidence record below.
  assert.equal(resolveFreeQuotaUnit(rows[0]), undefined);

  const evidence = JSON.parse(
    readFileSync(
      new URL("../../config/quality/free-catalog-evidence.json", import.meta.url),
      "utf8"
    )
  ).evidence as Array<{
    provider: string;
    modelId: string;
    catalogHash: string;
    quotaUnit?: string;
    excerpt?: string;
  }>;
  const record = evidence.find(
    ({ provider, modelId }) => provider === "nabh-cloud" && modelId === "gpt-oss-20b"
  );
  assert.equal(record?.quotaUnit, "requests");
  assert.equal(record?.catalogHash, catalogFingerprint(rows[0]));
  assert.match(record?.excerpt ?? "", /5 Requests\/Min.*500 Requests\/Day/);
});

test("C2 records caution verdicts and warns about LibertAI's relay restrictions", () => {
  assertRiskNoticeWave([
    { id: "nabh-cloud", tos: "caution" },
    { id: "libertai", tos: "avoid", riskNotice: "unofficial-service" },
    { id: "apertis", tos: "caution" },
    { id: "modelverse", tos: "caution" },
    { id: "kymaapi", tos: "caution" },
    { id: "atria-asi", tos: "caution" },
  ]);
  const eligible = new Set(getEligibleFreeOnboardingProviders().map(({ id }) => id));
  for (const id of WAVE) assert.equal(eligible.has(id), false, id);
});

test("C2 records dated public sources and leaves the excluded providers out", () => {
  const provenance = parseProviderProvenance(
    JSON.parse(
      readFileSync(
        new URL("../../config/quality/provider-provenance.json", import.meta.url),
        "utf8"
      )
    )
  );
  for (const id of WAVE) {
    const record = provenance.added.find(({ providerId }) => providerId === id);
    assert.equal(record?.discoveredVia, "provider-page", id);
    assert.equal(record?.checkedAt, "2026-12-07", id);
  }
  for (const id of ["tbox", "apinex-bond"]) {
    assert.equal(Object.hasOwn(REGISTRY, id), false, id);
    assert.equal(getProviderById(id), undefined, id);
  }
  // Lightning AI is left to Radar v2 plan 09 W03 (addendum B15), which registers it as opt-in.
  assert.equal(WAVE.includes("lightning-ai"), false);
  assert.equal(REGISTRY["lightning-ai"]?.manualRoutingOnly, true);
});
