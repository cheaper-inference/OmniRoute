/**
 * tests/unit/combo-execution-candidates-concurrent.test.ts
 *
 * Two requests can run the same combo step at once, which produces identical execution keys.
 * Each execution owns a token, so its candidates stay reachable until IT finishes — in whatever
 * order requests complete — and retention is bounded by in-flight executions, not by request count.
 */

import test from "node:test";
import assert from "node:assert/strict";

const {
  __clearExecutionCandidatesForTests,
  __executionCandidateRefsForTests,
  __expireExecutionCandidatesForTests,
  _registerExecutionCandidates,
  _unregisterExecutionCandidates,
  nextExecutionCandidateToken,
  setCandidateQuotaSoftPenalty,
} = await import("../../open-sse/services/combo/autoStrategy.ts");

type Candidate = { executionKey: string; stepId: string; quotaSoftPenalty?: boolean };

function candidate(stepId = "step-1"): Candidate {
  return { executionKey: "combo-key", stepId };
}

function register(candidates: Candidate[]): number {
  const token = nextExecutionCandidateToken();
  _registerExecutionCandidates(candidates, token);
  return token;
}

test.beforeEach(() => {
  __clearExecutionCandidatesForTests();
});

test("the newer request finishing first keeps the older one's candidate", () => {
  const older = candidate();
  const newer = candidate();
  register([older]);
  const newerToken = register([newer]);

  const before = __executionCandidateRefsForTests();
  // The request that registered last finishes first.
  _unregisterExecutionCandidates([newerToken]);

  setCandidateQuotaSoftPenalty("combo-key", "step-1", true);
  assert.equal(older.quotaSoftPenalty, true, "the still-running request keeps its candidate");
  assert.equal(
    __executionCandidateRefsForTests(),
    before - 1,
    "exactly the finishing request's bucket is released"
  );
});

test("a penalty reaches every in-flight candidate for the step", () => {
  const first = candidate();
  const second = candidate();
  register([first]);
  register([second]);

  setCandidateQuotaSoftPenalty("combo-key", "step-1", true);
  assert.equal(first.quotaSoftPenalty, true);
  assert.equal(second.quotaSoftPenalty, true);
});

test("cleanup releases only the caller's own bucket", () => {
  const mine = candidate();
  const other = candidate();
  const myToken = register([mine]);
  const otherToken = register([other]);

  _unregisterExecutionCandidates([myToken]);
  setCandidateQuotaSoftPenalty("combo-key", "step-1", true);
  assert.equal(mine.quotaSoftPenalty, undefined, "my bucket is gone");
  assert.equal(other.quotaSoftPenalty, true, "the other request still owns its bucket");

  _unregisterExecutionCandidates([otherToken]);
});

test("sustained traffic on one combo step does not grow retention", () => {
  for (let request = 0; request < 200; request += 1) {
    const token = register([candidate(), candidate("step-2")]);
    _unregisterExecutionCandidates([token]);
  }
  const retained = __executionCandidateRefsForTests();
  assert.equal(retained, 0, `finished executions retain nothing, retained=${retained}`);
});

test("an execution that never cleans up expires on the TTL", () => {
  const orphan = candidate("step-2");
  register([orphan]);

  __expireExecutionCandidatesForTests(Date.now() + 11 * 60 * 1000);

  setCandidateQuotaSoftPenalty("combo-key", "step-2", true);
  assert.equal(orphan.quotaSoftPenalty, undefined, "an expired execution is a no-op");
});

test("a live dispatch remains registered during a concurrent sweep; an orphan expires without traffic", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"] });
  const live = candidate();
  const owned = nextExecutionCandidateToken(true);
  _registerExecutionCandidates([live], owned);
  const orphan = candidate();
  register([orphan]);

  // No subsequent registration or cleanup is needed to remove an unowned bucket.
  t.mock.timers.tick(11 * 60 * 1000);
  assert.equal(__executionCandidateRefsForTests(), 1);
  const other = register([candidate()]);
  __expireExecutionCandidatesForTests(Date.now() + 11 * 60 * 1000);
  setCandidateQuotaSoftPenalty("combo-key", "step-1", true);
  assert.equal(live.quotaSoftPenalty, true);
  assert.equal(orphan.quotaSoftPenalty, undefined);
  _unregisterExecutionCandidates([owned, other]);
  assert.equal(__executionCandidateRefsForTests(), 0);
});
