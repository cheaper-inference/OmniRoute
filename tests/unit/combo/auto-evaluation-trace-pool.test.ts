import assert from "node:assert/strict";
import { test } from "node:test";

import {
  applyTracedPoolStage,
  recordAutoCandidatePool,
  recordAutoExclusion,
  recordAutoSurvivors,
} from "../../../open-sse/services/autoCombo/autoEvaluationTrace.ts";
import {
  getComboTrace,
  resetComboTraceStore,
  startAutoEvaluationTrace,
  startComboTrace,
} from "../../../open-sse/services/combo/decisionTrace.ts";

function begin(id: string) {
  resetComboTraceStore();
  startComboTrace(id, { strategy: "auto", comboName: "auto" });
  startAutoEvaluationTrace(id);
}

test("pool filtering matches cloned candidates by dispatch target and returns the original filtered array", (t) => {
  const id = "trace-filter";
  begin(id);
  t.after(resetComboTraceStore);
  const plain = { provider: "example", model: "small" };
  const alias = { ...plain, modelStr: "custom/small" };
  const before = [plain, alias];
  const after = [{ ...plain }];
  recordAutoCandidatePool(id, before);
  assert.equal(applyTracedPoolStage(id, before, before, "paid_only", "unchanged"), before);
  assert.equal(applyTracedPoolStage(id, before, after, "category_tier", "tier mismatch"), after);
  recordAutoSurvivors(id, after, "category_tier");
  const evaluation = getComboTrace(id)?.autoEvaluation;
  assert.ok(evaluation);
  assert.deepEqual(
    evaluation.candidates.map((c) => c.target),
    ["example/small", "custom/small"]
  );
  assert.deepEqual(
    evaluation.transitions.map(({ target, stage, outcome, reason, detail }) => [
      target,
      stage,
      outcome,
      reason,
      detail,
    ]),
    [
      ["custom/small", "category_tier", "excluded", "auto_constraint_filter", "tier mismatch"],
      ["example/small", "category_tier", "survived", undefined, undefined],
    ]
  );
});

test("exclusion details stay lazy without tracing and a failed formatter does not stop later events", (t) => {
  const id = "trace-detail";
  begin(id);
  t.after(resetComboTraceStore);
  const candidate = { provider: "example", model: "large" };
  let calls = 0;
  const detail = () => {
    calls++;
    return "outside tier";
  };
  recordAutoExclusion(undefined, candidate, "category_tier", "auto_constraint_filter", detail);
  assert.equal(calls, 0);
  recordAutoExclusion(id, candidate, "paid_only", "auto_constraint_filter", () => {
    throw new Error("formatter unavailable");
  });
  recordAutoExclusion(id, candidate, "category_tier", "auto_constraint_filter", detail);
  recordAutoExclusion(id, candidate, "candidate_override", "auto_constraint_filter");
  assert.equal(calls, 1);
  assert.deepEqual(
    getComboTrace(id)?.autoEvaluation?.transitions.map(({ stage, detail }) => [stage, detail]),
    [
      ["category_tier", "outside tier"],
      ["candidate_override", undefined],
    ]
  );
});
