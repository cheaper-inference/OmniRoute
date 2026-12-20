import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { FREE_MODEL_BUDGETS } from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { resetDbInstance } from "@/lib/db/core.ts";
import { getEligibleFreeOnboardingProviders } from "@/lib/providers/freeOnboarding.ts";
import { getProviderById, NOAUTH_PROVIDERS } from "@/shared/constants/providers.ts";

import { parseProviderProvenance } from "../../scripts/quality/providerProvenance.ts";
import {
  assertCatalogWave,
  assertContributionsMatch,
  assertRegistryWave,
  assertRiskNoticeWave,
} from "./_helpers/freeProviderWave.ts";

const PROVIDERS = [
  { id: "pipellm", base: "https://api.pipellm.ai/v1", aggregator: true, tos: "caution" },
  {
    id: "matrixorigin",
    base: "https://token.moi.matrixorigin.cn/v1",
    aggregator: true,
    tos: "caution",
  },
  { id: "jiekou", base: "https://api.jiekou.ai/openai/v1", aggregator: true, tos: "caution" },
  { id: "tokenfactory", base: "https://api.tokenfactory.cn/v1", aggregator: true, tos: "caution" },
  { id: "tokenplus", base: "https://api.tokenplus.cn/v1", aggregator: true, tos: "ok" },
  { id: "tokenflux", base: "https://tokenflux.dev/v1", aggregator: true, tos: "caution" },
] as const;
const WAVE = PROVIDERS.map(({ id }) => id);
const KEYLESS_WAVE_IDS: readonly string[] = [];

test.after(resetDbInstance);

test("C6 registers OpenAI-compatible endpoints with live model discovery", () => {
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
    assert.equal(REGISTRY[id].passthroughModels, true, id);
    assert.deepEqual(REGISTRY[id].models, [], id);
  }
});

test("C6 has no free catalog rows or contributions", () => {
  assertCatalogWave(WAVE);
  assertContributionsMatch(WAVE);
  for (const id of WAVE) {
    assert.ok(!FREE_MODEL_BUDGETS.some((row) => row.provider === id), id);
    assert.equal(getProviderById(id)?.hasFree, false, id);
    assert.match(getProviderById(id)?.freeNote ?? "", /\(checked 2026-12-13\)$/);
  }
});

test("C6 providers require API keys and stay out of one-click setup", () => {
  const eligible = new Set(getEligibleFreeOnboardingProviders().map((provider) => provider.id));
  for (const id of WAVE) {
    assert.equal(id in NOAUTH_PROVIDERS, KEYLESS_WAVE_IDS.includes(id), id);
    assert.equal(eligible.has(id), false, id);
  }
});

test("C6 records the terms verdicts without risk notices", () => {
  assertRiskNoticeWave(PROVIDERS.map(({ id, tos }) => ({ id, tos })));
  for (const id of WAVE) {
    const provider = getProviderById(id);
    assert.equal(provider?.subscriptionRisk, undefined, id);
    assert.equal(provider?.riskNoticeVariant, undefined, id);
  }
});

test("C6 records dated official sources", () => {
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
