import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { createErrorResponse } from "@/lib/api/errorResponse";
import { persistStoppedWithoutSupervisor } from "@/lib/services/persistedState";
import { getSupervisor } from "@/lib/services/registry";

export async function persistedStopResponse(tool: "bifrost" | "cliproxy"): Promise<Response> {
  try {
    const sup = getSupervisor(tool);
    if (!sup) {
      await persistStoppedWithoutSupervisor(tool);
      return Response.json({ tool, state: "stopped" });
    }
    const status = await sup.stop();
    return Response.json(status);
  } catch (err) {
    const msg = sanitizeErrorMessage(err instanceof Error ? err.message : String(err));
    return createErrorResponse({ status: 500, message: msg });
  }
}
