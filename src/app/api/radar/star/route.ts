import { clearRadarStar } from "@/lib/db/radar";
import { clearStarFlows } from "@/lib/radar/starFlows";
import { handleCorsOptions } from "@/shared/utils/cors";

import { emptyStarBodyError, handleStarRequest, starJson } from "./starRequest";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function OPTIONS() {
  return handleCorsOptions();
}

export async function DELETE(request: Request) {
  return handleStarRequest(request, async () => {
    const bodyError = await emptyStarBodyError(request);
    if (bodyError) return bodyError;

    clearRadarStar();
    clearStarFlows();
    return starJson({ ok: true });
  });
}
