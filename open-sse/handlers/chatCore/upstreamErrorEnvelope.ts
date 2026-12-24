/**
 * Detection and classification of structured upstream error envelopes returned
 * inside HTTP 200 non-streaming JSON or buffered SSE responses.
 *
 * Some OpenAI-compatible upstreams (e.g. oMLX prefill memory guard) return a
 * structured error JSON body (`{ error: { message, type, code, omlx_code, ... }, type: "error" }`)
 * with HTTP 200 instead of a 4xx/5xx status. Detecting these envelopes before
 * response translation and `detectMalformedNonStream` avoids misclassifying real
 * upstream errors as `502 malformed_translated_response:empty_choices` and preserves
 * the upstream status, error message, structured codes, and context-overflow failover.
 */

import { HTTP_STATUS } from "../../config/constants.ts";
import { isContextOverflowText } from "../../services/accountFallback.ts";
import { isContextOverflow } from "../../services/errorClassifier.ts";
import { parseAntigravityRetryTime, sanitizeErrorMessage } from "../../utils/error.ts";

export interface UpstreamErrorEnvelope {
  statusCode: number;
  message: string;
  errorType?: string;
  errorCode?: string;
  omlxCode?: string;
  retryAfterMs: number | null;
  isContextOverflow: boolean;
  failureUsageCode: string;
  rawEnvelope: Record<string, unknown>;
}

const GRPC_STATUS_MAP: Record<string, number> = {
  INVALID_ARGUMENT: HTTP_STATUS.BAD_REQUEST,
  FAILED_PRECONDITION: HTTP_STATUS.BAD_REQUEST,
  OUT_OF_RANGE: HTTP_STATUS.BAD_REQUEST,
  UNAUTHENTICATED: HTTP_STATUS.UNAUTHORIZED,
  PERMISSION_DENIED: HTTP_STATUS.FORBIDDEN,
  NOT_FOUND: HTTP_STATUS.NOT_FOUND,
  RESOURCE_EXHAUSTED: HTTP_STATUS.RATE_LIMITED,
  UNAVAILABLE: HTTP_STATUS.SERVICE_UNAVAILABLE,
  DEADLINE_EXCEEDED: HTTP_STATUS.GATEWAY_TIMEOUT,
  INTERNAL: HTTP_STATUS.SERVER_ERROR,
  DATA_LOSS: HTTP_STATUS.SERVER_ERROR,
};

const ERROR_TYPE_STATUS_MAP: Record<string, number> = {
  invalid_request_error: HTTP_STATUS.BAD_REQUEST,
  bad_request_error: HTTP_STATUS.BAD_REQUEST,
  validation_error: HTTP_STATUS.BAD_REQUEST,
  authentication_error: HTTP_STATUS.UNAUTHORIZED,
  auth_error: HTTP_STATUS.UNAUTHORIZED,
  billing_error: HTTP_STATUS.PAYMENT_REQUIRED,
  permission_error: HTTP_STATUS.FORBIDDEN,
  not_found_error: HTTP_STATUS.NOT_FOUND,
  rate_limit_error: HTTP_STATUS.RATE_LIMITED,
  api_error: HTTP_STATUS.SERVER_ERROR,
  server_error: HTTP_STATUS.SERVER_ERROR,
  internal_error: HTTP_STATUS.SERVER_ERROR,
  overloaded_error: HTTP_STATUS.SERVICE_UNAVAILABLE,
  service_unavailable_error: HTTP_STATUS.SERVICE_UNAVAILABLE,
  timeout_error: HTTP_STATUS.GATEWAY_TIMEOUT,
};

const ERROR_CODE_STATUS_MAP: Record<string, number> = {
  prefill_memory_exceeded: HTTP_STATUS.BAD_REQUEST,
  context_length_exceeded: HTTP_STATUS.BAD_REQUEST,
  string_above_max_length: HTTP_STATUS.BAD_REQUEST,
  bad_request: HTTP_STATUS.BAD_REQUEST,
  invalid_request: HTTP_STATUS.BAD_REQUEST,
  invalid_api_key: HTTP_STATUS.UNAUTHORIZED,
  unauthorized: HTTP_STATUS.UNAUTHORIZED,
  payment_required: HTTP_STATUS.PAYMENT_REQUIRED,
  insufficient_quota: HTTP_STATUS.PAYMENT_REQUIRED,
  forbidden: HTTP_STATUS.FORBIDDEN,
  model_not_found: HTTP_STATUS.NOT_FOUND,
  deployment_not_found: HTTP_STATUS.NOT_FOUND,
  rate_limit_exceeded: HTTP_STATUS.RATE_LIMITED,
  too_many_requests: HTTP_STATUS.RATE_LIMITED,
  internal_server_error: HTTP_STATUS.SERVER_ERROR,
  overloaded: HTTP_STATUS.SERVICE_UNAVAILABLE,
  service_unavailable: HTTP_STATUS.SERVICE_UNAVAILABLE,
  gateway_timeout: HTTP_STATUS.GATEWAY_TIMEOUT,
  timeout: HTTP_STATUS.GATEWAY_TIMEOUT,
};

const CONTEXT_OVERFLOW_CODES = new Set([
  "prefill_memory_exceeded",
  "context_length_exceeded",
  "string_above_max_length",
]);

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function normalizeNonEmptyString(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = sanitizeErrorMessage(value).trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function normalizeHttpErrorStatus(value: unknown): number | null {
  if (typeof value === "number" && Number.isInteger(value) && value >= 400 && value <= 599) {
    return value;
  }
  if (typeof value === "string" && /^\d{3}$/.test(value.trim())) {
    const parsed = Number.parseInt(value.trim(), 10);
    if (parsed >= 400 && parsed <= 599) return parsed;
  }
  return null;
}

function hasCompletionOutput(body: Record<string, unknown>): boolean {
  if (Array.isArray(body.choices) && body.choices.length > 0) return true;
  if (Array.isArray(body.candidates) && body.candidates.length > 0) return true;
  if (body.type === "message" && Array.isArray(body.content) && body.content.length > 0) {
    return true;
  }
  if (body.object === "response" && Array.isArray(body.output) && body.output.length > 0) {
    return true;
  }
  return false;
}

function parseRetryAfterFromMessage(statusCode: number, message: string): number | null {
  if (statusCode !== HTTP_STATUS.RATE_LIMITED) return null;
  let retryAfterMs = parseAntigravityRetryTime(message);
  if (!retryAfterMs) {
    const retryMatch = message.match(/retry\s+after\s+(\d+)\s*s/i);
    if (retryMatch) {
      retryAfterMs = Number.parseInt(retryMatch[1], 10) * 1000;
    }
  }
  const MAX_RETRY_MS = 24 * 60 * 60 * 1000;
  if (retryAfterMs && retryAfterMs > MAX_RETRY_MS) {
    retryAfterMs = MAX_RETRY_MS;
  }
  return retryAfterMs;
}

function inferUpstreamErrorStatus(params: {
  body: Record<string, unknown>;
  errObj?: Record<string, unknown>;
  errorType?: string;
  errorCode?: string;
  omlxCode?: string;
  grpcStatus?: string;
  isOverflow: boolean;
}): number {
  const { body, errObj, errorType, errorCode, omlxCode, grpcStatus, isOverflow } = params;

  const explicitCandidates = [
    errObj?.status_code,
    errObj?.statusCode,
    errObj?.http_status,
    errObj?.code,
    errObj?.status,
    body.status_code,
    body.statusCode,
    body.status,
  ];
  for (const candidate of explicitCandidates) {
    const httpStatus = normalizeHttpErrorStatus(candidate);
    if (httpStatus !== null) return httpStatus;
  }

  if (grpcStatus) {
    const mappedGrpc = GRPC_STATUS_MAP[grpcStatus.toUpperCase()];
    if (mappedGrpc) return mappedGrpc;
  }

  if (omlxCode) {
    const mappedOmlx = ERROR_CODE_STATUS_MAP[omlxCode.toLowerCase()];
    if (mappedOmlx) return mappedOmlx;
  }
  if (errorCode) {
    const mappedCode = ERROR_CODE_STATUS_MAP[errorCode.toLowerCase()];
    if (mappedCode) return mappedCode;
  }

  if (errorType) {
    const mappedType = ERROR_TYPE_STATUS_MAP[errorType.toLowerCase()];
    if (mappedType) return mappedType;
  }

  if (isOverflow) {
    return HTTP_STATUS.BAD_REQUEST;
  }

  return HTTP_STATUS.BAD_GATEWAY;
}

function isOverflowEnvelope(
  message: string,
  errorCode: string | undefined,
  omlxCode: string | undefined
): boolean {
  return (
    (omlxCode !== undefined && CONTEXT_OVERFLOW_CODES.has(omlxCode.toLowerCase())) ||
    (errorCode !== undefined && CONTEXT_OVERFLOW_CODES.has(errorCode.toLowerCase())) ||
    isContextOverflow(message) ||
    isContextOverflowText(message)
  );
}

/**
 * Detect whether a parsed HTTP-200 upstream non-streaming body is actually a
 * structured error envelope rather than a completion response.
 *
 * Returns `null` for valid completions, empty objects, and `error: null` shapes
 * so genuinely malformed/empty responses continue to flow to `detectMalformedNonStream`.
 */
export function extractUpstreamErrorEnvelope(responseBody: unknown): UpstreamErrorEnvelope | null {
  if (!isPlainRecord(responseBody)) return null;
  if (hasCompletionOutput(responseBody)) return null;

  let envelope: Record<string, unknown> = responseBody;
  if (
    (envelope.error === null || envelope.error === undefined) &&
    isPlainRecord(envelope.response) &&
    !hasCompletionOutput(envelope.response) &&
    envelope.response.error !== null &&
    envelope.response.error !== undefined
  ) {
    envelope = envelope.response;
  }

  const rawError = envelope.error;
  if (rawError === null || rawError === undefined || rawError === false) {
    return null;
  }

  if (typeof rawError === "string") {
    const message = normalizeNonEmptyString(rawError);
    if (!message) return null;

    const omlxCode = normalizeNonEmptyString(envelope.omlx_code);
    const rawCode =
      normalizeNonEmptyString(envelope.code) ??
      (typeof envelope.code === "number" && Number.isFinite(envelope.code)
        ? String(envelope.code)
        : undefined);
    const errorCode = rawCode || omlxCode;
    const outerType = normalizeNonEmptyString(envelope.type);
    const errorType = outerType && outerType.toLowerCase() !== "error" ? outerType : undefined;
    const isOverflow = isOverflowEnvelope(message, errorCode, omlxCode);
    const statusCode = inferUpstreamErrorStatus({
      body: envelope,
      errorType,
      errorCode,
      omlxCode,
      isOverflow,
    });

    return {
      statusCode,
      message,
      ...(errorType ? { errorType } : {}),
      ...(errorCode ? { errorCode } : {}),
      ...(omlxCode ? { omlxCode } : {}),
      retryAfterMs: parseRetryAfterFromMessage(statusCode, message),
      isContextOverflow: isOverflow,
      failureUsageCode: isOverflow ? "context_overflow" : errorCode || `upstream_${statusCode}`,
      rawEnvelope: responseBody,
    };
  }

  if (!isPlainRecord(rawError)) return null;

  const omlxCode =
    normalizeNonEmptyString(rawError.omlx_code) ?? normalizeNonEmptyString(envelope.omlx_code);
  const grpcStatus = normalizeNonEmptyString(rawError.status);
  const rawStringCode =
    normalizeNonEmptyString(rawError.code) ?? normalizeNonEmptyString(envelope.code);
  const rawNumericCode =
    typeof rawError.code === "number" && Number.isFinite(rawError.code)
      ? String(rawError.code)
      : typeof envelope.code === "number" && Number.isFinite(envelope.code)
        ? String(envelope.code)
        : undefined;

  const errorCode = rawStringCode || omlxCode || grpcStatus || rawNumericCode;
  const innerType = normalizeNonEmptyString(rawError.type);
  const outerType = normalizeNonEmptyString(envelope.type);
  const errorType =
    innerType || (outerType && outerType.toLowerCase() !== "error" ? outerType : undefined);

  const explicitMessage =
    normalizeNonEmptyString(rawError.message) ??
    normalizeNonEmptyString(rawError.detail) ??
    normalizeNonEmptyString(rawError.error_description) ??
    normalizeNonEmptyString(envelope.message);

  if (!explicitMessage && !errorCode && !errorType && !omlxCode && !grpcStatus) {
    return null;
  }

  const message =
    explicitMessage ||
    omlxCode ||
    errorCode ||
    errorType ||
    grpcStatus ||
    "Upstream returned an error";
  const isOverflow = isOverflowEnvelope(message, errorCode, omlxCode);
  const statusCode = inferUpstreamErrorStatus({
    body: envelope,
    errObj: rawError,
    errorType,
    errorCode,
    omlxCode,
    grpcStatus,
    isOverflow,
  });

  return {
    statusCode,
    message,
    ...(errorType ? { errorType } : {}),
    ...(errorCode ? { errorCode } : {}),
    ...(omlxCode ? { omlxCode } : {}),
    retryAfterMs: parseRetryAfterFromMessage(statusCode, message),
    isContextOverflow: isOverflow,
    failureUsageCode: isOverflow ? "context_overflow" : errorCode || `upstream_${statusCode}`,
    rawEnvelope: responseBody,
  };
}
