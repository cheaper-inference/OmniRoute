import { NextResponse } from "next/server";
import { createSharedRead } from "@/lib/db/readQueryOffThread";
import { type CacheMetrics, getCacheMetricsOffThread, resetCacheMetrics } from "@/lib/db/settings";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

const sharedCacheMetrics = createSharedRead<CacheMetrics>();

export async function GET(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;
  try {
    const metrics = await sharedCacheMetrics.read(getCacheMetricsOffThread, {
      staleAfterMs: 1_000,
      maxAgeMs: 60_000,
    });
    return NextResponse.json(metrics);
  } catch (error) {
    console.error("Error getting cache metrics:", error);
    return NextResponse.json({ error: "Failed to load cache metrics" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;
  try {
    sharedCacheMetrics.reset();
    const metrics = await resetCacheMetrics();
    return NextResponse.json(metrics);
  } catch (error) {
    console.error("Error resetting cache metrics:", error);
    return NextResponse.json({ error: "Failed to reset cache metrics" }, { status: 500 });
  }
}
