import {
  OPENROUTER_ROUTING_SETTING,
  openRouterRoutingSchema,
} from "@omniroute/open-sse/config/openRouterRouting.ts";
import { readOpenRouterRouting } from "@omniroute/open-sse/services/openRouterRouting.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { updateSettings } from "@/lib/db/settings";

export async function GET(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const routing = await readOpenRouterRouting();
    if (routing.success) return Response.json(routing.data);
  } catch (error) {
    console.error("[OPENROUTER] Could not load routing settings", error);
  }
  return errorResponse(503, "OpenRouter routing policy is unavailable");
}

export async function PUT(request: Request) {
  const authError = await requireManagementAuth(request, { alwaysRequireAuth: true });
  if (authError) return authError;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse(400, "Invalid JSON body");
  }

  const routing = openRouterRoutingSchema.nullable().safeParse(body);
  if (!routing.success) return errorResponse(400, "Invalid OpenRouter routing policy");
  try {
    await updateSettings({ [OPENROUTER_ROUTING_SETTING]: routing.data });
    return Response.json(routing.data);
  } catch (error) {
    console.error("[OPENROUTER] Could not save routing settings", error);
    return errorResponse(500, "Could not save OpenRouter routing policy");
  }
}
