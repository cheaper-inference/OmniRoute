import { createErrorResponse } from "@/lib/api/errorResponse";

export type ResultContext = { params: Promise<{ id: string }> };

export function parseResultId(raw: string): number | Response {
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) {
    return createErrorResponse({ status: 400, message: "Invalid discovery result id" });
  }
  return id;
}
