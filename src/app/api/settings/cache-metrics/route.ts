import { NextResponse } from "next/server";
import { resetCacheMetrics } from "@/lib/db/settings";
import {
  getCacheMetrics,
  SHARED_READ_OPTIONS,
  sharedCacheMetrics,
} from "@/lib/db/settings/cacheMetricsOffThread";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";

export async function GET(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;
  try {
    const metrics = await sharedCacheMetrics.read(() => getCacheMetrics(), SHARED_READ_OPTIONS);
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
    const metrics = await resetCacheMetrics();
    return NextResponse.json(metrics);
  } catch (error) {
    console.error("Error resetting cache metrics:", error);
    return NextResponse.json({ error: "Failed to reset cache metrics" }, { status: 500 });
  }
}
