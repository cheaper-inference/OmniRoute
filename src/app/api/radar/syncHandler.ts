import { NextResponse } from "next/server";
import { buildErrorBody, sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { CORS_HEADERS } from "@/shared/utils/cors";
import { radarRouteGate } from "./routeGate";
import { radarSyncBodyError, validateRadarSyncBody } from "./syncRequest";

export async function handleRadarFeedSync(
  request: Request,
  sync: () => Promise<unknown>,
  failureMessage: string
) {
  const denied = await radarRouteGate(request);
  if (denied) return denied;

  const bodyError = radarSyncBodyError(await validateRadarSyncBody(request));
  if (bodyError) {
    return NextResponse.json(buildErrorBody(bodyError.status, bodyError.message), {
      status: bodyError.status,
      headers: CORS_HEADERS,
    });
  }

  try {
    return NextResponse.json(await sync(), { headers: CORS_HEADERS });
  } catch (error: unknown) {
    return NextResponse.json(buildErrorBody(500, sanitizeErrorMessage(error) || failureMessage), {
      status: 500,
      headers: CORS_HEADERS,
    });
  }
}
