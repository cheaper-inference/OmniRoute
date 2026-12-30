import { opaqueTokenFingerprint } from "@omniroute/open-sse/utils/opaqueTokenFingerprint.ts";
import type { SqliteAdapter } from "./adapters/types";
import { getDbInstance } from "./core";

const namespace = "minimax-h3-submission";
const retentionMs = 24 * 60 * 60 * 1000;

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
  if (!db.name || db.name === ":memory:" || db.inTransaction) {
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
  if (db.driver === "sql.js") return claimSqlJs(db, claim);
  let claimed = false;
  db.immediate(() => {
    claimed = claim();
  });
  return claimed;
}
