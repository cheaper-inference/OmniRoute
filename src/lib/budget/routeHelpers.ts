import { NextResponse } from "next/server";
import { buildErrorBody } from "@omniroute/open-sse/utils/error";
import { BudgetRuleError } from "@/lib/db/budgetRules";
import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance";
import { seedBudgetCountersChunked, type SeedOptions } from "./backfill";
import { createLogger } from "@/shared/utils/logger";

const log = createLogger("budget/routes");

const FIXED: Record<BudgetRuleError["code"], [number, string]> = {
  invalid_amount: [400, "Invalid amount"],
  invalid_ends_at: [400, "Invalid endsAt"],
  duplicate: [409, "A rule for this period already exists"],
  not_found: [404, "Budget rule not found"],
};

export function budgetErrorResponse(error: unknown, fallback: string): Response {
  if (error instanceof BudgetRuleError) {
    const [status, text] = FIXED[error.code];
    return NextResponse.json(buildErrorBody(status, text), { status });
  }
  log.error({ err: error instanceof Error ? error.message : String(error) }, fallback);
  return NextResponse.json(buildErrorBody(500, fallback), { status: 500 });
}

export function badRequest(message: string): Response {
  return NextResponse.json(buildErrorBody(400, message), { status: 400 });
}

export function audit(
  request: Request,
  action: string,
  target: string,
  details: Record<string, unknown>
): void {
  const ctx = getAuditRequestContext(request);
  logAuditEvent({
    action,
    target,
    resourceType: "budget_rule",
    details,
    ipAddress: ctx.ipAddress ?? undefined,
    requestId: ctx.requestId,
  });
}

/**
 * Best-effort seed after an admin write, for the written rule's period only (a large group is read in chunks so the server keeps serving requests); counters that
 * already have a row are kept. A failure must not fail the write.
 */
export async function trySeed(
  scope: { keyId: string } | { groupId: string },
  opts: Pick<SeedOptions, "periods"> = {}
): Promise<void> {
  try {
    await seedBudgetCountersChunked(scope, {}, opts);
  } catch (error) {
    log.warn({ err: error instanceof Error ? error.message : String(error) }, "seed failed");
  }
}
