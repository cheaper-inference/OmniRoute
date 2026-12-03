import { NextResponse } from "next/server";

import { buildErrorBody } from "@omniroute/open-sse/utils/error";

import { isAuthenticated } from "@/shared/utils/apiAuth";
import { CORS_HEADERS } from "@/shared/utils/cors";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import { radarSyncBodyError, validateRadarSyncBody } from "../syncRequest";

export function starJson(body: object, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { ...CORS_HEADERS, "Cache-Control": "no-store" },
  });
}

type StarErrorCode = "star_not_configured" | "star_login_required";

export function starError(status: number, message: string, code?: StarErrorCode) {
  const body = buildErrorBody(status, message);
  // Only the locally defined Radar API codes can replace the default code.
  if (code) body.error.code = code;
  return starJson(body, status);
}

export async function handleStarRequest(request: Request, action: () => Promise<Response>) {
  if (!isFeatureFlagEnabled("RADAR_ENABLED")) return starError(404, "Not found");
  if (!(await isAuthenticated(request))) return starError(401, "Unauthorized");

  try {
    return await action();
  } catch {
    return starError(500, "Radar star request failed");
  }
}

export async function emptyStarBodyError(request: Request) {
  const error = radarSyncBodyError(await validateRadarSyncBody(request));
  return error ? starError(error.status, error.message) : null;
}
