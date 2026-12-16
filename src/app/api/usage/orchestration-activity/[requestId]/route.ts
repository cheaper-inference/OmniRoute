import { NextResponse } from "next/server";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { readOrchestrationActivityForLog } from "@/lib/db/orchestrationActivity";
import { activityRef } from "@/lib/db/orchestrationActivityRecords";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ requestId: string }> }
) {
  const authError = await requireManagementAuth(request, { requiredAccessTokenScope: "read" });
  if (authError) return authError;

  const { requestId } = await params;
  if (!activityRef(requestId))
    return NextResponse.json({ error: "Invalid request ID" }, { status: 400 });
  const cursor = new URL(request.url).searchParams.get("cursor") ?? undefined;
  if (cursor && cursor.length > 150) {
    return NextResponse.json({ error: "Invalid activity cursor" }, { status: 400 });
  }
  const headers = { "Cache-Control": "no-store" };
  try {
    const activity = readOrchestrationActivityForLog(requestId, { cursor });
    return activity
      ? NextResponse.json(activity, { headers })
      : NextResponse.json({ error: "Activity not found or expired" }, { status: 404, headers });
  } catch {
    return NextResponse.json({ error: "Activity unavailable" }, { status: 503, headers });
  }
}
