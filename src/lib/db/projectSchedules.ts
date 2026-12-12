import type { SqliteAdapter } from "./adapters/types.ts";
import {
  grantMatches,
  stateSchema,
  resultSchema,
  type ProjectResult,
  type RunnerGrant,
  type Schedule,
} from "../jobRegistry/projectPlan.ts";

export type ProjectDb = Pick<SqliteAdapter, "prepare" | "transaction">;
type Row = { id: string; config: string };

export function readSchedules(db: ProjectDb, owner?: string): Schedule[] {
  const pattern = owner ? "project:" + owner + ":*" : "project:*:*";
  return db
    .prepare<Row>("SELECT id,config FROM jobs WHERE id GLOB ? ORDER BY created_at DESC")
    .all(pattern)
    .map((row) => {
      const schedule = stateSchema.parse(JSON.parse(row.config));
      if (
        schedule.id !== row.id ||
        !row.id.startsWith("project:" + schedule.owner + ":") ||
        (owner && schedule.owner !== owner)
      )
        throw new Error("Mismatched project schedule");
      return schedule;
    });
}

// The sequence guards every read-modify-write, including a launcher's final
// permission check. SQLite serializes the overlap predicate with the claim.
export function saveSchedule(
  db: ProjectDb,
  previous: Schedule | null,
  next: Schedule,
  claim = false
): Schedule | null {
  const row = stateSchema.parse({ ...next, sequence: (previous?.sequence ?? 0) + 1 });
  const json = JSON.stringify(row);
  if (!previous) {
    db.prepare("INSERT INTO jobs(id,type,cron,enabled,config) VALUES(?, 'cron', ?, ?, ?)").run(
      row.id,
      row.plan.cron,
      Number(!row.paused),
      json
    );
    return row;
  }
  if (previous.id !== row.id || previous.owner !== row.owner)
    throw new Error("Cannot transfer project schedule");
  const result = db
    .prepare(
      `UPDATE jobs SET cron=?,enabled=?,config=?,updated_at=datetime('now')
    WHERE id=? AND json_extract(config,'$.sequence')=?
    AND (?=0 OR NOT EXISTS (
      SELECT 1 FROM jobs AS others WHERE others.id GLOB 'project:*:*'
      AND json_extract(others.config,'$.plan.project')=?
      AND json_extract(others.config,'$.lease.phase')='running'
    ))`
    )
    .run(
      row.plan.cron,
      Number(!row.paused),
      json,
      row.id,
      previous.sequence,
      Number(claim),
      row.plan.project
    );
  return result.changes === 1 ? row : null;
}

export function removeSchedule(db: ProjectDb, row: Schedule) {
  return (
    db
      .prepare("DELETE FROM jobs WHERE id=? AND json_extract(config,'$.sequence')=?")
      .run(row.id, row.sequence).changes === 1
  );
}

export function claimLease(db: ProjectDb, row: Schedule, grant: RunnerGrant, now: number) {
  if (
    row.paused ||
    row.lease?.phase !== "pending" ||
    row.owner !== grant.owner ||
    !grantMatches(row.plan, grant, now) ||
    now >= row.lease.started + row.plan.deadline * 1000
  )
    return null;
  return saveSchedule(db, row, { ...row, lease: { ...row.lease, phase: "running" } }, true);
}

export function finishLease(db: ProjectDb, row: Schedule, result: ProjectResult, now: number) {
  if (!row.lease) throw new Error("Missing project lease");
  const { fingerprint, ...details } = resultSchema.parse(result);
  const success = details.status === "completed" && !row.lease.dry;
  const report = {
    ...details,
    id: row.lease.id,
    at: now,
    started: row.lease.started,
    dry: row.lease.dry,
    noChange:
      success && row.plan.notify === "changes" && !!fingerprint && row.baseline === fingerprint,
  };
  const paused =
    row.paused || !!report.retained || ["interrupted", "waiting_approval"].includes(report.status);
  return saveSchedule(db, row, {
    ...row,
    last: report,
    lease: null,
    unreported: true,
    paused,
    baseline: success ? (fingerprint ?? null) : row.baseline,
    history: [report, ...row.history].slice(0, 20),
  });
}
