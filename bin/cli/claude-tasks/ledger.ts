import {
  chmodSync,
  existsSync,
  lstatSync,
  mkdirSync,
  realpathSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { basename, isAbsolute, join, relative, sep } from "node:path";
import { randomUUID } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { publishActivity, reconcileHold } from "./activity.ts";
import { runSchema, digest, type Run } from "./scope.ts";

export type Ledger = {
  run?: Run;
  session?: string;
  actor?: string;
  project: string;
  root: string;
  dir: string;
  healthy: boolean;
  dirty: boolean;
};
export const terminal = (run: Run) => run.state === "verified" || run.state === "cancelled";
export function summary(run: Run | undefined, root: string, now: number, healthy = true) {
  return {
    project:
      basename(root)
        .replace(/[\\/:\p{C}]/gu, "_")
        .slice(0, 100) || "Project",
    runId: run?.id ?? "",
    controller: "checklist",
    state: run?.state ?? "inactive",
    reason: run?.reason ?? "ready",
    updatedAt: now,
    deadline: run?.deadline ?? 0,
    healthy,
    ...totals(run),
  };
}
export function report(run: Run | undefined, root: string, now: number) {
  return {
    ...summary(run, root, now),
    owner: run?.owner.slice(0, 12),
    lastVerified: run?.lastVerified,
    timeLeftMs: run ? Math.max(0, run.deadline - now) : 0,
    limits: run?.limits,
    scopeRevision: run?.scopeRevision,
    warning: run && run.tokens >= run.limits.tokens * 0.8,
    reportedMinimum: run?.tokens,
    requests: run?.receipts,
    foreground: "unconfirmed",
    inFlightUsage: "may arrive late",
    pendingTools: Object.keys(run?.pending ?? {}).length,
    children: run?.children.length,
    changes: run?.changes,
    items:
      run?.items.map((i) => ({
        id: i.id,
        status: i.status,
        check: i.kind,
        depends: i.depends,
        revision: i.revision,
        blocker: i.blocker,
        evidence: i.evidence?.ref.slice(0, 16),
      })) ?? [],
  };
}

function directory(dir: string, root: string) {
  const folder = join(dir, "claude-tasks");
  const rel = relative(root, folder);
  if (!isAbsolute(dir) || (!isAbsolute(rel) && rel !== ".." && !rel.startsWith(".." + sep)))
    throw new Error("invalid_location");
  mkdirSync(folder, { recursive: true, mode: 0o700 });
  const actual = realpathSync(folder);
  const local = relative(root, actual);
  if (
    lstatSync(folder).isSymbolicLink() ||
    (!isAbsolute(local) && local !== ".." && !local.startsWith(".." + sep))
  )
    throw new Error("invalid_location");
  if (process.platform !== "win32") chmodSync(folder, 0o700);
  return actual;
}

// BEGIN IMMEDIATE limits each workspace to one writer. A killed process releases the lock
// and SQLite restores the last committed generation on the next open.
export function transaction<T>(
  dir: string,
  cwd: string,
  launch: string,
  now: number,
  mutate: (slot: Ledger, db: DatabaseSync) => T
) {
  const root = realpathSync(cwd);
  const folder = directory(dir, root);
  const filename = join(folder, "ledger.sqlite");
  if (existsSync(filename) && !lstatSync(filename).isFile()) throw new Error("invalid_store");
  const db = new DatabaseSync(filename);
  try {
    if (process.platform !== "win32") chmodSync(filename, 0o600);
    db.exec(
      "PRAGMA busy_timeout=800; BEGIN IMMEDIATE; CREATE TABLE IF NOT EXISTS runs(project TEXT PRIMARY KEY,body TEXT NOT NULL); CREATE TABLE IF NOT EXISTS bindings(launch TEXT PRIMARY KEY,session TEXT NOT NULL,created INTEGER NOT NULL)"
    );
    const project = digest(root);
    const row = db.prepare("SELECT body FROM runs WHERE project=?").get(project);
    const run = row ? runSchema.parse(JSON.parse(String(row.body))) : undefined;
    if (run && run.project !== project) throw new Error("invalid_store");
    const binding = db.prepare("SELECT session FROM bindings WHERE launch=?").get(launch);
    const slot: Ledger = {
      run,
      project,
      root,
      dir,
      session: binding ? String(binding.session) : undefined,
      healthy: true,
      dirty: false,
    };
    const result = mutate(slot, db);
    if (slot.dirty && slot.run) {
      slot.run.revision++;
      db.prepare("INSERT OR REPLACE INTO runs(project,body) VALUES(?,?)").run(
        project,
        JSON.stringify(runSchema.parse(slot.run))
      );
    }
    commit(db, slot, run, launch, now);
    if (slot.dirty) {
      try {
        const temp = join(folder, randomUUID() + ".tmp");
        writeFileSync(temp, JSON.stringify(summary(slot.run, root, now, slot.healthy)), {
          mode: 0o600,
          flag: "wx",
        });
        renameSync(temp, join(folder, "status.json"));
      } catch {
        // The dashboard mirror is disposable. Its failure must never undo cancellation.
        process.stderr.write(
          new Date().toISOString() + " WARNING persistent tasks: status unavailable\n"
        );
      }
    }
    return result;
  } finally {
    db.close();
  }
}

function commit(db: DatabaseSync, slot: Ledger, run: Run | undefined, launch: string, now: number) {
  if (run && slot.run !== run) reconcileHold(slot.dir, run);
  if (slot.run && (slot.dirty || !launch)) reconcileHold(slot.dir, slot.run);
  db.exec("COMMIT");
  if (
    slot.healthy &&
    slot.run &&
    (!launch ||
      (slot.run.launch === launch &&
        slot.run.session === slot.session &&
        slot.run.owner === slot.actor))
  )
    publishActivity(slot.dir, slot.run, now);
}

function totals(run: Run | undefined) {
  return {
    verified: run?.items.filter((i) => i.status === "verified").length ?? 0,
    total: run?.items.length ?? 0,
    followUps: run?.followUps ?? 0,
    maxFollowUps: run?.limits.turns ?? 6,
    tokens: run?.receipts && !run.usageGap ? run.tokens : null,
    maxTokens: run?.limits.tokens ?? 100000,
  };
}
