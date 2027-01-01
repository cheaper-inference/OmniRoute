import { opaqueTokenFingerprint } from "@omniroute/open-sse/utils/opaqueTokenFingerprint.ts";
import type { SqliteAdapter } from "./adapters/types";
import { getDbInstance } from "./core";

const namespace = "minimax-h3-submission";
const retentionMs = 24 * 60 * 60 * 1000;

function claimNative(db: SqliteAdapter, claim: () => boolean) {
  const journal = db.pragma("journal_mode", { simple: true });
  if (typeof journal !== "string" || !["wal", "delete", "truncate", "persist"].includes(journal)) {
    throw new Error("H3 idempotency requires a durable journal");
  }

  // SQLite evaluates bare PRAGMA synchronous at prepare time. Use the table-valued
  // form for live reads and exec for writes, since bun:sqlite caches queries.
  const sync = db.prepare<{ synchronous: number }>("SELECT synchronous FROM pragma_synchronous");
  const previous = sync.get()?.synchronous;
  if (typeof previous !== "number" || ![0, 1, 2, 3].includes(previous)) {
    throw new Error("Cannot read SQLite synchronous level for H3");
  }
  function setSync(level: number) {
    db.exec(`PRAGMA synchronous = ${level}`);
    if (sync.get()?.synchronous !== level) {
      throw new Error("Cannot set SQLite synchronous level for H3");
    }
  }

  // WAL needs FULL for a sync on each commit. EXTRA also syncs the parent
  // directory when SQLite deletes a rollback journal. Never yield here.
  const required = journal === "wal" ? 2 : 3;
  let claimed = false;
  try {
    if (previous < required) setSync(required);
    db.immediate(() => {
      claimed = claim();
    });
    return claimed;
  } finally {
    if (previous < required) setSync(previous);
  }
}

function claimSqlJs(db: SqliteAdapter, claim: () => boolean) {
  // sql.js skips the directory sync on Windows. Refuse the claim before
  // writing anything when the rename cannot be made durable.
  if (process.platform === "win32" || !db.flush) throw new Error("Cannot persist H3 submission");

  // sql.js implements immediate() with a nestable savepoint and exposes no
  // inTransaction flag. A top-level BEGIN fails before touching an outer
  // transaction, which must never be exported by the synchronous flush.
  db.exec("BEGIN IMMEDIATE");
  let claimed: boolean;
  try {
    claimed = claim();
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
  // A published rename can still be lost on a crash if the directory sync fails.
  if (claimed) db.flush({ strictDirectorySync: true });
  return claimed;
}

/**
 * H3 does not accept idempotency tokens. Keep only opaque request identities,
 * never prompts, images, signed URLs or credentials. A timeout is still a claim.
 * Both headers are independent; changing one must not unlock the other.
 */
export function claimImageSubmission(
  caller: string,
  headers: Headers,
  database?: SqliteAdapter
): boolean {
  const keys: string[] = [];
  for (const name of ["idempotency-key", "x-request-id"]) {
    const value = headers.get(name)?.trim();
    if (value) keys.push(opaqueTokenFingerprint(JSON.stringify([caller, name, value])));
  }
  if (keys.length === 0) return true;

  const db = database ?? getDbInstance();
  // Native immediate() can nest a savepoint. sql.js checks with BEGIN itself.
  const canBegin = db.driver === "sql.js" ? !db.inTransaction : db.inTransaction === false;
  if (!db.name || db.name === ":memory:" || !canBegin) {
    throw new Error("H3 idempotency requires a durable transaction");
  }
  const claim = () => {
    const now = Date.now();
    db.prepare("DELETE FROM key_value WHERE namespace = ? AND CAST(value AS INTEGER) <= ?").run(
      namespace,
      now
    );
    const exists = db.prepare("SELECT 1 FROM key_value WHERE namespace = ? AND key = ?");
    if (keys.some((key) => exists.get(namespace, key))) return false;
    const insert = db.prepare("INSERT INTO key_value (namespace, key, value) VALUES (?, ?, ?)");
    for (const key of keys) insert.run(namespace, key, String(now + retentionMs));
    return true;
  };
  return db.driver === "sql.js" ? claimSqlJs(db, claim) : claimNative(db, claim);
}
