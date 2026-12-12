import {
  closeSync,
  constants,
  fstatSync,
  lstatSync,
  mkdirSync,
  openSync,
  readFileSync,
  unlinkSync,
} from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { writePrivateFileAtomic } from "../../../bin/cli/private-file.mjs";
import {
  canAdvance,
  isOutstanding,
  launcherActivitySchema,
  ownerSchema,
  type LauncherActivity,
} from "../../shared/orchestration/activity.ts";

const documentSchema = z
  .object({
    version: z.literal(1),
    owner: ownerSchema,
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

export function readLauncherActivity(dataDir: string, owner: string): LauncherActivity[] {
  const path = activityFile(dataDir, owner, false);
  const info = lstatSync(path, { throwIfNoEntry: false });
  if (!info) return [];
  if (!info.isFile()) throw new Error("Invalid activity file");
  const fd = openSync(path, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
  try {
    const stat = fstatSync(fd);
    if (
      !stat.isFile() ||
      stat.size > 512 * 1024 ||
      stat.nlink !== 1 ||
      (process.platform !== "win32" && (stat.mode & 0o077) !== 0)
    ) {
      throw new Error("Expected a private activity file");
    }
    const parsed = documentSchema.safeParse(JSON.parse(readFileSync(fd, "utf8")));
    if (!parsed.success || parsed.data.owner !== owner) throw new Error("Invalid activity record");
    return parsed.data.events;
  } finally {
    closeSync(fd);
  }
}

// The launcher supplies the owner only after the operator has linked a local
// inbox. Contention fails explicitly so a producer can retain pending results.
export function publishLauncherActivity(dataDir: string, owner: string, input: unknown): void {
  const parsed = launcherActivitySchema.safeParse(input);
  if (!parsed.success) throw new Error("Invalid activity summary");
  const next = parsed.data;
  const file = activityFile(dataDir, owner, true);
  const lock = file + ".lock";
  const fd = openSync(lock, "wx", 0o600);
  try {
    const events = readLauncherActivity(dataDir, owner);
    const prior = events.find((row) => row.runId === next.runId);
    if (prior && !canAdvance(prior, next)) return;
    if (next.status === "blocked" && next.reason === "denied") {
      next.denials = (prior?.denials ?? 0) + 1;
      next.action ??= prior?.action;
      next.completedSteps ??= prior?.completedSteps;
    }
    const updated = [next, ...events.filter((row) => row.runId !== next.runId)];
    if (updated.length > 256) {
      const index = updated.findLastIndex((row) => !isOutstanding(row.status));
      if (index < 1) throw new Error("Activity inbox is full");
      updated.splice(index, 1);
    }
    writePrivateFileAtomic(file, JSON.stringify({ version: 1, owner, events: updated }));
  } finally {
    closeSync(fd);
    unlinkSync(lock);
  }
}
