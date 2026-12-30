import { getRadarPromotions } from "@/lib/radar/promotions";
import { handleRadarRead } from "../routeGate";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export { OPTIONS } from "../feedOptions";

export async function GET(request: Request) {
  return handleRadarRead(request, getRadarPromotions, "Failed to load Radar promotions");
}
