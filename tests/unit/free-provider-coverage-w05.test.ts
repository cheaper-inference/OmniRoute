import assert from "node:assert/strict";
import test from "node:test";

import {
  FREE_MODEL_BUDGETS,
  RETIRED_FREE_ROWS,
} from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { getEligibleFreeOnboardingProviders } from "@/lib/providers/freeOnboarding.ts";
import { getProviderById, providerAllowsOptionalApiKey } from "@/shared/constants/providers.ts";

import { assertCatalogWave, assertContributionsMatch } from "./_helpers/freeProviderWave.ts";
import { PROVIDER_EXPECTATIONS } from "./free-provider-coverage.expectations.ts";

const WAVE = [
  "baidu",
  "blackbox",
  "friendliai",
  "inference-net",
  "reka",
  "coze",
  "antigravity",
  "pollinations",
  "kilo-gateway",
  "aihorde",
  "agnes",
  "agnes-cn",
];
const AGY_RETIRED = [
  "gemini-3.8-flash-high",
  "gemini-3.8-flash-medium",
  "gemini-3.8-flash-low",
  "claude-opus-4-6-thinking",
  "claude-sonnet-4-6",
  "gpt-oss-120b-medium",
];

test("W05 retires confirmed offers and keeps the providers in the registry", () => {
  assertCatalogWave(WAVE);
  for (const provider of WAVE) assert.ok(REGISTRY[provider], provider);
});

test("W05 providers contribute no numerical quota", () => {
  assertContributionsMatch(WAVE);
});

test("Antigravity and agy are one integration counted once", () => {
  assert.equal(getProviderById("agy")?.hasFree, true);
  assert.notEqual(getProviderById("antigravity")?.hasFree, true);
  assert.equal(
    FREE_MODEL_BUDGETS.some(({ provider }) => provider === "antigravity"),
    false
  );
  const rows = FREE_MODEL_BUDGETS.filter(({ provider }) => provider === "agy");
  assert.deepEqual(
    rows
      .filter(({ freeType }) => freeType !== "discontinued")
      .map(({ modelId }) => modelId)
      .sort(),
    [
      "gemini-4-hydrogen-high",
      "gemini-4-hydrogen-low",
      "gemini-4-hydrogen-medium",
      "gemini-4-hydrogen-xhigh",
    ]
  );
  for (const row of rows) assert.equal(row.tos, "avoid", row.modelId);
  for (const modelId of AGY_RETIRED) {
    const row = rows.find((entry) => entry.modelId === modelId);
    assert.equal(row?.freeType, "discontinued", modelId);
    assert.equal(row.monthlyTokens, 0, modelId);
    assert.equal(row.creditTokens, 0, modelId);
  }
});

test("W05 ledger entries retain the last listed quotas and dated official evidence", () => {
  const actual = RETIRED_FREE_ROWS.filter(({ retiredAt }) => retiredAt === "2026-12-02");
  const expected = WAVE.flatMap((provider) =>
    (PROVIDER_EXPECTATIONS[provider].retired ?? []).map((row) => ({ provider, ...row }))
  ).concat(
    AGY_RETIRED.map((modelId) => ({
      provider: "agy",
      modelId,
      lastListedMonthlyTokens: 0,
      reason: "id-retired" as const,
    }))
  );
  const key = (row: { provider: string; modelId: string }) => `${row.provider}/${row.modelId}`;
  const sortByKey = (a: Parameters<typeof key>[0], b: Parameters<typeof key>[0]) =>
    key(a).localeCompare(key(b));
  assert.deepEqual(
    actual
      .map(({ provider, modelId, lastListedMonthlyTokens, reason }) => ({
        provider,
        modelId,
        lastListedMonthlyTokens,
        reason,
      }))
      .sort(sortByKey),
    expected.sort(sortByKey)
  );
  for (const row of actual) {
    assert.match(row.evidence, /https:\/\/\S+.+2026-12-02/, key(row));
    assert.equal(
      row.poolKey,
      FREE_MODEL_BUDGETS.find((entry) => key(entry) === key(row))?.poolKey,
      key(row)
    );
  }
});

test("Pollinations requires a key and providers without keyless access stay out of one-click setup", () => {
  assert.equal(getProviderById("pollinations")?.anonymousFallback, false);
  assert.equal(providerAllowsOptionalApiKey("pollinations"), false);
  const ids = getEligibleFreeOnboardingProviders().map(({ id }) => id);
  assert.ok(ids.includes("aihorde"));
  assert.ok(!ids.includes("uncloseai"));
  assert.ok(!ids.includes("pollinations"));
});
