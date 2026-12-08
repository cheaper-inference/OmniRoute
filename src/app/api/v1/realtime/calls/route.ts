import { createCodexLiveCall } from "@omniroute/open-sse/services/realtime/codexLive.ts";
import { activateCodexLiveControl } from "@/server/realtime/codexLiveControl";
import { authorizeCodexLiveCall } from "@/server/realtime/codexLivePolicy";
import { handleCorsOptions } from "@/shared/utils/cors";
import { handleCodexLiveSignaling } from "./signaling";

export const runtime = "nodejs";

export const OPTIONS = handleCorsOptions;

export function POST(request: Request): Promise<Response> {
  return handleCodexLiveSignaling(request, {
    authorize: authorizeCodexLiveCall,
    createCall: createCodexLiveCall,
    activateControl: activateCodexLiveControl,
  });
}
