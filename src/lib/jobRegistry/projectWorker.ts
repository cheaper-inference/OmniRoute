import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { basename, isAbsolute, join } from "node:path";
import { realpathSync, statSync } from "node:fs";
import { z } from "zod";
import { buildSafeCliLaunchEnv } from "../../../bin/cli/launch-env.mjs";
import { claimLease, finishLease, readSchedules, type ProjectDb } from "../db/projectSchedules.ts";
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
const env = () => ({
  ...buildSafeCliLaunchEnv(),
  GIT_TERMINAL_PROMPT: "0",
  GIT_OPTIONAL_LOCKS: "0",
});
function run(command: string, args: string[], cwd: string, until: number, input?: string) {
  const timeout = until - Date.now();
  if (timeout <= 0) throw new Error("Deadline");
  const result = spawnSync(command, args, {
    cwd,
    encoding: "utf8",
    input,
    timeout,
    killSignal: "SIGKILL",
    env: env(),
    shell: false,
    windowsHide: true,
    maxBuffer: 2 * 1024 * 1024,
  });
  if (result.error || result.signal || result.status === null)
    throw new Error("Local process unavailable");
  return result;
}
function git(cwd: string, until: number, args: string[]) {
  const result = run(
    "git",
    [
      "-c",
      "core.hooksPath=" + (process.platform === "win32" ? "NUL" : "/dev/null"),
      "-c",
      "core.fsmonitor=false",
      ...args,
    ],
    cwd,
    until
  );
  if (result.status !== 0) throw new Error("Local Git operation failed");
  return result.stdout;
}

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
  const repo = git(root, Date.now() + 5000, ["rev-parse", "--show-toplevel"]).trim();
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
function localController(
  controller: string,
  workspace: string,
  until: number,
  request: object
): unknown {
  const child = run(
    process.execPath,
    ["--", controller],
    workspace,
    until,
    JSON.stringify(request) + "\n"
  );
  if (child.status !== 0) throw new Error("Controller failed");
  return JSON.parse(child.stdout) as unknown;
}

function executeController(
  row: Schedule,
  workspace: string,
  controller: string,
  until: number,
  permitted: () => boolean
): ProjectResult {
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
  const proof = preflight.safeParse(
    localController(controller, workspace, until, { ...request, kind: "preflight" })
  );
  if (!proof.success || proof.data.model !== model || proof.data.connection !== connection) {
    return { status: "blocked", reason: "permission" };
  }
  if (proof.data.remainingCredits < credits) return { status: "blocked", reason: "budget" };
  if (!permitted()) return { status: "skipped", reason: "paused" };
  if (row.lease!.dry) return { status: "completed", tests: "skipped" };
  const report = resultSchema
    .extend({ model: z.literal(model!), connection: z.literal(connection!) })
    .safeParse(localController(controller, workspace, until, { ...request, kind: "run", task }));
  if (!report.success || report.data.credits === undefined || report.data.credits > credits)
    return { status: "interrupted", reason: "review" };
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

function gitCheck(workspace: string, until: number): ProjectResult {
  const status = git(workspace, until, [
    "status",
    "--porcelain=v1",
    "--untracked-files=all",
    "-z",
    "--no-renames",
  ]);
  const diff = ["diff", "--no-ext-diff", "--no-textconv"];
  const unstaged = git(workspace, until, diff);
  const staged = git(workspace, until, [...diff, "--cached"]);
  const checks = [[], ["--cached"]].map((flags) =>
    run("git", ["-c", "core.fsmonitor=false", ...diff, ...flags, "--check"], workspace, until)
  );
  const passed = checks.every((check) => check.status === 0);
  return {
    status: passed ? "completed" : "failed",
    tests: passed ? "passed" : "failed",
    changedFiles: status.split("\0").filter(Boolean).length,
    fingerprint: hash(JSON.stringify([status, unstaged, staged])),
  };
}

export function disposableWorktree(initial: string, head: string, changes: string) {
  return /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(initial) && initial === head && changes === "";
}

function execute(
  row: Schedule,
  data: string,
  root: string,
  options: WorkerOptions,
  permitted: () => boolean
) {
  const until = row.lease!.started + row.plan.deadline * 1000;
  let retained = false;
  let initial = "";
  let workspace = root;
  let result: ProjectResult;
  try {
    if (!permitted()) return { status: "skipped", reason: "paused" } as const;
    if (row.plan.workspace === "worktree") {
      const parent = projectWorktreeParent(data);
      workspace = join(parent, row.lease!.id);
      initial = git(root, until, ["rev-parse", "--verify", "HEAD"]).trim();
      git(root, until, ["worktree", "add", "--detach", workspace, initial]);
      retained = true;
    }
    result =
      row.plan.runner === "controller"
        ? executeController(row, workspace, options.controller!, until, permitted)
        : gitCheck(workspace, until);
    if (retained && result.status === "completed") {
      const changes = git(workspace, until, [
        "status",
        "--porcelain=v1",
        "--ignored",
        "--untracked-files=all",
        "--ignore-submodules=none",
        "-z",
      ]);
      const head = git(workspace, until, ["rev-parse", "--verify", "HEAD"]).trim();
      if (disposableWorktree(initial, head, changes)) {
        git(root, until, ["worktree", "remove", workspace]);
        retained = false;
      } else result = { ...result, status: "waiting_approval", reason: "review" };
    }
  } catch {
    result = { status: "interrupted", reason: Date.now() >= until ? "timeout" : "review" };
  }
  return { ...result, retained };
}

// Process work only for this exact checkout and the local operator's allowlist.
// The dashboard never supplies a command, executable, environment or path.
export function workerTick(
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
  for (const pending of readSchedules(db, grant.owner)) {
    const row = claimLease(db, pending, fresh, Date.now());
    if (!row) continue;
    const active = () =>
      readSchedules(db, row.owner).find(
        (current) =>
          current.id === row.id &&
          current.revision === row.revision &&
          current.lease?.id === row.lease?.id
      );
    const result = execute(row, data, root, options, () => active()?.paused === false);
    const current = active();
    if (!current || !finishLease(db, current, result, Date.now()))
      throw new Error("Run requires review");
    processed++;
  }
  return processed;
}
