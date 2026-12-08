import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { getExecutor } from "@omniroute/open-sse/executors/index.ts";
import { resetDbInstance } from "@/lib/db/core.ts";
import { getEligibleFreeOnboardingProviders } from "@/lib/providers/freeOnboarding.ts";
import { isValidModel } from "@/shared/constants/models.ts";
import { NOAUTH_PROVIDERS } from "@/shared/constants/providers.ts";

import { parseProviderProvenance } from "../../scripts/quality/providerProvenance.ts";
import {
  assertCatalogWave,
  assertContributionsMatch,
  assertRegistryWave,
  assertRiskNoticeWave,
} from "./_helpers/freeProviderWave.ts";
import { PROVIDER_EXPECTATIONS } from "./free-provider-coverage.expectations.ts";

const PROVIDERS = [
  { id: "meldport", base: "https://api.meldport.com/v1", aggregator: true },
  { id: "lucidity", base: "https://composite.lucidity.sh/v1", aggregator: true },
  { id: "cherryin", base: "https://open.cherryin.net/v1", aggregator: true },
  { id: "neosantara", base: "https://api.neosantara.xyz/v1", aggregator: true },
  { id: "amazon-nova", base: "https://api.nova.amazon.com/v1", aggregator: false },
  { id: "shengsuanyun", base: "https://router.shengsuanyun.com/api/v1", aggregator: true },
];
const WAVE = PROVIDERS.map(({ id }) => id);

test.after(resetDbInstance);

test("C1 registers OpenAI-compatible endpoints and routes the sourced models", () => {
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
    for (const { modelId } of PROVIDER_EXPECTATIONS[id].live) {
      assert.ok(isValidModel(id, modelId), `${id}/${modelId}`);
    }
  }
});

test("Meldport requests select promotional funding through the default executor", async () => {
  const executor = await getExecutor("meldport");
  const headers = new Headers(executor.buildHeaders({}, false));
  assert.equal(headers.get("X-Meldport-Funding"), "promo");
});

test("C1 rows and contributions match the sourced allowances", () => {
  assertCatalogWave(WAVE);
  assertContributionsMatch(WAVE);
});

test("C1 providers require API keys and stay out of one-click setup", () => {
  const eligible = new Set(getEligibleFreeOnboardingProviders().map((provider) => provider.id));
  for (const id of WAVE) {
    assert.ok(!(id in NOAUTH_PROVIDERS), id);
    assert.equal(eligible.has(id), false, id);
  }
});

test("C1 records the terms verdicts and shows the required risk notices", () => {
  assertRiskNoticeWave([
    { id: "meldport", tos: "caution", riskNotice: "unofficial-service" },
    { id: "lucidity", tos: "caution", riskNotice: "unofficial-service" },
    { id: "cherryin", tos: "caution" },
    { id: "neosantara", tos: "avoid", riskNotice: "unofficial-service" },
    { id: "amazon-nova", tos: "caution" },
    { id: "shengsuanyun", tos: "caution" },
  ]);
});

test("C1 records dated official sources and leaves Atlas Cloud to its contributors", () => {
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
  assert.ok(provenance.contributorPending.includes("atlascloud"));
  assert.ok(!provenance.added.some((entry) => entry.providerId === "atlascloud"));
});
