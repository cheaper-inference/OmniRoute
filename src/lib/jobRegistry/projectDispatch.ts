import { createHash, randomUUID } from "node:crypto";
import { z } from "zod";
import { recordRun, pruneRuns } from "../db/jobRegistryDb";
import {
  finishLease,
  readSchedules,
  removeSchedule,
  saveSchedule,
  type ProjectDb,
} from "../db/projectSchedules";
import { grantMatches, planSchema, scheduleTimes, scopeId, type Schedule } from "./projectPlan";
import { publishReport, readGrants } from "./projectInbox";
export { claimLease, finishLease } from "../db/projectSchedules";

const reference = z.object({ id: z.string().max(80), revision: z.number().int().positive() });
export const mutationSchema = z.discriminatedUnion("action", [
  reference
    .partial()
    .extend({ action: z.literal("save"), plan: planSchema, approved: z.literal(true) })
    .strict(),
  reference.extend({ action: z.enum(["pause", "test"]) }).strict(),
  reference.extend({ action: z.enum(["resume", "remove"]), approved: z.literal(true) }).strict(),
]);

function requireChange<T>(row: T | null): T {
  if (!row) throw new Error("Schedule changed");
  return row;
}
function prepare(row: Schedule, now: number, dry: boolean): Schedule {
  const id = dry
    ? randomUUID().replaceAll("-", "")
    : createHash("sha256")
        .update(row.id + "@" + row.next)
        .digest("hex")
        .slice(0, 32);
  return {
    ...row,
    lease: { id, at: dry ? now : row.next, started: now, phase: "pending", dry },
    next: dry ? row.next : scheduleTimes(row.plan.cron, row.plan.timezone, now)[0],
    catchup: false,
  };
}

function assertEditable(action: z.infer<typeof mutationSchema>, existing?: Schedule) {
  if (action.id !== undefined && (!existing || existing.revision !== action.revision))
    throw new Error("Stale schedule");
  if (existing?.unreported || (existing?.lease && action.action !== "pause"))
    throw new Error("Run pending");
}
function storePlan(
  db: ProjectDb,
  owner: string,
  now: number,
  plan: Schedule["plan"],
  grants: ReturnType<typeof readGrants>,
  existing?: Schedule
) {
  const grant = requireChange(
    grants.find((candidate) => grantMatches(plan, candidate, now)) ?? null
  );
  return requireChange(
    saveSchedule(db, existing ?? null, {
      id: existing?.id ?? "project:" + owner + ":" + randomUUID().replaceAll("-", ""),
      owner,
      project: grant.label,
      plan,
      revision: (existing?.revision ?? 0) + 1,
      sequence: 1,
      approvedAt: now,
      next: scheduleTimes(plan.cron, plan.timezone, now)[0],
      paused: existing?.paused ?? false,
      catchup: false,
      lease: null,
      unreported: false,
      baseline: null,
      last: null,
      history: existing?.history ?? [],
    })
  );
}
export function changeSchedule(
  db: ProjectDb,
  data: string,
  owner: string,
  input: unknown,
  now: number
): Schedule | null {
  scopeId.parse(owner);
  const action = mutationSchema.parse(input);
  const rows = readSchedules(db, owner);
  const existing = rows.find((row) => row.id === action.id);
  assertEditable(action, existing);
  const grants = readGrants(data, owner, now);
  if (action.action === "save") {
    if (!existing && rows.length >= 64) throw new Error("Project schedule limit");
    return storePlan(db, owner, now, action.plan, grants, existing);
  }
  const row = requireChange(existing ?? null);
  if (action.action === "remove") {
    if (!removeSchedule(db, row)) throw new Error("Schedule changed");
    return null;
  }
  if (action.action === "pause") {
    return requireChange(
      saveSchedule(db, row, {
        ...row,
        paused: true,
        lease: row.lease?.phase === "pending" ? null : row.lease,
      })
    );
  }
  if (!grants.some((candidate) => grantMatches(row.plan, candidate, now)))
    throw new Error("Runner unavailable");
  if (action.action === "resume") {
    if (!row.paused) throw new Error("Already running");
    return requireChange(
      saveSchedule(db, row, {
        ...row,
        paused: false,
        catchup: false,
        approvedAt: now,
        next: scheduleTimes(row.plan.cron, row.plan.timezone, now)[0],
      })
    );
  }
  if (row.paused) throw new Error("Schedule paused");
  return requireChange(saveSchedule(db, row, prepare(row, now, true)));
}

// Publish before acknowledging. Replaying after a crash is idempotent by run ID.
// The acknowledgement and history insert commit in one SQLite transaction.
function acknowledge(db: ProjectDb, data: string, row: Schedule): Schedule | null {
  const last = row.last;
  if (!last || !row.unreported) return row;
  publishReport(data, row);
  return db.transaction(() => {
    const ack = saveSchedule(db, row, { ...row, unreported: false });
    if (!ack) return null;
    recordRun(row.id, last.status === "completed" ? "success" : "failure", {
      startedAt: new Date(last.started).toISOString(),
      durationMs: Math.max(0, last.at - last.started),
      errorMessage: last.reason,
      recordsAffected: last.changedFiles,
    });
    pruneRuns(row.id);
    return ack;
  })();
}

function expireLease(db: ProjectDb, row: Schedule, now: number) {
  if (!row.lease) return null;
  if (now < row.lease.started + row.plan.deadline * 1000 + 5000) return null;
  return finishLease(
    db,
    row,
    row.lease.phase === "running"
      ? { status: "interrupted", reason: "review" }
      : { status: "skipped", reason: "offline" },
    now
  );
}
function dispatch(db: ProjectDb, data: string, row: Schedule, now: number) {
  if (row.lease) return expireLease(db, row, now);
  if (row.paused || row.next > now) return null;
  const online = readGrants(data, row.owner, now).some((grant) =>
    grantMatches(row.plan, grant, now)
  );
  if (!online && row.catchup) return null;
  const missed = now - row.next >= 60000;
  if (!online || (missed && row.plan.missed === "skip")) {
    const candidate = prepare(row, now, false);
    const catchup = row.plan.missed === "once";
    // Keep the missed occurrence distinct from a deferred single catch-up.
    if (catchup) candidate.lease!.id = randomUUID().replaceAll("-", "");
    return finishLease(
      db,
      { ...candidate, catchup, next: catchup ? row.next : candidate.next },
      { status: "skipped", reason: online ? "missed" : "offline" },
      now
    );
  }
  return saveSchedule(db, row, prepare(row, now, false));
}

export function sweepProjects(db: ProjectDb, data: string, now: number) {
  let changes = 0;
  for (const saved of readSchedules(db)) {
    try {
      const row = acknowledge(db, data, saved);
      if (!row) continue;
      const updated = dispatch(db, data, row, now);
      if (updated) {
        changes++;
        acknowledge(db, data, updated);
      }
    } catch {
      // A busy inbox or concurrent write must not prevent another owner's run.
      console.warn(new Date(now).toISOString(), "WARNING", "Project schedule update deferred");
    }
  }
  return changes;
}
