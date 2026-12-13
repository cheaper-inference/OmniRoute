import { randomUUID } from "node:crypto";
import { lstatSync, mkdirSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pendingDeliveries, readSchedules, type ProjectDb } from "../db/projectSchedules.ts";

const scheduleName = /^schedule-[a-f0-9]{32}-[a-f0-9]{32}$/;
const restartOwner =
  /^([1-9]\d{0,9})-[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;

function activityDir(data: string) {
  const dir = join(data, "desktop-activity");
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  if (!lstatSync(dir).isDirectory()) throw new Error("Invalid project activity directory");
  return dir;
}
function restarting(data: string) {
  const dir = join(data, "desktop-restart");
  const stat = lstatSync(dir, { throwIfNoEntry: false });
  if (!stat) return false;
  if (!stat.isDirectory()) return true;
  return readdirSync(dir).some((name) => {
    const match = restartOwner.exec(name);
    if (!match) return true;
    try {
      process.kill(Number(match[1]), 0);
      return true;
    } catch (error) {
      return (error as NodeJS.ErrnoException).code !== "ESRCH";
    }
  });
}
function hold(dir: string, name: string) {
  const path = join(dir, name);
  try {
    writeFileSync(path, "1", { flag: "wx", mode: 0o600 });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST" || !lstatSync(path).isFile())
      throw error;
  }
}
function release(dir: string, name: string) {
  try {
    unlinkSync(join(dir, name));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
}

// Snapshot file names first. The database is authoritative, including deliveries
// outside the current retry page. Never touch another producer's leases.
export function syncProjectActivity(db: ProjectDb, data: string) {
  const dir = activityDir(data);
  const saved = readdirSync(dir).filter((name) => scheduleName.test(name));
  const active = db.transaction(() => {
    const names = new Set<string>();
    for (const row of readSchedules(db)) {
      const id = row.lease?.id ?? (row.review || row.unreported ? row.last?.id : undefined);
      if (id) names.add("schedule-" + row.owner + "-" + id);
    }
    for (const { key } of pendingDeliveries(db, -1)) {
      const name = "schedule-" + key.replace(":", "-");
      if (scheduleName.test(name)) names.add(name);
    }
    return names;
  })();
  for (const name of active) hold(dir, name);
  for (const name of saved) if (!active.has(name)) release(dir, name);
}

// The desktop publishes its restart intent before its final check. Publish our
// admission first too, then keep it until the durable occurrence hold exists.
export function admitProject<T>(db: ProjectDb, data: string, action: () => T): T | null {
  const dir = activityDir(data);
  const entry = "admission-" + process.pid + "-" + randomUUID();
  hold(dir, entry);
  try {
    if (restarting(data)) return null;
    return db.transaction(() => {
      const value = action();
      syncProjectActivity(db, data);
      return value;
    })();
  } finally {
    release(dir, entry);
  }
}
