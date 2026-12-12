import { NextResponse } from "next/server";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { getExistingKeyIds, getRuleRowsForKey, keyUsageLimitEnabled } from "@/lib/db/budgetRules";
import { sqliteBudgetCounterStore } from "@/lib/db/budgetCounters";
import { getActiveBillingTeamForApiKey } from "@/lib/db/teams";
import { getKeyQuotaLimits } from "@/lib/db/keyQuota";
import { loadBudget } from "@/lib/db/domainState";
import { resolveBudgetPlan } from "@/lib/budget/resolver";
import { windowResetMs, windowStartMs } from "@/lib/budget/windows";
import { budgetErrorResponse } from "@/lib/budget/routeHelpers";
import { buildErrorBody } from "@omniroute/open-sse/utils/error";

export const dynamic = "force-dynamic";

type OtherLimit = "team_budget" | "key_usage_limit" | "key_quota" | "dollar_budget";

function otherLimits(keyId: string): OtherLimit[] {
  const out: OtherLimit[] = [];
  const team = getActiveBillingTeamForApiKey(keyId);
  if (team && team.maxBudgetUsd !== null) out.push("team_budget");
  if (keyUsageLimitEnabled(keyId)) out.push("key_usage_limit");
  const q = getKeyQuotaLimits(keyId);
  if (q.tpmLimit || q.rpmLimit || q.monthlyAmountUsd) out.push("key_quota");
  const b = loadBudget(keyId);
  if (b && (b.dailyLimitUsd || b.weeklyLimitUsd || b.monthlyLimitUsd)) out.push("dollar_budget");
  return out;
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ keyId: string }> }
): Promise<Response> {
  const authError = await requireManagementAuth(request, { alwaysRequireAuth: true });
  if (authError) return authError;
  try {
    const { keyId } = await params;
    if (!getExistingKeyIds([keyId]).has(keyId)) {
      return NextResponse.json(buildErrorBody(404, "Key not found"), { status: 404 });
    }
    const nowMs = Date.now();
    const plan = resolveBudgetPlan(keyId, nowMs);
    const allowances = plan.allowances.map((a) => {
      const spentUsd = sqliteBudgetCounterStore.read({
        subjectType: "key",
        subjectId: keyId,
        period: a.period,
        windowStart: windowStartMs(a.period, nowMs),
      }).spentUsd;
      return {
        period: a.period,
        amountUsd: a.amountUsd,
        source: a.source,
        label: a.label,
        spentUsd,
        remainingUsd: Math.max(0, a.amountUsd - spentUsd),
        resetAtMs: windowResetMs(a.period, nowMs),
      };
    });
    const pools = plan.pools.map((p) => ({
      label: p.label,
      period: p.period,
      amountUsd: p.amountUsd,
      spentUsd: sqliteBudgetCounterStore.read({
        subjectType: "group",
        subjectId: p.groupId,
        period: p.period,
        windowStart: windowStartMs(p.period, nowMs),
      }).spentUsd,
      resetAtMs: windowResetMs(p.period, nowMs),
    }));
    const active = new Set(plan.allowances.map((a) => a.ruleId));
    const replaced = getRuleRowsForKey(keyId, nowMs)
      .groupRules.filter(
        (r) => r.kind === "per_member" && r.amountUsd !== null && !active.has(r.id)
      )
      .map((r) => ({ label: r.groupName, period: r.period, amountUsd: r.amountUsd as number }));
    return NextResponse.json({
      keyId,
      allowances,
      pools,
      exempt: plan.exempt,
      replaced,
      otherLimits: otherLimits(keyId),
    });
  } catch (error) {
    return budgetErrorResponse(error, "Failed to resolve effective budget");
  }
}
