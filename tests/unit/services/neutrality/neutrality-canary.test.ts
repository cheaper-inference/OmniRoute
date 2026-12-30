// Verify the invariance guard against mutants of open-sse/services/autoCombo/scoring.ts.
import assert from "node:assert/strict";
import test from "node:test";

import { scorePool } from "@omniroute/open-sse/services/autoCombo/scoring.ts";

import { assertProviderIdInvariance, makeMatchedCandidates } from "./_invariance.ts";

const sponsor = "cheaperinference";
const candidates = makeMatchedCandidates(sponsor);

test("the real Auto-Combo scorer passes the provider ID invariance guard", () => {
  assert.doesNotThrow(() =>
    assertProviderIdInvariance((pool) => scorePool(pool, "coding"), candidates, sponsor)
  );
});

test("the invariance guard catches a Cheaper Inference score bonus", () => {
  assert.throws(
    () =>
      assertProviderIdInvariance(
        (pool) =>
          scorePool(pool, "coding")
            .map((row) => ({ ...row, score: row.score + (row.provider === sponsor ? 0.01 : 0) }))
            .sort((a, b) => b.score - a.score),
        candidates,
        sponsor
      ),
    { name: "AssertionError", message: /Score changed.*cheaperinference/ }
  );
});

test("the invariance guard catches a Cheaper Inference tiebreaker with identical scores", () => {
  assert.throws(
    () =>
      assertProviderIdInvariance(
        (pool) =>
          scorePool(pool, "coding").sort(
            (a, b) =>
              b.score - a.score || Number(b.provider === sponsor) - Number(a.provider === sponsor)
          ),
        candidates,
        sponsor
      ),
    { name: "AssertionError", message: /Rank order changed.*cheaperinference/ }
  );
});
