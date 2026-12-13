import { lstatSync, mkdirSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import type { Run } from "./scope.ts";

export function activityLink() {
  const owner = process.env.OMNIROUTE_ACTIVITY_OWNER;
  return owner && /^[a-f0-9]{32}$/.test(owner) ? owner : undefined;
}

export function foreground(run: Run) {
  return run.children.length > 0 || Object.keys(run.pending).length > 0;
}

function hasQuestion(run: Run) {
  return (
    run.reason === "decision_required" ||
    Object.values(run.pending).includes("question") ||
    run.items.some((item) => item.blocker === "decision_required")
  );
}

function activityState(run: Run) {
  if (run.reason === "permission_denied") return { state: "blocked", reason: run.reason };
  if (!["paused", "quota", "cancelled", "verified"].includes(run.state)) {
    if (hasQuestion(run)) return { state: "waiting", reason: "decision_required" };
    if (run.items.some((item) => item.blocker === "permission_denied"))
      return { state: "blocked", reason: "permission_denied" };
  }
  return { state: run.state, reason: run.reason };
}

type Publish = (dir: string, owner: string, input: unknown) => void;

// Reuse the hook's ESM loader for the publisher and its TypeScript imports
// inside a packaged node_modules tree. Older launches can omit the inbox.
async function loadPublisher() {
  const path = "../../../src/lib/orchestration/claudeActivity.ts";
  try {
    const bridge = z
      .object({ publishClaudeActivity: z.custom<Publish>((v) => typeof v === "function") })
      .parse(await import(path));
    return bridge.publishClaudeActivity;
  } catch {
    return undefined;
  }
}

const publisher = activityLink() ? await loadPublisher() : undefined;

// The inbox is optional. Retry the last committed revision on status, including
// after a disconnected launcher or a full inbox. No hook content crosses here.
export function publishActivity(dir: string, run: Run, now: number) {
  const owner = activityLink();
  if (!owner || owner !== run.activityOwner) return;
  try {
    if (!publisher) throw new Error("activity_unavailable");
    publisher(dir, owner, {
      version: 1,
      kind: "checklist",
      id: run.id,
      revision: run.revision,
      at: now,
      ...activityState(run),
      completedSteps: run.items.filter((i) => i.status === "verified").length,
      denials: run.denials,
      tokens: run.receipts && !run.usageGap ? run.tokens : undefined,
    });
  } catch {
    process.stderr.write(
      new Date().toISOString() + " WARNING persistent tasks: activity delivery pending\n"
    );
  }
}

const restartOwner =
  /^([1-9]\d{0,9})-[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
function restartPending(dir: string) {
  const folder = join(dir, "desktop-restart");
  const stat = lstatSync(folder, { throwIfNoEntry: false });
  if (!stat) return false;
  if (!stat.isDirectory()) return true;
  return readdirSync(folder).some((name) => {
    const match = restartOwner.exec(name);
    if (!match || Number(match[1]) > 2147483647) return true;
    try {
      process.kill(Number(match[1]), 0);
      return true;
    } catch (error) {
      return !(error instanceof Error && "code" in error && error.code === "ESRCH");
    }
  });
}

// The ledger transaction serializes admissions and releases for a project.
// A run owns the file across short-lived hook processes.
function setHold(dir: string, run: Run, busy: boolean) {
  const folder = join(dir, "desktop-activity");
  if (busy) mkdirSync(folder, { recursive: true, mode: 0o700 });
  const parent = lstatSync(folder, { throwIfNoEntry: false });
  if (!parent && !busy) return;
  if (!parent?.isDirectory()) throw new Error("invalid_activity_directory");
  const file = join(folder, "checklist-" + run.id);
  const stat = lstatSync(file, { throwIfNoEntry: false });
  if (stat && (!stat.isFile() || stat.nlink !== 1 || stat.size !== 0))
    throw new Error("invalid_activity_marker");
  if (busy && !stat) writeFileSync(file, "", { mode: 0o600, flag: "wx" });
  if (!busy && stat) unlinkSync(file);
}

export function admitTool(dir: string, run: Run) {
  try {
    setHold(dir, run, true);
    return !restartPending(dir);
  } catch {
    return false;
  }
}

export function reconcileHold(dir: string, run: Run) {
  const waiting =
    run.state !== "cancelled" &&
    (hasQuestion(run) || run.items.some((item) => item.blocker === "permission_denied"));
  try {
    setHold(dir, run, foreground(run) || waiting);
  } catch {
    // A damaged marker cannot undo a cancellation or a recorded outcome.
    process.stderr.write(
      new Date().toISOString() + " WARNING persistent tasks: check desktop activity\n"
    );
  }
}
