import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { digest, type Run } from "./scope.ts";

export function withStorage<T>(dir: string, read: (db: DatabaseSync) => T) {
  const db = new DatabaseSync(join(dir, "storage.sqlite"), { readOnly: true });
  try {
    return read(db);
  } finally {
    db.close();
  }
}

// A launch id by itself is never an identity. Validate the active tool and its key locally.
export function principal(db: DatabaseSync, launch: string, now: number) {
  const row = db
    .prepare(
      "SELECT parent_key_id FROM launch_sessions WHERE id=? AND tool_id='claude' AND revoked_at IS NULL AND expires_at>?"
    )
    .get(launch, new Date(now).toISOString());
  const key = row?.parent_key_id;
  return typeof key === "string" && key
    ? digest(JSON.stringify([key, process.getuid?.(), process.env.CLAUDE_CONFIG_DIR ?? ""]))
    : null;
}
export function watermark(db: DatabaseSync) {
  return Number(db.prepare("SELECT coalesce(max(id),0) AS n FROM usage_history").get()?.n ?? 0);
}
export function meter(db: DatabaseSync, run: Run, launch: string) {
  // Keep earlier launches attributable after a restart. Only the current
  // owner's Claude launches may contribute, and no raw launch ID enters the ledger.
  for (const source of [...run.previous, run]) meterSource(db, run, source, launch);
}

function meterSource(
  db: DatabaseSync,
  run: Run,
  source: Pick<Run, "cursor" | "meterFrom" | "launch">,
  launch: string
) {
  const old = source.launch !== digest(launch);
  const id = old ? previousLaunch(db, launch, source.launch) : launch;
  if (!id) {
    run.usageGap = true;
    return;
  }
  const rows = db
    .prepare(
      "SELECT u.id,u.tokens_input,u.tokens_output,u.usage_provenance FROM usage_history u " +
        "JOIN agent_sessions a ON u.agent_session_id=a.id AND a.api_key_id=u.api_key_id " +
        "JOIN launch_sessions l ON a.client_session_id=l.id AND l.parent_key_id=u.api_key_id " +
        "WHERE l.id=? AND l.tool_id='claude' AND a.client='claude' AND u.id>? AND u.timestamp>=? ORDER BY u.id LIMIT 501"
    )
    .all(id, source.cursor, new Date(source.meterFrom).toISOString());
  if (rows.length > 500) run.usageGap = true;
  for (const row of rows) {
    if (Number(row.id) <= source.cursor) continue;
    source.cursor = Number(row.id);
    const input = row.tokens_input,
      output = row.tokens_output;
    if (
      row.usage_provenance !== "reported" ||
      typeof input !== "number" ||
      typeof output !== "number" ||
      input < 0 ||
      output < 0 ||
      !Number.isSafeInteger(input + output)
    ) {
      run.usageGap = true;
      continue;
    }
    // Both totals are inclusive. Cache and reasoning counters are breakdowns.
    run.tokens += input + output;
    run.receipts++;
  }
}

function previousLaunch(db: DatabaseSync, active: string, hash: string) {
  const candidates = db
    .prepare(
      "SELECT prior.id FROM launch_sessions prior JOIN launch_sessions current ON prior.parent_key_id=current.parent_key_id " +
        "WHERE current.id=? AND prior.tool_id='claude' ORDER BY prior.rowid DESC LIMIT 512"
    )
    .all(active);
  return candidates
    .map((row) => row.id)
    .find((id): id is string => typeof id === "string" && digest(id) === hash);
}
