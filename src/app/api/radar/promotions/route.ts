import { getRadarPromotions } from "@/lib/radar/promotions";
import { handleCorsOptions } from "@/shared/utils/cors";
import { handleRadarRead } from "../routeGate";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function OPTIONS() {
  return handleCorsOptions();
}

export async function GET(request: Request) {
  return handleRadarRead(request, getRadarPromotions, "Failed to load Radar promotions");
}
