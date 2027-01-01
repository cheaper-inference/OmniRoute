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
import { toAnthropicErrorType } from "@omniroute/open-sse/utils/streamErrorFormat.ts";
import {
  inheritLocalModelPolicyResponse,
  isLocalModelPolicyResponse,
} from "@omniroute/open-sse/services/resolvedModelAccess.ts";

/** Anthropic's documented `error.type` values. */
export type AnthropicErrorType =
  | "invalid_request_error"
  | "authentication_error"
  | "billing_error"
  | "permission_error"
  | "not_found_error"
  | "request_too_large"
  | "rate_limit_error"
  | "timeout_error"
  | "api_error"
  | "overloaded_error";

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
  return inheritLocalModelPolicyResponse(
    response,
    new Response(JSON.stringify({ type: "error", ...record }), {
      status: response.status,
      statusText: response.statusText,
      headers,
    })
  );
}

// ── Every error status on /v1/messages ─────────────────────────────────────────────────
//
// withAnthropicErrorType covers the OmniRoute JSON error. An error that reaches the route
// as plain text (a proxy's "Bad Gateway"), as JSON with no `error` object, or with no body
// at all used to leave with a body the Anthropic SDK cannot read, so Claude Code showed a
// malformed response instead of the error. Those get a body from buildAnthropicErrorBody,
// so the message goes through sanitizeErrorMessage.

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

function anthropicTypeForStatus(status: number): AnthropicErrorType {
  return toAnthropicErrorType(undefined, status) as AnthropicErrorType;
}

/** A body that already is `{type:"error", error:{type, message}}`. */
function isCompleteEnvelope(value: unknown): boolean {
  return (
    isRecord(value) &&
    value.type === "error" &&
    isRecord(value.error) &&
    typeof value.error.type === "string" &&
    typeof value.error.message === "string"
  );
}

function pickMessage(raw: unknown, text: string, status: number): string {
  if (isRecord(raw)) {
    const error = raw.error;
    if (isRecord(error) && typeof error.message === "string" && error.message.trim()) {
      return error.message;
    }
    if (typeof error === "string" && error.trim()) return error;
    if (typeof raw.message === "string" && raw.message.trim()) return raw.message;
  } else if (raw === undefined && text.trim()) {
    return text.trim();
  }
  return `Upstream request failed (HTTP ${status})`;
}

function jsonResponse(source: Response, body: unknown): Response {
  const headers = new Headers(source.headers);
  headers.delete("Content-Length");
  headers.delete("Content-Encoding");
  headers.set("Content-Type", "application/json");
  return new Response(JSON.stringify(body), {
    status: source.status,
    statusText: source.statusText,
    headers,
  });
}

/**
 * The envelope of an error body: an existing `{type:"error", error:{...}}` keeps every key
 * and only gains the `error.type` (from the status) or `error.message` it lacks; anything
 * else becomes a new body from buildAnthropicErrorBody.
 */
function envelopeFor(raw: unknown, text: string, status: number): object {
  if (isRecord(raw) && isRecord(raw.error) && (raw.type === "error" || raw.type === undefined)) {
    const error = { ...raw.error };
    if (typeof error.type !== "string") error.type = anthropicTypeForStatus(status);
    if (typeof error.message !== "string") {
      error.message = sanitizeErrorMessage(pickMessage(raw, text, status));
    }
    return { ...raw, type: "error", error };
  }
  return buildAnthropicErrorBody(anthropicTypeForStatus(status), pickMessage(raw, text, status));
}

/** A trusted aggregate of Budget Rules refusals is still an Anthropic API failure,
 * not the OpenAI server_error label. Never trust an upstream code alone. */
function normalizeBudgetUnavailableEnvelope(response: Response, raw: unknown): Response | null {
  if (
    response.status !== 503 ||
    !isLocalModelPolicyResponse(response) ||
    !isRecord(raw) ||
    !isRecord(raw.error) ||
    raw.error.code !== "budget_unavailable" ||
    raw.error.type === "api_error"
  )
    return null;
  return inheritLocalModelPolicyResponse(
    response,
    jsonResponse(response, { ...raw, type: "error", error: { ...raw.error, type: "api_error" } })
  );
}

/**
 * Every error status that leaves `/v1/messages` carries the Anthropic envelope: the
 * OmniRoute JSON error through withAnthropicErrorType, and the bodies it leaves alone
 * (plain text, JSON with no `error` object, no body at all) through buildAnthropicErrorBody.
 * Status and headers are kept. A success or an SSE response is returned as it is, unread,
 * so a committed keepalive or a relayed stream is never buffered here.
 */
export async function toAnthropicErrorResponse(response: Response): Promise<Response> {
  if (response.status < 400) return response;
  if ((response.headers.get("content-type") ?? "").toLowerCase().includes("text/event-stream")) {
    return response;
  }
  const wrapped = await withAnthropicErrorType(response);
  const text = wrapped.body ? await wrapped.clone().text() : "";
  const raw = parseJson(text);
  const budgetUnavailable = normalizeBudgetUnavailableEnvelope(wrapped, raw);
  if (budgetUnavailable) return budgetUnavailable;
  if (isCompleteEnvelope(raw)) return wrapped;
  return jsonResponse(wrapped, envelopeFor(raw, text, wrapped.status));
}
