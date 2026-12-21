/**
 * xAI and the Gemini API answer a bad API key with HTTP 400, not 401.
 *
 * A 400 is read as a bad key from the provider, the status and the fields of the upstream error:
 * - Gemini: an `error.details[]` entry whose `reason` is `API_KEY_INVALID` or `API_KEY_EXPIRED`.
 *   An expired key ("API key expired.") carries one of these reasons too.
 * - xAI: the `error` field starts with "Incorrect API key provided". xAI sends no reason code.
 *
 * The wording is never searched for inside a text: a 400 that only mentions a bad key (a request
 * field echoed back, for instance) is not one. Callers pass the parsed upstream body and the error
 * text. The text is read, as JSON, only when there is no parsed body, and a plain message with no
 * fields never matches. Only a body the upstream sent is read: the request the pipeline reports in
 * place of an empty one is not.
 */
import { isRequestStandIn } from "../../utils/requestStandIn.ts";

type JsonObject = Record<string, unknown>;

function asObject(value: unknown): JsonObject | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as JsonObject)
    : null;
}

/** The upstream error as an object: a parsed body, its JSON text, or the first item of an array body. */
function upstreamErrorFields(body: unknown): JsonObject | null {
  let parsed = body;
  if (typeof body === "string") {
    const text = body.trimStart();
    if (text[0] !== "{" && text[0] !== "[") return null;
    try {
      parsed = JSON.parse(text);
    } catch {
      return null;
    }
  }
  return asObject(Array.isArray(parsed) ? parsed[0] : parsed);
}

const GEMINI_BAD_KEY_REASONS: ReadonlySet<string> = new Set(["API_KEY_INVALID", "API_KEY_EXPIRED"]);
// The reason sits in one of a handful of details; nothing past this many is read.
const MAX_ERROR_DETAILS = 16;

function isGeminiBadKey(fields: JsonObject): boolean {
  const details = asObject(fields.error)?.details;
  if (!Array.isArray(details)) return false;
  return details.slice(0, MAX_ERROR_DETAILS).some((detail) => {
    const reason = asObject(detail)?.reason;
    return typeof reason === "string" && GEMINI_BAD_KEY_REASONS.has(reason);
  });
}

// Anchored at the start of the upstream's own error field; the length read is bounded.
const XAI_BAD_KEY_ERROR = /^\s{0,8}incorrect api key provided\b/i;
const XAI_ERROR_PREFIX_LENGTH = 64;

function isXaiBadKey(fields: JsonObject): boolean {
  const error = fields.error;
  const message = typeof error === "string" ? error : asObject(error)?.message;
  return (
    typeof message === "string" && XAI_BAD_KEY_ERROR.test(message.slice(0, XAI_ERROR_PREFIX_LENGTH))
  );
}

function badKeyMatcherFor(provider: string): ((fields: JsonObject) => boolean) | null {
  switch (provider) {
    case "xai":
    case "xai-oauth":
      return isXaiBadKey;
    case "gemini":
      return isGeminiBadKey;
    default:
      return null;
  }
}

export function isBadKey400(
  provider: string | null | undefined,
  status: number,
  upstreamBody: unknown,
  errorText?: unknown
): boolean {
  if (status !== 400 || !provider) return false;
  const matches = badKeyMatcherFor(provider);
  if (!matches || isRequestStandIn(upstreamBody)) return false;
  const parsedBody = upstreamBody !== null && typeof upstreamBody === "object";
  const fields = upstreamErrorFields(parsedBody ? upstreamBody : errorText);
  return fields !== null && matches(fields);
}
