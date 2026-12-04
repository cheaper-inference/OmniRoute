import assert from "node:assert/strict";
import test from "node:test";

import {
  FREE_MODEL_BUDGETS,
  RETIRED_FREE_ROWS,
  grantsFreeAccess,
} from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { getEligibleFreeOnboardingProviders } from "@/lib/providers/freeOnboarding.ts";
import {
  getCredentialRequirement,
  worksWithoutCredential,
} from "@/shared/utils/providerCredentialRequirement.ts";

import { assertCatalogWave, assertContributionsMatch } from "./_helpers/freeProviderWave.ts";
import { membershipFromProviderConstants } from "./_helpers/providerAccessMembership.ts";

const WAVE = ["iflytek", "sparkdesk", "liquid", "nlpcloud", "nvidia"];

test("W05b reclassifies verified offers without adding a numerical quota", () => {
  assertCatalogWave(WAVE);
  assertContributionsMatch(WAVE);
  for (const row of FREE_MODEL_BUDGETS.filter(
    ({ provider, freeType }) => WAVE.includes(provider) && grantsFreeAccess(freeType)
  )) {
    assert.ok(
      REGISTRY[row.provider].models.some(({ id }) => id === row.modelId),
      row.modelId
    );
  }
});

test("keyless rows route anonymously or belong to a web or OAuth integration", () => {
  for (const { provider, modelId } of FREE_MODEL_BUDGETS.filter(
    ({ freeType }) => freeType === "keyless"
  )) {
    const { noAuth, webCookie, oauth } = membershipFromProviderConstants(provider);
    if (noAuth || webCookie || oauth) continue;
    assert.ok(worksWithoutCredential(getCredentialRequirement(provider)), `${provider}/${modelId}`);
  }
  const eligible = getEligibleFreeOnboardingProviders().map(({ id }) => id);
  assert.ok(eligible.includes("duckduckgo-web"));
  for (const provider of ["iflytek", "sparkdesk", "liquid", "nlpcloud", "muse-spark-web"]) {
    assert.ok(!eligible.includes(provider), provider);
  }
});

test("W05b keeps verified retirements in the ledger with their last published quota", () => {
  const retired = RETIRED_FREE_ROWS.filter(({ retiredAt }) => retiredAt === "2026-12-04");
  assert.deepEqual(
    retired.map(({ provider, modelId, reason }) => [provider, modelId, reason]),
    [
      ["cerebras", "zai-glm-4.7", "id-retired"],
      ["iflytek", "generalv3.5", "id-retired"],
      ["nvidia", "google/gemma-4-31b-it", "id-retired"],
      ["nvidia", "openai/gpt-oss-20b", "id-retired"],
      ["nvidia", "nvidia/nemotron-3.5-super-vl-120b-a12b", "ended"],
      ["publicai", "allenai/Olmo-3-32B-Think", "id-retired"],
    ]
  );
  for (const row of retired) {
    assert.equal(row.lastListedMonthlyTokens, 0, row.modelId);
    assert.match(row.evidence, /https:\/\/\S+.+2026-12-04/, row.modelId);
    const catalogRow = FREE_MODEL_BUDGETS.find(
      ({ provider, modelId }) => provider === row.provider && modelId === row.modelId
    );
    assert.equal(catalogRow?.freeType, "discontinued", row.modelId);
    assert.equal(catalogRow.poolKey, row.poolKey, row.modelId);
  }
});

test("W05b keeps the confirmed signup rows and adds no promotional model", () => {
  const signup = (id: string) =>
    FREE_MODEL_BUDGETS.filter(
      ({ provider, freeType }) => provider === id && grantsFreeAccess(freeType)
    );
  assert.deepEqual(
    signup("cerebras").map(({ modelId }) => modelId),
    ["gpt-oss-120b"]
  );
  assert.equal(signup("cerebras")[0].hardStopGuaranteed, true);
  assert.deepEqual(
    signup("publicai").map(({ modelId }) => modelId),
    ["swiss-ai/apertus-70b-instruct", "aisingapore/Qwen-SEA-LION-v4-32B-IT"]
  );
  for (const row of [...signup("cerebras"), ...signup("publicai")]) {
    assert.equal(row.freeType, "one-time-initial", row.modelId);
    assert.equal(row.creditTokens, 0, row.modelId);
  }
});
