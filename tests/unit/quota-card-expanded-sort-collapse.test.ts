import { test } from "node:test";
import assert from "node:assert/strict";
import {
  sortQuotasByRemaining,
  getVisibleQuotas,
} from "@/app/(dashboard)/dashboard/usage/components/ProviderLimits/parts/QuotaCardExpanded";

function quota(name: string, remainingPercentage: number) {
  return { name, remainingPercentage };
}

test("sortQuotasByRemaining orders quotas by remaining percentage descending", () => {
  const quotas = [quota("low", 10), quota("high", 90), quota("mid", 50)];
  const sorted = sortQuotasByRemaining(quotas);
  assert.deepEqual(
    sorted.map((q) => q.name),
    ["high", "mid", "low"]
  );
  // original array untouched
  assert.deepEqual(
    quotas.map((q) => q.name),
    ["low", "high", "mid"]
  );
});

test("sortQuotasByRemaining treats unlimited quotas as 100% remaining", () => {
  const quotas = [quota("capped", 40), { name: "unlimited", unlimited: true }];
  const sorted = sortQuotasByRemaining(quotas);
  assert.equal(sorted[0].name, "unlimited");
});

test("getVisibleQuotas collapses to the first 3 rows when not expanded", () => {
  const quotas = [1, 2, 3, 4, 5].map((n) => quota(`q${n}`, n));
  const visible = getVisibleQuotas(quotas, false);
  assert.equal(visible.length, 3);
  assert.deepEqual(
    visible.map((q) => q.name),
    ["q1", "q2", "q3"]
  );
});

test("getVisibleQuotas returns every row when expanded", () => {
  const quotas = [1, 2, 3, 4, 5].map((n) => quota(`q${n}`, n));
  const visible = getVisibleQuotas(quotas, true);
  assert.equal(visible.length, 5);
});

test("getVisibleQuotas returns all rows unchanged when under the default threshold", () => {
  const quotas = [quota("a", 10), quota("b", 20)];
  const visible = getVisibleQuotas(quotas, false);
  assert.equal(visible.length, 2);
});

test("getVisibleQuotas keeps credit rows visible alongside 3 regular rows only for kilocode", () => {
  const withThreeBars = [
    quota("short_term", 89),
    quota("weekly", 69),
    quota("monthly", 69),
    { name: "balance", remainingPercentage: 100, isCredits: true },
  ];
  assert.deepEqual(
    getVisibleQuotas(withThreeBars, false, "kilocode").map((q) => q.name),
    ["short_term", "weekly", "monthly", "balance"]
  );
  assert.deepEqual(
    getVisibleQuotas(withThreeBars, false, "claude").map((q) => q.name),
    ["short_term", "weekly", "monthly"]
  );

  const withFourBars = [
    quota("p1_5h", 80),
    quota("p2_5h", 70),
    quota("p1_1w", 60),
    quota("p2_1w", 50),
    { name: "balance", remainingPercentage: 100, isCredits: true },
  ];
  assert.deepEqual(
    getVisibleQuotas(withFourBars, false, "kilocode").map((q) => q.name),
    ["p1_5h", "p2_5h", "p1_1w", "balance"]
  );

  const creditsOnly = [1, 2, 3, 4].map((n) => ({
    name: `c${n}`,
    remainingPercentage: 100,
    isCredits: true,
  }));
  assert.deepEqual(
    getVisibleQuotas(creditsOnly, false, "kilocode").map((q) => q.name),
    ["c1", "c2", "c3"]
  );
});
