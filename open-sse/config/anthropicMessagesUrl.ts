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
  if (parsed.searchParams.has("beta")) return raw;
  // Append to the original text: re-serializing the query (URLSearchParams)
  // would turn %20 into + and break a signed URL.
  const hashAt = raw.indexOf("#");
  const base = hashAt === -1 ? raw : raw.slice(0, hashAt);
  const hash = hashAt === -1 ? "" : raw.slice(hashAt);
  const separator = !base.includes("?") ? "?" : /[?&]$/.test(base) ? "" : "&";
  return `${base}${separator}beta=true${hash}`;
}

interface AnthropicMessagesCredentials {
  apiKey?: unknown;
  accessToken?: unknown;
  providerSpecificData?: { baseUrl?: unknown } | null;
}

/**
 * The configured Messages endpoint for an Anthropic API key, or null. A Claude
 * OAuth credential (an `sk-ant-oat…` setup token, or an access token without an
 * API key) keeps Anthropic's own endpoint: validation sends it to the stock
 * endpoint through the Claude executor, so execution must too.
 */
export function anthropicMessagesOverride(
  credentials: AnthropicMessagesCredentials | null | undefined
): string | null {
  const baseUrl = credentials?.providerSpecificData?.baseUrl;
  if (typeof baseUrl !== "string") return null;
  const apiKey = typeof credentials?.apiKey === "string" ? credentials.apiKey : "";
  if (apiKey.startsWith("sk-ant-oat")) return null;
  if (!apiKey && credentials?.accessToken) return null;
  return baseUrl;
}
