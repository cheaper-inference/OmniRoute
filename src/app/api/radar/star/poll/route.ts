import { z } from "zod";

import { deleteFlow, getFlow } from "@/lib/radar/starFlows";
import { pollDeviceFlow, verifyAndStore } from "@/lib/radar/starPass";
import {
  readRequestBodyWithLimit,
  RequestBodyTooLargeError,
} from "@/shared/middleware/bodySizeGuard";
import { handleCorsOptions } from "@/shared/utils/cors";

import { starCheckResponse } from "../starCheckResponse";
import { handleStarRequest, starError, starJson } from "../starRequest";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const PollBody = z.strictObject({ flowId: z.uuid() });
const MAX_POLL_BODY_BYTES = 1024;

export async function OPTIONS() {
  return handleCorsOptions();
}

async function readPollBody(request: Request) {
  try {
    const bytes = await readRequestBodyWithLimit(request, MAX_POLL_BODY_BYTES);
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    const parsed = PollBody.safeParse(JSON.parse(text));
    return parsed.success ? parsed.data : starError(400, "Invalid request body");
  } catch (error: unknown) {
    return error instanceof RequestBodyTooLargeError
      ? starError(413, "Request body too large")
      : starError(400, "Invalid request body");
  }
}

export async function POST(request: Request) {
  return handleStarRequest(request, async () => {
    const body = await readPollBody(request);
    if (body instanceof Response) return body;

    const { flowId } = body;
    const flow = getFlow(flowId, new Date());
    if (!flow) return starError(404, "Radar star flow not found");

    const result = await pollDeviceFlow(flow.deviceCode);
    // The flow may have expired or been removed during the GitHub request.
    if (!getFlow(flowId, new Date())) return starError(404, "Radar star flow not found");

    switch (result.state) {
      case "github_unavailable":
        return starJson({ state: "unavailable" });
      case "token":
        deleteFlow(flowId);
        return starCheckResponse(await verifyAndStore(result.githubToken));
      case "expired":
      case "denied":
        deleteFlow(flowId);
        return starJson(result);
      default:
        return starJson(result);
    }
  });
}
