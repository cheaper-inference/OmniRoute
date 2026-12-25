import { getDbInstance, isBuildPhase, isCloud } from "./core";

export interface QuotaDisplaySnapshot {
  connection_id: string;
  window_key: string;
  remaining_percentage: number | null;
  next_reset_at: string | null;
  created_at: string;
  raw_data: string | null;
}

/** Display-only bulk read. Keep tombstones: filtering before projection revives old cache rows. */
export function getQuotaDisplaySnapshots(): QuotaDisplaySnapshot[] {
  if (isBuildPhase || isCloud) return [];
  return getDbInstance()
    .prepare(
      // Walk distinct window keys with the existing (connection_id, window_key, created_at, id)
      // index. DISTINCT/ROW_NUMBER would still visit historical observations on every poll.
      // Pin the final lookup to that index too: with ANALYZE statistics, SQLite can choose
      // the provider/time index and scan provider-wide history once per window. This synchronous
      // read then stalls unrelated gateway requests. The existing migration guarantees the index.
      // The statement starts with SELECT (the CTE sits in a subquery): read-only guards classify
      // a statement by its first keyword, and a leading WITH reads as a possible write.
      `SELECT connection_id, window_key, remaining_percentage, next_reset_at, created_at, raw_data
       FROM (
       WITH RECURSIVE windows(connection_id, provider, window_key) AS (
         SELECT c.id, c.provider, (
           SELECT s.window_key FROM quota_snapshots s WHERE s.connection_id = c.id
           ORDER BY s.window_key LIMIT 1
         ) FROM provider_connections c WHERE c.provider <> 'codex'
         UNION ALL
         SELECT w.connection_id, w.provider, (
           SELECT s.window_key FROM quota_snapshots s
           WHERE s.connection_id = w.connection_id AND s.window_key > w.window_key
           ORDER BY s.window_key LIMIT 1
         ) FROM windows w WHERE w.window_key IS NOT NULL
       )
       SELECT q.connection_id, q.window_key, q.remaining_percentage, q.next_reset_at,
              q.created_at, q.raw_data
       FROM windows w JOIN quota_snapshots q ON q.id = (
         SELECT s.id FROM quota_snapshots s INDEXED BY idx_quota_snapshots_conn_window_latest
         WHERE s.connection_id = w.connection_id AND s.window_key = w.window_key AND s.provider = w.provider
         ORDER BY s.created_at DESC, s.id DESC LIMIT 1
       ) WHERE w.window_key IS NOT NULL
       )`
    )
    .all() as QuotaDisplaySnapshot[];
}
