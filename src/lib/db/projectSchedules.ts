import type { SqliteAdapter } from "./adapters/types.ts";
import {
  deliverySchema,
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
      if (
        schedule.review === undefined &&
        schedule.paused &&
        schedule.last &&
        needsReview(schedule.last)
      )
        schedule.review = {};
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
      AND (json_extract(others.config,'$.lease.phase')='running'
        OR json_type(others.config,'$.review')='object'
        OR (json_type(others.config,'$.review') IS NULL AND json_extract(others.config,'$.paused')=1
          AND (json_extract(others.config,'$.last.status') IN ('blocked','interrupted','waiting_approval')
            OR json_extract(others.config,'$.last.retained')=1)))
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
    row.review ||
    row.lease?.phase !== "pending" ||
    row.owner !== grant.owner ||
    !grantMatches(row.plan, grant, now) ||
    now >= row.lease.started + row.plan.deadline * 1000
  )
    return null;
  return saveSchedule(
    db,
    row,
    {
      ...row,
      catchup: row.lease.dry && row.catchup,
      lease: { ...row.lease, worker: process.pid, phase: "running" },
    },
    true
  );
}

function needsReview(result: ProjectResult) {
  return (
    !!result.retained || ["blocked", "interrupted", "waiting_approval"].includes(result.status)
  );
}

function finalized(
  row: Schedule,
  result: ProjectResult,
  now: number,
  abandoned: boolean
): Schedule {
  const lease = row.lease!;
  const { fingerprint, ...details } = resultSchema.parse(result);
  const success = details.status === "completed" && !lease.dry;
  const report = {
    ...details,
    id: lease.id,
    at: now,
    started: lease.started,
    dry: lease.dry,
    noChange:
      success && row.plan.notify === "changes" && !!fingerprint && row.baseline === fingerprint,
  };
  const review = needsReview(report)
    ? { worker: abandoned ? lease.worker : undefined, controller: lease.controller }
    : null;
  return {
    ...row,
    last: report,
    lease: null,
    unreported: true,
    paused: row.paused || !!review,
    review,
    baseline: success ? (fingerprint ?? null) : row.baseline,
    history: [report, ...row.history].slice(0, 20),
  };
}

function ownsRun(current: Schedule, expected: Schedule) {
  const lease = current.lease;
  return (
    current.id === expected.id &&
    current.revision === expected.revision &&
    lease?.phase === "running" &&
    lease.id === expected.lease?.id &&
    lease.started === expected.lease.started &&
    lease.worker === expected.lease.worker &&
    lease.controller === expected.lease.controller
  );
}

// A pause increments the sequence but keeps the current writer. Only retry
// the write, never the operation that produced the result.
export function finishLease(
  db: ProjectDb,
  row: Schedule,
  result: ProjectResult,
  now: number,
  abandoned = false
): Schedule | null {
  if (!row.lease) throw new Error("Missing project lease");
  const late = now >= row.lease.started + row.plan.deadline * 1000;
  if (late && row.lease.phase === "running" && !abandoned && result.status !== "interrupted")
    return null;
  const completed = saveSchedule(db, row, finalized(row, result, now, abandoned));
  if (completed || row.lease.phase !== "running") return completed;
  const current = readSchedules(db, row.owner).find((saved) => ownsRun(saved, row));
  if (!current) return null;
  return saveSchedule(db, current, finalized(current, result, now, abandoned));
}

// Store summaries separately from dispatch state. This outbox contains no
// prompt, path or connection details and survives a failed inbox write.
export function queueDelivery(db: ProjectDb, row: Schedule, resolved = false) {
  if (!row.last) return;
  const {
    owner,
    project,
    last,
    plan: { notify, destination },
  } = row;
  const entry = deliverySchema.parse({
    owner,
    project,
    last,
    plan: { notify, destination },
    resolved,
  });
  db.prepare(
    "INSERT OR REPLACE INTO key_value(namespace,key,value) VALUES('projectDeliveries',?,?)"
  ).run(owner + ":" + last.id, JSON.stringify(entry));
}

export function pendingDeliveries(db: ProjectDb, limit = 64) {
  return db
    .prepare<{ key: string; value: string }>(
      "SELECT key,value FROM key_value WHERE namespace='projectDeliveries' ORDER BY rowid LIMIT ?"
    )
    .all(limit);
}

export function completeDelivery(
  db: ProjectDb,
  entry: { key: string; value: string },
  sent: boolean
) {
  if (sent)
    db.prepare(
      "DELETE FROM key_value WHERE namespace='projectDeliveries' AND key=? AND value=?"
    ).run(entry.key, entry.value);
  else
    db.prepare(
      "INSERT OR REPLACE INTO key_value(namespace,key,value) SELECT namespace,key,value FROM key_value WHERE namespace='projectDeliveries' AND key=? AND value=?"
    ).run(entry.key, entry.value);
}
