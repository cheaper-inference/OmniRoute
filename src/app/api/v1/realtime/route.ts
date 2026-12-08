import { buildErrorBody } from "@omniroute/open-sse/utils/error.ts";
import { handleCorsOptions } from "@/shared/utils/cors";

export const OPTIONS = handleCorsOptions;

export function GET(): Response {
  return Response.json(
    buildErrorBody(426, "Upgrade Required", undefined, { code: "upgrade_required" }),
    { status: 426, headers: { Upgrade: "websocket", "Cache-Control": "no-store" } }
  );
}
