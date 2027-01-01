/**
 * Discovery result by id — GET / DELETE /api/discovery/results/:id
 *
 * Auth: Tier 3 MANAGEMENT + strict local-only (see ../route.ts for the model).
 */

import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { createErrorResponse, createErrorResponseFromUnknown } from "@/lib/api/errorResponse";
import { getDiscoveryResultById, deleteDiscoveryResult } from "@/lib/db/discoveryResults";

import { parseResultId, type ResultContext } from "../../resultId";

export async function GET(request: Request, { params }: ResultContext): Promise<Response> {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  const id = parseResultId((await params).id);
  if (typeof id !== "number") return id;

  try {
    const result = getDiscoveryResultById(id);
    if (!result) {
      return createErrorResponse({ status: 404, message: "Discovery result not found" });
    }
    return Response.json({ result });
  } catch (error) {
    return createErrorResponseFromUnknown(error, "Failed to read discovery result");
  }
}

export async function DELETE(request: Request, { params }: ResultContext): Promise<Response> {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  const id = parseResultId((await params).id);
  if (typeof id !== "number") return id;

  try {
    const removed = deleteDiscoveryResult(id);
    if (!removed) {
      return createErrorResponse({ status: 404, message: "Discovery result not found" });
    }
    return Response.json({ deleted: true, id });
  } catch (error) {
    return createErrorResponseFromUnknown(error, "Failed to delete discovery result");
  }
}
