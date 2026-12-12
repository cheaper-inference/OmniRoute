import {
  closeSync,
  lstatSync,
  mkdirSync,
  openSync,
  readFileSync,
  readdirSync,
  unlinkSync,
} from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { writePrivateFileAtomic } from "../../../bin/cli/private-file.mjs";
import { grantSchema, scopeId, type RunnerGrant, type Schedule } from "./projectPlan.ts";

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
    stat.size > 512 * 1024 ||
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

export function readGrants(data: string, owner: string, now: number) {
  const dir = privateDir(data, "project-runners", owner);
  const grants: RunnerGrant[] = [];
  for (const file of readdirSync(dir)
    .filter((value) => /^[0-9a-f]{32}\.json$/.test(value))
    .slice(0, 128)) {
    const parsed = grantSchema.safeParse(readRecord(join(dir, file)));
    if (
      parsed.success &&
      parsed.data.owner === owner &&
      file === parsed.data.project + ".json" &&
      now >= parsed.data.seenAt &&
      now - parsed.data.seenAt < 20000
    )
      grants.push(parsed.data);
  }
  return grants;
}

// Preserve other authorized producers' rows in the version 1 private inbox.
// Never put a prompt, path, diff or command output in this record.
const envelope = z
  .object({
    version: z.literal(1),
    owner: scopeId,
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
export function publishReport(data: string, row: Schedule) {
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
    revision: 3,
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
  const lock = file + ".lock";
  const fd = openSync(lock, "wx", 0o600);
  try {
    const saved = envelope.parse(readRecord(file) ?? { version: 1, owner: row.owner, events: [] });
    if (saved.owner !== row.owner) throw new Error("Wrong activity owner");
    if (row.plan.destination === "file") {
      writePrivateFileAtomic(
        join(privateDir(data, "project-results", row.owner), last.id + ".json"),
        JSON.stringify(last)
      );
    }
    if (saved.events.some((prior) => prior.runId === last.id && prior.revision >= event.revision))
      return;
    const events = [event, ...saved.events.filter((prior) => prior.runId !== last.id)];
    if (events.length > 256) {
      const index = events.findLastIndex((item) =>
        ["completed", "failed", "cancelled", "skipped"].includes(item.status)
      );
      if (index <= 0) throw new Error("Activity inbox is full");
      events.splice(index, 1);
    }
    writePrivateFileAtomic(file, JSON.stringify({ ...saved, events }));
  } finally {
    closeSync(fd);
    unlinkSync(lock);
  }
}
