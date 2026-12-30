import { isProviderSafetyStopsEnabled } from "./providerSafety.ts";

// Tencent / CodeBuddy wrap errors as {Response.Error}, {data.Response.Error},
// or {code, msg}. Detect and unwrap; other shapes pass through as empty fields.
// Callers must still route the message through sanitizeErrorMessage / buildErrorBody.

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function readNestedTencentError(record: Record<string, unknown> | null): {
  message: string | null;
  errorCode: unknown;
} {
  if (!record) return { message: null, errorCode: undefined };
  const response = asRecord(record.Response);
  if (!response) return { message: null, errorCode: undefined };
  const err = asRecord(response.Error);
  if (!err) return { message: null, errorCode: undefined };
  return {
    message: typeof err.Message === "string" ? err.Message : null,
    errorCode: err.Code,
  };
}

export interface TencentEnvelopeFields {
  message: string | null;
  errorCode: unknown;
}

/**
 * Unwrap a Tencent/CodeBuddy error envelope.
 *
 * Precedence matches parseUpstreamError's original fallback chain: top-level
 * `{code, msg}` wins over `{Response.Error}` and `{data.Response.Error}`.
 * Non-objects and OpenAI/Anthropic shapes return empty fields.
 */
export function unwrapTencentEnvelope(json: unknown): TencentEnvelopeFields {
  const record = asRecord(json);
  if (!record) return { message: null, errorCode: undefined };

  if (typeof record.msg === "string") {
    return { message: record.msg, errorCode: record.code };
  }

  const nested = readNestedTencentError(record);
  if (nested.message != null || nested.errorCode !== undefined) return nested;

  const fromData = readNestedTencentError(asRecord(record.data));
  if (fromData.message != null || fromData.errorCode !== undefined) return fromData;

  return { message: null, errorCode: undefined };
}

// FastAPI/Pydantic validation errors carry the reason in `detail` as an array:
// `detail: [{loc, msg, type}]`. A string-only `detail` read drops it, so the
// caller flattens the whole upstream 422 body to "Upstream error: 422".
// Bounded so a wide validation failure cannot balloon the client-facing message.
const DETAIL_ARRAY_MAX_ENTRIES = 5;

function formatDetailLocation(loc: unknown): string | null {
  if (!Array.isArray(loc)) return null;
  return loc
    .filter((part: unknown) => typeof part === "string" || typeof part === "number")
    .join(".");
}

function formatDetailEntry(entry: unknown): string | null {
  const record = asRecord(entry);
  if (!record) return null;
  const msg =
    typeof record.msg === "string"
      ? record.msg
      : typeof record.type === "string"
        ? record.type
        : null;
  if (!msg) return null;
  const loc = formatDetailLocation(record.loc);
  return loc ? `${msg} (${loc})` : msg;
}

function summarizeDetailArray(detail: unknown): string | null {
  if (!Array.isArray(detail)) return null;
  const parts: string[] = [];
  for (const entry of detail) {
    const part = formatDetailEntry(entry);
    if (part === null) continue;
    parts.push(part);
    if (parts.length === DETAIL_ARRAY_MAX_ENTRIES) break;
  }
  return parts.length > 0 ? parts.join("; ") : null;
}

function readDetailMessage(detail: unknown): string | null {
  return typeof detail === "string" ? detail : summarizeDetailArray(detail);
}

/**
 * JSON error-field reader for parseUpstreamError: OpenAI-shaped fields first,
 * then Tencent/CodeBuddy envelope fallbacks. Lives here so frozen error.ts
 * does not grow. `envelopeMessage` is the ClinePass unwrap, when present.
 */
export function extractJsonErrorFields(
  json: unknown,
  envelopeMessage?: string | null
): { message: unknown; errorCode: unknown; errorType: unknown } {
  const record = asRecord(json) ?? {};
  const tencent = unwrapTencentEnvelope(record);
  const rootError = asRecord(record.error);
  // PROVIDER_SAFETY_STOPS_TERMINAL (#17049): also read a Responses failure's response.error.
  const errorObj =
    (rootError && Object.keys(rootError).length > 0) || !isProviderSafetyStopsEnabled()
      ? rootError
      : asRecord(asRecord(record.response)?.error);
  return {
    message:
      envelopeMessage ||
      errorObj?.message ||
      record.message ||
      readDetailMessage(record.detail) ||
      tencent.message ||
      (typeof record.error === "string" ? record.error : null),
    errorCode:
      errorObj?.code || errorObj?.omlx_code || record.code || record.omlx_code || tencent.errorCode,
    errorType: errorObj?.type || record.type,
  };
}
