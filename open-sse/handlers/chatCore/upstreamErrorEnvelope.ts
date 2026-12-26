/**
 * Detection and classification of structured upstream error envelopes returned
 * inside HTTP 200 non-streaming JSON or buffered Responses failure bodies.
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
import { parseProseRetryDelayMs, sanitizeErrorMessage } from "../../utils/error.ts";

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

function normalizeNumericCode(value: unknown): string | undefined {
  return typeof value === "number" && Number.isFinite(value) ? String(value) : undefined;
}

function normalizeHttpErrorStatus(value: unknown): number | null {
  if (typeof value === "number" && Number.isInteger(value) && value >= 400 && value <= 599) {
    return value;
  }
  if (typeof value === "string" && /^\d{3}$/.test(value.trim())) {
    const parsed = Number.parseInt(value.trim(), 10);
    return parsed >= 400 && parsed <= 599 ? parsed : null;
  }
  return null;
}

function hasCompletionOutput(body: Record<string, unknown>): boolean {
  const hasChoices = Array.isArray(body.choices) && body.choices.length > 0;
  const hasCandidates = Array.isArray(body.candidates) && body.candidates.length > 0;
  const hasClaudeContent =
    body.type === "message" && Array.isArray(body.content) && body.content.length > 0;
  const hasResponsesOutput =
    body.object === "response" && Array.isArray(body.output) && body.output.length > 0;
  return hasChoices || hasCandidates || hasClaudeContent || hasResponsesOutput;
}

function unwrapNestedResponseEnvelope(body: Record<string, unknown>): Record<string, unknown> {
  if (body.error != null || !isPlainRecord(body.response)) return body;
  if (hasCompletionOutput(body.response) || body.response.error == null) return body;
  return body.response;
}

function resolveOuterErrorType(value: unknown): string | undefined {
  const normalized = normalizeNonEmptyString(value);
  return normalized && normalized.toLowerCase() !== "error" ? normalized : undefined;
}

function resolveExplicitStatus(
  body: Record<string, unknown>,
  errObj?: Record<string, unknown>
): number | null {
  const candidates = [
    errObj?.status_code,
    errObj?.statusCode,
    errObj?.http_status,
    errObj?.code,
    errObj?.status,
    body.status_code,
    body.statusCode,
    body.status,
  ];
  for (const candidate of candidates) {
    const status = normalizeHttpErrorStatus(candidate);
    if (status !== null) return status;
  }
  return null;
}

function resolveMappedStatus(params: {
  errorType?: string;
  errorCode?: string;
  omlxCode?: string;
  grpcStatus?: string;
  isOverflow: boolean;
}): number {
  const { errorType, errorCode, omlxCode, grpcStatus, isOverflow } = params;
  const grpcMapped = grpcStatus ? GRPC_STATUS_MAP[grpcStatus.toUpperCase()] : undefined;
  const omlxMapped = omlxCode ? ERROR_CODE_STATUS_MAP[omlxCode.toLowerCase()] : undefined;
  const codeMapped = errorCode ? ERROR_CODE_STATUS_MAP[errorCode.toLowerCase()] : undefined;
  const typeMapped = errorType ? ERROR_TYPE_STATUS_MAP[errorType.toLowerCase()] : undefined;
  return (
    grpcMapped ??
    omlxMapped ??
    codeMapped ??
    typeMapped ??
    (isOverflow ? HTTP_STATUS.BAD_REQUEST : HTTP_STATUS.BAD_GATEWAY)
  );
}

function isOverflowEnvelope(
  message: string,
  errorCode: string | undefined,
  omlxCode: string | undefined
): boolean {
  const hasOmlxOverflow =
    omlxCode !== undefined && CONTEXT_OVERFLOW_CODES.has(omlxCode.toLowerCase());
  const hasCodeOverflow =
    errorCode !== undefined && CONTEXT_OVERFLOW_CODES.has(errorCode.toLowerCase());
  return (
    hasOmlxOverflow ||
    hasCodeOverflow ||
    isContextOverflow(message) ||
    isContextOverflowText(message)
  );
}

function buildEnvelopeResult(params: {
  envelope: Record<string, unknown>;
  rawEnvelope: Record<string, unknown>;
  errObj?: Record<string, unknown>;
  message: string;
  errorType?: string;
  errorCode?: string;
  omlxCode?: string;
  grpcStatus?: string;
}): UpstreamErrorEnvelope {
  const { envelope, rawEnvelope, errObj, message, errorType, errorCode, omlxCode, grpcStatus } =
    params;
  const isOverflow = isOverflowEnvelope(message, errorCode, omlxCode);
  const statusCode =
    resolveExplicitStatus(envelope, errObj) ??
    resolveMappedStatus({ errorType, errorCode, omlxCode, grpcStatus, isOverflow });
  const retryAfterMs =
    statusCode === HTTP_STATUS.RATE_LIMITED ? parseProseRetryDelayMs(message) : null;

  return {
    statusCode,
    message,
    ...(errorType ? { errorType } : {}),
    ...(errorCode ? { errorCode } : {}),
    ...(omlxCode ? { omlxCode } : {}),
    retryAfterMs,
    isContextOverflow: isOverflow,
    failureUsageCode: isOverflow ? "context_overflow" : errorCode || `upstream_${statusCode}`,
    rawEnvelope,
  };
}

function extractStringErrorEnvelope(
  rawError: string,
  envelope: Record<string, unknown>,
  rawEnvelope: Record<string, unknown>
): UpstreamErrorEnvelope | null {
  const message = normalizeNonEmptyString(rawError);
  if (!message) return null;

  const omlxCode = normalizeNonEmptyString(envelope.omlx_code);
  const rawCode = normalizeNonEmptyString(envelope.code) ?? normalizeNumericCode(envelope.code);
  return buildEnvelopeResult({
    envelope,
    rawEnvelope,
    message,
    errorType: resolveOuterErrorType(envelope.type),
    errorCode: rawCode || omlxCode,
    omlxCode,
  });
}

function readObjectErrorMessage(
  errObj: Record<string, unknown>,
  envelope: Record<string, unknown>
): string | undefined {
  return (
    normalizeNonEmptyString(errObj.message) ??
    normalizeNonEmptyString(errObj.detail) ??
    normalizeNonEmptyString(errObj.error_description) ??
    normalizeNonEmptyString(envelope.message)
  );
}

function extractObjectErrorEnvelope(
  errObj: Record<string, unknown>,
  envelope: Record<string, unknown>,
  rawEnvelope: Record<string, unknown>
): UpstreamErrorEnvelope | null {
  const omlxCode =
    normalizeNonEmptyString(errObj.omlx_code) ?? normalizeNonEmptyString(envelope.omlx_code);
  const grpcStatus = normalizeNonEmptyString(errObj.status);
  const rawStringCode =
    normalizeNonEmptyString(errObj.code) ?? normalizeNonEmptyString(envelope.code);
  const rawNumericCode = normalizeNumericCode(errObj.code) ?? normalizeNumericCode(envelope.code);
  const errorCode = rawStringCode || omlxCode || grpcStatus || rawNumericCode;
  const errorType = normalizeNonEmptyString(errObj.type) ?? resolveOuterErrorType(envelope.type);
  const explicitMessage = readObjectErrorMessage(errObj, envelope);

  const fallbackMessage = explicitMessage || omlxCode || errorCode || errorType || grpcStatus;
  if (!fallbackMessage) return null;

  return buildEnvelopeResult({
    envelope,
    rawEnvelope,
    errObj,
    message: fallbackMessage,
    errorType,
    errorCode,
    omlxCode,
    grpcStatus,
  });
}

/**
 * Detect whether a parsed HTTP-200 upstream non-streaming body is actually a
 * structured error envelope rather than a completion response.
 *
 * Returns `null` for valid completions, empty objects, and `error: null` shapes
 * so genuinely malformed/empty responses continue to flow to `detectMalformedNonStream`.
 */
export function extractUpstreamErrorEnvelope(responseBody: unknown): UpstreamErrorEnvelope | null {
  if (!isPlainRecord(responseBody) || hasCompletionOutput(responseBody)) return null;

  const envelope = unwrapNestedResponseEnvelope(responseBody);
  const rawError = envelope.error;
  if (rawError == null || rawError === false) return null;
  if (typeof rawError === "string") {
    return extractStringErrorEnvelope(rawError, envelope, responseBody);
  }
  if (!isPlainRecord(rawError)) return null;
  return extractObjectErrorEnvelope(rawError, envelope, responseBody);
}
