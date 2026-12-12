import { getDbInstance } from "./core";

export interface RadarPromotionsCache {
  version: string;
  payload: string;
  signature: string;
  fetchedAt: string;
}

export function getRadarPromotionsCache(): RadarPromotionsCache | null {
  const row = getDbInstance()
    .prepare(
      "SELECT version, payload, signature, fetched_at AS fetchedAt " +
        "FROM radar_promotions_cache WHERE id = 1"
    )
    .get() as RadarPromotionsCache | undefined;
  return row ?? null;
}

export function setRadarPromotionsCache(
  entry: Omit<RadarPromotionsCache, "fetchedAt"> & { fetchedAt?: string }
): void {
  getDbInstance()
    .prepare(
      `INSERT INTO radar_promotions_cache (id, version, payload, signature, fetched_at)
       VALUES (1, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         version = excluded.version,
         payload = excluded.payload,
         signature = excluded.signature,
         fetched_at = excluded.fetched_at`
    )
    .run(
      entry.version,
      entry.payload,
      entry.signature,
      entry.fetchedAt ?? new Date().toISOString()
    );
}

export function touchRadarPromotionsCacheFetchedAt(fetchedAt: string): void {
  getDbInstance()
    .prepare("UPDATE radar_promotions_cache SET fetched_at = ? WHERE id = 1")
    .run(fetchedAt);
}

export function clearRadarPromotionsCache(): void {
  getDbInstance().prepare("DELETE FROM radar_promotions_cache WHERE id = 1").run();
}
