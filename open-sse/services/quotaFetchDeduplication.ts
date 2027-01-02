// Each provider decides when to read its cache and whether invalidation
// also detaches a pending request.
export function createQuotaFetchDeduplicator<T>(
  cache: Map<string, { quota: T | null; fetchedAt: number }>
) {
  const requests = new Map<string, Promise<T | null>>();

  async function run(connectionId: string, fetcher: () => Promise<T | null>): Promise<T | null> {
    const existing = requests.get(connectionId);
    if (existing) return existing;

    const request = (async () => {
      try {
        const quota = await fetcher();
        cache.set(connectionId, { quota, fetchedAt: Date.now() });
        return quota;
      } catch {
        cache.set(connectionId, { quota: null, fetchedAt: Date.now() });
        return null;
      } finally {
        requests.delete(connectionId);
      }
    })();
    requests.set(connectionId, request);
    return request;
  }

  return { run, forget: (connectionId: string) => requests.delete(connectionId) };
}
