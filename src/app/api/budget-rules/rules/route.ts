import { NextResponse } from "next/server";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import {
  groupExists,
  listGroupRules,
  listGroupsWithMemberCount,
  upsertBudgetRule,
} from "@/lib/db/budgetRules";
import { GroupRuleCreateSchema } from "@/shared/validation/schemas/budgetRules";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { buildErrorBody } from "@omniroute/open-sse/utils/error";
import { audit, badRequest, budgetErrorResponse, trySeed } from "@/lib/budget/routeHelpers";

export const dynamic = "force-dynamic";

export async function GET(request: Request): Promise<Response> {
  const authError = await requireManagementAuth(request, { alwaysRequireAuth: true });
  if (authError) return authError;
  try {
    return NextResponse.json({ rules: listGroupRules(), groups: listGroupsWithMemberCount() });
  } catch (error) {
    return budgetErrorResponse(error, "Failed to list budget rules");
  }
}

export async function POST(request: Request): Promise<Response> {
  const authError = await requireManagementAuth(request, { alwaysRequireAuth: true });
  if (authError) return authError;
  try {
    const validation = validateBody(GroupRuleCreateSchema, await request.json().catch(() => null));
    if (isValidationFailure(validation)) return badRequest(validation.error.message);
    const { groupId, kind, period, amountUsd } = validation.data;
    if (!groupExists(groupId)) {
      return NextResponse.json(buildErrorBody(404, "Group not found"), { status: 404 });
    }
    const rule = upsertBudgetRuleCreateOnly({ groupId, kind, period, amountUsd });
    if (!rule) {
      return NextResponse.json(buildErrorBody(409, "A rule for this period already exists"), {
        status: 409,
      });
    }
    await trySeed({ groupId }, { periods: [period] });
    audit(request, "budget_rule.create", rule.id, { groupId, kind, period, amountUsd });
    return NextResponse.json({ rule }, { status: 201 });
  } catch (error) {
    return budgetErrorResponse(error, "Failed to create budget rule");
  }
}

function upsertBudgetRuleCreateOnly(input: {
  groupId: string;
  kind: "per_member" | "pooled";
  period: "daily" | "weekly" | "monthly" | "total";
  amountUsd: number;
}) {
  const existing = listGroupRules().some(
    (r) => r.scopeId === input.groupId && r.kind === input.kind && r.period === input.period
  );
  if (existing) return null;
  return upsertBudgetRule(
    {
      scopeType: "group",
      scopeId: input.groupId,
      kind: input.kind,
      period: input.period,
      amountUsd: input.amountUsd,
    },
    null
  );
}
