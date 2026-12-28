import { createFlow } from "@/lib/radar/starFlows";
import { startDeviceFlow } from "@/lib/radar/starPass";
import { handleCorsOptions } from "@/shared/utils/cors";

import {
  emptyStarBodyError,
  handleStarRequest,
  starError,
  starJson,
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

    const start = await startDeviceFlow();
    if ("error" in start) {
      return start.error === "not_configured"
        ? starError(503, "Radar star login is not configured", "star_not_configured")
        : starError(502, "GitHub device authorization is unavailable");
    }
    return starJson({
      flowId: createFlow(start, new Date()),
      userCode: start.userCode,
      verificationUri: start.verificationUri,
      expiresInSeconds: start.expiresInSeconds,
      intervalSeconds: start.intervalSeconds,
    });
  });
}
