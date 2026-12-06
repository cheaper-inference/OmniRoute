import { NextResponse } from "next/server";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import {
  BudgetRuleError,
  deleteBudgetRules,
  getBudgetRule,
  updateBudgetRule,
} from "@/lib/db/budgetRules";
import { GroupRulePatchSchema } from "@/shared/validation/schemas/budgetRules";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { audit, badRequest, budgetErrorResponse, trySeed } from "@/lib/budget/routeHelpers";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Ctx): Promise<Response> {
  const authError = await requireManagementAuth(request, { alwaysRequireAuth: true });
  if (authError) return authError;
  try {
    const { id } = await params;
    const validation = validateBody(GroupRulePatchSchema, await request.json().catch(() => null));
    if (isValidationFailure(validation)) return badRequest(validation.error.message);
    const current = getBudgetRule(id);
    if (!current || current.scopeType !== "group") throw new BudgetRuleError("not_found");
    const rule = updateBudgetRule(id, validation.data);
    // Only a new period needs seeding: an amount change keeps the counters as they are.
    if (rule.period !== current.period) {
      await trySeed({ groupId: rule.scopeId }, { periods: [rule.period] });
    }
    audit(request, "budget_rule.update", id, validation.data);
    return NextResponse.json({ rule });
  } catch (error) {
    return budgetErrorResponse(error, "Failed to update budget rule");
  }
}

export async function DELETE(request: Request, { params }: Ctx): Promise<Response> {
  const authError = await requireManagementAuth(request, { alwaysRequireAuth: true });
  if (authError) return authError;
  try {
    const { id } = await params;
    const current = getBudgetRule(id);
    if (!current || current.scopeType !== "group") throw new BudgetRuleError("not_found");
    deleteBudgetRules([id], "group");
    audit(request, "budget_rule.delete", id, { groupId: current.scopeId });
    return NextResponse.json({ deleted: 1 });
  } catch (error) {
    return budgetErrorResponse(error, "Failed to delete budget rule");
  }
}
