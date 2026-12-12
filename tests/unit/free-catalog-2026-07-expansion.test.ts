import assert from "node:assert/strict";
import test from "node:test";

import {
  FREE_MODEL_BUDGETS,
  RETIRED_FREE_ROWS,
  computeFreeModelTotals,
} from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";
import { AI_PROVIDERS } from "@/shared/constants/providers.ts";

/**
 * 2026-07 expansion: providers whose free tier was documented upstream but never
 * mapped here. Each assertion pins a decision that is easy to silently undo.
 */

const byProvider = (id: string) => FREE_MODEL_BUDGETS.filter((m) => m.provider === id);

test("navy registers exactly one quota for all five rows", () => {
  const rows = byProvider("navy");
  assert.equal(rows.length, 5);
  assert.deepEqual(
    rows.filter((r) => r.monthlyTokens > 0).map((r) => [r.modelId, r.monthlyTokens]),
    [["shared-pool", 4_500_000]]
  );
  for (const row of rows) {
    assert.equal(row.freeType, "recurring-daily");
    assert.equal(row.poolKey, "navy-free");
    assert.deepEqual(row.gates, ["discord"]);
  }
  const ledger = RETIRED_FREE_ROWS.filter((r) => r.provider === "navy");
  assert.deepEqual(
    ledger.map((r) => [r.modelId, r.poolKey, r.lastListedMonthlyTokens, r.reason, r.revivedAt]),
    [["shared-pool", "navy-free", 4_500_000, "unverifiable", "2026-12-01"]]
  );
});

test("OVHcloud retires all five free catalog rows after the anonymous limit changed", () => {
  const rows = byProvider("ovhcloud");
  assert.deepEqual(rows.map(({ modelId }) => modelId).sort(), [
    "Mistral-Small-3.2-24B-Instruct-2506",
    "Qwen2.5-VL-72B-Instruct",
    "Qwen3.6-27B",
    "gpt-oss-120b",
    "gpt-oss-20b",
  ]);
  for (const row of rows) {
    assert.equal(row.freeType, "discontinued", row.modelId);
  }
});

test("OVHcloud's fallback drops the coder model absent from discovery", () => {
  assert.ok(!REGISTRY.ovhcloud.models.some(({ id }) => id === "Qwen2.5-Coder-32B-Instruct"));
});

const AI_HORDE_FALLBACK_MODELS = ["koboldcpp/Apertus-v1.5-8B", "koboldcpp/Llama-3.2-3B-Instruct"];

test("AI Horde keeps the two selected worker models keyless and retires Qwen Flash Next", () => {
  const rows = byProvider("aihorde");
  const live = rows.filter(({ freeType }) => freeType !== "discontinued");
  assert.deepEqual(live.map(({ modelId }) => modelId).sort(), AI_HORDE_FALLBACK_MODELS);
  for (const row of live) {
    assert.equal(row.freeType, "keyless", row.modelId);
  }
  assert.equal(
    rows.find(({ modelId }) => modelId === "Qwen/Qwen3.8-Flash-Next")?.freeType,
    "discontinued"
  );
});

test("AI Horde's fallback contains the same two worker models as the active catalog", () => {
  assert.deepEqual(REGISTRY.aihorde.models.map(({ id }) => id).sort(), AI_HORDE_FALLBACK_MODELS);
});

test("providers without a published TOKEN quota never inflate the headline", () => {
  // These historical offers had no published token quota, so the retired rows carry zero.
  for (const id of ["agnes", "glm", "glm-cn"]) {
    const rows = byProvider(id);
    assert.ok(rows.length > 0, `${id} must be in the free catalog`);
    assert.ok(
      rows.every((m) => m.monthlyTokens === 0 && m.creditTokens === 0),
      `${id} has no published token quota — it must not carry invented numbers`
    );
    assert.ok(
      rows.every((m) => m.freeType === "discontinued"),
      `${id} no longer advertises free access on its registered endpoint`
    );
  }
  // W12: the zero-priced Flash routes moved to BigModel's standard API, behind a phone check.
  const bigmodelFlash = byProvider("bigmodel");
  assert.equal(bigmodelFlash.length, 6);
  assert.ok(
    bigmodelFlash.every((m) => m.freeType === "recurring-uncapped" && m.gates?.includes("phone")),
    "bigmodel lists its zero-priced Flash routes behind a phone check"
  );

  // https://docs.requesty.ai/features/free-models.md (2026-11-27): 200 requests/day for new organizations.
  const requesty = byProvider("requesty");
  assert.ok(requesty.length > 0);
  for (const row of requesty) {
    assert.ok(row.freeType === "recurring-daily" || row.freeType === "discontinued");
    assert.equal(row.monthlyTokens, row.freeType === "recurring-daily" ? 4_800_000 : 0);
    assert.equal(row.creditTokens, 0);
  }
  assert.equal(requesty.filter((row) => row.freeType === "recurring-daily").length, 5);

  const totals = computeFreeModelTotals();
  assert.ok(
    !totals.uncappedProviders.includes("requesty"),
    "Requesty has a recurring request quota"
  );
  // https://wiki.agnes-ai.com/en/docs/pricing.md (2026-12-02): free pricing is for trials.
  assert.equal(totals.uncappedProviders.includes("agnes"), false);
  // The BigModel Flash prices apply to the phone-gated standard API.
  for (const id of ["glm", "glm-cn", "bigmodel"]) {
    assert.equal(totals.uncappedProviders.includes(id), false, id);
  }
});

test("kilo free models carry the train-on-prompts warning", () => {
  const rows = byProvider("kilo-gateway");
  // https://api.kilo.ai/api/gateway/models (2026-12-02): four of the twelve IDs still list at zero cost.
  assert.equal(rows.length, 12, "Kilo keeps historical rows for the retired routes");
  assert.equal(rows.filter(({ freeType }) => freeType !== "discontinued").length, 4);
  // Kilo's public catalog reports mayTrainOnYourPrompts: true on every free
  // model. The privacy cost belongs next to the quota, not hidden.
  assert.ok(
    rows.every((m) => m.trainsOnPrompts === true),
    "every kilo free model must be flagged as training on prompts"
  );
});

test("new providers are routable and canonically registered", () => {
  for (const id of ["navy", "aihorde"]) {
    assert.ok(REGISTRY[id], `${id} must exist in the execution REGISTRY`);
    assert.ok(AI_PROVIDERS[id], `${id} must exist as a canonical provider`);
  }
  // aihorde reaches the volunteer queue with its documented anonymous key.
  assert.equal(REGISTRY.aihorde.anonymousApiKey, "0000000000");
  // The volunteer queue is minutes-slow; the default timeout would abort it.
  assert.equal(REGISTRY.aihorde.timeoutMs, 120_000);
});

test("every catalog provider id resolves to a canonical provider", () => {
  const unknown = [...new Set(FREE_MODEL_BUDGETS.map((m) => m.provider))].filter(
    (id) => !AI_PROVIDERS[id]
  );
  assert.deepEqual(
    unknown,
    [],
    `free catalog references providers that do not exist: ${unknown.join(", ")}`
  );
});
