import { randomUUID } from "node:crypto";
import { MediaError } from "@omniroute/open-sse/handlers/chatCore/nativeMediaContract.ts";
import { buildAnthropicErrorBody } from "@/shared/utils/anthropicErrorEnvelope";
import * as log from "@/sse/utils/logger";

export function mediaErrorResponse(error: unknown) {
  const failure =
    error instanceof MediaError
      ? error
      : new MediaError(
          "unavailable",
          "Media handling failed. Check the connection and select the files again.",
          503
        );
  const { status, reason } = failure;
  const type =
    status === 401
      ? "authentication_error"
      : status === 403
        ? "permission_error"
        : "invalid_request_error";
  const body = buildAnthropicErrorBody(type, failure.message);
  const write = status >= 500 ? log.error : log.warn;
  write("NATIVE_MEDIA", "Media request stopped", { status, reason, correlationId: randomUUID() });
  return Response.json(
    {
      ...body,
      error: {
        ...body.error,
        reason,
        type: status === 429 ? "rate_limit_error" : status >= 500 ? "api_error" : type,
      },
    },
    { status, headers: { "cache-control": "no-store" } }
  );
}
