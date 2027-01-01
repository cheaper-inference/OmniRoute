import { NextResponse } from "next/server";
import { z } from "zod";
import { buildErrorBody } from "@omniroute/open-sse/utils/error";
import { getRangeEndIso, getRangeStartIso } from "@/lib/usage/analyticsDateRange";
import { shiftDateKey } from "@/shared/utils/displayTimeZone";
import { displayTimeZoneQuerySchema } from "@/shared/validation/displayTimeZone";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { buildUnifiedSource, getProviderDailyUsageRows } from "@/lib/db/usageAnalytics";
import { analyticsBillingFilterSchema } from "@/lib/usage/subscriptionBilling";

/**
 * GET /api/usage/requests-by-provider-date — #4009
 *
 * Per-day, per-provider request counts (some providers bill by request, not
 * token, so operators need a plain count broken down by date). Sliced into
 * its own route (rather than folding into /api/usage/analytics) because that
 * route's file size is frozen at the quality-gate baseline.
 *
 * Query params (all optional, mirror /api/usage/analytics):
 *  - range: "1d" | "7d" | "30d" | "90d" | "ytd" | "all" (default "30d")
 *  - startDate / endDate: ISO-8601, overrides `range` when both are set; an endDate without
 *    a time includes that whole UTC day
 *  - date: YYYY-MM-DD, narrows the result to a single calendar date
 *  - timeZone: IANA time zone used for raw events (default UTC)
 *  - billingType: "all" | "api" | "subscription" (default "all")
 */

interface DateWindow {
  sinceIso: string | null;
  untilIso: string | null;
}

/**
 * Resolves the query window from the request's params: an explicit single
 * `date` wins, then an explicit `startDate`/`endDate` pair, then falls back
 * to the named `range` preset.
 */
function resolveDateWindow(
  searchParams: URLSearchParams,
  range: string,
  timeZone: string | null,
  singleDate: string | null
): DateWindow {
  if (singleDate) {
    // Scan adjacent UTC days as well, then select the requested date after bucketing.
    // This also includes any historical summary recorded for that UTC date.
    const margin = timeZone && timeZone !== "UTC" ? 1 : 0;
    return {
      sinceIso: `${shiftDateKey(singleDate, -margin)}T00:00:00.000Z`,
      untilIso: `${shiftDateKey(singleDate, margin)}T23:59:59.999Z`,
    };
  }
  const startDate = searchParams.get("startDate") || undefined;
  return {
    sinceIso: startDate || getRangeStartIso(range, timeZone),
    untilIso: getRangeEndIso(searchParams.get("endDate")),
  };
}

async function resolveRawCutoffDate(): Promise<string> {
  const { getUserDatabaseSettings } = await import("@/lib/db/databaseSettings");
  const { getEffectiveUsageHistoryRetentionDays } =
    await import("@/lib/usage/usageHistoryRetention");
  const dbSettings = getUserDatabaseSettings();
  // Same boundary as cleanupUsageHistory's rollup/delete: retention.usageHistory.
  const rawRetentionDays = getEffectiveUsageHistoryRetentionDays(
    dbSettings.retention?.usageHistory ?? 30
  );
  const rawCutoff = new Date();
  rawCutoff.setDate(rawCutoff.getDate() - rawRetentionDays);
  return rawCutoff.toISOString().split("T")[0];
}

function errorResponse(error: unknown): Response {
  console.error("Error computing requests-by-provider-date:", error);
  const message = error instanceof Error ? error.message : String(error);
  return NextResponse.json(
    buildErrorBody(500, message || "Failed to compute requests-by-provider-date"),
    {
      status: 500,
    }
  );
}

export async function GET(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const { searchParams } = new URL(request.url);
    const range = searchParams.get("range") || "30d";
    const zone = displayTimeZoneQuerySchema.safeParse(searchParams.get("timeZone"));
    if (!zone.success) {
      return NextResponse.json(buildErrorBody(400, "Unknown IANA time zone"), { status: 400 });
    }
    const date = z.iso
      .date()
      .nullable()
      .safeParse(searchParams.get("date") || null);
    if (!date.success) {
      return NextResponse.json(buildErrorBody(400, "Expected date in YYYY-MM-DD format"), {
        status: 400,
      });
    }
    const billingFilter = analyticsBillingFilterSchema.safeParse(
      searchParams.get("billingType") ?? undefined
    );
    if (!billingFilter.success) {
      return NextResponse.json(
        buildErrorBody(400, "Invalid billingType (expected all, api, or subscription)"),
        { status: 400 }
      );
    }
    const timeZone = zone.data ?? "UTC";
    const { sinceIso, untilIso } = resolveDateWindow(searchParams, range, zone.data, date.data);
    const rawCutoffDate = await resolveRawCutoffDate();

    const { unifiedSource, unifiedParams } = buildUnifiedSource({
      sinceIso,
      untilIso,
      rawCutoffDate,
      apiKeyWhere: "",
      apiKeyParams: {},
      billingFilter: billingFilter.data,
    });

    const rows = getProviderDailyUsageRows(unifiedSource, unifiedParams, timeZone);

    return NextResponse.json({
      rows: date.data ? rows.filter((row) => row.date === date.data) : rows,
      range,
      date: date.data,
    });
  } catch (error) {
    return errorResponse(error);
  }
}
