// Kiro bonus credits (e.g. the FIRST_UPGRADE_TRIAL 500 credits of a first Pro upgrade) are spent
// after the monthly limit. An account with the monthly limit spent but bonus credits left must keep
// a window with balance, or quota-aware selection parks it as exhausted.
import test from "node:test";
import assert from "node:assert/strict";
import { buildKiroUsageResult } from "@omniroute/open-sse/services/usage.ts";
import { isExhausted, normalizeQuotas } from "../../src/domain/quotaCache.ts";
import {
  evaluateQuotaCutoff,
  groupQuotaWindowsByBase,
} from "../../open-sse/services/quotaPreflight.ts";
import { convertUsageToQuotaInfo } from "../../open-sse/services/genericQuotaFetcher.ts";
import { quotaWindowBase } from "../../open-sse/services/quotaWindowBase.ts";

type Quota = {
  used: number;
  total: number;
  remaining: number;
  resetAt: string | null;
  unlimited: boolean;
};
type KiroQuotaResult = { plan: string; quotas: Record<string, Quota> };

const NOW = Date.parse("2026-11-30T12:00:00.000Z");
const IN_A_YEAR = NOW / 1000 + 365 * 24 * 3600;
const YESTERDAY = NOW / 1000 - 24 * 3600;

function usage(bonuses: unknown[], used = 733, limit = 733) {
  return {
    subscriptionInfo: { subscriptionTitle: "KIRO PRO" },
    nextDateReset: NOW / 1000 + 12 * 3600,
    overageConfiguration: { overageStatus: "DISABLED" },
    usageBreakdownList: [
      {
        resourceType: "CREDIT",
        currentUsageWithPrecision: used,
        usageLimitWithPrecision: limit,
        bonuses,
      },
    ],
  };
}

const trial = (currentUsage: number, extra: Record<string, unknown> = {}) => ({
  bonusType: "FIRST_UPGRADE_TRIAL",
  status: "ACTIVE",
  usageLimit: 500,
  currentUsage,
  expiresAt: IN_A_YEAR,
  ...extra,
});

test("active bonus credits become their own window next to the spent monthly credit", () => {
  const result = buildKiroUsageResult(usage([trial(140.58)]), NOW) as KiroQuotaResult;
  assert.equal(result.quotas.credit.remaining, 0);
  assert.equal(result.quotas.credit_bonus.used, 140.58);
  assert.equal(result.quotas.credit_bonus.total, 500);
  assert.equal(Math.round(result.quotas.credit_bonus.remaining * 100) / 100, 359.42);
  assert.equal(result.quotas.credit_bonus.resetAt, new Date(IN_A_YEAR * 1000).toISOString());
  assert.equal(result.quotas.credit_bonus.unlimited, false);
});

test("several active bonuses are summed and reset at the earliest expiry", () => {
  const sooner = NOW / 1000 + 30 * 24 * 3600;
  const result = buildKiroUsageResult(
    usage([trial(100), trial(0, { usageLimit: 200, expiresAt: sooner })]),
    NOW
  ) as KiroQuotaResult;
  assert.equal(result.quotas.credit_bonus.total, 700);
  assert.equal(result.quotas.credit_bonus.remaining, 600);
  assert.equal(result.quotas.credit_bonus.resetAt, new Date(sooner * 1000).toISOString());
});

test("expired, inactive and empty bonuses add no window", () => {
  for (const bonuses of [
    [],
    [trial(0, { expiresAt: YESTERDAY })],
    [trial(0, { status: "EXPIRED" })],
    [trial(0, { usageLimit: 0 })],
  ]) {
    const result = buildKiroUsageResult(usage(bonuses), NOW) as KiroQuotaResult;
    assert.equal(result.quotas.credit_bonus, undefined, JSON.stringify(bonuses));
    assert.equal(result.quotas.credit.remaining, 0);
  }
});

test("a breakdown without a bonuses list is unchanged", () => {
  const data = usage([]);
  delete (data.usageBreakdownList[0] as Record<string, unknown>).bonuses;
  const result = buildKiroUsageResult(data, NOW) as KiroQuotaResult;
  assert.deepEqual(Object.keys(result.quotas), ["credit"]);
});

test("quota-aware selection sees an account with bonus credits left as not exhausted", () => {
  const withBonus = buildKiroUsageResult(usage([trial(140.58)]), NOW) as KiroQuotaResult;
  const withoutBonus = buildKiroUsageResult(usage([]), NOW) as KiroQuotaResult;
  assert.equal(isExhausted(normalizeQuotas(withBonus.quotas)), false);
  assert.equal(isExhausted(normalizeQuotas(withoutBonus.quotas)), true);
});

test("the bonus window shares its base group with the monthly window", () => {
  assert.equal(quotaWindowBase("credit_bonus"), "credit");
  assert.equal(quotaWindowBase("credit_freetrial"), "credit");
  assert.equal(quotaWindowBase("credit"), "credit");
  assert.equal(quotaWindowBase("streak_bonus_extra"), "streak_bonus_extra");
  const groups = groupQuotaWindowsByBase({
    credit: { percentUsed: 1, resetAt: null },
    credit_bonus: { percentUsed: 0.28, resetAt: null },
  });
  assert.deepEqual([...groups.keys()], ["credit"]);
  assert.equal(groups.get("credit")?.length, 2);
});

test("quota cutoff lets a spent monthly window through while bonus credits last", () => {
  const windows = (bonusUsed: number) => ({
    used: 733,
    total: 733,
    percentUsed: 1,
    windows: {
      credit: { percentUsed: 1, resetAt: null },
      credit_bonus: { percentUsed: bonusUsed, resetAt: null },
    },
  });
  assert.equal(evaluateQuotaCutoff(windows(0.28)).proceed, true);
  assert.equal(evaluateQuotaCutoff(windows(1)).proceed, false);
});

test("the aggregate keeps the best of the monthly and bonus windows", () => {
  const withBonus = convertUsageToQuotaInfo(
    { quotas: { credit: { used: 733, total: 733 }, credit_bonus: { used: 140, total: 500 } } },
    { provider: "kiro" }
  );
  assert.equal(withBonus?.percentUsed, 0.28);
  assert.equal(withBonus?.limitReached, false);
  const spent = convertUsageToQuotaInfo(
    { quotas: { credit: { used: 733, total: 733 }, credit_bonus: { used: 500, total: 500 } } },
    { provider: "kiro" }
  );
  assert.equal(spent?.limitReached, true);
});

test("a fully spent bonus still reports a spent window", () => {
  const result = buildKiroUsageResult(usage([trial(500)]), NOW) as KiroQuotaResult;
  assert.equal(result.quotas.credit_bonus.remaining, 0);
});
