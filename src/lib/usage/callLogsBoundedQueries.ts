import { getDbInstance } from "../db/core";

// #5618 — node:sqlite's StatementSync.all() materializes the ENTIRE result set as
// JS objects at once. On a large storage.sqlite (~170 MB+) an unbounded
// `SELECT … FROM call_logs` over the whole table blows the V8 heap during the
// startup cleanup pass (`cleanupExpiredLogs` → `rotateCallLogs`), crashing the
// daemon before it binds. These helpers page through call_logs in bounded chunks
// so peak memory stays flat regardless of table size.
const CALL_LOG_QUERY_PAGE = 5000;

/**
 * Collect every non-null `artifact_relpath` referenced by call_logs, paging with
 * LIMIT/OFFSET so a huge table never loads into memory in one `.all()`.
 */
export function collectReferencedArtifacts(): Set<string> {
  const db = getDbInstance();
  const referenced = new Set<string>();
  const stmt = db.prepare(
    "SELECT artifact_relpath FROM call_logs WHERE artifact_relpath IS NOT NULL LIMIT ? OFFSET ?"
  );
  for (let offset = 0; ; offset += CALL_LOG_QUERY_PAGE) {
    const rows = stmt.all(CALL_LOG_QUERY_PAGE, offset) as Array<{
      artifact_relpath: string | null;
    }>;
    for (const row of rows) {
      if (typeof row.artifact_relpath === "string") referenced.add(row.artifact_relpath);
    }
    if (rows.length < CALL_LOG_QUERY_PAGE) break;
  }
  return referenced;
}

/**
 * Select one bounded page of call_log ids older than `cutoff` (oldest first).
 * Callers loop until it returns an empty page, deleting each batch, so the id
 * list never grows to the full retention backlog at once.
 */
export function selectCallLogIdsBefore(cutoff: string, limit = CALL_LOG_QUERY_PAGE): string[] {
  const db = getDbInstance();
  const rows = db
    .prepare("SELECT id FROM call_logs WHERE timestamp < ? ORDER BY timestamp ASC LIMIT ?")
    .all(cutoff, limit) as Array<{ id: string }>;
  return rows.map((row) => String(row.id));
}

export function selectOverflowArtifactPaths(maxEntries: number, limit: number): string[] {
  const db = getDbInstance();
  const rows = db
    .prepare(
      `SELECT artifact_relpath
       FROM call_logs
       WHERE artifact_relpath IS NOT NULL
       ORDER BY timestamp DESC, id DESC
       LIMIT ? OFFSET ?`
    )
    .all(limit, maxEntries) as Array<{ artifact_relpath: string }>;
  return rows.map((row) => row.artifact_relpath);
}

export function findReferencedArtifacts(relativePaths: string[]): Set<string> {
  if (relativePaths.length === 0) return new Set();

  const db = getDbInstance();
  const placeholders = relativePaths.map(() => "?").join(", ");
  const rows = db
    .prepare(
      `SELECT DISTINCT artifact_relpath
       FROM call_logs
       WHERE artifact_relpath IN (${placeholders})
       LIMIT ?`
    )
    .all(...relativePaths, relativePaths.length) as Array<{ artifact_relpath: string }>;
  return new Set(rows.map((row) => row.artifact_relpath));
}

/** Total bytes of call_logs artifacts still referenced (aggregate; no row materialization). */
export function sumCallLogArtifactBytes(): number {
  const db = getDbInstance();
  const row = db
    .prepare(
      "SELECT COALESCE(SUM(artifact_size_bytes), 0) AS total FROM call_logs WHERE artifact_relpath IS NOT NULL"
    )
    .get() as { total: number | null } | undefined;
  return Number(row?.total ?? 0);
}

/** One bounded page of the oldest artifact references with their sizes (oldest first). */
export function selectOldestArtifacts(
  limit: number
): Array<{ artifact_relpath: string; artifact_size_bytes: number }> {
  const db = getDbInstance();
  const rows = db
    .prepare(
      `SELECT artifact_relpath, COALESCE(artifact_size_bytes, 0) AS artifact_size_bytes
       FROM call_logs
       WHERE artifact_relpath IS NOT NULL
       ORDER BY timestamp ASC, id ASC
       LIMIT ?`
    )
    .all(limit) as Array<{ artifact_relpath: string; artifact_size_bytes: number }>;
  return rows.map((r) => ({
    artifact_relpath: String(r.artifact_relpath),
    artifact_size_bytes: Number(r.artifact_size_bytes) || 0,
  }));
}
