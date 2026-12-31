import { getCachedSettings } from "@/lib/db/settings";
import {
  DEFAULT_HEADROOM_PORT,
  DEFAULT_HEADROOM_URL,
  isLoopbackHeadroomUrl,
  parsePortFromHeadroomUrl,
} from "@/lib/headroom/detect";
import { stopHeadroomProxy } from "@/lib/headroom/process";
import { createErrorResponse } from "@/lib/api/errorResponse";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";

export const dynamic = "force-dynamic";

export async function POST(): Promise<Response> {
  try {
    const settings = await getCachedSettings();
    const url =
      typeof settings.headroomUrl === "string" && settings.headroomUrl
        ? settings.headroomUrl
        : DEFAULT_HEADROOM_URL;
    if (!isLoopbackHeadroomUrl(url)) {
      return createErrorResponse({
        status: 400,
        message: "External Headroom proxies must be stopped outside OmniRoute",
        type: "invalid_request",
        details: { code: "EXTERNAL_PROXY" },
      });
    }

    const port = parsePortFromHeadroomUrl(url) ?? DEFAULT_HEADROOM_PORT;
    const result = await stopHeadroomProxy({ port });
    const status = result.stopped ? 200 : 409;
    return Response.json(result, { status });
  } catch (error: unknown) {
    return createErrorResponse({
      status: 500,
      message: sanitizeErrorMessage(error),
      type: "server_error",
    });
  }
}
