import assert from "node:assert/strict";
import test from "node:test";

import { combineQuotaAlternatives } from "../../src/lib/usage/availabilityAlternatives.ts";
import type {
  QuotaAvailabilityDecision,
  QuotaAvailabilityWindow,
} from "../../src/lib/usage/availabilityTypes.ts";

const fallback: QuotaAvailabilityDecision = {
  usable: null,
  blockers: [],
  allowanceReasons: [],
  fetchedAt: null,
};
function blocked(...blockers: QuotaAvailabilityWindow[]): QuotaAvailabilityDecision {
  return { ...fallback, usable: false, blockers };
}
function quota(
  name: string,
  resetAt: string | null,
  kind: QuotaAvailabilityWindow["kind"] = "fiveHour"
): QuotaAvailabilityWindow {
  return { name, resetAt, kind };
}

test("each pool waits for its last blocker before competing for earliest recovery", () => {
  const early = quota("early", "2026-01-01T01:00:00Z");
  const late = quota("late", "2026-01-01T03:00:00Z");
  const middle = quota("middle", "2026-01-01T02:00:00Z");
  const result = combineQuotaAlternatives([blocked(early, late), blocked(middle)], fallback);
  assert.deepEqual(result.usable, false);
  assert.deepEqual(result.recoveryWindow, middle);
  assert.deepEqual(result.blockers, [early, late, middle]);
});

test("unknown deadlines prevent a pool from promising an earlier recovery", () => {
  const unknown = quota("pending", null);
  const known = quota("known", "2026-01-01T05:00:00Z");
  const uncertain = blocked(quota("early", "2026-01-01T01:00:00Z"), unknown);
  assert.deepEqual(
    combineQuotaAlternatives([uncertain, blocked(known)], fallback).recoveryWindow,
    known
  );
  assert.deepEqual(combineQuotaAlternatives([uncertain, fallback], fallback), fallback);
});

test("unknown reset ties prefer overall blockers within a pool and specific windows across pools", () => {
  const overall = quota("account", null, "overall");
  const a = quota("alpha", "pending");
  const z = quota("zeta", null);
  const pool = blocked(a, overall);
  const other = blocked(z);
  for (const decisions of [
    [pool, other],
    [other, pool],
  ]) {
    assert.deepEqual(combineQuotaAlternatives(decisions, fallback).recoveryWindow, z);
  }
  assert.deepEqual(combineQuotaAlternatives([blocked(z, a), other], fallback).recoveryWindow, a);
});

test("nested alternatives preserve the recovery selected by the inner pool", () => {
  const first = blocked(quota("first", "2026-01-01T01:00:00Z"));
  const last = blocked(quota("last", "2026-01-01T03:00:00Z"));
  const inner = combineQuotaAlternatives([last, first], fallback);
  const middle = blocked(quota("middle", "2026-01-01T02:00:00Z"));
  assert.deepEqual(
    combineQuotaAlternatives([inner, middle], fallback).recoveryWindow,
    first.blockers[0]
  );
  assert.deepEqual(combineQuotaAlternatives([inner], fallback), inner);
  assert.deepEqual(combineQuotaAlternatives([], fallback), fallback);
});
