import { sanitizeErrorMessage } from "../../utils/errorSanitization.ts";

/** Longest excerpt of `error.metadata.raw` kept in the call log error. */
export const MAX_UPSTREAM_RAW_EXCERPT_CHARS = 300;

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

/**
 * #20520: a router such as OpenRouter wraps the real provider's rejection as
 * `{error: {message: "Provider returned error", metadata: {provider_name, raw}}}`, so the
 * call log said only "Provider returned error" and the cause of a 422 stayed invisible.
 * This adds the provider name and a bounded, sanitized excerpt of `raw` to the error that
 * the CALL LOG stores. The client-facing error body is built elsewhere and is unchanged
 * (owner decision on #20661). Other metadata fields (e.g. `flagged_input`, which can echo
 * the prompt) are never read.
 */
export function appendUpstreamErrorMetadata(
  error: string | null | undefined,
  providerResponse: unknown
): string | null | undefined {
  if (typeof error !== "string" || !error) return error;
  const metadata = asRecord(asRecord(asRecord(providerResponse)?.error)?.metadata);
  if (!metadata) return error;
  const providerName =
    typeof metadata.provider_name === "string"
      ? sanitizeErrorMessage(metadata.provider_name.trim())
      : "";
  const raw = readRawExcerpt(metadata.raw);
  if (!providerName && !raw) return error;
  if (raw && error.includes(raw)) return error;
  const detail = providerName && raw ? `${providerName}: ${raw}` : providerName || raw;
  return `${error} (${detail})`;
}
