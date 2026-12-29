/** Aggregate local trigger for every Radar feed sync. */

import { NextResponse } from "next/server";

import { buildErrorBody, sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";

import { syncRadarIntel } from "@/lib/radar/intelSync";
import { syncRadarOffers } from "@/lib/radar/offersSync";
import { syncRadarPromotions } from "@/lib/radar/promotionsSync";
import { syncRadarReferrals } from "@/lib/radar/referralsSync";
import { syncRadar } from "@/lib/radar/sync";
import { CORS_HEADERS, handleCorsOptions } from "@/shared/utils/cors";
import { radarSyncBodyError, validateRadarSyncBody } from "../syncRequest";
import { radarRouteGate } from "../routeGate";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function OPTIONS() {
  return handleCorsOptions();
}

export async function POST(request: Request) {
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
    const catalog = await syncRadar();
    const referrals = await syncRadarReferrals();
    const offers = await syncRadarOffers();
    const promotions = await syncRadarPromotions();
    const intel = await syncRadarIntel();
    return NextResponse.json(
      { catalog, referrals, offers, promotions, intel },
      { headers: CORS_HEADERS }
    );
  } catch (error: unknown) {
    return NextResponse.json(
      buildErrorBody(500, sanitizeErrorMessage(error) || "Radar aggregate sync failed"),
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
