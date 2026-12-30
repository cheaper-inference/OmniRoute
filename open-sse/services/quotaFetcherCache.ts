const CACHE_TTL_MS = 60_000;

// Each fetcher owns its entries, even if connection IDs coincide across providers.
export function createQuotaCache<T>() {
  const quotaCache = new Map<string, { quota: T; fetchedAt: number }>();

  // Auto-cleanup stale entries every 5 minutes
  const cleanup = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of quotaCache) {
      if (now - entry.fetchedAt > CACHE_TTL_MS * 5) {
        quotaCache.delete(key);
      }
    }
  }, 5 * 60_000);

  if (typeof cleanup === "object" && "unref" in cleanup) {
    (cleanup as { unref?: () => void }).unref?.();
  }

  return {
    get(connectionId: string): T | undefined {
      const cached = quotaCache.get(connectionId);
      return cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS ? cached.quota : undefined;
    },
    set(connectionId: string, quota: T) {
      quotaCache.set(connectionId, { quota, fetchedAt: Date.now() });
    },
    delete(connectionId: string) {
      quotaCache.delete(connectionId);
    },
  };
}
