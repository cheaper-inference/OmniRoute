import { NextResponse } from "next/server";

import { buildErrorBody } from "@omniroute/open-sse/utils/error";

import { getRadarStarGateState } from "@/lib/db/radar";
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

type StarErrorCode = "star_not_configured" | "star_login_required" | "star_not_required";

export function starError(status: number, message: string, code?: StarErrorCode) {
  // Only the locally defined Radar API codes can replace the default code.
  return starJson(buildErrorBody(status, message, undefined, code ? { code } : undefined), status);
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

/** Radar has no star check to answer while its last reported gate mode is `off`. */
export function starNotRequiredError() {
  return getRadarStarGateState().mode === "off"
    ? starError(409, "Radar does not require a repository star", "star_not_required")
    : null;
}

export async function emptyStarBodyError(request: Request) {
  const error = radarSyncBodyError(await validateRadarSyncBody(request));
  return error ? starError(error.status, error.message) : null;
}
