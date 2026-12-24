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
