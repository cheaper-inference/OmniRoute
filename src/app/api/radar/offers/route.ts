/** GET the verified local Radar offers cache. Never proxies the private service. */

import { getRadarOffers } from "@/lib/radar";
import { handleCorsOptions } from "@/shared/utils/cors";
import { handleRadarRead } from "../routeGate";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function OPTIONS() {
  return handleCorsOptions();
}

export async function GET(request: Request) {
  return handleRadarRead(request, getRadarOffers, "Failed to load Radar offers");
}
