/**
 * @file anthropicError.ts
 * @description The Anthropic wire format for failures on `/v1/messages`.
 *
 * Claude Code and the Anthropic SDK read an error from two things: the HTTP status and a
 * body shaped `{"type":"error","error":{"type":"<kind>","message":"..."}}`. The status
 * decides whether the call is retried with backoff (429, 5xx, 529); a 200 with an error
 * inside is never retried, and the client reports "API returned an empty or malformed
 * response (HTTP 200)". The gateway used to answer failures as `{"error":{"message":..}}`
 * with no top-level `type` and no Anthropic `error.type`, and in a few paths as a 200.
 *
 * Every failure that leaves `/v1/messages` goes through `toAnthropicErrorResponse`, and
 * the in-band frame of a committed stream goes through `buildAnthropicErrorEvent`.
 *
 * A legitimate answer is never an error: a `type: "message"` with empty `content` and a
 * real `stop_reason` (`max_tokens`, `end_turn`, `refusal`, `tool_use`, ...) passes
 * untouched. Only an empty message with NO stop reason, which is what a failed upstream
 * leaves, becomes a 502.
 */

export const ANTHROPIC_ERROR_TYPES: ReadonlySet<string> = new Set([
  "invalid_request_error",
  "authentication_error",
  "billing_error",
  "permission_error",
  "not_found_error",
  "request_too_large",
  "rate_limit_error",
  "timeout_error",
  "api_error",
  "overloaded_error",
]);

export type AnthropicErrorPayload = {
  type: "error";
  /** `code` is the gateway's own diagnostic code (`model_cooldown`, ...); the SDK ignores it. */
  error: { type: string; message: string; code?: string };
};

/** `error.type` Anthropic documents for an HTTP status. */
export function anthropicErrorTypeForStatus(status: number): string {
  if (status === 400) return "invalid_request_error";
  if (status === 401) return "authentication_error";
  if (status === 402) return "billing_error";
  if (status === 403) return "permission_error";
  if (status === 404) return "not_found_error";
  if (status === 413) return "request_too_large";
  if (status === 429) return "rate_limit_error";
  if (status === 408 || status === 504) return "timeout_error";
  if (status === 529 || status === 503) return "overloaded_error";
  if (status >= 500) return "api_error";
  return "invalid_request_error";
}

/** HTTP status Anthropic documents for an `error.type`. */
export function statusForAnthropicErrorType(type: string): number {
  switch (type) {
    case "invalid_request_error":
      return 400;
    case "authentication_error":
      return 401;
    case "billing_error":
      return 402;
    case "permission_error":
      return 403;
    case "not_found_error":
      return 404;
    case "request_too_large":
      return 413;
    case "rate_limit_error":
      return 429;
    case "timeout_error":
      return 504;
    case "overloaded_error":
      return 529;
    default:
      return 502;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

/** True for a body that already is `{type:"error", error:{type, message}}`. */
export function isAnthropicErrorPayload(value: unknown): value is AnthropicErrorPayload {
  if (!isRecord(value) || value.type !== "error" || !isRecord(value.error)) return false;
  return (
    typeof value.error.type === "string" &&
    ANTHROPIC_ERROR_TYPES.has(value.error.type) &&
    typeof value.error.message === "string"
  );
}

function pickMessage(raw: unknown, status: number): string {
  if (typeof raw === "string" && raw.trim()) return raw.trim();
  if (isRecord(raw)) {
    const error = raw.error;
    if (isRecord(error) && typeof error.message === "string" && error.message.trim()) {
      return error.message.trim();
    }
    if (typeof error === "string" && error.trim()) return error.trim();
    if (typeof raw.message === "string" && raw.message.trim()) return raw.message.trim();
  }
  return `Upstream request failed (HTTP ${status})`;
}

function pickType(raw: unknown, status: number): string {
  if (isRecord(raw) && isRecord(raw.error) && typeof raw.error.type === "string") {
    const declared = raw.error.type;
    if (ANTHROPIC_ERROR_TYPES.has(declared)) return declared;
  }
  return anthropicErrorTypeForStatus(status);
}

/**
 * Build the Anthropic error body for a failure. `raw` is whatever the gateway produced
 * (an OpenAI-style `{error:{message,type,code}}`, an Anthropic error, a bare string).
 * A declared Anthropic `error.type` is kept; anything else is derived from `status`.
 */
export function toAnthropicErrorPayload(raw: unknown, status: number): AnthropicErrorPayload {
  if (isAnthropicErrorPayload(raw)) return raw;
  const payload: AnthropicErrorPayload = {
    type: "error",
    error: { type: pickType(raw, status), message: pickMessage(raw, status) },
  };
  // Keep the gateway's own code: operators grep call logs and dashboards for it.
  if (
    isRecord(raw) &&
    isRecord(raw.error) &&
    typeof raw.error.code === "string" &&
    raw.error.code
  ) {
    payload.error.code = raw.error.code;
  }
  return payload;
}

/** One SSE `error` frame for a stream whose 200 is already on the wire. No `message_stop`. */
export function buildAnthropicErrorEvent(raw: unknown, status = 502): string {
  const payload = toAnthropicErrorPayload(raw, status);
  return `event: error\ndata: ${JSON.stringify(payload)}\n\n`;
}

function retryAfterFromBody(raw: unknown): string | null {
  if (!isRecord(raw)) return null;
  const candidates = [raw.retry_after, isRecord(raw.error) ? raw.error.retry_after : undefined];
  for (const value of candidates) {
    if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
      return String(Math.ceil(value));
    }
  }
  return null;
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

function errorResponse(
  source: Response,
  status: number,
  payload: AnthropicErrorPayload,
  retryAfterFallback: string | null
): Response {
  const headers = new Headers(source.headers);
  headers.delete("content-length");
  headers.delete("content-encoding");
  headers.delete("transfer-encoding");
  headers.set("content-type", "application/json");
  if (!headers.has("retry-after") && retryAfterFallback && (status === 429 || status >= 500)) {
    headers.set("retry-after", retryAfterFallback);
  }
  return new Response(JSON.stringify(payload), { status, headers });
}

const MAX_INSPECTED_BODY_BYTES = 16 * 1024 * 1024;

/** True when the response passes through untouched: a stream, 1xx or 3xx. */
function isPassThrough(response: Response, contentType: string): boolean {
  if (contentType.includes("text/event-stream")) return true;
  if (response.status < 200) return true;
  return response.status >= 300 && response.status < 400;
}

/** A body-less response: an error status still gets an Anthropic error body. */
function bodylessResponse(response: Response): Response {
  if (response.status < 400) return response;
  return errorResponse(
    response,
    response.status,
    toAnthropicErrorPayload(null, response.status),
    null
  );
}

/** status >= 400: the body in the Anthropic error shape, status and headers kept. */
function errorStatusResponse(response: Response, text: string, parsed: unknown): Response {
  if (isAnthropicErrorPayload(parsed)) {
    return new Response(text, { status: response.status, headers: response.headers });
  }
  const raw = parsed === undefined ? text : parsed;
  return errorResponse(
    response,
    response.status,
    toAnthropicErrorPayload(raw, response.status),
    retryAfterFromBody(parsed)
  );
}

function badGateway(response: Response, message: string): Response {
  return errorResponse(response, 502, toAnthropicErrorPayload(message, 502), null);
}

/** A 2xx `type: "message"`: kept unless it has no content array or is empty with no stop. */
function messageResponse(
  response: Response,
  text: string,
  parsed: Record<string, unknown>
): Response {
  // A message with no content array is not a Message either.
  if (!Array.isArray(parsed.content)) {
    return badGateway(response, "Upstream returned a Message without content");
  }
  const stopReason = typeof parsed.stop_reason === "string" ? parsed.stop_reason : "";
  if (parsed.content.length === 0 && !stopReason) {
    return badGateway(response, "Upstream returned an empty response with no stop reason");
  }
  return new Response(text, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}

/** A 2xx body: a Message stays, anything else is an error with an honest status. */
function successStatusResponse(response: Response, text: string, parsed: unknown): Response {
  if (!isRecord(parsed)) {
    return badGateway(response, "Upstream returned a body that is not a Message");
  }
  if (parsed.type === "message") return messageResponse(response, text, parsed);
  const payload = toAnthropicErrorPayload(parsed, 502);
  const status =
    parsed.type === "error" || isRecord(parsed.error)
      ? statusForAnthropicErrorType(payload.error.type)
      : 502;
  return errorResponse(response, status, payload, retryAfterFromBody(parsed));
}

/**
 * Make a `/v1/messages` response honest. Streams are returned untouched (their status is
 * already decided and the in-band frames are built by `buildAnthropicErrorEvent`).
 *
 * - status >= 400: body rewritten to the Anthropic error shape, status and headers kept.
 * - status 200 JSON that is an error body, or not a Message at all: the error status its
 *   `error.type` names (502 when it names none), never a 200.
 * - status 200 `type: "message"` with empty `content` and no `stop_reason`: 502, the shape
 *   a failed upstream leaves. A real `stop_reason` keeps the 200.
 */
export async function toAnthropicErrorResponse(response: Response): Promise<Response> {
  const contentType = (response.headers.get("content-type") || "").toLowerCase();
  if (isPassThrough(response, contentType)) return response;
  if (!response.body) return bodylessResponse(response);

  const declaredLength = Number(response.headers.get("content-length") || 0);
  if (response.status < 400 && declaredLength > MAX_INSPECTED_BODY_BYTES) return response;

  const text = await response.text();
  const parsed = parseJson(text);
  return response.status >= 400
    ? errorStatusResponse(response, text, parsed)
    : successStatusResponse(response, text, parsed);
}
