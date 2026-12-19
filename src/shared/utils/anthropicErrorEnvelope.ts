/**
 * Anthropic error envelope for the Messages API surface.
 *
 * Claude Code and the Anthropic SDKs only surface an error message when the
 * body uses Anthropic's shape: `{ type: "error", error: { type, message } }`.
 * Other routes keep the OpenAI-compatible `{ error: { ... } }` body.
 *
 * @module shared/utils/anthropicErrorEnvelope
 */

import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/errorSanitization.ts";

export type AnthropicErrorType =
  "authentication_error" | "permission_error" | "invalid_request_error";

export interface AnthropicErrorBody {
  type: "error";
  error: { type: AnthropicErrorType; message: string };
}

const MESSAGES_PATH = /\/v1\/messages(?:\/count_tokens)?$/;

/**
 * Whether a pathname is the Anthropic Messages endpoint (`/v1/messages` or
 * `/v1/messages/count_tokens`, with or without the `/api` prefix).
 */
export function isAnthropicMessagesPath(pathname: string): boolean {
  if (!pathname) return false;
  let path = pathname.toLowerCase();
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return MESSAGES_PATH.test(path);
}

/**
 * Whether a request speaks the Anthropic Messages protocol: it carries an
 * `anthropic-version` header or targets `/v1/messages`.
 */
export function isAnthropicMessagesRequest(request: Request): boolean {
  if (request.headers.has("anthropic-version")) return true;

  try {
    const url = new URL(request.url);
    return url.pathname.endsWith("/v1/messages");
  } catch {
    return false;
  }
}

/** Build the Anthropic error body; the message is sanitized (no stack, no paths). */
export function buildAnthropicErrorBody(
  type: AnthropicErrorType,
  message: string
): AnthropicErrorBody {
  return { type: "error", error: { type, message: sanitizeErrorMessage(message) } };
}

/** JSON `Response` carrying the Anthropic error envelope. */
export function anthropicErrorResponse(
  status: number,
  type: AnthropicErrorType,
  message: string
): Response {
  return new Response(JSON.stringify(buildAnthropicErrorBody(type, message)), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

/**
 * Give an OmniRoute-made JSON error on the Messages route the Anthropic top-level `type: "error"`.
 * Every existing key stays (`error.type`, `error.code`, `retry_after`, ...), so OpenAI-shaped readers
 * keep working. Status and headers (Retry-After) are kept. Anything else is returned as it is:
 * success, non-JSON, SSE, and a body that already has a top-level `type` (an Anthropic upstream error).
 */
export async function withAnthropicErrorType(response: Response): Promise<Response> {
  if (response.ok) return response;
  if (!(response.headers.get("content-type") ?? "").toLowerCase().includes("application/json")) {
    return response;
  }
  let body: unknown;
  try {
    body = await response.clone().json();
  } catch {
    return response;
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return response;
  const record = body as Record<string, unknown>;
  if (record.type !== undefined || !record.error || typeof record.error !== "object") {
    return response;
  }
  // The body grew: copy the headers and drop the original Content-Length.
  const headers = new Headers(response.headers);
  headers.delete("Content-Length");
  return new Response(JSON.stringify({ type: "error", ...record }), {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
