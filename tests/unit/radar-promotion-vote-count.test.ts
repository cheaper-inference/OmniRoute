import assert from "node:assert/strict";
import { test } from "node:test";

import { applyPromotionVoteCount } from "../../src/lib/radar/promotionVoteCount";

const since = "2026-12-04T00:00:00Z";
const counts = { works: 12, ended: 3 };

test("first vote adds one", () => {
  assert.deepEqual(applyPromotionVoteCount(counts, "works", since, null), { works: 13, ended: 3 });
});

test("same vote again keeps counts", () => {
  assert.deepEqual(
    applyPromotionVoteCount(counts, "works", since, { kind: "works", since }),
    counts
  );
});

test("switching kind moves one count", () => {
  assert.deepEqual(applyPromotionVoteCount(counts, "ended", since, { kind: "works", since }), {
    works: 11,
    ended: 4,
  });
});

test("never below zero", () => {
  const empty = { works: 0, ended: 0 };
  assert.deepEqual(applyPromotionVoteCount(empty, "works", since, { kind: "ended", since }), {
    works: 1,
    ended: 0,
  });
});

test("a vote from an older since leaves the prior kind count alone", () => {
  const previousVote = { kind: "ended", since: "2026-12-03T00:00:00Z" } as const;
  assert.deepEqual(applyPromotionVoteCount(counts, "works", since, previousVote), {
    works: 13,
    ended: 3,
  });
});
