/** Shared flag and authentication checks for Radar routes and local feed reads. */

import { NextResponse } from "next/server";
import { buildErrorBody, sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import { isAuthenticated } from "@/shared/utils/apiAuth";
import { CORS_HEADERS } from "@/shared/utils/cors";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";

export async function radarRouteGate(request: Request): Promise<NextResponse | null> {
  // Flag gate first: the surface does not exist when Radar is disabled, so it MUST run before auth.
  if (!isFeatureFlagEnabled("RADAR_ENABLED")) {
    return NextResponse.json(buildErrorBody(404, "Not found"), {
      status: 404,
      headers: CORS_HEADERS,
    });
  }
  if (!(await isAuthenticated(request))) {
    return NextResponse.json(buildErrorBody(401, "Unauthorized"), {
      status: 401,
      headers: CORS_HEADERS,
    });
  }
  return null;
}

export async function handleRadarRead(
  request: Request,
  load: () => unknown,
  failureMessage: string
) {
  const denied = await radarRouteGate(request);
  if (denied) return denied;

  try {
    return NextResponse.json(load(), {
      headers: { ...CORS_HEADERS, "Cache-Control": "no-store" },
    });
  } catch (error: unknown) {
    return NextResponse.json(buildErrorBody(500, sanitizeErrorMessage(error) || failureMessage), {
      status: 500,
      headers: CORS_HEADERS,
    });
  }
}
