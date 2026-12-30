/**
 * GET /api/analytics/compression
 *
 * Returns aggregated compression analytics from the compression_analytics table.
 * Supports ?since=24h|7d|30d|all (default: 24h).
 * With ?tokenWindow=session|day|week, returns the categorized call-log token breakdown.
 */

import { NextResponse } from "next/server";
import { z } from "zod";
export const dynamic = "force-dynamic";
import { getCompressionAnalyticsSummary } from "@/lib/db/compressionAnalytics";
import { readRolloverReport } from "@/lib/db/rolloverReport";
import { getContextTokenBreakdown } from "@/lib/db/contextTokenAnalytics";
import { createErrorResponse } from "@/lib/api/errorResponse";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { CONTEXT_TOKEN_WINDOWS } from "@/shared/constants/contextTokenBreakdown";

const tokenWindowSchema = z.enum(CONTEXT_TOKEN_WINDOWS);

export async function GET(req: Request) {
  const authError = await requireManagementAuth(req);
  if (authError) return authError;

  try {
    const url = new URL(req.url);
    const tokenWindow = url.searchParams.get("tokenWindow");
    if (tokenWindow !== null) {
      const parsed = tokenWindowSchema.safeParse(tokenWindow);
      if (!parsed.success) {
        return createErrorResponse({ status: 400, message: "Invalid tokenWindow" });
      }
      return NextResponse.json({ tokenBreakdown: getContextTokenBreakdown(parsed.data) });
    }

    const sinceParam = url.searchParams.get("since") ?? "24h";
    const validSince = ["24h", "7d", "30d", "all"].includes(sinceParam) ? sinceParam : "24h";

    if (url.searchParams.get("view") === "rollover") {
      return NextResponse.json(
        { samples: readRolloverReport(validSince) },
        { headers: { "Cache-Control": "private, no-store" } }
      );
    }
    const summary = getCompressionAnalyticsSummary(validSince === "all" ? undefined : validSince);

    return NextResponse.json(summary);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[/api/analytics/compression]", msg);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
