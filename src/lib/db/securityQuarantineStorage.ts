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

export function hasQuarantineMembership(
  db: { prepare(sql: string): { get(...params: unknown[]): unknown } },
  connectionId: string
): boolean {
  return withQuarantineStorage(() => {
    const row = db
      .prepare("SELECT 1 AS present FROM security_connection_locks WHERE connection_id = ? LIMIT 1")
      .get(connectionId);
    if (row === undefined) return false;
    return z.object({ present: z.literal(1) }).parse(row).present === 1;
  });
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
