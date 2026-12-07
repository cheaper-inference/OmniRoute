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
  { id: "compactif", base: "https://api.compactif.ai/v1", aggregator: false, tos: "caution" },
  { id: "helicone", base: "https://ai-gateway.helicone.ai/v1", aggregator: true, tos: "caution" },
  { id: "therouter", base: "https://api.therouter.ai/v1", aggregator: true, tos: "ok" },
  { id: "hostinger", base: "https://router.hostinger.com/v1", aggregator: true, tos: "caution" },
  { id: "inferenceapis", base: "https://api.inferenceapis.com/v1", aggregator: true, tos: "ok" },
  { id: "parasail", base: "https://api.parasail.io/v1", aggregator: false, tos: "caution" },
  {
    id: "prisminference",
    base: "https://api.prisminference.com/v1",
    aggregator: false,
    tos: "caution",
  },
  { id: "openinfer", base: "https://platform.openinfer.io/v1", aggregator: false, tos: "caution" },
  { id: "scx", base: "https://api.scx.ai/v1", aggregator: false, tos: "caution" },
] as const;
const WAVE = PROVIDERS.map(({ id }) => id);
const KEYLESS_WAVE_IDS: readonly string[] = [];

test.after(resetDbInstance);

test("C4 registers OpenAI-compatible endpoints with live model discovery", () => {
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

test("C4 has no free catalog rows or contributions", () => {
  assertCatalogWave(WAVE);
  assertContributionsMatch(WAVE);
  for (const id of WAVE) {
    assert.ok(!FREE_MODEL_BUDGETS.some((row) => row.provider === id), id);
    assert.equal(getProviderById(id)?.hasFree, false, id);
    assert.match(getProviderById(id)?.freeNote ?? "", /\(checked 2026-12-07\)$/);
  }
});

test("C4 providers require API keys and stay out of one-click setup", () => {
  const eligible = new Set(getEligibleFreeOnboardingProviders().map((provider) => provider.id));
  for (const id of WAVE) {
    assert.equal(id in NOAUTH_PROVIDERS, KEYLESS_WAVE_IDS.includes(id), id);
    assert.equal(eligible.has(id), false, id);
  }
});

test("C4 records the terms verdicts without risk notices", () => {
  assertRiskNoticeWave(PROVIDERS.map(({ id, tos }) => ({ id, tos })));
  for (const id of WAVE) {
    const provider = getProviderById(id);
    assert.equal(provider?.subscriptionRisk, undefined, id);
    assert.equal(provider?.riskNoticeVariant, undefined, id);
  }
});

test("C4 records dated official sources", () => {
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

test("the passthrough builder configures Bearer auth and derives both routes from the API root", async () => {
  const { buildOpenAiCompatiblePassthroughEntry } =
    await import("../../open-sse/config/providers/openAiCompatiblePassthrough.ts");
  const entry = buildOpenAiCompatiblePassthroughEntry("x", "https://example.test/v1");

  assert.equal(entry.id, "x");
  assert.equal(entry.alias, "x");
  assert.equal(entry.format, "openai");
  assert.equal(entry.executor, "default");
  assert.equal(entry.authType, "apikey");
  assert.equal(entry.authHeader, "bearer");
  assert.equal(entry.baseUrl, "https://example.test/v1/chat/completions");
  assert.equal(entry.modelsUrl, "https://example.test/v1/models");
  assert.equal(entry.passthroughModels, true);
  assert.deepEqual(entry.models, []);
});
