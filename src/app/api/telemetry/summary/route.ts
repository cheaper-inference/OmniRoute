import { NextResponse } from "next/server";
import { z } from "zod";
import { buildTelemetryPayload } from "@/lib/monitoring/observability";
import { getTelemetryEvents, getTelemetrySummary } from "@/shared/utils/requestTelemetry";
import { buildErrorBody, sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";

const HOUR_MS = 3_600_000;

/** A period such as 24h or 7d, in milliseconds. */
const periodSchema = z
  .string()
  .regex(/^\d{1,3}[hd]$/)
  .transform((period) => parseInt(period, 10) * (period.endsWith("d") ? 24 * HOUR_MS : HOUR_MS));

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const period = periodSchema.optional().safeParse(searchParams.get("period") ?? undefined);
    if (!period.success) {
      return NextResponse.json(buildErrorBody(400, "Use a period such as 24h or 7d"), {
        status: 400,
      });
    }
    const windowMs = period.data ?? parseInt(searchParams.get("windowMs") || "300000", 10);
    if (searchParams.get("format") === "jsonl") {
      return NextResponse.json({ events: getTelemetryEvents(windowMs) });
    }
    const summary = getTelemetrySummary(windowMs);
    const { getQuotaMonitorSummary } = await import("@omniroute/open-sse/services/quotaMonitor.ts");
    const { getActiveSessions } = await import("@omniroute/open-sse/services/sessionManager.ts");
    const quotaMonitorSummary = getQuotaMonitorSummary();
    const activeSessions = getActiveSessions();
    const payload = buildTelemetryPayload({
      summary,
      quotaMonitorSummary,
      activeSessions,
    });
    const totalRequests = payload.totalRequests || 0;
    return NextResponse.json({
      ...payload,
      uptime: process.uptime(),
      memoryUsage: process.memoryUsage(),
      activeConnections: activeSessions.length,
      errorRate:
        totalRequests > 0 ? (quotaMonitorSummary.errors / Math.max(totalRequests, 1)) * 100 : 0,
    });
  } catch (error) {
    return NextResponse.json({ error: sanitizeErrorMessage(error) }, { status: 500 });
  }
}
