/**
 * Shared helpers for /api/services/llmlingua/* route handlers.
 * Creates a supervisor on demand if bootstrap hasn't registered one yet.
 */

import { resolveSpawnArgs, LLMLINGUA_DEFAULT_PORT } from "@/lib/services/installers/llmlingua";

import { getOnDemandSupervisor } from "../_shared/onDemandSupervisor";

const TOOL = "llmlingua";
const PORT = parseInt(process.env.LLMLINGUA_PORT ?? String(LLMLINGUA_DEFAULT_PORT), 10);

export async function getOrInitSupervisor() {
  return getOnDemandSupervisor({
    tool: TOOL,
    port: PORT,
    spawnArgs: () => resolveSpawnArgs(PORT),
    healthUrl: () => `http://127.0.0.1:${PORT}/health`,
  });
}
