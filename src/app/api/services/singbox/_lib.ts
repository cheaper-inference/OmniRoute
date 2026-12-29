/**
 * Shared helpers for /api/services/singbox/* route handlers.
 * Creates a supervisor on demand if bootstrap hasn't registered one yet.
 */

import { resolveSpawnArgs, SINGBOX_DEFAULT_PORT } from "@/lib/services/installers/singbox";

import { getOnDemandSupervisor } from "../_shared/onDemandSupervisor";

const TOOL = "singbox";
const PORT = parseInt(process.env.SINGBOX_PORT ?? String(SINGBOX_DEFAULT_PORT), 10);

export async function getOrInitSupervisor() {
  return getOnDemandSupervisor({
    tool: TOOL,
    port: PORT,
    spawnArgs: () => resolveSpawnArgs(PORT),
    healthUrl: () => `http://127.0.0.1:${PORT}/`,
  });
}
