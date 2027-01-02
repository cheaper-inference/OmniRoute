import { getServiceRow } from "@/lib/db/versionManager";
import type { ServiceSupervisor } from "@/lib/services/ServiceSupervisor";
import { createErrorResponse } from "@/lib/api/errorResponse";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";

export async function handleServiceStart(
  tool: string,
  notInstalledMessage: string,
  getOrInitSupervisor: () => Promise<ServiceSupervisor>,
  action: "start" | "restart"
): Promise<Response> {
  try {
    const row = await getServiceRow(tool);
    if (!row || row.status === "not_installed") {
      return createErrorResponse({ status: 409, message: notInstalledMessage });
    }

    const sup = await getOrInitSupervisor();
    const status = await sup[action]();
    return Response.json(status);
  } catch (err) {
    const msg = sanitizeErrorMessage(err instanceof Error ? err.message : String(err));
    return createErrorResponse({ status: 503, message: msg });
  }
}
