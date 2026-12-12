import { NextResponse } from "next/server";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { PeopleQuerySchema } from "@/shared/validation/schemas/budgetRules";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import { listPeople } from "@/lib/budget/people";
import { badRequest, budgetErrorResponse } from "@/lib/budget/routeHelpers";

export const dynamic = "force-dynamic";

export async function GET(request: Request): Promise<Response> {
  const authError = await requireManagementAuth(request, { alwaysRequireAuth: true });
  if (authError) return authError;
  try {
    const sp = new URL(request.url).searchParams;
    const raw: Record<string, string> = {};
    for (const key of ["search", "status", "page", "pageSize"]) {
      const v = sp.get(key);
      if (v !== null && v !== "") raw[key] = v;
    }
    const validation = validateBody(PeopleQuerySchema, raw);
    if (isValidationFailure(validation)) return badRequest(validation.error.message);
    return NextResponse.json(listPeople(validation.data));
  } catch (error) {
    return budgetErrorResponse(error, "Failed to list budget people");
  }
}
