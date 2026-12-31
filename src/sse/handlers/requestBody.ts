/**
 * Request-body resolution helpers for the chat handler.
 *
 * Kept dependency-free (no DB / executor imports) so it can be unit-tested in
 * isolation without pulling the full chat pipeline.
 */

/**
 * Resolve the chat request body, preferring a body already parsed upstream (#4380).
 *
 * The /v1/chat/completions route parses the body once for the prompt-injection guard,
 * then hands it here via `preParsedBody` so a large coding-agent payload (270-550 KB) is
 * not JSON-parsed a second time on the hot path — the double parse materialized the body
 * twice in heap and fed the OOM crash-loop under concurrent load. Callers that don't
 * pre-parse (most routes) pass `null`/`undefined` and the body is parsed from the request
 * as before.
 */
export async function resolveChatRequestBody(
  request: { json: () => Promise<unknown> },
  preParsedBody: unknown = null
): Promise<unknown> {
  if (preParsedBody != null) return preParsedBody;
  return await request.json();
}

/**
 * Is the client's `max_tokens` acceptable before routing? A positive integer always is. A 0 is
 * Anthropic's prompt-cache warm-up, valid on a non-streaming Messages request only.
 */
export function isAcceptedMaxTokens(
  body: { max_tokens?: unknown; stream?: unknown },
  sourceFormat: string
): boolean {
  const value = body.max_tokens;
  if (typeof value !== "number" || !Number.isInteger(value)) return false;
  return value > 0 || (value === 0 && sourceFormat === "claude" && body.stream !== true);
}
