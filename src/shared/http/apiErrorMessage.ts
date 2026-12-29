/**
 * Extract a human-readable message from an API error response body.
 *
 * OmniRoute's structured error envelope is `{ error: { code, message,
 * correlation_id } }`, but some routes return `{ error: "string" }` and
 * validation failures return `{ error: { message, details:
 * [{ field, message }] } }`. Rendering the raw `error` object in the
 * dashboard yields "[object Object]" (or nothing), which hid actionable
 * messages such as `INVALID_ORIGIN` (#5340) — the operator saw a silent
 * failure instead of guidance. Funnel API error bodies through this so the
 * message — and its actionable details — always surface.
 */
export function extractApiErrorMessage(body: unknown, fallback: string): string {
  if (!isRecord(body)) return fallback;
  const err = body.error;
  if (typeof err === "string" && err.trim()) return err.trim();
  if (isRecord(err)) {
    const details = formatValidationDetails(err.details);
    const message = err.message;
    if (typeof message === "string" && message.trim()) {
      return details ? `${message.trim()}: ${details}` : message.trim();
    }
    if (details) return details;
  }
  return fallback;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object";
}

function formatValidationDetails(details: unknown): string {
  if (!Array.isArray(details)) return "";
  const entries: readonly unknown[] = details;
  const parts = entries.map((detail) => {
    if (!isRecord(detail)) return "";
    const { field, message } = detail;
    if (typeof message !== "string" || !message.trim()) return "";
    return typeof field === "string" && field.trim()
      ? `${field.trim()}: ${message.trim()}`
      : message.trim();
  });
  return parts.filter(Boolean).join("; ");
}
