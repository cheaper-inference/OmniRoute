import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { createErrorResponse } from "@/lib/api/errorResponse";
import { getSupervisor } from "@/lib/services/registry";

// Only for services that need no persistence when the supervisor is absent.
export async function serviceStopResponse(
  tool: "9router" | "dario" | "llmlingua" | "mux" | "openwa" | "singbox"
): Promise<Response> {
  try {
    const sup = getSupervisor(tool);
    if (!sup) {
      return Response.json({ tool, state: "stopped" });
    }
    const status = await sup.stop();
    return Response.json(status);
  } catch (err) {
    const msg = sanitizeErrorMessage(err instanceof Error ? err.message : String(err));
    return createErrorResponse({ status: 500, message: msg });
  }
}
