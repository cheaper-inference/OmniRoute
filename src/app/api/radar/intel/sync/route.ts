import { syncRadarIntel } from "@/lib/radar/intelSync";
import { handleRadarFeedSync } from "../../syncHandler";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export { OPTIONS } from "../../feedOptions";

export async function POST(request: Request) {
  return handleRadarFeedSync(request, syncRadarIntel, "Radar Intel sync failed");
}
