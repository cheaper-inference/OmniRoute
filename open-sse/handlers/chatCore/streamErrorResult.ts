/**
 * chatCore streaming error-result helpers (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501).
 *
 * Extracted from chatCore: identify semaphore capacity errors, build a sanitized error result for a
 * failure that happens before the first stream byte, and pull a string error code off an unknown
 * error. Nothing has been streamed yet, so the client gets what OpenAI and Anthropic send: the real
 * status and one JSON error body (same envelope as a non-stream error), plus `Retry-After` and
 * `retry-after-ms` only when a hint exists. Every public message/code/type crosses the canonical
 * sanitizer; raw internal fields stay outside this body.
 */

import { createErrorResult, sanitizeErrorMessage } from "../../utils/error.ts";

export interface SafeErrorMetadata {
  code?: string;
  errorCode?: string;
  message?: string;
  name?: string;
  status?: number;
}

function readErrorProperty(error: object, property: string): unknown {
  try {
    return Reflect.get(error, property);
  } catch {
    // Provider rejections may be hostile Proxies; public error handling fails closed per field.
    return undefined;
  }
}

export function getSafeErrorMetadata(error: unknown): SafeErrorMetadata {
  if (error === null || (typeof error !== "object" && typeof error !== "function")) {
    return {};
  }
  const code = readErrorProperty(error, "code");
  const errorCode = readErrorProperty(error, "errorCode");
  const message = readErrorProperty(error, "message");
  const name = readErrorProperty(error, "name");
  const status = readErrorProperty(error, "status");
  return {
    code: typeof code === "string" && code.length > 0 ? code : undefined,
    errorCode: typeof errorCode === "string" && errorCode.length > 0 ? errorCode : undefined,
    message: typeof message === "string" && message.length > 0 ? message : undefined,
    name: typeof name === "string" && name.length > 0 ? name : undefined,
    status: typeof status === "number" && Number.isFinite(status) ? status : undefined,
  };
}

export function createSafeAbortError(): Error {
  const error = new Error("Request aborted");
  error.name = "AbortError";
  return error;
}

export function formatStreamRecoveryRetryWarning(
  attempt: number,
  maxAttempts: number,
  error: unknown
): string {
  const safeName = sanitizeErrorMessage(getSafeErrorMetadata(error).name) || "truncation";
  return `transparent early-retry ${attempt}/${maxAttempts} after ${safeName}`;
}

export function isSemaphoreCapacityError(error: unknown): error is Error & { code: string } {
  const code = getSafeErrorMetadata(error).code;
  return code === "SEMAPHORE_TIMEOUT" || code === "SEMAPHORE_QUEUE_FULL";
}

/** A positive, finite `retryAfterMs` on an error, or undefined. Hostile getters fail closed. */
export function getRetryAfterMs(error: unknown): number | undefined {
  if (error === null || (typeof error !== "object" && typeof error !== "function"))
    return undefined;
  const value = readErrorProperty(error, "retryAfterMs");
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : undefined;
}

export function createStreamingErrorResult(
  statusCode: number,
  message: string,
  code?: string,
  type?: string,
  retryAfterMs?: number
) {
  const hint =
    typeof retryAfterMs === "number" && Number.isFinite(retryAfterMs) && retryAfterMs > 0
      ? retryAfterMs
      : null;
  const { response } = createErrorResult(statusCode, message, hint, code, type);
  if (hint !== null) response.headers.set("retry-after-ms", String(Math.ceil(hint)));
  // `error` keeps the unsanitized message: combo and fallback classification read it.
  return { success: false as const, status: statusCode, error: message, response };
}

export function getUpstreamErrorIdentifier(error: unknown): string | undefined {
  return getSafeErrorMetadata(error).code;
}
