import { isOpenAICompatibleProvider } from "@/shared/constants/providers";

export const OPENAI_FORMAT_CACHE_CONTROL = "openai-format";

function readCacheRecord(value: unknown): Record<string, unknown> | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  return value as Record<string, unknown>;
}

export function hasOpenAIFormatCacheControl(providerSpecificData?: Record<string, unknown>) {
  return (
    readCacheRecord(providerSpecificData?.cache)?.cacheControlPassthrough ===
    OPENAI_FORMAT_CACHE_CONTROL
  );
}

export function withConnectionCacheControlPassthrough(
  provider: string | undefined,
  providerSpecificData: Record<string, unknown>,
  enabled: boolean,
  existingCache?: unknown
): Record<string, unknown> {
  if (!isOpenAICompatibleProvider(provider)) return providerSpecificData;

  const cache = readCacheRecord(providerSpecificData.cache);
  const savedCache = readCacheRecord(existingCache);
  if (!enabled && !cache && !savedCache) return providerSpecificData;

  const nextCache = { ...savedCache, ...cache };
  if (enabled) {
    nextCache.cacheControlPassthrough = OPENAI_FORMAT_CACHE_CONTROL;
  } else {
    delete nextCache.cacheControlPassthrough;
  }
  // PUT replaces the entire cache block. Send an empty block to clear the last override.
  return { ...providerSpecificData, cache: nextCache };
}
