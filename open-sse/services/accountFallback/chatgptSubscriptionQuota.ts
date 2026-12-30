/**
 * #23854 — ChatGPT's "Subscription Sharing usage limit" is a renewing
 * account-wide quota window, not a request-shape error. OpenAI documents the
 * structured code `subscription_sharing_usage_limit_exceeded`; some surfaces
 * only relay the sentence, so both forms identify the same connection quota.
 *
 * Kept separate from quotaTextCooldowns.ts so the stream normalizer, the
 * request-scope predicates and the fallback engine can share one bounded
 * wording/code check without importing the fallback graph.
 */

export const CHATGPT_SUBSCRIPTION_SHARING_USAGE_LIMIT_CODE =
  "subscription_sharing_usage_limit_exceeded";

/** The refusal as a stream failure, for the retry that pauses the account before it moves on. */
export const CHATGPT_SUBSCRIPTION_SHARING_STREAM_FAILURE = {
  status: 429,
  code: CHATGPT_SUBSCRIPTION_SHARING_USAGE_LIMIT_CODE,
  type: "rate_limit_error",
  message: "The ChatGPT user has reached their Subscription Sharing usage limit",
};

const CHATGPT_SUBSCRIPTION_SHARING_USAGE_LIMIT_OPENING =
  "the chatgpt user has reached their subscription sharing usage limit";

// OmniRoute's own marks, put before the upstream message on the way to the caller:
// "[chatgpt/<model>] " once no account is left, "[429]: ", and the combo's description of a
// failed stream, "streaming upstream error: <type>: ". The issue quotes the type with the text.
const OWN_PREFIXES =
  /^(?:\[chatgpt\/[^\]\s]{1,200}\] )?(?:\[\d{3}\]: )?(?:streaming upstream error: )?(?:(?:invalid_request_error|rate_limit_error): )?/;

function normalizedToken(value: unknown): string {
  return typeof value === "string" || typeof value === "number"
    ? String(value).trim().toLowerCase()
    : "";
}

export function isChatGPTSubscriptionSharingQuotaCode(value: unknown): boolean {
  return normalizedToken(value) === CHATGPT_SUBSCRIPTION_SHARING_USAGE_LIMIT_CODE;
}

function parseRecord(text: string): Record<string, unknown> | null {
  try {
    return asRecord(JSON.parse(text));
  } catch {
    return null;
  }
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

/**
 * True when the text IS the refusal: the sentence opens it, or it is the bare code. OpenAI
 * quotes the caller's own input inside other error messages, so the sentence further on does
 * not count. Some callers hold the whole JSON error body as text: its error message decides.
 */
export function isChatGPTSubscriptionSharingQuotaText(text: unknown): boolean {
  if (typeof text !== "string") return false;
  const trimmed = text.trim();
  if (trimmed.startsWith("{")) {
    const body = parseRecord(trimmed);
    return body !== null && isQuotaErrorObject(asRecord(body.error) ?? body);
  }
  const message = trimmed.toLowerCase().replace(OWN_PREFIXES, "");
  return (
    message.startsWith(CHATGPT_SUBSCRIPTION_SHARING_USAGE_LIMIT_OPENING) ||
    message === CHATGPT_SUBSCRIPTION_SHARING_USAGE_LIMIT_CODE
  );
}

function isQuotaErrorObject(error: Record<string, unknown>): boolean {
  if (structuredCodeMatches(error)) return true;
  const message = typeof error.message === "string" ? error.message.trim() : "";
  return !message.startsWith("{") && isChatGPTSubscriptionSharingQuotaText(message);
}

/** The error object of a stream failure event, or null for any other event. */
function readFailureEvent(frame: string): Record<string, unknown> | null {
  const lines = frame.split(/\r?\n/);
  const field = (name: string) =>
    lines.filter((line) => line.startsWith(name)).map((line) => line.slice(name.length).trim());
  const event = parseRecord(field("data:").join("\n"));
  if (!event) return null;
  const type = event.type ?? field("event:")[0];
  if (type === "response.failed") {
    return asRecord(asRecord(event.response)?.error) ?? asRecord(event.error);
  }
  if (type === "error") return asRecord(event.error) ?? event;
  return type === undefined ? asRecord(event.error) : null;
}

/** True when an SSE frame is a failure event with this refusal. Model output never counts. */
export function isChatGPTSubscriptionSharingQuotaFrame(frame: string): boolean {
  const error = readFailureEvent(frame);
  return error !== null && isQuotaErrorObject(error);
}

function structuredCodeMatches(structured: unknown, depth = 0): boolean {
  if (typeof structured === "string") {
    const trimmed = structured.trim();
    if (!trimmed.startsWith("{")) return isChatGPTSubscriptionSharingQuotaCode(trimmed);
    try {
      return structuredCodeMatches(JSON.parse(trimmed), depth);
    } catch {
      return false;
    }
  }
  if (!structured || typeof structured !== "object" || depth > 2) return false;
  const record = structured as {
    code?: unknown;
    type?: unknown;
    error?: unknown;
    upstreamBody?: unknown;
  };
  if (
    isChatGPTSubscriptionSharingQuotaCode(record.code) ||
    isChatGPTSubscriptionSharingQuotaCode(record.type)
  ) {
    return true;
  }
  if (
    record.error &&
    typeof record.error === "object" &&
    structuredCodeMatches(record.error, depth + 1)
  ) {
    return true;
  }
  return record.upstreamBody !== undefined && structuredCodeMatches(record.upstreamBody, depth + 1);
}

function isChatGPTProvider(provider: unknown): boolean {
  return typeof provider === "string" && provider.trim().toLowerCase() === "chatgpt";
}

/** A chatgpt account paused by this quota. A combo that reopens paused accounts skips it. */
export function isChatGPTQuotaPause(row: { provider?: unknown; lastErrorType?: unknown }): boolean {
  return isChatGPTProvider(row.provider) && row.lastErrorType === "quota_exhausted";
}

/**
 * Provider-scoped form. The structured code is unambiguous on any status; the
 * prose form only counts on a 429 so a 400 echoing caller text cannot match.
 */
export function isChatGPTSubscriptionSharingQuota(
  provider: string | null | undefined,
  status: number | null | undefined,
  errorText: unknown,
  structured?: unknown
): boolean {
  if (!isChatGPTProvider(provider)) return false;
  if (structuredCodeMatches(structured)) return true;
  return status === 429 && isChatGPTSubscriptionSharingQuotaText(errorText);
}

/** Provider-less form for normalized stream failures and HTTP error bodies. */
export function isChatGPTSubscriptionSharingQuotaFailure(
  status: number | null | undefined,
  errorText: unknown,
  structured?: unknown
): boolean {
  if (structuredCodeMatches(structured)) return true;
  return status === 429 && isChatGPTSubscriptionSharingQuotaText(errorText);
}
