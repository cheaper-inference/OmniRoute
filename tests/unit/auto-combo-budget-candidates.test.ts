import assert from "node:assert/strict";
import { test } from "node:test";

import {
  estimateCandidateCost,
  estimateCandidateInputTokens,
  filterCandidatesByBudget,
  resolveCandidateBudget,
} from "../../open-sse/services/combo/candidateBudget";

const first = { id: "first", costPer1MTokens: 2 };
const second = { id: "second", costPer1MTokens: 2 };
const premium = { id: "premium", costPer1MTokens: 5 };
const candidates = [first, premium, second];

test("request cap and fallback override the stored budget independently", () => {
  const config = { budgetCap: 1, budgetFallback: "strict" } as const;
  assert.deepEqual(resolveCandidateBudget(config, { budgetCap: 0.25 }), {
    budgetCap: 0.25,
    budgetFallback: "strict",
    requestBudgetCap: 0.25,
    requestBudgetFallback: undefined,
  });
  assert.deepEqual(resolveCandidateBudget(config, { budgetCap: -1, budgetFallback: "cheapest" }), {
    budgetCap: 1,
    budgetFallback: "cheapest",
    requestBudgetCap: undefined,
    requestBudgetFallback: "cheapest",
  });
});

test("unusable message values use the empty input estimate and nonpositive estimates price 1000 tokens", () => {
  const empty = estimateCandidateInputTokens([]);
  for (const value of [null, undefined, true, 123]) {
    assert.equal(estimateCandidateInputTokens(value), empty);
  }
  assert.ok(estimateCandidateInputTokens("a complete request") > empty);
  assert.equal(estimateCandidateCost(first, 0), 0.002);
  assert.equal(estimateCandidateCost(first, -1), 0.002);
  assert.equal(estimateCandidateCost(first, 2500), 0.005);
});

test("an exact budget match admits every affordable candidate in original order", () => {
  assert.deepEqual(filterCandidatesByBudget(candidates, 0.005, true, 2500), [first, second]);
  assert.deepEqual(filterCandidatesByBudget(candidates, undefined, true, 2500), candidates);
  assert.deepEqual(filterCandidatesByBudget([], 0.001, true, 2500), []);
});

test("over budget requests retain tied cheapest candidates unless strict mode requires a 402", async () => {
  assert.deepEqual(filterCandidatesByBudget(candidates, 0.001, false, 2500), [first, second]);
  const refusal = filterCandidatesByBudget(candidates, 0.001, true, 2500);
  assert.ok(refusal instanceof Response);
  assert.equal(refusal.status, 402);
  const body = await refusal.json();
  assert.ok(body.error.message.includes("$0.0010"));
  assert.ok(body.error.message.includes("$0.0050"));
});
