import { randomUUID } from "node:crypto";
import {
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmdirSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { hostname } from "node:os";
import { join } from "node:path";
import { z } from "zod";
import { check, digest, ForkError } from "./git.ts";

const phase = z.enum([
  "setup",
  "reserve",
  "register",
  "registered",
  "checkout",
  "transfer",
  "publish",
  "verify",
  "restore",
]);
export type Phase = z.infer<typeof phase>;
const owner = z.strictObject({
  version: z.literal(1),
  operation: z.string().regex(/^[a-f0-9]{64}$/),
  generation: z.uuidv4(),
  pid: z.int().positive().max(2147483647),
  host: z.string().regex(/^[a-f0-9]{64}$/),
  start: z
    .string()
    .regex(/^[a-f0-9]{64}$/)
    .nullable(),
  phase,
});
const host = digest([process.platform, hostname()]);
type Owner = z.infer<typeof owner>;

function processStart(pid: number) {
  // Linux exposes start ticks since boot. A different start identifies a reused PID.
  if (process.platform !== "linux") return null;
  try {
    const row = readFileSync("/proc/" + pid + "/stat", "utf8");
    const ticks = row.slice(row.lastIndexOf(")") + 2).split(" ")[19];
    if (/^\d+$/.test(ticks))
      return digest([readFileSync("/proc/sys/kernel/random/boot_id", "utf8"), ticks]);
  } catch {
    // A missing birth record never proves that a process exited.
  }
  return null;
}

function gone(pid: number) {
  try {
    process.kill(pid, 0);
    return false;
  } catch (error) {
    check((error as NodeJS.ErrnoException).code === "ESRCH", "review");
    return true;
  }
}

function checkRestart(dataDir: string) {
  const restart = join(dataDir, "desktop-restart");
  const directory = lstatSync(restart, { throwIfNoEntry: false });
  if (!directory) return;
  check(directory.isDirectory(), "review");
  for (const name of readdirSync(restart)) {
    const marker = /^([1-9]\d{0,9})-(.+)$/.exec(name);
    const info = lstatSync(join(restart, name));
    check(
      marker &&
        Number(marker[1]) <= 2147483647 &&
        z.uuidv4().safeParse(marker[2]).success &&
        info.isFile() &&
        info.size === 0 &&
        info.nlink === 1,
      "review"
    );
    check(gone(Number(marker[1])), "restart");
  }
}

function readOwner(directory: string, operation: string): Owner | null {
  const info = lstatSync(directory, { throwIfNoEntry: false });
  if (!info) return null;
  check(info.isDirectory(), "review");
  const names = readdirSync(directory);
  check(names.length === 1 && z.uuidv4().safeParse(names[0]).success, "review");
  const file = join(directory, names[0]);
  const stat = lstatSync(file);
  check(stat.isFile() && stat.nlink === 1 && stat.size <= 1024, "review");
  const record = owner.parse(JSON.parse(readFileSync(file, "utf8")));
  check(
    record.host === host && record.operation === operation && record.generation === names[0],
    "review"
  );
  return record;
}

function release(directory: string, observed: Owner) {
  // Generation-specific unlink and non-recursive rmdir cannot erase a successor.
  const current = readOwner(directory, observed.operation);
  check(current && digest(current) === digest(observed), "review");
  unlinkSync(join(directory, observed.generation));
  try {
    rmdirSync(directory);
  } catch (error) {
    if (!["ENOENT", "ENOTEMPTY", "EEXIST"].includes((error as NodeJS.ErrnoException).code ?? ""))
      throw error;
  }
}

function acquire(directory: string, staging: string, record: Owner) {
  const current = readOwner(directory, record.operation);
  if (current) {
    if (!gone(current.pid)) {
      if (current.start) check(current.start === processStart(current.pid), "review");
      throw new ForkError("busy");
    }
    release(directory, current);
  }
  // Publish a complete non-empty directory in one rename. Neither POSIX nor
  // Windows can replace a non-empty directory won by another contender.
  mkdirSync(staging, { mode: 0o700 });
  const file = join(staging, record.generation);
  try {
    writeFileSync(file, JSON.stringify(record), { flag: "wx", mode: 0o600, flush: true });
    renameSync(staging, directory);
  } catch (error) {
    if (lstatSync(file, { throwIfNoEntry: false })) unlinkSync(file);
    rmdirSync(staging);
    if (lstatSync(directory, { throwIfNoEntry: false })) throw new ForkError("busy");
    throw error;
  }
}

function reviewed<T>(work: () => T) {
  try {
    return work();
  } catch (error) {
    if (error instanceof ForkError) throw error;
    throw new ForkError("review");
  }
}

type Storage = {
  folder: string;
  dataDir: string;
  activity: string;
  file: string;
  owner: string;
  name: string;
};
export function withClaim<T>(storage: Storage, work: (mark: (phase: Phase) => void) => T): T {
  const { folder, activity, dataDir, file } = storage;
  const operation = digest([storage.owner, storage.name.toLowerCase()]);
  const generation = randomUUID();
  const directory = join(activity, "worktree-" + operation);
  const staging = join(folder, ".claim-" + generation);
  const record: Owner = {
    version: 1,
    operation,
    generation,
    pid: process.pid,
    host,
    start: processStart(process.pid),
    phase: "setup",
  };
  reviewed(() => {
    check(!lstatSync(file + ".lock", { throwIfNoEntry: false }), "review");
    acquire(directory, staging, record);
  });
  try {
    reviewed(() => checkRestart(dataDir));
    return work((next) =>
      reviewed(() => {
        if (next === record.phase) return;
        check(readOwner(directory, operation)?.generation === generation, "review");
        const candidate = { ...record, phase: next };
        writeFileSync(staging, JSON.stringify(candidate), { flag: "wx", mode: 0o600, flush: true });
        renameSync(staging, join(directory, generation));
        record.phase = next;
      })
    );
  } finally {
    reviewed(() => release(directory, record));
  }
}
