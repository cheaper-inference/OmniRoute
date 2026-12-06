import { NextResponse } from "next/server";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import {
  deleteBudgetRules,
  deleteKeyOverridesOfType,
  getExistingKeyIds,
  runInBudgetTransaction,
  upsertBudgetRule,
} from "@/lib/db/budgetRules";
import {
  OverridesBulkSchema,
  OverridesDeleteSchema,
} from "@/shared/validation/schemas/budgetRules";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { resolveBudgetPlan } from "@/lib/budget/resolver";
import { audit, badRequest, budgetErrorResponse, trySeed } from "@/lib/budget/routeHelpers";

export const dynamic = "force-dynamic";

export async function POST(request: Request): Promise<Response> {
  const authError = await requireManagementAuth(request, { alwaysRequireAuth: true });
  if (authError) return authError;
  try {
    const validation = validateBody(OverridesBulkSchema, await request.json().catch(() => null));
    if (isValidationFailure(validation)) return badRequest(validation.error.message);
    const { op, period, amountUsd, endsAt } = validation.data;
    const keyIds = [...new Set(validation.data.keyIds)];
    const existing = getExistingKeyIds(keyIds);
    const skipped = keyIds
      .filter((k) => !existing.has(k))
      .map((keyId) => ({ keyId, reason: "unknown_key" }));
    const targets = keyIds.filter((k) => existing.has(k));

    runInBudgetTransaction(() => {
      for (const keyId of targets) {
        let amount: number | null;
        let rulePeriod = period;
        if (op === "exempt") {
          amount = null;
          rulePeriod = "total";
        } else if (op === "add") {
          // "Add" on a person with no limit starts from 0: there is no amount to add to.
          const plan = resolveBudgetPlan(keyId);
          const current = plan.exempt
            ? undefined
            : plan.allowances.find((a) => a.period === period);
          amount = (current?.amountUsd ?? 0) + (amountUsd as number);
        } else {
          amount = amountUsd as number;
        }
        // "No limit" and a numeric personal budget contradict each other: keep only the new one.
        deleteKeyOverridesOfType(keyId, op === "exempt" ? "numeric" : "exempt");
        upsertBudgetRule(
          {
            scopeType: "key",
            scopeId: keyId,
            kind: "per_member",
            period: rulePeriod,
            amountUsd: amount,
            endsAt: endsAt ?? null,
          },
          null
        );
      }
    });
    // "No limit" has no amount to count against, so only a numeric budget is seeded.
    if (op !== "exempt")
      for (const keyId of targets) await trySeed({ keyId }, { periods: [period] });
    audit(request, "budget_override.bulk", `${targets.length} keys`, {
      op,
      period,
      count: targets.length,
      keyIds: targets,
    });
    return NextResponse.json({ updated: targets.length, skipped });
  } catch (error) {
    return budgetErrorResponse(error, "Failed to apply budget overrides");
  }
}

export async function DELETE(request: Request): Promise<Response> {
  const authError = await requireManagementAuth(request, { alwaysRequireAuth: true });
  if (authError) return authError;
  try {
    const validation = validateBody(OverridesDeleteSchema, await request.json().catch(() => null));
    if (isValidationFailure(validation)) return badRequest(validation.error.message);
    const deleted = deleteBudgetRules(validation.data.ruleIds, "key");
    audit(request, "budget_override.delete", `${deleted} rules`, {
      count: deleted,
      ruleIds: validation.data.ruleIds,
    });
    return NextResponse.json({ deleted });
  } catch (error) {
    return budgetErrorResponse(error, "Failed to delete budget overrides");
  }
}
