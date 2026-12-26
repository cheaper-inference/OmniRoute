import { z } from "zod";
import { getDbInstance } from "./core";
import type { SqliteAdapter } from "./adapters/types";
import {
  normalizeQuarantineOrigin,
  resolveQuarantineOrigin,
  isQuarantineNodeProvider,
} from "./securityQuarantineOrigin";
import {
  quarantineIdSchema,
  securityQuarantineLockSchema,
  SecurityQuarantineError,
  isSecurityQuarantineError,
  QuarantineInputError,
} from "@omniroute/open-sse/services/securityQuarantine.ts";

const connectionSchema = z.object({
  id: quarantineIdSchema,
  provider: z.string().min(1),
  is_active: z.number().nullable(),
  provider_specific_data: z.string().nullable(),
});
const dataSchema = z.object({ baseUrl: z.unknown().optional() }).passthrough();
const nodeSchema = z.object({ id: z.string(), base_url: z.string().nullable() });
export const memberSchema = z.object({
  connection_id: quarantineIdSchema,
  origin: z.string().min(1).max(2048),
  provider_at_lock: z.string().min(1),
  was_active: z.union([z.literal(0), z.literal(1)]),
});
export type QuarantineConnection = z.infer<typeof connectionSchema>;

/**
 * The adapter a quarantine action runs on.
 *
 * A hold has to survive a crash and be visible to a second process, so the store has to
 * be a file that takes a real write lock: an in-memory database has no ledger to share,
 * and the sql.js driver keeps the file in memory and flushes it later, which cannot hold
 * a lock across processes.
 */
export function quarantineDb(): SqliteAdapter {
  const db = getDbInstance();
  if (db.driver === "sql.js" || !db.name || db.name === ":memory:") {
    throw new SecurityQuarantineError("unsupported_storage");
  }
  return db;
}

export function withQuarantineStorage<T>(operation: () => T): T {
  try {
    return operation();
  } catch (error) {
    if (isSecurityQuarantineError(error) || error instanceof QuarantineInputError) throw error;
    throw new SecurityQuarantineError("storage_unavailable");
  }
}

export function rawQuarantineConnection(
  db: SqliteAdapter,
  id: string
): QuarantineConnection | null {
  const row = db
    .prepare(
      "SELECT id, provider, is_active, provider_specific_data FROM provider_connections WHERE id = ?"
    )
    .get(id);
  return row ? connectionSchema.parse(row) : null;
}

export function rawQuarantineConnections(db: SqliteAdapter): QuarantineConnection[] {
  return z
    .array(connectionSchema)
    .parse(
      db
        .prepare(
          "SELECT id, provider, is_active, provider_specific_data FROM provider_connections ORDER BY id"
        )
        .all()
    );
}

export function quarantineNodes(db: SqliteAdapter) {
  return z
    .array(nodeSchema)
    .parse(db.prepare("SELECT id, base_url FROM provider_nodes ORDER BY id").all())
    .map((row) => ({ id: row.id, baseUrl: row.base_url }));
}

export function storedQuarantineSource(
  row: QuarantineConnection,
  nodes: ReturnType<typeof quarantineNodes>
) {
  const data = dataSchema.parse(
    row.provider_specific_data === null ? {} : JSON.parse(row.provider_specific_data)
  );
  const explicit = data.baseUrl;
  const supplied = explicit !== undefined && explicit !== null && explicit !== "";
  if (supplied && !normalizeQuarantineOrigin(explicit)) {
    throw new SecurityQuarantineError("invalid_base_url");
  }
  const origin = resolveQuarantineOrigin(
    { provider: row.provider, providerSpecificData: data },
    nodes
  );
  if (!origin && isQuarantineNodeProvider(row.provider)) {
    throw new SecurityQuarantineError("target_missing");
  }
  return origin;
}

export function findOriginLock(db: SqliteAdapter, origin: string) {
  const row = db
    .prepare(
      "SELECT origin, incident_id AS incidentId, locked_at_ms AS lockedAtMs FROM security_origin_locks WHERE origin = ?"
    )
    .get(origin);
  return row ? securityQuarantineLockSchema.parse(row) : null;
}

export function findStickyLock(db: SqliteAdapter, connectionId: string) {
  const row = db
    .prepare(
      `SELECT l.origin, l.incident_id AS incidentId, l.locked_at_ms AS lockedAtMs
    FROM security_connection_locks m JOIN security_origin_locks l ON l.origin = m.origin
    WHERE m.connection_id = ? ORDER BY l.locked_at_ms, l.origin LIMIT 1`
    )
    .get(connectionId);
  return row ? securityQuarantineLockSchema.parse(row) : null;
}

/** The migration that creates the membership ledger, as recorded in the run ledger. */
const QUARANTINE_LEDGER_VERSION = "20261212022120";

/**
 * Whether this database ever applied the quarantine migrations.
 *
 * The answer comes from the migration ledger rather than from the error a missing
 * table produces: a database that never migrated has nothing locked (cloud mode
 * runs an in-memory store), while a migrated database that cannot answer the
 * membership query is broken and must refuse the write.
 */
function quarantineLedgerApplied(db: {
  prepare(sql: string): { get(...params: unknown[]): unknown };
}): boolean {
  try {
    const row = db
      .prepare("SELECT 1 AS present FROM _omniroute_migrations WHERE version = ? LIMIT 1")
      .get(QUARANTINE_LEDGER_VERSION);
    return row !== undefined;
  } catch (error) {
    // Only a database without a migration ledger at all never migrated; anything
    // else (a locked or unreadable ledger) must not be read as "no members".
    const message = error instanceof Error ? error.message : "";
    return !/no such table: _omniroute_migrations/i.test(message);
  }
}

/**
 * Whether this connection is held by any origin.
 *
 * Takes the caller's adapter on purpose: the write paths call this inside their own
 * transaction, and passing the adapter keeps the membership read on the same handle as
 * the write it guards rather than reaching for the process singleton behind their back.
 */
export function hasQuarantineMembership(
  db: { prepare(sql: string): { get(...params: unknown[]): unknown } },
  connectionId: string
): boolean {
  if (!quarantineLedgerApplied(db)) return false;
  try {
    const row = db
      .prepare("SELECT 1 AS present FROM security_connection_locks WHERE connection_id = ? LIMIT 1")
      .get(connectionId);
    if (row === undefined) return false;
    z.object({ present: z.literal(1) }).parse(row);
    return true;
  } catch {
    // The ledger says the feature is installed, so a read that cannot answer is
    // breakage: refusing the write must not be confused with "no members".
    throw new SecurityQuarantineError("storage_unavailable");
  }
}

export function outstandingMembers(db: SqliteAdapter, connectionId: string) {
  return z
    .array(memberSchema)
    .parse(
      db
        .prepare(
          "SELECT connection_id, origin, provider_at_lock, was_active FROM security_connection_locks WHERE connection_id = ? ORDER BY origin"
        )
        .all(connectionId)
    );
}
