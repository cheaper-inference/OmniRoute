import { sanitizeErrorMessage } from "../../utils/errorSanitization.ts";

/** Longest excerpt of `error.metadata.raw` kept in the call log error. */
const MAX_UPSTREAM_RAW_EXCERPT_CHARS = 300;

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function readRawExcerpt(raw: unknown): string {
  let text = "";
  if (typeof raw === "string") {
    text = raw;
  } else if (raw && typeof raw === "object") {
    try {
      text = JSON.stringify(raw) ?? "";
    } catch {
      text = "";
    }
  }
  text = text.replace(/\s+/g, " ").trim();
  if (text.length > MAX_UPSTREAM_RAW_EXCERPT_CHARS) {
    text = `${text.slice(0, MAX_UPSTREAM_RAW_EXCERPT_CHARS)}…`;
  }
  return sanitizeErrorMessage(text);
}

function readUpstreamMetadata(providerResponse: unknown): Record<string, unknown> | null {
  return asRecord(asRecord(asRecord(providerResponse)?.error)?.metadata);
}

/**
 * Longest provider name kept in the call log. `provider_name` is upstream-controlled text: an
 * OpenAI-compatible upstream can put anything there, even an echo of the request, and the
 * summary column carries it to every log export (#23272).
 */
const MAX_UPSTREAM_PROVIDER_NAME_CHARS = 64;
/** Bounds the whitespace pass on a pathological provider name before it is cut. */
const PROVIDER_NAME_SCAN_CHARS = 1024;

function readProviderName(metadata: Record<string, unknown>): string {
  if (typeof metadata.provider_name !== "string") return "";
  // One line: every whitespace run, line breaks included, becomes a single space. The cut
  // comes after the sanitizer, so a credential is never split below its pattern's length.
  const singleLine = metadata.provider_name
    .slice(0, PROVIDER_NAME_SCAN_CHARS)
    .split(/\s/)
    .filter(Boolean)
    .join(" ");
  return sanitizeErrorMessage(singleLine).slice(0, MAX_UPSTREAM_PROVIDER_NAME_CHARS).trimEnd();
}

/**
 * #20520: a router such as OpenRouter wraps the real provider's rejection as
 * `{error: {message: "Provider returned error", metadata: {provider_name, raw}}}`, so the
 * call log said only "Provider returned error" and the cause of a 422 stayed invisible.
 * This adds the provider name and a bounded, sanitized excerpt of `raw` to the error kept in
 * the call log DETAIL (the local artifact). The client-facing error body is built elsewhere
 * and is unchanged (owner decision on #20661). Other metadata fields (e.g. `flagged_input`,
 * which can echo the prompt) are never read.
 */
export function appendUpstreamErrorMetadata(
  error: string | null | undefined,
  providerResponse: unknown
): string | null | undefined {
  if (typeof error !== "string" || !error) return error;
  const metadata = readUpstreamMetadata(providerResponse);
  if (!metadata) return error;
  const providerName = readProviderName(metadata);
  const raw = readRawExcerpt(metadata.raw);
  if (!providerName && !raw) return error;
  if (raw && error.includes(raw)) return error;
  const detail = providerName && raw ? `${providerName}: ${raw}` : providerName || raw;
  return `${error} (${detail})`;
}

/**
 * The error summary column feeds the Logs list and every log export, including the ones
 * that never opted into bodies, so it gets only the upstream provider name and no part of
 * the upstream error body (owner decision on #23272). `raw` can echo the prompt.
 */
export function appendUpstreamProviderName(
  error: string | null | undefined,
  providerResponse: unknown
): string | null | undefined {
  if (typeof error !== "string" || !error) return error;
  const metadata = readUpstreamMetadata(providerResponse);
  const providerName = metadata ? readProviderName(metadata) : "";
  return providerName ? `${error} (${providerName})` : error;
}
