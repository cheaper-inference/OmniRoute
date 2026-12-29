import { NextResponse } from "next/server";

import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import { getJobRegistry } from "@/lib/jobRegistry";

export async function setJobEnabled(params: Promise<{ id: string }>, enabled: boolean) {
  try {
    const { id } = await params;
    const registry = getJobRegistry();
    if (!registry.listJobs().some((j) => j.id === id)) {
      return NextResponse.json(buildErrorBody(404, "Job not found"), { status: 404 });
    }
    registry.setEnabled(id, enabled);
    return NextResponse.json({ data: { id, enabled } });
  } catch (err) {
    const action = enabled ? "enable" : "disable";
    console.error(`[API] POST /api/jobs/:id/${action} error:`, err);
    return NextResponse.json(buildErrorBody(500, `Failed to ${action} job`), { status: 500 });
  }
}
