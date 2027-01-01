import { CONTEXT_LENGTH_EXCEEDED_CODE, ERROR_TYPES } from "../config/errorConfig.ts";
import { FORMATS } from "../translator/formats.ts";
import { antigravityStreamError } from "./antigravityStreamError.ts";
import { isContentPolicyRefusal } from "./contentPolicyError.ts";
import {
  buildErrorBody,
  readErrorBodyText,
  resolveRetryAfterInstant,
  sanitizeErrorMessage,
} from "./error.ts";
import { classifyProviderSafetyError, isProviderSafetyStopsEnabled } from "./providerSafety.ts";
import { projectResponsesFailureOutput } from "./responsesFailureOutput.ts";
import {
  MAX_SHORT_RETRY_HINT_MS,
  parseDetailedRetryHintFromJsonBody,
} from "../services/retryAfterJson.ts";
import {
  SYNTHETIC_RESPONSES_SEQUENCE_NUMBER,
  withResponsesFailureContext,
  type ResponsesStreamContext,
} from "./responsesSequence.ts";
import {
  CHATGPT_SUBSCRIPTION_SHARING_USAGE_LIMIT_CODE,
  isChatGPTSubscriptionSharingQuotaCode,
  isChatGPTSubscriptionSharingQuotaText,
} from "../services/accountFallback/chatgptSubscriptionQuota.ts";

/**
 * Upstream stream-failure normalization + client-format error framing.
 *
 * Extracted from stream.ts (file-size gate, #9314) — pure functions operating only
 * on plain payload objects, no dependency on the SSE stream/controller state.
 */

type JsonRecord = Record<string, unknown>;

export type StreamFailureSnapshot = {
  providerEventCount: number;
  providerSummary?: unknown;
};

export type StreamFailurePayload = {
  status: number;
  message: string;
  code?: string;
  type?: string;
  /** The stream had already forwarded text/reasoning/tool output to the client. */
  outputEmitted?: boolean;
  /** Detected only after the stream had already been recorded as completed (#22014). */
  afterCompletion?: boolean;
  streamSnapshot?: StreamFailureSnapshot;
  /** Added to the call-log body next to the error (streamPartialReply.ts). */
  partialReply?: object;
};

export type ProjectedStreamFailureEvent = {
  internalFailure: StreamFailurePayload;
  publicMessage: string;
  publicPayload: JsonRecord;
};

export type PreparedTranslatedStreamFailure = {
  record: JsonRecord;
  providerPayload: JsonRecord;
  internalFailure: StreamFailurePayload;
  publicMessage: string;
};

export function projectCompletedStreamError(
  failure: StreamFailurePayload | null | undefined
): JsonRecord | null {
  if (!failure) return null;
  const status = Number.isInteger(failure.status) ? failure.status : 502;
  return buildErrorBody(status, failure.message, undefined, {
    type: failure.type ?? "server_error",
    // PROVIDER_SAFETY_STOPS_TERMINAL (#17049) keeps the upstream code; off, the status is the code.
    code:
      (isProviderSafetyStopsEnabled() ? failure.code : undefined) ?? String(failure.status ?? 502),
  }).error;
}

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

function copyFailureSnapshot(record: JsonRecord): Pick<StreamFailurePayload, "streamSnapshot"> {
  const snapshot = record.streamSnapshot;
  if (snapshot === undefined) return {};
  return { streamSnapshot: snapshot as StreamFailureSnapshot };
}

const RESPONSES_FAILURE_SCALAR_FIELDS = [
  "id",
  "object",
  "created_at",
  "completed_at",
  "background",
  "model",
  "max_output_tokens",
  "max_tool_calls",
  "parallel_tool_calls",
  "previous_response_id",
  "service_tier",
  "store",
  "temperature",
  "top_p",
  "truncation",
] as const;

const ABSOLUTE_PATH_SEGMENT =
  /(?:^|[\\/])(?:Users|app|etc|home|opt|private|root|srv|tmp|usr|var|workspace)[\\/]/i;

function projectResponsesFailureString(key: string, value: string): string {
  const sanitized = sanitizeErrorMessage(value);
  if (sanitized !== value || ABSOLUTE_PATH_SEGMENT.test(value)) return "[REDACTED]";
  if (
    (key === "id" || key === "previous_response_id") &&
    !/^[A-Za-z0-9][\w.:-]{0,511}$/.test(value)
  ) {
    return "[REDACTED]";
  }
  if (key === "model" && !/^[A-Za-z0-9][A-Za-z0-9._:/-]{0,255}$/.test(value)) {
    return "[REDACTED]";
  }
  return sanitized;
}

function projectResponsesFailureUsage(value: unknown): JsonRecord | null {
  const usage = asRecord(value);
  const projected: JsonRecord = {};
  for (const key of ["input_tokens", "output_tokens", "total_tokens"] as const) {
    if (typeof usage[key] === "number" && Number.isFinite(usage[key])) {
      projected[key] = usage[key];
    }
  }
  const allowedDetailFields = {
    input_tokens_details: new Set(["cached_tokens"]),
    output_tokens_details: new Set([
      "reasoning_tokens",
      "accepted_prediction_tokens",
      "rejected_prediction_tokens",
    ]),
  } as const;
  for (const key of ["input_tokens_details", "output_tokens_details"] as const) {
    const details = asRecord(usage[key]);
    const projectedDetails = Object.fromEntries(
      Object.entries(details).filter(
        ([detailKey, detail]) =>
          allowedDetailFields[key].has(detailKey) &&
          typeof detail === "number" &&
          Number.isFinite(detail)
      )
    );
    if (Object.keys(projectedDetails).length > 0) projected[key] = projectedDetails;
  }
  return Object.keys(projected).length > 0 ? projected : null;
}

function observedCharge(input: unknown) {
  const cost = asRecord(input).cost_usd;
  return typeof cost === "number" && Number.isFinite(cost) && cost >= 0 ? cost : undefined;
}

function projectResponsesFailureObject(
  response: JsonRecord,
  publicError: JsonRecord,
  codexUsage = false
): JsonRecord {
  const projected: JsonRecord = { status: "failed", error: publicError };

  // A failed Responses event is an error boundary, so copy only documented protocol
  // fields with their scalar shapes. Spreading the upstream object would also publish
  // provider-only siblings such as diagnostics, settings, raw messages, or stack traces.
  for (const key of RESPONSES_FAILURE_SCALAR_FIELDS) {
    const value = response[key];
    if (typeof value === "string") projected[key] = projectResponsesFailureString(key, value);
    else if (value === null || typeof value === "number" || typeof value === "boolean")
      projected[key] = value;
  }
  if (Array.isArray(response.output)) {
    projected.output = projectResponsesFailureOutput(
      response.output,
      projectResponsesFailureString
    );
  }
  const usage = projectResponsesFailureUsage(response.usage);
  const charge = codexUsage ? observedCharge(response.usage) : undefined;
  if (usage || charge !== undefined)
    projected.usage = charge === undefined ? usage : { ...usage, cost_usd: charge };
  if ("last_error" in response) projected.last_error = publicError;
  return projected;
}

function toStreamFailureStatus(value: unknown): number | null {
  if (typeof value === "number" && Number.isInteger(value) && value >= 400 && value <= 599) {
    return value;
  }
  if (typeof value === "string" && /^\d{3}$/.test(value.trim())) {
    const parsed = Number(value.trim());
    return parsed >= 400 && parsed <= 599 ? parsed : null;
  }
  return null;
}

function looksLikeStreamRateLimit(code: string, type: string, message: string): boolean {
  const haystack = `${code} ${type} ${message}`.toLowerCase();
  return (
    haystack.includes("usage_limit_reached") ||
    haystack.includes("rate_limit") ||
    haystack.includes("rate limit") ||
    haystack.includes("quota") ||
    haystack.includes("too many requests") ||
    haystack.includes("limit reached") ||
    haystack.includes("limit has been reached")
  );
}

function isSubscriptionSharingStreamQuota(
  type: string | undefined,
  code: string,
  message: string,
  explicitStatus: number | null
): boolean {
  if (isChatGPTSubscriptionSharingQuotaCode(code) || isChatGPTSubscriptionSharingQuotaCode(type)) {
    return true;
  }
  if (!isChatGPTSubscriptionSharingQuotaText(message)) return false;
  // Prose only identifies the quota on a stream failure (no explicit status) or
  // 200/429; an explicit 400 repeating caller text must stay request-scoped.
  return explicitStatus == null || explicitStatus === 200 || explicitStatus === 429;
}

function resolveSubscriptionSharingStreamCode(code: string, type: string | undefined): string {
  if (isChatGPTSubscriptionSharingQuotaCode(code)) return code;
  return isChatGPTSubscriptionSharingQuotaCode(type)
    ? CHATGPT_SUBSCRIPTION_SHARING_USAGE_LIMIT_CODE
    : code;
}

function isRequestScopedStreamInputFailure(
  error: JsonRecord,
  type: string | undefined,
  code: string
): boolean {
  return (
    isContentPolicyRefusal(error) ||
    type === "invalid_request" ||
    code === "invalid_request" ||
    type === "invalid_request_error" ||
    code === "invalid_request_error" ||
    type === "context_length_exceeded" ||
    code === "context_length_exceeded" ||
    type === "context_window_exceeded" ||
    code === "context_window_exceeded"
  );
}

export function normalizeStreamFailurePayload(payload: unknown): StreamFailurePayload | null {
  const record = payload && typeof payload === "object" ? (payload as JsonRecord) : {};
  const response = asRecord(record.response);
  const responseError = response.error;
  const responseLastError = response.last_error;
  const rootError = record.error;
  const error = Object.keys(asRecord(responseError)).length
    ? asRecord(responseError)
    : Object.keys(asRecord(responseLastError)).length
      ? asRecord(responseLastError)
      : Object.keys(asRecord(rootError)).length
        ? asRecord(rootError)
        : record;
  const code = typeof error.code === "string" ? error.code : "upstream_error";
  const type = typeof error.type === "string" ? error.type : undefined;
  const message =
    typeof error.message === "string" && error.message.trim()
      ? error.message
      : typeof responseError === "string" && responseError.trim()
        ? responseError
        : typeof responseLastError === "string" && responseLastError.trim()
          ? responseLastError
          : typeof rootError === "string" && rootError.trim()
            ? rootError
            : typeof record.message === "string" && record.message.trim()
              ? record.message
              : "Upstream failure";
  const explicitStatus =
    toStreamFailureStatus(error.status_code) ??
    toStreamFailureStatus(error.status) ??
    toStreamFailureStatus(response.status_code) ??
    toStreamFailureStatus(response.status) ??
    toStreamFailureStatus(record.status_code) ??
    toStreamFailureStatus(record.status);
  const subscriptionSharingQuota = isSubscriptionSharingStreamQuota(
    type,
    code,
    message,
    explicitStatus
  );
  const subscriptionSharingCode = resolveSubscriptionSharingStreamCode(code, type);
  const requestScopedInputFailure =
    !subscriptionSharingQuota && isRequestScopedStreamInputFailure(error, type, code);
  const safety = classifyProviderSafetyError({
    status: explicitStatus,
    code: error.code,
    type,
    message,
  });
  const status = subscriptionSharingQuota
    ? 429
    : (explicitStatus ??
      safety?.status ??
      (requestScopedInputFailure
        ? 400
        : type === "authentication_error" || code === "invalid_api_key"
          ? 401
          : type === "permission_error" || code === "permission_denied"
            ? 403
            : looksLikeStreamRateLimit(code, type || "", message)
              ? 429
              : 502));

  return {
    status,
    message,
    code: safety?.code ?? subscriptionSharingCode,
    ...(safety
      ? { type: "invalid_request_error" }
      : subscriptionSharingQuota
        ? { type: "rate_limit_error" }
        : type
          ? { type }
          : {}),
    ...copyFailureSnapshot(record),
  };
}

// The public codes the stream pipeline writes into an in-band error frame (buildErrorBody's
// ERROR_TYPES, plus streamHandler's "invalid_authentication"), mapped back to their status.
const STREAM_ERROR_STATUS_BY_CODE: ReadonlyMap<string, number> = new Map([
  ...Object.entries(ERROR_TYPES).map(([status, info]) => [info.code, Number(status)] as const),
  ["invalid_authentication", 401],
]);

/**
 * HTTP status of an in-band error frame the stream pipeline already wrote for an
 * OpenAI-format client. Its `code` is usually textual ("rate_limit_exceeded"), so a
 * reader that only accepts a numeric code turns a real 429 into a 502.
 */
export function resolveStreamErrorFrameStatus(error: unknown): number {
  const record = asRecord(error);
  const explicit = toStreamFailureStatus(record.code) ?? toStreamFailureStatus(record.status);
  if (explicit !== null) return explicit;
  const byCode =
    typeof record.code === "string" ? STREAM_ERROR_STATUS_BY_CODE.get(record.code) : undefined;
  return byCode ?? normalizeStreamFailurePayload({ error: record })?.status ?? 502;
}

// A gateway controls the frame: the walk over `detail` is bounded in depth, in entries and in length.
const CHOICELESS_TEXT_MAX_DEPTH = 4;
const CHOICELESS_TEXT_MAX_ITEMS = 20;
const CHOICELESS_TEXT_MAX_CHARS = 1000;

/** Readable text of an error field that may be a string, a list (FastAPI `detail`) or an object. */
function choicelessErrorText(value: unknown, depth = 0): string | undefined {
  if (value == null || depth > CHOICELESS_TEXT_MAX_DEPTH) return undefined;
  if (Array.isArray(value)) {
    const parts = value
      .slice(0, CHOICELESS_TEXT_MAX_ITEMS)
      .map((item) => choicelessErrorText(item, depth + 1))
      .filter((part): part is string => Boolean(part));
    return parts.length > 0 ? parts.join("; ").slice(0, CHOICELESS_TEXT_MAX_CHARS) : undefined;
  }
  if (typeof value === "object") {
    const { msg, message } = value as JsonRecord;
    const named = choicelessErrorText(msg ?? message, depth + 1);
    if (named) return named;
    try {
      return JSON.stringify(value).slice(0, CHOICELESS_TEXT_MAX_CHARS);
    } catch {
      return undefined;
    }
  }
  return String(value).trim().slice(0, CHOICELESS_TEXT_MAX_CHARS) || undefined;
}

/**
 * Error signal of a choice-less SSE frame: a status of 400-599 in `status`, `statusCode` or `code`
 * (Azure APIM answers a rate limit with `{"statusCode":429,"message":...}` on HTTP 200), an
 * `object` or `type` of "error", or a FastAPI `detail`. Prose alone is not a signal: gateways also
 * send informational frames such as `{"message":"processing"}`. Frames with a `choices` key (even an
 * empty one) or an `error` key are not classified here.
 */
type ChoicelessFrame = { message: string; status?: number; code?: string; type?: string };

const nonEmptyString = (value: unknown): string | undefined =>
  typeof value === "string" && value.trim() ? value : undefined;

export function classifyChoicelessErrorFrame(frame: unknown): ChoicelessFrame | null {
  const record = asRecord(frame);
  if ("choices" in record || record.error != null) return null;
  const status = [record.status, record.statusCode, record.code]
    .map(toStreamFailureStatus)
    .find((value) => value !== null);
  const typed = record.object === "error" || record.type === "error";
  if (status == null && record.detail == null && !typed) return null;
  const message =
    choicelessErrorText(record.message) ??
    choicelessErrorText(record.detail) ??
    (status ? `Gateway returned status ${status} mid-stream` : "Unknown server error");
  // The provider's own textual code and type: they pick the error class when no status is given.
  const code = nonEmptyString(record.code);
  const type = record.type === "error" ? undefined : nonEmptyString(record.type);
  return {
    message,
    ...(status ? { status } : {}),
    ...(code ? { code } : {}),
    ...(type ? { type } : {}),
  };
}

/** The `{ error }` record a classified choice-less frame is rebuilt as. */
function choicelessFrameRecord(frame: ChoicelessFrame): JsonRecord {
  return {
    error: {
      message: frame.message,
      ...(frame.status ? { status_code: frame.status } : {}),
      ...(frame.code ? { code: frame.code } : {}),
      ...(frame.type ? { type: frame.type } : {}),
    },
  };
}

export function prepareTranslatedStreamFailure(
  payload: unknown,
  choicelessErrors = false
): PreparedTranslatedStreamFailure | null {
  let record = asRecord(payload);
  let projected = projectStreamFailureEvent(record);
  // OpenAI-format gateways report in-stream failures without a `choices` array. A bare
  // `{ type: "error" }` frame is read as a Claude failure above, which ignores `statusCode` and a
  // numeric `code`, so it takes this path too.
  const classify = choicelessErrors && (!projected || record.type === "error");
  const choiceless = classify ? classifyChoicelessErrorFrame(record) : null;
  if (choiceless) {
    record = choicelessFrameRecord(choiceless);
    projected = projectStreamFailureEvent(record);
  }
  if (!projected && !record.error) return null;
  return {
    record,
    providerPayload: projected?.publicPayload ?? record,
    internalFailure: projected?.internalFailure ??
      normalizeStreamFailurePayload(record) ?? {
        status: 502,
        message: "Upstream failure",
        code: "stream_error",
        type: "server_error",
      },
    publicMessage: projected?.publicMessage || "Upstream failure",
  };
}

/** The error an Antigravity client gets. Google sends the HTTP status as a numeric `code`. */
function antigravityFailure(payload: unknown, status: number, publicMessage: string) {
  const record = asRecord(payload);
  const error = asRecord(asRecord(record.response).error ?? record.error);
  return antigravityStreamError(toStreamFailureStatus(error.code) ?? status, publicMessage);
}

/**
 * Project same-format upstream failure events before they cross the client/log boundary.
 *
 * `internalFailure` intentionally retains the raw provider wording: account fallback uses it
 * to classify quota/reset hints before the persistence seam sanitizes the stored message.
 * `publicPayload` is a separate protocol-preserving object whose failure subtrees are rebuilt by
 * the canonical public boundary. Callers must never forward the raw payload for these events.
 * `clientFormat` matters only when the payload goes to the client: it picks the error envelope.
 */
export function projectStreamFailureEvent(
  payload: unknown,
  clientFormat?: string | null,
  codexUsage = false
): ProjectedStreamFailureEvent | null {
  const record = asRecord(payload);
  const response = asRecord(record.response);
  const hasRootError =
    Object.keys(asRecord(record.error)).length > 0 ||
    (typeof record.error === "string" && record.error.trim().length > 0);
  const isResponsesFailure =
    record.type === "response.failed" ||
    (record.type === "response.completed" && response.status === "failed");
  const isClaudeFailure = record.type === "error";
  if (!isResponsesFailure && !isClaudeFailure && !hasRootError) return null;

  const internalFailure = normalizeStreamFailurePayload(record);
  if (!internalFailure) return null;

  const publicError = buildErrorBody(internalFailure.status, internalFailure.message, undefined, {
    type: internalFailure.type ?? "server_error",
    code: internalFailure.code ?? "stream_error",
  }).error;
  let publicPayload: JsonRecord;
  if (isResponsesFailure) {
    // Preserve protocol metadata and partial `output[].content[]` without passing output
    // through a bounded-depth details sanitizer, while excluding arbitrary diagnostic siblings.
    const publicResponse = projectResponsesFailureObject(response, publicError, codexUsage);
    publicPayload = {
      type: record.type,
      response: publicResponse,
      ...(typeof record.sequence_number === "number"
        ? { sequence_number: record.sequence_number }
        : {}),
    };
  } else if (isClaudeFailure) {
    publicPayload = { type: "error", error: publicError };
  } else if (clientFormat === FORMATS.ANTIGRAVITY) {
    publicPayload = antigravityFailure(record, internalFailure.status, publicError.message);
  } else {
    // OpenAI-compatible HTTP-200 streams commonly emit a bare `{ error: ... }` frame.
    // Rebuild the complete public envelope so provider-only fields cannot cross the wire.
    publicPayload = { error: publicError };
  }

  return {
    internalFailure,
    publicMessage: publicError.message,
    publicPayload,
  };
}

// Anthropic's documented error types. Claude clients treat an unknown type (for example the
// OpenAI-only `server_error`) like a bad request and fail the turn instead of retrying (9router #5185).
const ANTHROPIC_ERROR_TYPES = new Set([
  "invalid_request_error",
  "authentication_error",
  "billing_error",
  "permission_error",
  "not_found_error",
  "request_too_large",
  "rate_limit_error",
  "api_error",
  "overloaded_error",
]);

/** Map a stream failure onto Anthropic's error-type vocabulary (status table per the API docs). */
export function toAnthropicErrorType(type: unknown, status: number): string {
  if (typeof type === "string" && ANTHROPIC_ERROR_TYPES.has(type)) return type;
  if (status === 400) return "invalid_request_error";
  if (status === 401) return "authentication_error";
  if (status === 402) return "billing_error";
  if (status === 403) return "permission_error";
  if (status === 404) return "not_found_error";
  if (status === 413) return "request_too_large";
  if (status === 429) return "rate_limit_error";
  if (status === 529) return "overloaded_error";
  if (status >= 400 && status < 500) return "invalid_request_error";
  return "api_error";
}

// Translate only the public accounting fields. The upstream error and
// arbitrary usage metadata are never forwarded to the Chat client.
function codexFailureReceipt(payload: unknown) {
  const event = projectStreamFailureEvent(payload, undefined, true);
  const response = asRecord(event?.publicPayload.response);
  const usage = asRecord(response.usage);
  if (!Object.keys(usage).length) return {};
  return {
    provider_model:
      typeof response.model === "string" && response.model !== "[REDACTED]" ? response.model : null,
    service_tier: typeof response.service_tier === "string" ? response.service_tier : undefined,
    usage: {
      prompt_tokens: usage.input_tokens,
      completion_tokens: usage.output_tokens,
      total_tokens: usage.total_tokens,
      prompt_tokens_details: usage.input_tokens_details,
      completion_tokens_details: usage.output_tokens_details,
      cost_usd: usage.cost_usd,
    },
  };
}
export function formatTranslatedStreamError(
  payload: unknown,
  sourceFormat?: string,
  responsesContext?: ResponsesStreamContext,
  codexUsage = false
): string {
  const failure = normalizeStreamFailurePayload(payload) ?? {
    status: 502,
    message: "Upstream stream error",
    code: "stream_error",
    type: "server_error",
  };
  const errorBody = buildErrorBody(failure.status, failure.message, undefined, {
    type: failure.type ?? "server_error",
    code: failure.code ?? "stream_error",
  });

  if (sourceFormat === FORMATS.OPENAI_RESPONSES) {
    const failed = {
      type: "response.failed",
      response: {
        id: `resp_error_${Date.now()}`,
        object: "response",
        created_at: Math.floor(Date.now() / 1000),
        status: "failed",
        background: false,
        error: errorBody.error,
        output: [],
      },
      // #14330: was hardcoded to 0 — see OPENAI_RESPONSES_ERROR_FRAME's comment in
      // earlyStreamKeepalive.ts for why this collided with the real emitter's first event.
      sequence_number: SYNTHETIC_RESPONSES_SEQUENCE_NUMBER,
    };
    return `event: response.failed\ndata: ${JSON.stringify(withResponsesFailureContext(failed, responsesContext))}\n\n`;
  }

  if (sourceFormat === FORMATS.CLAUDE) {
    const error = { ...errorBody.error, type: toAnthropicErrorType(failure.type, failure.status) };
    return `event: error\ndata: ${JSON.stringify({ type: "error", error })}\n\n`;
  }

  if (sourceFormat === FORMATS.ANTIGRAVITY) {
    const frame = antigravityFailure(payload, failure.status, errorBody.error.message);
    return `data: ${JSON.stringify(frame)}\n\n`;
  }

  // Keep the upstream's retry hint (retry_after seconds or google.rpc.RetryInfo) on this frame.
  const hint = parseDetailedRetryHintFromJsonBody(payload, MAX_SHORT_RETRY_HINT_MS);
  const retry = hint ? resolveRetryAfterInstant(hint.retryAfterMs / 1000) : null;
  const frame = retry ? { ...errorBody, error: { ...errorBody.error, ...retry } } : errorBody;
  const body =
    codexUsage && sourceFormat === FORMATS.OPENAI
      ? { ...frame, ...codexFailureReceipt(payload) }
      : frame;
  return `data: ${JSON.stringify(body)}\n\ndata: [DONE]\n\n`;
}

function readStartupFrameContext(frame: Uint8Array): ResponsesStreamContext | undefined {
  const text = new TextDecoder().decode(frame);
  if (!text.startsWith("data: ")) return;
  // The route supplies its own complete response.in_progress event or a transport heartbeat.
  const event = JSON.parse(text.slice("data: ".length));
  return {
    id: event.response.id,
    createdAt: event.response.created_at,
    lastSequenceNumber: event.sequence_number,
  };
}

/** Frame the final Responses context rejection once account and combo routing have settled. */
export async function formatResponsesContextOverflow(
  response: Response,
  startupFrame: Uint8Array
): Promise<Response> {
  if (
    response.status !== 400 ||
    !response.headers.get("content-type")?.includes("application/json")
  ) {
    return response;
  }

  let body: unknown;
  try {
    body = JSON.parse(await readErrorBodyText(response.clone()));
  } catch {
    return response;
  }
  const error = asRecord(asRecord(body).error);
  if (error.code !== CONTEXT_LENGTH_EXCEEDED_CODE) return response;

  const frame = formatTranslatedStreamError(
    { status: response.status, error },
    FORMATS.OPENAI_RESPONSES,
    readStartupFrameContext(startupFrame)
  );
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("content-encoding");
  headers.set("Content-Type", "text/event-stream");
  headers.set("Cache-Control", "no-cache");
  void response.body?.cancel().catch(() => undefined);
  return new Response(frame, { headers });
}

/**
 * End of a translated stream. A cut Responses upstream is only detected by the translator's
 * flush, which also returns a closing Chat chunk. A Chat client would read that chunk as a
 * finished turn: drop it and hand back the error frame instead. A Claude client gets the error
 * frame only when the cut left half a tool call. Any other cut keeps the `max_tokens` ending of
 * the wrapper (#7699), so Claude Code continues from the partial turn.
 */
export function closeTranslatedStream(
  flushed: Record<string, unknown>[] | null | undefined,
  state: { upstreamError?: unknown; cutInsideToolCall?: unknown } | null | undefined,
  targetFormat: string,
  sourceFormat: string,
  reqLogger?: { appendConvertedChunk?: (chunk: string) => void } | null
): { items: Record<string, unknown>[]; errorFrame: string } {
  const items = flushed ?? [];
  const cut =
    !!state?.upstreamError &&
    targetFormat === FORMATS.OPENAI_RESPONSES &&
    (sourceFormat === FORMATS.OPENAI ||
      (sourceFormat === FORMATS.CLAUDE && state.cutInsideToolCall === true));
  if (!cut) return { items, errorFrame: "" };
  const errorFrame = formatTranslatedStreamError(state.upstreamError, sourceFormat);
  reqLogger?.appendConvertedChunk?.(errorFrame);
  return {
    items: items.filter(
      (item) => !(item.choices as { finish_reason?: unknown }[] | undefined)?.[0]?.finish_reason
    ),
    errorFrame,
  };
}
