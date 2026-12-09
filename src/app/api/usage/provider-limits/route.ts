import { NextResponse } from "next/server";
import {
  getLastProviderLimitsAutoSyncTime,
  getProviderLimitsSyncIntervalMinutes,
  getSanitizedCachedProviderLimitsMap,
  syncAllProviderLimits,
} from "@/lib/usage/providerLimits";
import { attachConnectionSpeedStats } from "@/lib/usage/connectionSpeedStats";
import { AUTHZ_HEADER_PEER_LOCALITY } from "@/server/authz/headers";

/**
 * GET /api/usage/provider-limits
 * Returns cached Provider Limits data without triggering live refreshes. Each entry
 * also carries its connection's read-time `speed` stats when available.
 */
export async function GET() {
  try {
    return NextResponse.json({
      caches: attachConnectionSpeedStats(await getSanitizedCachedProviderLimitsMap()),
      intervalMinutes: getProviderLimitsSyncIntervalMinutes(),
      lastAutoSyncAt: await getLastProviderLimitsAutoSyncTime(),
    });
  } catch (error) {
    console.error("[API] GET /api/usage/provider-limits error:", error);
    return NextResponse.json({ error: "Failed to fetch cached provider limits" }, { status: 500 });
  }
}

/**
 * POST /api/usage/provider-limits
 * Manually refresh all supported Provider Limits entries.
 */
export async function POST(request: Request) {
  try {
    const result = await syncAllProviderLimits({
      source: "manual",
      allowAgyCli: request.headers.get(AUTHZ_HEADER_PEER_LOCALITY) === "loopback",
    });
    const caches = attachConnectionSpeedStats(await getSanitizedCachedProviderLimitsMap());
    return NextResponse.json({
      ...result,
      caches,
      intervalMinutes: getProviderLimitsSyncIntervalMinutes(),
      lastAutoSyncAt: await getLastProviderLimitsAutoSyncTime(),
    });
  } catch (error) {
    console.error("[API] POST /api/usage/provider-limits error:", error);
    return NextResponse.json({ error: "Failed to refresh provider limits" }, { status: 500 });
  }
}
