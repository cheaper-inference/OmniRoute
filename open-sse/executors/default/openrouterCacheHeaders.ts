import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";

export const OPENROUTER_RESPONSE_CACHE_FLAG = "OPENROUTER_RESPONSE_CACHE_ENABLED";

const find = (headers: Record<string, string>, name: string): string | undefined =>
  Object.entries(headers)
    .find(([key]) => key.toLowerCase() === name)?.[1]
    ?.trim();

/**
 * OpenRouter response-cache request headers. A client's own X-OpenRouter-Cache (true or false),
 * -TTL (1-86400 s) and -Clear (true) pass through; a value OpenRouter documents as invalid is
 * dropped. With OPENROUTER_RESPONSE_CACHE_ENABLED on, a request without its own cache header
 * gets `X-OpenRouter-Cache: true`.
 */
export function applyOpenRouterResponseCacheHeaders(
  headers: Record<string, string>,
  clientHeaders?: Record<string, string> | null
): void {
  const client = clientHeaders ?? {};
  const cache = find(client, "x-openrouter-cache")?.toLowerCase();
  if (cache === "true" || cache === "false") headers["X-OpenRouter-Cache"] = cache;
  else if (isRegisteredFeatureFlagEnabled(OPENROUTER_RESPONSE_CACHE_FLAG)) {
    headers["X-OpenRouter-Cache"] = "true";
  }
  const ttl = find(client, "x-openrouter-cache-ttl");
  if (ttl && /^\d{1,5}$/.test(ttl) && +ttl >= 1 && +ttl <= 86400) {
    headers["X-OpenRouter-Cache-TTL"] = ttl;
  }
  if (find(client, "x-openrouter-cache-clear")?.toLowerCase() === "true") {
    headers["X-OpenRouter-Cache-Clear"] = "true";
  }
}
