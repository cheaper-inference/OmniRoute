import { admitProject } from "./projectActivity.ts";
import { workspaceFingerprint } from "./projectFingerprint.ts";
import { checkoutRoot, git, run } from "./projectProcess.ts";
import { createHash } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { basename, isAbsolute, join } from "node:path";
import { realpathSync, statSync } from "node:fs";
import { z } from "zod";
import {
  claimLease,
  finishLease,
  readSchedules,
  saveSchedule,
  type ProjectDb,
} from "../db/projectSchedules.ts";
import {
  grantSchema,
  resultSchema,
  type ProjectResult,
  type RunnerGrant,
  type Schedule,
} from "./projectPlan.ts";
import { projectWorktreeParent, writeRunnerGrant } from "./projectInbox.ts";

export interface WorkerOptions {
  allowCurrent?: boolean;
  controller?: string;
  connection?: string;
  model?: string;
  creditLimit?: number;
}
const hash = (value: string) => createHash("sha256").update(value).digest("hex");
function checkOptions(options: WorkerOptions) {
  const controller = options.controller;
  if (
    controller &&
    (!isAbsolute(controller) ||
      !statSync(controller).isFile() ||
      !options.model ||
      !options.connection ||
      !options.creditLimit)
  )
    throw new Error("Incomplete controller settings");
  if (!controller && (options.model || options.connection || options.creditLimit))
    throw new Error("No controller");
}
export function workerGrant(
  directory: string,
  owner: string,
  options: WorkerOptions,
  now: number
): RunnerGrant {
  const root = realpathSync(directory);
  const repo = checkoutRoot(root);
  if (realpathSync(repo) !== root) throw new Error("Start at the project root");
  checkOptions(options);
  const controller = options.controller;
  return grantSchema.parse({
    owner,
    project: hash(process.platform === "win32" ? root.toLowerCase() : root).slice(0, 32),
    label: basename(root)
      .replace(/[^\p{L}\p{M}\p{N} _.-]/gu, "_")
      .slice(0, 96),
    current: !!options.allowCurrent,
    runner: controller ? "controller" : "git",
    model: options.model ?? null,
    connection: options.connection ?? null,
    limit: options.creditLimit ?? 0,
    seenAt: now,
  });
}

const preflight = z
  .object({
    version: z.literal(1),
    approved: z.literal(true),
    model: z.string(),
    connection: z.string(),
    remainingCredits: z.number().nonnegative(),
    enforcesCap: z.literal(true),
    holdsExternalActions: z.literal(true),
    local: z.literal(true),
  })
  .strict();
async function localController(
  controller: string,
  workspace: string,
  until: number,
  request: object,
  authorize: (pid: number) => boolean
): Promise<unknown> {
  const child = await run(process.execPath, ["--", controller], workspace, until, {
    request,
    authorize,
  });
  if (child.status !== 0) throw new Error("Controller failed");
  return JSON.parse(child.stdout) as unknown;
}

async function executeController(
  row: Schedule,
  workspace: string,
  controller: string,
  until: number,
  permitted: (pid?: number) => boolean
): Promise<ProjectResult> {
  const { model, connection, credits, task } = row.plan;
  const request = {
    version: 1,
    owner: row.owner,
    id: row.lease!.id,
    revision: row.revision,
    model,
    connection,
    credits,
    until,
    workspace: row.plan.workspace,
  };
  const response = await localController(
    controller,
    workspace,
    until,
    { ...request, kind: "preflight" },
    permitted
  );
  const refusal = z
    .object({
      version: z.literal(1),
      approved: z.literal(false),
      reason: z.enum(["budget", "unsupported", "permission", "timeout", "paused"]),
    })
    .strict()
    .safeParse(response);
  if (refusal.success) return { status: "blocked", reason: refusal.data.reason };
  const proof = preflight.safeParse(response);
  if (!proof.success || proof.data.model !== model || proof.data.connection !== connection) {
    return { status: "blocked", reason: "permission" };
  }
  if (proof.data.remainingCredits < credits) return { status: "blocked", reason: "budget" };
  if (!permitted()) return { status: "skipped", reason: "paused" };
  if (row.lease!.dry) return { status: "completed", tests: "skipped" };
  const report = resultSchema
    .extend({ model: z.literal(model!), connection: z.literal(connection!) })
    .safeParse(
      await localController(
        controller,
        workspace,
        until,
        { ...request, kind: "run", task },
        permitted
      )
    );
  if (!report.success || report.data.credits === undefined)
    return { status: "interrupted", reason: "review" };
  if (report.data.credits > credits) {
    const { credits: spent, tokens, changedFiles, tests } = report.data;
    return { status: "interrupted", reason: "review", credits: spent, tokens, changedFiles, tests };
  }
  const result = report.data;
  return {
    status: result.status === "completed" && result.tests === "failed" ? "failed" : result.status,
    tests: result.tests,
    changedFiles: result.changedFiles,
    tokens: result.tokens,
    credits: result.credits,
    fingerprint: result.fingerprint,
    reason: result.reason,
  };
}

export async function gitCheck(workspace: string, until: number): Promise<ProjectResult> {
  const status = await git(workspace, until, [
    "status",
    "--porcelain=v1",
    "--untracked-files=all",
    "-z",
    "--no-renames",
  ]);
  const diff = ["diff", "--no-ext-diff", "--no-textconv"];
  const unstaged = await git(workspace, until, [...diff, "--full-index", "--binary"]);
  const staged = await git(workspace, until, [...diff, "--cached", "--full-index", "--binary"]);
  const checks = [];
  for (const flags of [[], ["--cached"]])
    checks.push(
      await run(
        "git",
        ["-c", "core.fsmonitor=false", ...diff, ...flags, "--check"],
        workspace,
        until
      )
    );
  const passed = checks.every((check) => check.status === 0);
  return {
    status: passed ? "completed" : "failed",
    tests: passed ? "passed" : "failed",
    changedFiles: status.split("\0").filter(Boolean).length,
    fingerprint: workspaceFingerprint(workspace, status, unstaged, staged, until),
  };
}

export function disposableWorktree(initial: string, head: string, changes: string) {
  return /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(initial) && initial === head && changes === "";
}

export async function finalizeWorktree(
  root: string,
  workspace: string,
  initial: string,
  until: number,
  result: ProjectResult
): Promise<ProjectResult> {
  try {
    const changes = await git(workspace, until, [
      "status",
      "--porcelain=v1",
      "--ignored",
      "--untracked-files=all",
      "--ignore-submodules=none",
      "-z",
    ]);
    const head = (await git(workspace, until, ["rev-parse", "--verify", "HEAD"])).trim();
    if (disposableWorktree(initial, head, changes)) {
      await git(root, until, ["worktree", "remove", workspace]);
      return { ...result, retained: false };
    }
    return { ...result, status: "waiting_approval", reason: "review", retained: true };
  } catch {
    return {
      ...result,
      retained: true,
      status: "interrupted",
      reason: Date.now() >= until ? "timeout" : "review",
    };
  }
}
async function execute(
  row: Schedule,
  data: string,
  root: string,
  options: WorkerOptions,
  permitted: (pid?: number) => boolean
) {
  const until = row.lease!.started + row.plan.deadline * 1000;
  let retained = false;
  let initial = "";
  let workspace = root;
  let result: ProjectResult = { status: "interrupted", reason: "review" };
  try {
    if (!permitted()) return { status: "skipped", reason: "paused" } as const;
    if (row.plan.workspace === "worktree") {
      const parent = projectWorktreeParent(data);
      workspace = join(parent, row.lease!.id);
      initial = (await git(root, until, ["rev-parse", "--verify", "HEAD"])).trim();
      await git(root, until, ["worktree", "add", "--detach", workspace, initial]);
      retained = true;
    }
    result =
      row.plan.runner === "controller"
        ? await executeController(row, workspace, options.controller!, until, permitted)
        : await gitCheck(workspace, until);
    if (retained && result.status === "completed")
      return finalizeWorktree(root, workspace, initial, until, result);
  } catch {
    result = {
      ...result,
      status: "interrupted",
      reason: Date.now() >= until ? "timeout" : "review",
    };
  }
  return { ...result, retained };
}

function currentRun(db: ProjectDb, row: Schedule) {
  return readSchedules(db, row.owner).find(
    (current) =>
      current.id === row.id &&
      current.revision === row.revision &&
      current.lease?.phase === "running" &&
      current.lease.id === row.lease?.id &&
      current.lease.started === row.lease.started &&
      current.lease.worker === process.pid
  );
}

// Persist the controller group before giving it any instructions. A crash
// after this point leaves enough information to refuse an unsafe resume.
function permitted(db: ProjectDb, row: Schedule, pid?: number) {
  const current = currentRun(db, row);
  if (!current || current.paused || current.review) return false;
  if (Date.now() >= current.lease!.started + current.plan.deadline * 1000) return false;
  if (!pid) return true;
  return !!saveSchedule(db, current, { ...current, lease: { ...current.lease!, controller: pid } });
}

async function runClaim(
  db: ProjectDb,
  row: Schedule,
  data: string,
  root: string,
  options: WorkerOptions,
  grant: RunnerGrant
) {
  let seenAt = grant.seenAt;
  const timer = setInterval(() => {
    try {
      const now = Date.now();
      writeRunnerGrant(data, { ...grant, seenAt: now });
      seenAt = now;
    } catch {
      console.warn(new Date().toISOString(), "WARNING", "Project heartbeat unavailable");
    }
  }, 5000);
  try {
    const result = await execute(
      row,
      data,
      root,
      options,
      (pid) => Date.now() - seenAt < 20000 && permitted(db, row, pid)
    );
    return await retryBusyWrite(() => {
      const current = currentRun(db, row);
      if (!current) return false;
      const now = Date.now();
      const late = now >= current.lease!.started + current.plan.deadline * 1000;
      const outcome: ProjectResult = late
        ? { ...result, status: "interrupted", reason: "timeout" }
        : result;
      return !!finishLease(db, current, outcome, now);
    });
  } finally {
    clearInterval(timer);
  }
}

function contention(error: unknown) {
  const detail = error as { code?: string; errcode?: number };
  return (
    /^SQLITE_(?:BUSY|LOCKED)/.test(detail?.code ?? "") ||
    (detail?.code === "ERR_SQLITE_ERROR" && [5, 6].includes(detail.errcode ?? 0))
  );
}

// Retry only the SQLite write. Repeating the controller call can incur a
// second charge or repeat a local change after a successful run.
async function retryBusyWrite<T>(write: () => T) {
  for (let attempt = 0; ; attempt++) {
    try {
      return write();
    } catch (error) {
      if (attempt >= 2 || !contention(error)) throw error;
      await delay((attempt + 1) * 25);
    }
  }
}

function readPending(db: ProjectDb, owner: string) {
  try {
    return readSchedules(db, owner);
  } catch (error) {
    if (!contention(error)) throw error;
    console.warn(new Date().toISOString(), "WARNING", "Project schedules busy");
    return [];
  }
}

// Process work only for this exact checkout and the local operator's allowlist.
// The dashboard never supplies a command, executable, environment or path.
export async function workerTick(
  db: ProjectDb,
  data: string,
  directory: string,
  grant: RunnerGrant,
  options: WorkerOptions
) {
  const root = realpathSync(directory);
  const fresh = workerGrant(root, grant.owner, options, Date.now());
  if (fresh.project !== grant.project) throw new Error("Project changed");
  writeRunnerGrant(data, fresh);
  let processed = 0;
  for (const pending of readPending(db, grant.owner)) {
    if (pending.plan.project !== fresh.project || pending.lease?.phase !== "pending") continue;
    try {
      const renewed = { ...fresh, seenAt: Date.now() };
      writeRunnerGrant(data, renewed);
      const row = admitProject(db, data, () => claimLease(db, pending, renewed, Date.now()));
      if (!row) continue;
      if (await runClaim(db, row, data, root, options, renewed)) processed++;
      else console.warn(new Date().toISOString(), "WARNING", "Project result requires review");
    } catch (error) {
      if (!contention(error)) throw error;
      console.warn(new Date().toISOString(), "WARNING", "Project schedule busy");
    }
  }
  return processed;
}
