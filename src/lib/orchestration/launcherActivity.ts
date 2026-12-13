import {
  closeSync,
  constants,
  fstatSync,
  lstatSync,
  mkdirSync,
  openSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmdirSync,
  writeFileSync,
  unlinkSync,
} from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { writePrivateFileAtomic } from "../../../bin/cli/private-file.mjs";
import {
  canAdvance,
  denialCount,
  isOutstanding,
  launcherActivitySchema,
  ownerSchema,
  type LauncherActivity,
} from "../../shared/orchestration/activity.ts";

const MAX_RECORD_BYTES = 512 * 1024;
const documentSchema = z
  .object({
    version: z.literal(1),
    owner: ownerSchema,
    generation: z.number().int().positive().safe().optional(),
    events: z.array(launcherActivitySchema).max(256),
  })
  .strict();

// Use fixed children of the launcher's data directory. Both the filename and
// the embedded owner must match. No HTTP endpoint can name a file or publish.
function activityFile(dataDir: string, owner: string, create: boolean) {
  if (!ownerSchema.safeParse(owner).success) throw new Error("Invalid activity owner");
  const root = join(dataDir, "launch");
  const dir = join(root, "activity");
  for (const path of [root, dir]) {
    if (create) mkdirSync(path, { recursive: true, mode: 0o700 });
    const info = lstatSync(path, { throwIfNoEntry: false });
    if (info && !info.isDirectory()) throw new Error("Invalid activity directory");
  }
  return join(dir, owner + ".json");
}

export function readLauncherSnapshot(
  dataDir: string,
  owner: string
): Pick<z.infer<typeof documentSchema>, "events" | "generation"> {
  const path = activityFile(dataDir, owner, false);
  const info = lstatSync(path, { throwIfNoEntry: false });
  if (!info) return { events: [] };
  if (!info.isFile()) throw new Error("Invalid activity file");
  const fd = openSync(path, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
  try {
    const stat = fstatSync(fd);
    if (
      !stat.isFile() ||
      stat.size > MAX_RECORD_BYTES ||
      stat.nlink !== 1 ||
      (process.platform !== "win32" && (stat.mode & 0o077) !== 0)
    ) {
      throw new Error("Expected a private activity file");
    }
    const parsed = documentSchema.safeParse(JSON.parse(readFileSync(fd, "utf8")));
    if (!parsed.success || parsed.data.owner !== owner) throw new Error("Invalid activity record");
    return { events: parsed.data.events, generation: parsed.data.generation };
  } finally {
    closeSync(fd);
  }
}

export function readLauncherActivity(dataDir: string, owner: string): LauncherActivity[] {
  return readLauncherSnapshot(dataDir, owner).events;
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

function mergeDenials(prior: LauncherActivity | undefined, next: LauncherActivity) {
  next.denials = denialCount(prior, next);
  if (next.status === "blocked" && next.reason === "denied") {
    next.action ??= prior?.action;
    next.completedSteps ??= prior?.completedSteps;
  }
}

// The launcher supplies the owner only after the operator has linked a local
// inbox. Contention fails explicitly so a producer can retain pending results.
export function publishLauncherActivity(dataDir: string, owner: string, input: unknown): void {
  const parsed = launcherActivitySchema.safeParse(input);
  if (!parsed.success) throw new Error("Invalid activity summary");
  const next = parsed.data;
  const file = activityFile(dataDir, owner, true);
  const release = acquireClaim(file + ".lock");
  try {
    const { events, generation = 0 } = readLauncherSnapshot(dataDir, owner);
    const prior = events.find((row) => row.runId === next.runId);
    if (prior && prior.scheduled !== next.scheduled) throw new Error("Conflicting activity source");
    if (prior && !canAdvance(prior, next)) return;
    mergeDenials(prior, next);
    const updated = [next, ...events.filter((row) => row.runId !== next.runId)];
    if (updated.length > 256) {
      const index = updated.findLastIndex((row) => !isOutstanding(row));
      if (index < 1) throw new Error("Activity inbox is full");
      updated.splice(index, 1);
    }
    const serialized = JSON.stringify(
      documentSchema.parse({ version: 1, owner, generation: generation + 1, events: updated })
    );
    if (Buffer.byteLength(serialized, "utf8") > MAX_RECORD_BYTES)
      throw new Error("Activity record is too large");
    writePrivateFileAtomic(file, serialized);
  } finally {
    release();
  }
}
