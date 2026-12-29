/**
 * Extract a human-readable message from a failed `fetch` Response body.
 *
 * Handles both response shapes OmniRoute routes emit:
 * - OpenAI-style `{ error: { message, type, code } }` (from `buildErrorBody`)
 * - legacy `{ error: "..." }` string bodies
 * - validation `{ error: { message: "Invalid request", details: [{ field, message }] } }`,
 *   where the first detail is surfaced as `field: message`
 *
 * The server already sanitizes these messages (stack traces / absolute paths
 * stripped via `sanitizeErrorMessage`), so surfacing them in the UI is safe.
 * Falls back to `fallback` when the body is absent, unparseable, or carries no
 * usable message. Never throws -- safe to call directly inside a fetch guard.
 */
export async function readFetchErrorMessage(res: Response, fallback: string): Promise<string> {
  try {
    const body: unknown = await res.json();
    return errorMessageFromBody(body, fallback);
  } catch {
    // Non-JSON body (e.g. an HTML 500 page) or a read failure -> use the fallback.
  }
  return fallback;
}

function isDetailList(value: unknown): value is readonly unknown[] {
  return Array.isArray(value);
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function firstValidationDetailMessage(details: unknown): string | null {
  const first = isDetailList(details) ? details[0] : null;
  if (!isObject(first)) return null;
  const detailMessage = first.message;
  const field = first.field;
  if (typeof detailMessage !== "string" || !detailMessage.trim()) return null;
  return typeof field === "string" && field.trim()
    ? `${field.trim()}: ${detailMessage.trim()}`
    : detailMessage.trim();
}

/** Same extraction as {@link readFetchErrorMessage} for a body that has already been parsed. */
export function errorMessageFromBody(body: unknown, fallback: string): string {
  const err = (body as { error?: unknown } | null)?.error;
  if (typeof err === "string" && err.trim()) return err.trim();
  if (isObject(err)) {
    // Validation failures (`validateBody` / `validatedJsonBody`) send the
    // generic "Invalid request" in `message` and the actual reason in
    // `details`, e.g. a reserved compatible-node prefix (#13939). Prefer the
    // first detail so the UI names the offending field instead.
    const detail = firstValidationDetailMessage(err.details);
    if (detail !== null) return detail;
    const message = err.message;
    if (typeof message === "string" && message.trim()) return message.trim();
  }
  return fallback;
}
