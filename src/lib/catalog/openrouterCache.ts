import fs from "node:fs";
import path from "node:path";

interface Snapshot<T> {
  fetchedAt: string;
  data: T[];
}

const filenames = {
  OpenRouterCatalog: "openrouter-catalog.json",
  OpenRouterProviderStats: "openrouter-provider-stats.json",
};

export function createOpenRouterCache<T>(source: keyof typeof filenames) {
  function filePath(): string {
    const dataDir = process.env.DATA_DIR || path.join(process.cwd(), "data");
    const cacheDir = path.join(dataDir, "cache");
    if (!fs.existsSync(cacheDir)) fs.mkdirSync(cacheDir, { recursive: true });
    return path.join(cacheDir, filenames[source]);
  }

  function readSnapshot(): Snapshot<T> | null {
    const file = filePath();
    try {
      if (!fs.existsSync(file)) return null;
      return JSON.parse(fs.readFileSync(file, "utf8")) as Snapshot<T>;
    } catch {
      return null;
    }
  }

  function write(data: T[]): void {
    const file = filePath();
    const cache: Snapshot<T> = { fetchedAt: new Date().toISOString(), data };
    try {
      fs.writeFileSync(file, JSON.stringify(cache, null, 2), "utf8");
    } catch (err) {
      console.warn(`[${source}] Failed to write cache:`, err);
    }
  }

  return {
    write,
    async get(getTTL: () => number, fetchFromAPI: () => Promise<T[]>) {
      const ttl = getTTL();
      const cache = readSnapshot();
      const now = Date.now();
      if (cache && cache.fetchedAt && now - new Date(cache.fetchedAt).getTime() < ttl) {
        return { data: cache.data, stale: false, cachedAt: cache.fetchedAt, fromCache: true };
      }

      try {
        const data = await fetchFromAPI();
        write(data);
        return { data, stale: false, cachedAt: null, fromCache: false };
      } catch (err) {
        console.warn(`[${source}] Fetch failed, using stale cache:`, err);
        if (cache) {
          return { data: cache.data, stale: true, cachedAt: cache.fetchedAt, fromCache: true };
        }
        return { data: [], stale: true, cachedAt: null, fromCache: false };
      }
    },
  };
}
