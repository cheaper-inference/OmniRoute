import { NextResponse } from "next/server";
import { getServiceRow } from "@/lib/db/versionManager";
import { getOrInitSupervisor } from "@/app/api/services/cliproxy/_lib";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";

export async function versionManagerStartResponse(action: "start" | "restart") {
  try {
    const row = await getServiceRow("cliproxy");
    if (!row || row.status === "not_installed") {
      return NextResponse.json({ error: "CLIProxyAPI is not installed." }, { status: 409 });
    }

    const sup = await getOrInitSupervisor();
    const status = action === "start" ? await sup.start() : await sup.restart();
    // Preserve legacy response shape: { success: true, pid, port }
    return NextResponse.json({ success: true, pid: status.pid, port: status.port });
  } catch (error) {
    const message = sanitizeErrorMessage(
      error instanceof Error ? error.message : `Failed to ${action}`
    );
    console.error(`[version-manager] ${action} error:`, message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
