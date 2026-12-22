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
 * | Outcome                                                          | Replay / fallback |
 * | ---------------------------------------------------------------- | ----------------- |
 * | 4xx answered by the upstream or refused locally (429, 400, 401,  | yes (normal)      |
 * |   403, 404, 413, ...), except 408                                |                   |
 * | non-timeout 5xx that came back with an upstream error body or    | yes (normal)      |
 * |   headers                                                        |                   |
 * | connect/DNS failure before any byte was sent (ECONNREFUSED,      | yes (normal)      |
 * |   ENOTFOUND, EAI_AGAIN, ENETUNREACH, UND_ERR_CONNECT_TIMEOUT)    |                   |
 * | non-timeout 5xx with no usable answer, socket reset or           | next key / target |
 * |   mid-response transport break (ECONNRESET, EPIPE,               | (same connection  |
 * |   UND_ERR_SOCKET, UND_ERR_BODY_TIMEOUT)                          |  never replayed)  |
 * | timeout after the request was sent (408/504, including a body    | no                |
 * |   timeout), malformed/unusable 2xx reply                         |                   |
 *
 * The absolute no-replay marker (custom JSON API nodes, malformed replies, timeouts) makes
 * the response the combo's final answer instead of resending the request to the next target
 * (open-sse/services/combo/noReplayLatch.ts); the account loop surfaces it as-is.
 */
import {
  markNoReplayResponse,
  markNoSameConnectionReplayResponse,
} from "@omniroute/open-sse/utils/noReplayResponse.ts";
import { isPreSendConnectionError } from "@omniroute/open-sse/utils/proxyFetchTransportSupport.ts";

const CUSTOM_OPENAI_COMPATIBLE_PREFIX = "openai-compatible-";

// formatProviderError renders a transport failure as "... (cause: <CODE>: ...)"; the
// streaming leg keeps only that message, not the original error object.
const PRE_SEND_CAUSE_PATTERN =
  /\(cause: (?:ECONNREFUSED|ENOTFOUND|EAI_AGAIN|ENETUNREACH|UND_ERR_CONNECT_TIMEOUT)\b/;

// A reset or body break after the request went out: no usable answer, but the upstream may
// have executed it. These fail over to another key/target, never to the same connection.
const MID_RESPONSE_CAUSE_PATTERN =
  /\(cause: (?:ECONNRESET|EPIPE|UND_ERR_SOCKET|UND_ERR_BODY_TIMEOUT)\b/;
const MID_RESPONSE_ERROR_CODES = new Set([
  "ECONNRESET",
  "EPIPE",
  "UND_ERR_SOCKET",
  "UND_ERR_BODY_TIMEOUT",
]);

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
  "malformed_translated_response",
  "stream_early_eof",
  "stream_timeout",
  "upstream_empty_response",
  "upstream_fake_success",
  "upstream_response_failed",
]);

export type CustomNodeFailureResult = {
  success?: boolean;
  status?: unknown;
  error?: unknown;
  rawMessage?: unknown;
  originalError?: unknown;
  errorCode?: unknown;
  errorType?: unknown;
  upstreamErrorBody?: unknown;
  upstreamHeaders?: unknown;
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

function failedBeforeSending(result: CustomNodeFailureResult): boolean {
  if (isPreSendConnectionError(result.originalError)) return true;
  return [result.rawMessage, result.error].some(
    (message) => typeof message === "string" && PRE_SEND_CAUSE_PATTERN.test(message)
  );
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

function brokeMidResponse(result: CustomNodeFailureResult): boolean {
  if (hasErrorCode(result.originalError, MID_RESPONSE_ERROR_CODES)) return true;
  return [result.rawMessage, result.error].some(
    (message) => typeof message === "string" && MID_RESPONSE_CAUSE_PATTERN.test(message)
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
  // A timeout means the request was in flight (or forwarded by a gateway): ambiguous.
  if (status === 408 || status === 504) return false;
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
  if (status === 408 || status === 504) return false;
  if (brokeMidResponse(result)) return true;
  // A non-timeout 5xx without an upstream answer produced no completion (#23766).
  return Number.isFinite(status) && status >= 500;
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
