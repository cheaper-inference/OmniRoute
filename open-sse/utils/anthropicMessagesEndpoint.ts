import { parseOutboundUrl } from "@/shared/network/outboundUrlGuard";

export function hasConfiguredAnthropicMessagesEndpoint(
  provider: string,
  baseUrl: unknown
): boolean {
  return provider === "anthropic" && baseUrl !== undefined;
}

export function buildAnthropicMessagesEndpoint(baseUrl: unknown): string {
  const endpoint = typeof baseUrl === "string" ? baseUrl.trim() : "";
  if (!/^https?:\/\/[^/\\\s]/i.test(endpoint)) {
    throw new Error("Invalid configured Anthropic Messages endpoint");
  }
  let url: URL;
  try {
    url = parseOutboundUrl(endpoint);
  } catch {
    throw new Error("Invalid configured Anthropic Messages endpoint");
  }

  // Appending via searchParams would re-encode unrelated query parameters.
  if (!url.searchParams.has("beta")) {
    url.search = url.search ? `${url.search}&beta=true` : "?beta=true";
  }
  url.hash = "";
  return url.href;
}
