/**
 * Opt-in config hash sync for the file -> database writer (OMNIROUTE_CONFIG_HASH_SYNC=1, default off).
 *
 * `runJsonMigration` (the settings JSON import and the db.json auto-migration) overwrites combos
 * blindly. With the flag on, each combo keeps a SHA-256 of its normalised fields (key order, ids of
 * time and sort position ignored) in `key_value` namespace `configHash`, recorded at every sync. On
 * the next import:
 * - no database row: the file is written (`file-to-db`);
 * - database hash equals the file hash: nothing to do (`in-sync`), unless the file alone moved the
 *   combo, and then only its position is written (`order-to-db`);
 * - database hash equals the recorded baseline, so only the file changed: the file is written;
 * - otherwise the database copy was edited since the last sync, or there is no baseline to prove
 *   the file is newer: the database copy is kept (`db-kept`), because overwriting could lose an edit.
 * Combo names are unique, so a write also replaces the combo of another id that has the same name.
 * That copy has to be unchanged since its last sync too.
 * Every decision is logged by id and direction. Config content is never logged.
 *
 * No migration: the hashes live in the existing `key_value` table. Combos only: other imported
 * entities keep the file-wins behaviour (see the PR body).
 */

import { createHash } from "node:crypto";
import type { SqliteAdapter } from "../adapters/types";

const NAMESPACE = "configHash";
const IGNORED_FIELDS = new Set(["createdAt", "updatedAt", "sortOrder"]);

export type SyncDirection = "file-to-db" | "in-sync" | "order-to-db" | "db-kept";
export type ComboSync = { direction: SyncDirection; fileHash: string };

type StoredCombo = { id: string; data?: string; sort_order?: number };
type Baseline = { hash?: unknown; sortOrder?: unknown };

export function isConfigHashSyncEnabled(env = process.env): boolean {
  return ["1", "true", "yes"].includes(String(env.OMNIROUTE_CONFIG_HASH_SYNC).trim());
}

function canonical(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .filter(([key]) => !IGNORED_FIELDS.has(key))
        .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
        .map(([key, v]) => [key, canonical(v)])
    );
  }
  return value;
}

/** SHA-256 of the normalised fields: key order and the time and sort fields do not count. */
export function configHash(record: Record<string, unknown>): string {
  return createHash("sha256")
    .update(JSON.stringify(canonical(record)))
    .digest("hex");
}

function readBaseline(db: SqliteAdapter, id: string): Baseline | null {
  const row = db
    .prepare("SELECT value FROM key_value WHERE namespace = ? AND key = ?")
    .get(NAMESPACE, `combo:${id}`) as { value?: string } | undefined;
  if (!row?.value) return null;
  try {
    const parsed: unknown = JSON.parse(row.value);
    return parsed && typeof parsed === "object" ? (parsed as Baseline) : null;
  } catch {
    return null;
  }
}

/** Record what the file held at this sync: the baseline of the next decision. */
export function recordComboSync(
  db: SqliteAdapter,
  combo: Record<string, unknown>,
  hash: string
): void {
  db.prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)").run(
    NAMESPACE,
    `combo:${String(combo.id)}`,
    JSON.stringify({ hash, sortOrder: combo.sortOrder })
  );
}

function storedHash(row: StoredCombo): string | null {
  try {
    return configHash(JSON.parse(String(row.data)));
  } catch {
    return null;
  }
}

function isUnchangedSinceSync(db: SqliteAdapter, row: StoredCombo): boolean {
  const hash = storedHash(row);
  return hash !== null && hash === readBaseline(db, row.id)?.hash;
}

function chooseDirection(
  db: SqliteAdapter,
  combo: Record<string, unknown>,
  fileHash: string
): SyncDirection {
  const rows = db
    .prepare("SELECT id, data, sort_order FROM combos WHERE id = ? OR name = ?")
    .all(String(combo.id), String(combo.name)) as StoredCombo[];
  const row = rows.find((candidate) => candidate.id === String(combo.id));
  if (row && storedHash(row) === fileHash) {
    const fileMovedIt =
      row.sort_order !== combo.sortOrder && row.sort_order === readBaseline(db, row.id)?.sortOrder;
    return fileMovedIt ? "order-to-db" : "in-sync";
  }
  return rows.every((stored) => isUnchangedSinceSync(db, stored)) ? "file-to-db" : "db-kept";
}

/** Decide the direction for one combo and log it. The caller writes the entry on `file-to-db`. */
export function decideComboSync(db: SqliteAdapter, combo: Record<string, unknown>): ComboSync {
  const fileHash = configHash(combo);
  const direction = chooseDirection(db, combo, fileHash);
  const note =
    direction === "db-kept"
      ? " (the database copy changed since the last sync, or has no recorded baseline; the file entry is ignored)"
      : "";
  console.log(`[CONFIG_SYNC] combo ${String(combo.id)}: direction=${direction}${note}`);
  return { direction, fileHash };
}

/** Every direction but `file-to-db`: the content in the database stays. */
export function keepDatabaseCombo(
  db: SqliteAdapter,
  combo: Record<string, unknown>,
  sync: ComboSync
): void {
  if (sync.direction === "db-kept") return;
  if (sync.direction === "order-to-db") {
    const id = String(combo.id);
    const row = db.prepare("SELECT data FROM combos WHERE id = ?").get(id) as { data: string };
    const data = { ...JSON.parse(row.data), sortOrder: combo.sortOrder };
    db.prepare("UPDATE combos SET data = ?, sort_order = ? WHERE id = ?").run(
      JSON.stringify(data),
      combo.sortOrder,
      id
    );
  }
  recordComboSync(db, combo, sync.fileHash);
}
