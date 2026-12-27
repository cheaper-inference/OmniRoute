import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { createErrorResponse } from "@/lib/api/errorResponse";
import { getServiceRow } from "@/lib/db/versionManager";
import { getSupervisor } from "@/lib/services/registry";
import type { ServiceStatus } from "@/lib/services/types";

type StoredStatus = Partial<NonNullable<Awaited<ReturnType<typeof getServiceRow>>>>;

export async function serviceStatusResponse(
  tool: "dario" | "openwa",
  defaultPort: number,
  getInstalledVersion: () => Promise<string | null>,
  getLatestVersion: () => Promise<string | null>
): Promise<Response> {
  try {
    const sup = getSupervisor(tool);
    const row: StoredStatus = (await getServiceRow(tool)) ?? {};

    const liveStatus: Partial<ServiceStatus> = sup?.getStatus() ?? {};
    const installedVersion = await getInstalledVersion();
    const latestVersion = await getLatestVersion();

    return Response.json({
      tool,
      ...runtimeFields(liveStatus, row, defaultPort),
      installedVersion: installedVersion ?? row.installedVersion ?? null,
      latestVersion,
      updateAvailable: !!installedVersion && !!latestVersion && installedVersion !== latestVersion,
      autoStart: row.autoStart ?? false,
      adopted: liveStatus.adopted ?? false,
      autoRestartAdopted: row.autoRestartAdopted ?? false,
    });
  } catch (err) {
    const msg = sanitizeErrorMessage(err instanceof Error ? err.message : String(err));
    return createErrorResponse({ status: 500, message: msg });
  }
}

function runtimeFields(liveStatus: Partial<ServiceStatus>, row: StoredStatus, defaultPort: number) {
  return {
    state: liveStatus.state ?? row.status ?? "unknown",
    pid: liveStatus.pid ?? null,
    port: liveStatus.port ?? row.port ?? defaultPort,
    health: liveStatus.health ?? "unknown",
    startedAt: liveStatus.startedAt ?? null,
    lastError: liveStatus.lastError ?? row.errorMessage ?? null,
  };
}
