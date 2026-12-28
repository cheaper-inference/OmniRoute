/**
 * GET /api/tools/agent-bridge/agents/[id]/detect
 * Run detection probe for an agent and return { installed, version?, path? }.
 * LOCAL_ONLY: registered in routeGuard.ts
 */
import { detectAgent } from "@/mitm/detection/index";
import { ALL_TARGETS } from "@/mitm/targets/index";
import type { AgentId } from "@/mitm/types";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { createErrorResponse } from "@/lib/api/errorResponse";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params): Promise<Response> {
  const { id } = await params;

  if (!ALL_TARGETS.some((t) => t.id === id)) {
    return createErrorResponse({ status: 404, message: `Unknown agent id: ${id}` });
  }

  try {
    const result = detectAgent(id as AgentId);
    return Response.json({ agentId: id, ...result });
  } catch (err) {
    const msg = sanitizeErrorMessage(err instanceof Error ? err.message : String(err));
    return createErrorResponse({ status: 500, message: msg });
  }
}
