/** Read-only aggregate status of local Radar state. */

import { NextResponse } from "next/server";

import { buildErrorBody, sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";

import {
  getRadarCache,
  getRadarIntelCache,
  getRadarOffersCache,
  getRadarReferralsCache,
  getRadarSettings,
  getRadarStarGateState,
  getRadarStarState,
} from "@/lib/db/radar";
import { starStatusFor } from "@/lib/radar/starGateStatus";
import { CORS_HEADERS, handleCorsOptions } from "@/shared/utils/cors";
import { radarRouteGate } from "../routeGate";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function OPTIONS() {
  return handleCorsOptions();
}

function cacheStatus(
  readCache: () => {
    version?: string;
    generatedAt?: string | null;
    tier: string;
    fetchedAt: string;
  } | null,
  optIn: boolean
) {
  const cache = optIn ? readCache() : null;
  if (!cache) return { available: false };
  return {
    available: true,
    version: cache.version ?? cache.generatedAt,
    // Reported on its own where the cache carries it — folding the build date
    // into `version` loses the distinction between when a feed was built and
    // when this install downloaded it. Absent for the offers and intel caches,
    // which store no build date: a null there would claim the date is unknown
    // when in fact it was never kept.
    ...("generatedAt" in cache ? { generatedAt: cache.generatedAt ?? null } : {}),
    tier: cache.tier,
    fetchedAt: cache.fetchedAt,
  };
}

export async function GET(request: Request) {
  const denied = await radarRouteGate(request);
  if (denied) return denied;
  try {
    const { optIn } = getRadarSettings();
    const { pass, login, passExpiresAt } = getRadarStarState();
    const now = new Date();
    const star = starStatusFor(
      {
        ...getRadarStarGateState(),
        pass: Boolean(pass && passExpiresAt && Date.parse(passExpiresAt) > now.getTime()),
        login,
        expiresAt: passExpiresAt,
      },
      now
    );
    return NextResponse.json(
      {
        settings: { optIn },
        star,
        feeds: {
          catalog: cacheStatus(getRadarCache, optIn),
          referrals: cacheStatus(getRadarReferralsCache, optIn),
          offers: cacheStatus(getRadarOffersCache, optIn),
          intel: cacheStatus(getRadarIntelCache, optIn),
        },
      },
      { headers: { ...CORS_HEADERS, "Cache-Control": "no-store" } }
    );
  } catch (error: unknown) {
    return NextResponse.json(
      buildErrorBody(500, sanitizeErrorMessage(error) || "Failed to load Radar status"),
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
