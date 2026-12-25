import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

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
  { id: "synap", base: "https://synap402.com/v1", aggregator: false },
  { id: "bee-heossi", base: "https://api.bee.heossi.com/bee/v1", aggregator: false },
  { id: "miapi", base: "https://api.miapi.uk/v1", aggregator: false },
  { id: "simplellm", base: "https://api.simplellm.eu/v1", aggregator: false },
  { id: "aihubmix", base: "https://aihubmix.com/v1", aggregator: true },
  { id: "infron", base: "https://llm.onerouter.pro/v1", aggregator: true },
  { id: "zro", base: "https://zro.moonmath.ai/v1", aggregator: false },
];
const WAVE = PROVIDERS.map(({ id }) => id);

test.after(resetDbInstance);

test("N2 registers bearer-authenticated OpenAI-compatible endpoints and routes the sourced models", () => {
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

test("N2 rows and contributions match the sourced allowances without deposit boosts", () => {
  assertCatalogWave(WAVE);
  assertContributionsMatch(WAVE);
});

test("N2 providers require API keys and stay out of one-click setup", () => {
  const eligible = new Set(getEligibleFreeOnboardingProviders().map((provider) => provider.id));
  for (const id of WAVE) {
    assert.ok(!(id in NOAUTH_PROVIDERS), id);
    assert.equal(eligible.has(id), false, id);
  }
});

test("N2 records the terms verdicts and dated official sources", () => {
  assertRiskNoticeWave([
    { id: "synap", tos: "caution" },
    { id: "bee-heossi", tos: "caution" },
    { id: "miapi", tos: "caution" },
    { id: "simplellm", tos: "caution" },
    { id: "aihubmix", tos: "caution" },
    { id: "infron", tos: "caution" },
    { id: "zro", tos: "ok" },
  ]);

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
    assert.ok(record.checkedAt >= "2026-12-06", id);
  }
});
