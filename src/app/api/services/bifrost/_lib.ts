/**
 * Shared helpers for /api/services/bifrost/* route handlers.
 * Creates a supervisor on demand if bootstrap hasn't registered one yet.
 */

import { resolveSpawnArgs, BIFROST_DEFAULT_PORT } from "@/lib/services/installers/bifrost";

import { getOnDemandSupervisor } from "../_shared/onDemandSupervisor";

const TOOL = "bifrost";
const PORT = parseInt(process.env.BIFROST_PORT ?? String(BIFROST_DEFAULT_PORT), 10);

export async function getOrInitSupervisor() {
  return getOnDemandSupervisor({
    tool: TOOL,
    port: PORT,
    spawnArgs: () => resolveSpawnArgs(PORT),
    healthUrl: () => `http://127.0.0.1:${PORT}/v1/models`,
  });
}
