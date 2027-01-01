import { createErrorResponse } from "@/lib/api/errorResponse";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { listAgentSessionReportFacets } from "@/lib/db/agentSessionReports";
import { getDbInstance } from "@/lib/db/core";

import { reportFilterSchema, searchParamsObject } from "../_lib";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const authError = await requireManagementAuth(request, { alwaysRequireAuth: true });
  if (authError) return authError;

  const parsed = reportFilterSchema.safeParse(searchParamsObject(request));
  if (!parsed.success) {
    return createErrorResponse({
      status: 400,
      message: "Invalid query parameters",
      details: parsed.error.issues,
    });
  }

  try {
    return Response.json(listAgentSessionReportFacets(getDbInstance(), parsed.data));
  } catch (error) {
    console.error("[reports] facets failed:", error);
    return createErrorResponse({ status: 500, message: "Failed to list filter values" });
  }
}
