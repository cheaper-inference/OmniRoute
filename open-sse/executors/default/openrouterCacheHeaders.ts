import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";

export const OPENROUTER_RESPONSE_CACHE_FLAG = "OPENROUTER_RESPONSE_CACHE_ENABLED";

const find = (headers: Record<string, string>, name: string): string | undefined =>
  Object.entries(headers)
    .find(([key]) => key.toLowerCase() === name)?.[1]
    ?.trim();

/**
 * Opt-in (OPENROUTER_RESPONSE_CACHE_ENABLED): OpenRouter response-cache request headers. Every
 * request asks for the cache unless the client sent `X-OpenRouter-Cache: false`. The client's own
 * -TTL (1-86400 s) and -Clear (true) pass through; a value OpenRouter documents as invalid is
 * dropped. The cache belongs to the OpenRouter key, so users of one connection share it: with the
 * flag off no header is sent, not even the client's own.
 */
export function applyOpenRouterResponseCacheHeaders(
  headers: Record<string, string>,
  clientHeaders?: Record<string, string> | null
): void {
  if (!isRegisteredFeatureFlagEnabled(OPENROUTER_RESPONSE_CACHE_FLAG)) return;
  const client = clientHeaders ?? {};
  const optedOut = find(client, "x-openrouter-cache")?.toLowerCase() === "false";
  headers["X-OpenRouter-Cache"] = optedOut ? "false" : "true";
  const ttl = find(client, "x-openrouter-cache-ttl");
  if (ttl && /^\d{1,5}$/.test(ttl) && +ttl >= 1 && +ttl <= 86400) {
    headers["X-OpenRouter-Cache-TTL"] = ttl;
  }
  if (find(client, "x-openrouter-cache-clear")?.toLowerCase() === "true") {
    headers["X-OpenRouter-Cache-Clear"] = "true";
  }
}
