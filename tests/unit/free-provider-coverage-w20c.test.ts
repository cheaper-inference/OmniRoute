import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { FREE_MODEL_BUDGETS } from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { resetDbInstance } from "@/lib/db/core.ts";
import { getEligibleFreeOnboardingProviders } from "@/lib/providers/freeOnboarding.ts";
import { PROVIDER_ENDPOINTS } from "@/shared/constants/config.ts";
import { getDefaultModel, isValidModel } from "@/shared/constants/models.ts";
import { AGGREGATOR_PROVIDER_IDS, getProviderById } from "@/shared/constants/providers.ts";

import { parseProviderProvenance } from "../../scripts/quality/providerProvenance.ts";
import {
  assertCatalogWave,
  assertContributionsMatch,
  assertRiskNoticeWave,
} from "./_helpers/freeProviderWave.ts";

const id = "scaledown";
const endpoint = "https://api.scaledown.ai/v1/chat/completions";
const checkedAt = "2026-12-09";

test.after(resetDbInstance);

test("W20c lists ScaleDown's two chat tasks and defaults to summarize", () => {
  const entry = REGISTRY[id];
  assert.ok(entry);
  assert.equal(entry.id, id);
  assert.equal(entry.alias, id);
  assert.equal(entry.format, "openai");
  assert.equal(entry.executor, "default");
  assert.equal(entry.authType, "apikey");
  assert.equal(entry.authHeader, "x-api-key");
  assert.equal(entry.baseUrl, endpoint);
  assert.equal(PROVIDER_ENDPOINTS.scaledown, endpoint);
  assert.equal(getProviderById(id)?.name, "ScaleDown");
  assert.deepEqual(getProviderById(id)?.serviceKinds, ["llm"]);
  assert.equal(AGGREGATOR_PROVIDER_IDS.has(id), false);
  assert.deepEqual(
    entry.models.map(({ id: modelId }) => modelId),
    ["summarize", "extract"]
  );
  assert.equal(getDefaultModel(id), "summarize");
  for (const modelId of ["summarize", "extract"]) {
    assert.equal(isValidModel(id, modelId), true, modelId);
  }
  for (const modelId of ["classify", "compress", "toolcall"]) {
    assert.equal(isValidModel(id, modelId), false, modelId);
  }
});

test("W20c describes the starter offer without counting it toward the free catalog", () => {
  assertCatalogWave([id]);
  assert.equal(
    FREE_MODEL_BUDGETS.some((row) => row.provider === id),
    false
  );
  assertContributionsMatch([id]);
  assert.equal(
    getEligibleFreeOnboardingProviders().some((provider) => provider.id === id),
    false
  );
});

test("W20c records the official offer and the caution terms verdict", () => {
  assertRiskNoticeWave([{ id, tos: "caution" }]);
  const provenance = parseProviderProvenance(
    JSON.parse(
      readFileSync(
        new URL("../../config/quality/provider-provenance.json", import.meta.url),
        "utf8"
      )
    )
  );
  const record = provenance.added.find(({ providerId }) => providerId === id);
  assert.ok(record);
  assert.equal(record.discoveredVia, "provider-page");
  assert.equal(record.sourceUrl, "https://scaledown.ai/#pricing");
  assert.equal(record.checkedAt, checkedAt);
  assert.match(record.checkedExcerpt, /^"50M free tokens to start, no credit card needed"/);
  assert.match(record.checkedExcerpt, /Class D starter offer/);
  assert.match(record.checkedExcerpt, /llms\.txt cites 1M tokens/);
  assert.match(record.checkedExcerpt, /introduction says "free for December"/);
  assert.match(record.checkedExcerpt, /terms text not published as of 2026-12-09/);
  assert.deepEqual(record.tos, {
    verdict: "caution",
    url: "https://scaledown.ai/terms/",
    checkedAt,
  });
});
