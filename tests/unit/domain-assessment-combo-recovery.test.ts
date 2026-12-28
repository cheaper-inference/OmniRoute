import assert from "node:assert/strict";
import test from "node:test";

import { SelfHealer } from "../../src/domain/assessment/selfHealer.ts";
import type { ModelAssessment } from "../../src/domain/assessment/types.ts";

function assessment(modelId: string, changes: Partial<ModelAssessment> = {}): ModelAssessment {
  return {
    id: "local/" + modelId,
    providerId: "local",
    modelId,
    status: "working",
    latencyP50: null,
    latencyP95: null,
    successRate: 1,
    supportsVision: false,
    supportsToolCall: false,
    supportsStreaming: true,
    supportsStructuredOutput: false,
    maxContextWindow: null,
    maxOutputTokens: null,
    categories: ["coding"],
    tier: "balanced",
    fitnessScores: {
      coding: 0.5,
      reasoning: 0,
      reasoning_deep: 0,
      chat: 0,
      fast: 0,
      vision: 0,
      tool_call: 0,
      structured_output: 0,
    },
    lastTested: null,
    lastError: null,
    consecutiveFails: 0,
    probeCount: 1,
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-01-01T00:00:00Z",
    ...changes,
  };
}

function results(...rows: ModelAssessment[]) {
  return new Map(rows.map((row) => [row.id, row]));
}

function combo(...names: string[]) {
  const name = "auto/best-coding";
  return {
    id: "group",
    name,
    data: {
      name,
      models: names.map((model) => ({
        id: model,
        kind: "model",
        model,
        providerId: "local",
        weight: 20,
      })),
    },
  };
}

test("mixed failures reduce weights within bounds without changing the source combo", () => {
  const healer = new SelfHealer({ minimumWeight: 12, maxWeightReduction: 0.5 });
  const input = combo("busy", "slow", "broken", "untested");
  const original = structuredClone(input);
  const {
    combo: updated,
    health,
    actions,
  } = healer.healCombo(
    input,
    results(
      assessment("busy", { status: "rate_limited" }),
      assessment("slow", { status: "timeout" }),
      assessment("broken", { status: "broken", lastError: "offline" })
    )
  );
  assert.deepEqual(input, original);
  assert.deepEqual(
    updated.data.models.map((m) => [m.model, m.weight]),
    [
      ["busy", 12],
      ["slow", 14],
      ["untested", 20],
    ]
  );
  assert.equal(health.healthScore, 0.75);
  assert.equal(health.deadModelCount, 1);
  assert.equal(health.autoFixCount, 3);
  assert.deepEqual(
    actions.map((a) => a.actionType),
    ["reduce_weight", "reduce_weight", "remove_model"]
  );
  assert.match(actions[2].reason, /offline/);
  const log = healer.getHealLog();
  log.pop();
  assert.deepEqual(healer.getHealLog(), actions);
});

test("emergency recovery prefers a matching working model over a more reliable unrelated model", () => {
  const healer = new SelfHealer();
  const broken = assessment("down", { status: "broken" });
  const unrelated = assessment("fast", { categories: ["fast"] });
  const best = assessment("coder", { successRate: 0.8 });
  best.fitnessScores.coding = 0.9;
  const pool = results(broken, unrelated, assessment("basic"), best);
  const recovered = healer.healCombo(combo("down"), pool);
  assert.deepEqual(
    recovered.combo.data.models.map((m) => [m.model, m.weight]),
    [["coder", 100]]
  );
  assert.deepEqual(
    recovered.actions.map((a) => a.actionType),
    ["remove_model", "emergency_replace"]
  );
  assert.equal(recovered.health.healthScore, 1);
  assert.equal(healer.healCombo(combo("down"), results(broken)).combo.data.models.length, 0);

  const disabled = new SelfHealer({ selfHealEnabled: false }).healCombo(combo("down"), pool);
  assert.deepEqual(disabled.combo, combo("down"));
  assert.deepEqual(disabled.actions, []);
  assert.equal(disabled.health.lastAutoFix, null);
});

test("generated coding combos rank only eligible models and cap the list at five", () => {
  const candidates = Array.from({ length: 6 }, (_, i) => {
    const row = assessment("code/" + i);
    row.fitnessScores.coding = i / 10;
    return row;
  });
  const healer = new SelfHealer();
  const generated = healer.generateCombosFromAssessments(
    results(
      ...candidates,
      assessment("limited", { status: "rate_limited" }),
      assessment("free", { tier: "free" })
    )
  );
  const coding = generated.find((row) => row.template.name === "auto/best-coding");
  assert.ok(coding);
  assert.deepEqual(
    coding.models.map((m) => m.model),
    [5, 4, 3, 2, 1].map((i) => "local/code/" + i)
  );
  assert.equal(coding.models[0].id, "auto/best-coding-m1-local-code-5");
  assert.equal(
    generated.some((row) => row.template.name === "auto/best-vision"),
    false
  );
});

test("fallback ranks working models by success rate without a matching template or tier", () => {
  const healer = new SelfHealer();
  const reliable = assessment("reliable", { tier: "free", successRate: 0.9 });
  const pool = results(
    assessment("unavailable", { status: "broken" }),
    assessment("intermittent", { tier: "free", successRate: 0.4 }),
    reliable
  );
  for (const name of ["custom", "auto/best-coding"]) {
    assert.equal(healer.findBestWorkingModel(name, pool), reliable);
  }
  assert.deepEqual(healer.healCombo(combo(), pool).actions, []);
});
