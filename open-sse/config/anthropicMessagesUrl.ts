/**
 * Resolve the built-in Anthropic Messages endpoint for a connection.
 *
 * An operator may store a complete Messages endpoint in
 * `providerSpecificData.baseUrl` (including query parameters). Keep that
 * endpoint verbatim, but ensure the stock `beta=true` flag exists when the
 * override does not explicitly set `beta`. A malformed override throws instead
 * of silently falling back to the public Anthropic origin.
 */
export function resolveAnthropicMessagesUrl(
  overrideBaseUrl: string | null | undefined,
  stockMessagesUrl: string
): string {
  const raw = typeof overrideBaseUrl === "string" ? overrideBaseUrl.trim() : "";
  if (!raw) return stockMessagesUrl;

  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error("Invalid Anthropic Messages base URL");
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Invalid Anthropic Messages base URL protocol");
  }
  if (!parsed.searchParams.has("beta")) {
    parsed.searchParams.set("beta", "true");
  }
  return parsed.toString();
}
