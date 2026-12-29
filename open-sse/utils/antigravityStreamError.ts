/** Google RPC status names for the HTTP codes a Cloud Code client distinguishes. */
const RPC_STATUS_BY_HTTP: Record<number, string> = {
  400: "INVALID_ARGUMENT",
  401: "UNAUTHENTICATED",
  403: "PERMISSION_DENIED",
  429: "RESOURCE_EXHAUSTED",
  502: "UNAVAILABLE",
  503: "UNAVAILABLE",
  504: "DEADLINE_EXCEEDED",
};

/**
 * In-stream error of an Antigravity / Cloud Code client. It parses each `data:` payload as
 * protobuf-JSON, so `code` is a number, and a `data: [DONE]` after it ends the turn with a
 * syntax error instead of this message.
 */
export function antigravityStreamError(statusCode: number, publicMessage: string) {
  return {
    error: {
      code: statusCode,
      message: publicMessage,
      status: RPC_STATUS_BY_HTTP[statusCode] ?? "INTERNAL",
    },
  };
}
