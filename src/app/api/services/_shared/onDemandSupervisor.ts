import { getSupervisor, registerSupervisor } from "@/lib/services/registry";
import { ServiceSupervisor } from "@/lib/services/ServiceSupervisor";
import type { ServiceConfig } from "@/lib/services/types";

export function getOnDemandSupervisor(
  config: Pick<ServiceConfig, "tool" | "port" | "spawnArgs" | "healthUrl">
): ServiceSupervisor {
  const existing = getSupervisor(config.tool);
  if (existing) return existing;

  const supervisor = new ServiceSupervisor({
    ...config,
    healthIntervalMs: 5_000,
    stopTimeoutMs: 15_000,
    logsBufferBytes: 5_242_880,
    // Match bootstrap and adopt a healthy prior instance before spawning (#6205).
    probeBeforeSpawn: true,
  });
  registerSupervisor(supervisor);
  return supervisor;
}
