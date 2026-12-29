import { attachOmniRouteMetaHeaders } from "@/domain/omnirouteResponseMeta";
import { generateRequestId } from "@/shared/utils/requestId";

import { CORS_HEADERS } from "../utils/cors.ts";

export function zeroCostJsonResponse(
  data: unknown,
  {
    provider,
    model,
    startTime,
  }: { provider: string | null; model: string | null; startTime: number }
): Response {
  const headers = new Headers({ ...CORS_HEADERS, "Content-Type": "application/json" });
  attachOmniRouteMetaHeaders(headers, {
    provider,
    model,
    costUsd: 0,
    latencyMs: Date.now() - startTime,
    requestId: generateRequestId(),
  });
  return new Response(JSON.stringify(data), { status: 200, headers });
}
