import { getRadarStarState } from "@/lib/db/radar";
import { verifyAndStore } from "@/lib/radar/starPass";
import { handleCorsOptions } from "@/shared/utils/cors";

import { starCheckResponse } from "../starCheckResponse";
import {
  emptyStarBodyError,
  handleStarRequest,
  starError,
  starNotRequiredError,
} from "../starRequest";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function OPTIONS() {
  return handleCorsOptions();
}

export async function POST(request: Request) {
  return handleStarRequest(request, async () => {
    const bodyError = await emptyStarBodyError(request);
    if (bodyError) return bodyError;
    const notRequired = starNotRequiredError();
    if (notRequired) return notRequired;

    const { githubToken } = getRadarStarState();
    if (!githubToken) {
      return starError(409, "Authorize GitHub to check the repository star", "star_login_required");
    }

    return starCheckResponse(await verifyAndStore(githubToken));
  });
}
