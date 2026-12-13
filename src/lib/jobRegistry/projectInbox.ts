import {
  lstatSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  unlinkSync,
  writeFileSync,
  renameSync,
  rmdirSync,
} from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { writePrivateFileAtomic } from "../../../bin/cli/private-file.mjs";
import { grantSchema, scopeId, type RunnerGrant, type Schedule } from "./projectPlan.ts";

const MAX_RECORD_BYTES = 512 * 1024;

function privateDir(data: string, area: string, owner?: string) {
  let dir = data;
  for (const child of ["launch", area, ...(owner ? [scopeId.parse(owner)] : [])]) {
    dir = join(dir, child);
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    if (!lstatSync(dir).isDirectory()) throw new Error("Unsafe launcher directory");
  }
  return dir;
}

export function projectWorktreeParent(data: string) {
  return privateDir(data, "project-worktrees");
}

function readRecord(path: string) {
  const stat = lstatSync(path, { throwIfNoEntry: false });
  if (!stat) return null;
  if (
    !stat.isFile() ||
    stat.size > MAX_RECORD_BYTES ||
    stat.nlink !== 1 ||
    (process.platform !== "win32" && (stat.mode & 0o077) !== 0)
  ) {
    throw new Error("Unsafe launcher record");
  }
  return JSON.parse(readFileSync(path, "utf8")) as unknown;
}

export function writeRunnerGrant(data: string, grant: RunnerGrant) {
  const parsed = grantSchema.parse(grant);
  const dir = privateDir(data, "project-runners", parsed.owner);
  writePrivateFileAtomic(join(dir, parsed.project + ".json"), JSON.stringify(parsed));
}

function readGrant(dir: string, owner: string, project: string, now: number) {
  try {
    const value = readRecord(join(dir, scopeId.parse(project) + ".json"));
    if (value === null) return;
    const grant = grantSchema.parse(value);
    if (grant.owner !== owner || grant.project !== project) return;
    if (now >= grant.seenAt && now - grant.seenAt < 20000) return grant;
  } catch {
    console.warn(new Date(now).toISOString(), "WARNING", "Unreadable project runner grant");
  }
}

export function readGrants(data: string, owner: string, now: number, project?: string) {
  const grants: RunnerGrant[] = [];
  try {
    const dir = privateDir(data, "project-runners", owner);
    const projects = project
      ? [project]
      : readdirSync(dir)
          .filter((name) => /^[0-9a-f]{32}\.json$/.test(name))
          .map((name) => name.slice(0, -5));
    for (const id of projects) {
      const grant = readGrant(dir, owner, id, now);
      if (grant) grants.push(grant);
      if (grants.length >= 128) break;
    }
  } catch {
    console.warn(new Date(now).toISOString(), "WARNING", "Project runner directory unavailable");
  }
  return grants;
}

// The marker's unique name is the ownership check. A competing recovery
// cannot unlink a newer writer's marker, even if it observed the same dead PID.
function releaseClaim(dir: string, marker: string) {
  unlinkSync(join(dir, marker));
  try {
    rmdirSync(dir);
  } catch (error) {
    // An atomic rename may already have replaced our empty directory.
    if (!["ENOTEMPTY", "EEXIST", "ENOENT"].includes((error as NodeJS.ErrnoException).code ?? ""))
      throw error;
  }
}

function recoverAbandonedClaim(dir: string) {
  if (!lstatSync(dir, { throwIfNoEntry: false })?.isDirectory()) return false;
  const files = readdirSync(dir);
  if (files.length !== 1) return false;
  const match = /^([1-9]\d{0,9})-[a-f0-9-]{36}$/.exec(files[0]);
  if (!match) return false;
  const pid = Number(match[1]);
  try {
    process.kill(pid, 0);
    return false;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ESRCH") return false;
  }
  releaseClaim(dir, files[0]);
  return true;
}

// Publish a populated directory in one rename. A crash can leave an
// unpublished temporary claim, but never an unidentifiable active owner.
function acquireClaim(dir: string) {
  const marker = process.pid + "-" + crypto.randomUUID();
  const temp = dir + "." + marker;
  mkdirSync(temp, { mode: 0o700 });
  try {
    writeFileSync(join(temp, marker), "", { flag: "wx", mode: 0o600 });
    try {
      renameSync(temp, dir);
    } catch (error) {
      if (!recoverAbandonedClaim(dir)) throw error;
      renameSync(temp, dir);
    }
  } catch (error) {
    if (lstatSync(join(temp, marker), { throwIfNoEntry: false })) unlinkSync(join(temp, marker));
    rmdirSync(temp);
    throw error;
  }
  return () => releaseClaim(dir, marker);
}

// Preserve other authorized producers' rows in the version 1 private inbox.
// Never put a prompt, path, diff or command output in this record.
const envelope = z
  .object({
    version: z.literal(1),
    owner: scopeId,
    generation: z.number().int().nonnegative().optional(),
    events: z
      .array(
        z
          .object({
            runId: z.string(),
            revision: z.number().int(),
            status: z.string(),
          })
          .passthrough()
      )
      .max(256),
  })
  .strict();
type Delivery = Pick<Schedule, "owner" | "project" | "last"> & {
  plan: Pick<Schedule["plan"], "destination" | "notify">;
  resolved?: boolean;
};

function newGeneration(value?: number) {
  const generation = (value ?? 0) + 1;
  if (!Number.isSafeInteger(generation)) throw new Error("Activity version exhausted");
  return generation;
}
export function publishReport(data: string, row: Delivery) {
  const last = row.last;
  if (!last) return;
  const result = {
    evidenceId: last.id,
    changedFiles: last.changedFiles,
    tests: last.tests,
    tokens: last.tokens,
    credits: last.credits,
  };
  const event = {
    runId: last.id,
    revision: row.resolved ? 4 : 3,
    ...(row.resolved ? { resolved: true } : {}),
    ...(last.retained || ["waiting_approval", "interrupted", "blocked"].includes(last.status)
      ? { review: true }
      : {}),
    updatedAt: new Date(last.at).toISOString(),
    project: row.project,
    scheduled: true,
    status: last.status,
    reason: last.reason,
    noChange: last.noChange,
    quiet: row.plan.notify === "quiet",
    result,
  };
  const file = join(privateDir(data, "activity"), row.owner + ".json");
  const release = acquireClaim(file + ".lock");
  try {
    const saved = envelope.parse(readRecord(file) ?? { version: 1, owner: row.owner, events: [] });
    if (saved.owner !== row.owner) throw new Error("Wrong activity owner");
    if (row.plan.destination === "file") {
      writePrivateFileAtomic(
        join(privateDir(data, "project-results", row.owner), last.id + ".json"),
        JSON.stringify(last)
      );
    }
    if (saved.events.some((prior) => prior.runId === last.id && prior.scheduled !== true))
      throw new Error("Conflicting activity source");
    if (saved.events.some((prior) => prior.runId === last.id && prior.revision >= event.revision))
      return;
    const events = [event, ...saved.events.filter((prior) => prior.runId !== last.id)];
    if (events.length > 256) {
      const index = events.findLastIndex(
        (item) =>
          item.resolved === true ||
          (item.review !== true &&
            ["completed", "failed", "cancelled", "skipped", "verified", "handed_back"].includes(
              item.status
            ))
      );
      if (index <= 0) throw new Error("Activity inbox is full");
      events.splice(index, 1);
    }
    const generation = newGeneration(saved.generation);
    const serialized = JSON.stringify({ ...saved, generation, events });
    if (Buffer.byteLength(serialized, "utf8") > MAX_RECORD_BYTES)
      throw new Error("Activity record is too large");
    writePrivateFileAtomic(file, serialized);
  } finally {
    release();
  }
}
