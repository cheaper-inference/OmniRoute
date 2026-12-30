import { opaqueTokenFingerprint } from "@omniroute/open-sse/utils/opaqueTokenFingerprint.ts";
import { getDbInstance } from "./core";

const namespace = "minimax-h3-submission";
const retentionMs = 24 * 60 * 60 * 1000;

/**
 * H3 does not accept idempotency tokens. Keep only opaque request identities,
 * never prompts, images, signed URLs or credentials. A timeout is still a claim.
 * Both headers are independent; changing one must not unlock the other.
 */
export function claimImageSubmission(caller: string, headers: Headers): boolean {
  const keys: string[] = [];
  for (const name of ["idempotency-key", "x-request-id"]) {
    const value = headers.get(name)?.trim();
    if (value) keys.push(opaqueTokenFingerprint(JSON.stringify([caller, name, value])));
  }
  if (keys.length === 0) return true;

  const db = getDbInstance();
  if (db.driver === "sql.js" || !db.name || db.name === ":memory:" || db.inTransaction) {
    throw new Error("H3 idempotency requires a durable transaction");
  }
  let claimed = false;
  db.immediate(() => {
    const now = Date.now();
    db.prepare("DELETE FROM key_value WHERE namespace = ? AND CAST(value AS INTEGER) <= ?").run(
      namespace,
      now
    );
    const exists = db.prepare("SELECT 1 FROM key_value WHERE namespace = ? AND key = ?");
    if (keys.some((key) => exists.get(namespace, key))) return;
    const insert = db.prepare("INSERT INTO key_value (namespace, key, value) VALUES (?, ?, ?)");
    for (const key of keys) insert.run(namespace, key, String(now + retentionMs));
    claimed = true;
  });
  return claimed;
}
