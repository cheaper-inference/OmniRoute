/**
 * Replay policy for custom OpenAI-compatible provider nodes (`openai-compatible-*`).
 *
 * A custom node is an operator-run endpoint that may execute a POST it never answered
 * cleanly. Replaying such a request on the SAME connection can run the same inference
 * twice, so an ambiguous outcome is marked with the no-same-connection replay marker
 * (open-sse/utils/noReplayResponse.ts). Another key or combo target may still serve the
 * request: the connection that may have run the inference is not hit again, but the
 * failover chain keeps working (#23766).
 *
 * Failover to another key/target is allowed only on a positive signal that the node never
 * produced a usable answer: a 5xx the node answered (empty body) or a connection dropped
 * before any response arrived. After a 2xx, 408 or 504, a reply cut in the middle of its
 * body stays final, like a body timeout, a reply over the size cap or any other failure
 * after a 2xx. Any other error reply cut by a dropped connection counts as a drop, because
 * the same error received whole already fails over.
 *
 * | Outcome                                                          | Replay / fallback |
 * | ---------------------------------------------------------------- | ----------------- |
 * | 4xx answered by the upstream or refused locally (429, 400, 401,  | yes (normal)      |
 * |   403, 404, 413, ...), except 408                                |                   |
 * | 5xx other than 504 with an upstream error body or headers,       | yes (normal)      |
 * |   including 522/524 with an error body or a non-streaming answer |                   |
 * | connect/DNS failure before any byte was sent (ECONNREFUSED,      | yes (normal)      |
 * |   ENOTFOUND, EAI_AGAIN, ENETUNREACH, EHOSTUNREACH,               |                   |
 * |   UND_ERR_CONNECT_TIMEOUT)                                     |                   |
 * | 5xx answered by the node with no usable answer (empty body), or  | next key / target |
 * |   a connection dropped before any response arrived               | (same connection  |
 * |                                                                  |  never replayed)  |
 * | timeout after the request was sent: 408/504 (including a body    | no                |
 * |   timeout), or an empty streamed 522/524; malformed/unusable 2xx |                   |
 * |   reply, a reply over the size cap, or a reply cut after a 2xx,  |                   |
 * |   408 or 504                                                     |                   |
 *
 * The absolute no-replay marker (custom JSON API nodes, malformed replies, timeouts,
 * mid-response breaks) makes the response the combo's final answer instead of resending
 * the request to the next target (open-sse/services/combo/noReplayLatch.ts); the account
 * loop surfaces it as-is.
 */
import {
  isAfterUpstreamResponseError,
  markNoReplayResponse,
  markNoSameConnectionReplayResponse,
} from "@omniroute/open-sse/utils/noReplayResponse.ts";
import { isPreSendConnectionError } from "@omniroute/open-sse/utils/proxyFetchTransportSupport.ts";

const CUSTOM_OPENAI_COMPATIBLE_PREFIX = "openai-compatible-";

// formatProviderError renders a transport failure as "... (cause: <CODE>: ...)"; the
// streaming leg keeps only that message, not the original error object.
const PRE_SEND_CAUSE_PATTERN =
  /\(cause: (?:ECONNREFUSED|ENOTFOUND|EAI_AGAIN|ENETUNREACH|EHOSTUNREACH|UND_ERR_CONNECT_TIMEOUT)\b/;
const PRE_SEND_ERROR_CODES = new Set([
  "ECONNREFUSED",
  "ENOTFOUND",
  "EAI_AGAIN",
  "ENETUNREACH",
  "EHOSTUNREACH",
  "UND_ERR_CONNECT_TIMEOUT",
]);

// A connection dropped before the node answered: no usable answer, but the upstream may
// have executed the request. These fail over to another key/target, never to the same
// connection. Body timeouts are not here: they only happen while reading a response body.
const DROPPED_BEFORE_RESPONSE_ERROR_CODES = new Set(["ECONNRESET", "EPIPE", "UND_ERR_SOCKET"]);
const DROPPED_BEFORE_RESPONSE_PATTERN =
  /\b(?:ECONNRESET|EPIPE|UND_ERR_SOCKET)\b|socket hang up|other side closed/i;
const BODY_TIMEOUT_ERROR_CODES = new Set(["UND_ERR_BODY_TIMEOUT"]);
const BODY_TIMEOUT_PATTERN = /\bUND_ERR_BODY_TIMEOUT\b|Response body read timeout/i;
// 408/504 mean the request was in flight; they stay ambiguous even when an error body
// arrived. Only a failure that provably happened before sending makes them definite.
const DEFINITE_REJECTION_TIMEOUT_STATUSES = new Set([408, 504]);
// 522/524 are CDN gateway timeouts: an empty streamed 522/524 stays final like 408/504
// because the origin may still be generating. An error body or a non-streaming answer
// has a usable response to classify and keeps normal failover.
const TIMEOUT_STATUSES = new Set([408, 504, 522, 524]);

// 5xx synthesized locally from an answered request that produced no usable output. The
// upstream already ran (and likely billed) it, so these stay absolutely no-replay. A
// 200-then-close stream (STREAM_EARLY_EOF / empty_response) and a readiness timeout are the
// same class: the connection answered, and the same-connection retry in chat.ts must not run.
const NON_REPLAYABLE_LOCAL_ERROR_CODES = new Set([
  "STREAM_EARLY_EOF",
  "STREAM_READINESS_TIMEOUT",
  "empty_content",
  "empty_response",
  "hedge_cancelled",
  "invalid_json_payload",
  "invalid_sse_payload",
  "malformed_tool_call_arguments",
  "archive_retrieval_error",
  "malformed_translated_response",
  "stream_early_eof",
  "stream_timeout",
  "upstream_empty_response",
  "upstream_fake_success",
  "upstream_response_failed",
  "upstream_response_too_large",
]);

export type CustomNodeFailureResult = {
  success?: boolean;
  status?: unknown;
  error?: unknown;
  rawMessage?: unknown;
  originalError?: unknown;
  afterUpstreamResponse?: unknown;
  errorCode?: unknown;
  errorType?: unknown;
  upstreamErrorBody?: unknown;
  upstreamHeaders?: unknown;
  rawUpstreamHeaders?: unknown;
  response?: Response | null;
};

export function isCustomOpenAICompatibleProvider(provider: unknown): boolean {
  return typeof provider === "string" && provider.startsWith(CUSTOM_OPENAI_COMPATIBLE_PREFIX);
}

function hasUpstreamErrorAnswer(result: CustomNodeFailureResult): boolean {
  if (result.upstreamHeaders != null) return true;
  const body = result.upstreamErrorBody;
  if (body == null) return false;
  return typeof body === "string" ? body.trim().length > 0 : true;
}

function hasErrorCode(error: unknown, codes: ReadonlySet<string>): boolean {
  let current = error;
  for (let depth = 0; depth < 4 && current && typeof current === "object"; depth++) {
    const { code, cause } = current as { code?: unknown; cause?: unknown };
    if (typeof code === "string" && codes.has(code)) return true;
    current = cause;
  }
  return false;
}

function textMatches(
  result: CustomNodeFailureResult,
  codes: ReadonlySet<string>,
  pattern: RegExp
): boolean {
  return [result.errorCode, result.rawMessage, result.error].some(
    (value) => typeof value === "string" && (codes.has(value) || pattern.test(value))
  );
}

function failedBeforeSending(result: CustomNodeFailureResult): boolean {
  if (isPreSendConnectionError(result.originalError)) return true;
  if (typeof result.errorCode === "string" && PRE_SEND_ERROR_CODES.has(result.errorCode)) {
    return true;
  }
  return [result.rawMessage, result.error].some(
    (message) => typeof message === "string" && PRE_SEND_CAUSE_PATTERN.test(message)
  );
}

// A failure thrown or returned after the upstream response already started: a non-stream
// body read cut after a 2xx, 408 or 504, or a streaming failure after headers. Those are
// final.
function hasAfterResponseSignal(result: CustomNodeFailureResult): boolean {
  if (result.afterUpstreamResponse === true) return true;
  const original = result.originalError;
  if (isAfterUpstreamResponseError(original)) return true;
  return (
    original != null &&
    typeof original === "object" &&
    (original as { afterUpstreamResponse?: unknown }).afterUpstreamResponse === true
  );
}

function brokeMidResponse(result: CustomNodeFailureResult): boolean {
  if (hasAfterResponseSignal(result)) return true;
  if (hasErrorCode(result.originalError, BODY_TIMEOUT_ERROR_CODES)) return true;
  const originalName =
    result.originalError != null && typeof result.originalError === "object"
      ? (result.originalError as { name?: unknown }).name
      : undefined;
  if (
    originalName === "BodyTimeoutError" ||
    originalName === "NonStreamingResponseTooLargeError" ||
    originalName === "TlsResponseTooLargeError"
  ) {
    return true;
  }
  return textMatches(result, BODY_TIMEOUT_ERROR_CODES, BODY_TIMEOUT_PATTERN);
}

function droppedBeforeResponse(result: CustomNodeFailureResult): boolean {
  if (hasAfterResponseSignal(result)) return false;
  if (hasErrorCode(result.originalError, DROPPED_BEFORE_RESPONSE_ERROR_CODES)) return true;
  return textMatches(result, DROPPED_BEFORE_RESPONSE_ERROR_CODES, DROPPED_BEFORE_RESPONSE_PATTERN);
}

// A 5xx the node itself answered: streaming failures keep the response headers on
// `rawUpstreamHeaders`; non-streaming answers carry `upstreamHeaders`. An answer with an
// error body is a definite rejection handled above; an empty one proves the node answered
// without producing a completion.
function answeredWithServerError(result: CustomNodeFailureResult): boolean {
  const status = Number(result.status);
  return (
    Number.isFinite(status) &&
    status >= 500 &&
    (result.rawUpstreamHeaders != null || result.upstreamHeaders != null)
  );
}

function isNonReplayableLocalFailure(result: CustomNodeFailureResult): boolean {
  // Some malformed-2xx paths tag the receipt's errorType without setting errorCode.
  return [result.errorCode, result.errorType].some(
    (code) => typeof code === "string" && NON_REPLAYABLE_LOCAL_ERROR_CODES.has(code)
  );
}

/** True when the upstream provably did not accept the request, so a replay is safe. */
export function isDefiniteCustomNodeRejection(result: CustomNodeFailureResult): boolean {
  const status = Number(result.status);
  if (!Number.isFinite(status) || status < 400) return false;
  if (failedBeforeSending(result)) return true;
  // A 408/504 means the request was in flight (or forwarded by a gateway): ambiguous.
  if (DEFINITE_REJECTION_TIMEOUT_STATUSES.has(status)) return false;
  return status < 500 || hasUpstreamErrorAnswer(result);
}

/**
 * True when the failure produced no usable answer: another key or combo target may serve the
 * request, but the connection that dispatched it must not be hit again.
 */
export function isFailoverOnlyCustomNodeFailure(result: CustomNodeFailureResult): boolean {
  if (isDefiniteCustomNodeRejection(result)) return false;
  if (isNonReplayableLocalFailure(result)) return false;
  const status = Number(result.status);
  // A timeout means the request was in flight: it stays absolutely non-replayable even when
  // its transport cause is a reset or body break (e.g. 504 + UND_ERR_BODY_TIMEOUT, #23766).
  if (TIMEOUT_STATUSES.has(status)) return false;
  if (brokeMidResponse(result)) return false;
  // Fail over only on a positive signal: a 5xx the node answered, or a connection dropped
  // before any response. Everything else stays final (#23766).
  return answeredWithServerError(result) || droppedBeforeResponse(result);
}

/** Marks a custom-node failure so neither account nor combo fallback replays it unsafely. */
export function markAmbiguousCustomNodeFailure(
  provider: unknown,
  result: CustomNodeFailureResult
): void {
  if (!isCustomOpenAICompatibleProvider(provider) || result.success || !result.response) return;
  if (isDefiniteCustomNodeRejection(result)) return;
  if (isFailoverOnlyCustomNodeFailure(result)) {
    markNoSameConnectionReplayResponse(result.response);
    return;
  }
  markNoReplayResponse(result.response);
}
