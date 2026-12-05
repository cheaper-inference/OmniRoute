/** Native OpenAI and Gemini Decisions. Each model retains its own wire schema. */
import { createDecisionsRouteHandlers } from "@/app/api/v1/_shared/decisionsRoute";
import { getDecisionCatalog } from "@/app/api/v1/_shared/decisionCatalog";

const handlers = createDecisionsRouteHandlers();

export const dynamic = "force-dynamic";
export const OPTIONS = handlers.OPTIONS;
export const POST = handlers.POST;
export const GET = (request: Request) => getDecisionCatalog(request, true);
