import { relative, resolve } from "node:path";
import { z } from "zod";
import {
  checkScope,
  dependenciesMet,
  digest,
  reconcile,
  revision,
  type Run,
  type Item,
} from "./scope.ts";

const optional = z.string().max(512).optional();
export const hookSchema = z.object({
  hook_event_name: z.string().max(60),
  session_id: z.string().min(1).max(256),
  cwd: z.string().min(1).max(4096),
  prompt_id: optional,
  agent_id: optional,
  source: optional,
  permission_mode: optional,
  expansion_type: optional,
  command_name: optional,
  command_source: optional,
  command_args: z.string().max(32000).optional(),
  tool_name: optional,
  tool_use_id: optional,
  tool_input: z.record(z.string(), z.unknown()).optional(),
  tool_response: z.unknown().optional(),
  error: z.string().optional(),
  is_interrupt: z.boolean().optional(),
  stop_hook_active: z.boolean().optional(),
  task_id: optional,
  task_subject: z.string().optional(),
  background_tasks: z.array(z.unknown()).optional(),
  prompt: z.string().optional(),
});
export type Event = z.infer<typeof hookSchema>;
export type Reply = {
  decision?: "block";
  reason?: string;
  systemMessage?: string;
  hookSpecificOutput?: { hookEventName: string; additionalContext: string };
};

export function checkpoint(run: Run, reason: string, state: Run["state"] = "paused") {
  run.reason = reason;
  run.state = state;
  delete run.reservation;
}

export function openIds(run: Run) {
  return run.items.filter((i) => i.status !== "verified").map((i) => i.id);
}
function actionable(run: Run, i: Item) {
  return i.status !== "verified" && i.status !== "blocked" && dependenciesMet(run, i);
}

function blocked(run: Run, item: Item | undefined, why: string) {
  if (!item) {
    checkpoint(run, why);
    return;
  }
  delete run.reservation;
  item.status = "blocked";
  item.blocker = why;
  delete item.evidence;
}
function record(run: Run, id: string, e: Event, outcome: string, ref = "") {
  run.observations.push({ id, agent: e.agent_id ? digest(e.agent_id) : "parent", outcome, ref });
  if (run.observations.length > 128) run.observations.shift();
}

function object(v: unknown): Record<string, unknown> {
  return v && typeof v === "object" ? (v as Record<string, unknown>) : {};
}
function target(run: Run, root: string, e: Event) {
  const input = e.tool_input ?? {};
  if (
    (e.tool_name === "Bash" || e.tool_name === "PowerShell") &&
    typeof input.command === "string"
  ) {
    const hash = digest(input.command.trim());
    return run.items.find((i) => i.command === hash);
  }
  if (
    ["Write", "Edit", "MultiEdit"].includes(e.tool_name ?? "") &&
    typeof input.file_path === "string"
  ) {
    const path = relative(root, resolve(root, input.file_path));
    return run.items.find(
      (i) =>
        i.kind === "write" &&
        relative(root, resolve(root, i.files[0])) === path &&
        actionable(run, i)
    );
  }
}

function passed(data: Record<string, unknown>) {
  const code = data.exitCode ?? data.exit_code;
  if (
    (code !== undefined && code !== 0) ||
    data.interrupted ||
    data.backgroundTaskId ||
    data.isError ||
    data.error
  )
    return false;
  const text = String(data.stdout ?? "") + "\n" + String(data.stderr ?? "");
  if (
    /\b(?:[1-9]\d* (?:failed|skipped|todo|pending|ignored)|(?:fail|skipped|todo) [1-9]\d*|no tests|no test files|fail(?!\s+0\b)|not ok)\b/i.test(
      text
    )
  )
    return false;
  // Require a positive test count and a clean result, including Node TAP and cargo summaries.
  return (
    (/(?:^|\n)\s*(?:# |ℹ )?pass [1-9]\d*\b/m.test(text) && /\bfail 0\b/.test(text)) ||
    (/\b[1-9]\d* passed\b/.test(text) &&
      /\b(?:0 failed|Tests?\s+[1-9]\d* passed|test result: ok)\b/.test(text))
  );
}

function denied(e: Event, response: Record<string, unknown>) {
  const failure =
    e.error ??
    (typeof e.tool_response === "string" ? e.tool_response : String(response.error ?? ""));
  return (
    e.hook_event_name === "PermissionDenied" ||
    response.denied === true ||
    /\b(?:denied|permission required|not authorized|not allowed|user rejected|declined|blocked by policy)\b/i.test(
      failure
    )
  );
}

function observe(run: Run, root: string, e: Event) {
  if (!e.tool_use_id) return;
  const id = digest(JSON.stringify([run.generation, e.agent_id, e.tool_use_id]));
  if (run.seen.includes(id)) return;
  const item = target(run, root, e);
  if (e.hook_event_name === "PreToolUse") {
    if (["TaskUpdate", "TaskCreate", "TaskList", "TaskGet"].includes(e.tool_name ?? "")) return;
    if (!(id in run.pending))
      run.pending[id] = item
        ? { id: item.id, revision: revision(root, item), version: item.revision }
        : "";
    return;
  }
  const info = run.pending[id];
  delete run.pending[id];
  run.seen.push(id);
  const bound =
    info && typeof info === "object" && item?.id === info.id && item.revision === info.version
      ? item
      : undefined;
  const before = typeof info === "object" ? info.revision : undefined;
  finishTool(run, root, e, id, info === undefined ? item : bound, before);
}
function finishTool(
  run: Run,
  root: string,
  e: Event,
  id: string,
  item: Item | undefined,
  before: string | undefined
) {
  const data = object(e.tool_response);
  if (e.is_interrupt || data.interrupted) {
    record(run, id, e, "interrupted");
    checkpoint(run, "interrupted");
    return;
  }
  if (denied(e, data)) {
    record(run, id, e, "denied");
    blocked(run, item, "permission_denied");
    return;
  }
  if (e.tool_name === "Agent" && typeof data.agentId === "string" && data.status === "completed") {
    finishChild(run, digest(data.agentId));
  }
  const failure =
    e.hook_event_name === "PostToolUseFailure" ||
    typeof e.tool_response === "string" ||
    Boolean(data.error) ||
    data.isError === true;
  if (failure && e.tool_name === "AskUserQuestion") {
    blocked(
      run,
      run.items.find((i) => actionable(run, i)),
      "decision_required"
    );
  }
  verifyResult(run, root, item, before, id, e, data, failure);
}
function verifyResult(
  run: Run,
  root: string,
  item: Item | undefined,
  before: string | undefined,
  id: string,
  e: Event,
  data: Record<string, unknown>,
  failure: boolean
) {
  const ref = item ? revision(root, item) : "";
  record(run, id, e, failure ? "failure" : "observed", ref);
  if (!item || item.status === "blocked" || !dependenciesMet(run, item)) return;
  if (
    failure &&
    (item.kind === "write" || (data.exitCode === undefined && data.exit_code === undefined))
  ) {
    blocked(run, item, "outcome_unknown");
    return;
  }
  if (item.status === "verified") return;
  const ok = verifiedResult(root, item, data, before, ref, failure);
  finishItem(run, item, ref, id, ok);
}
function verifiedResult(
  root: string,
  item: Item,
  data: Record<string, unknown>,
  before: string | undefined,
  ref: string,
  failure: boolean
) {
  const matchingFile =
    typeof data.filePath === "string" &&
    resolve(root, data.filePath) === resolve(root, item.files[0]);
  return Boolean(
    !failure &&
    ref &&
    before !== undefined &&
    (item.kind === "write" ? matchingFile && before !== ref : before === ref && passed(data))
  );
}
function finishItem(run: Run, item: Item, ref: string, id: string, ok: boolean) {
  if (!ok) {
    delete item.evidence;
    if (item.status !== "failed") delete run.reservation;
    item.status = "failed";
    item.blocker = "check_unverified";
    return;
  }
  delete item.blocker;
  item.evidence = { kind: item.kind, revision: ref, ref: id };
  item.status = "verified";
  run.lastVerified = item.id;
  delete run.reservation;
  if (!run.changes.includes(item.id)) run.changes.push(item.id);
  run.unchanged = 0;
}
function finishChild(run: Run, child: string) {
  if (!run.children.includes(child)) return;
  run.children = run.children.filter((c) => c !== child);
  run.finished.push(child);
  if (run.state === "waiting" && !run.children.length) {
    run.state = "active";
    run.reason = "child_returned";
  }
}
function decisionKey(run: Run, item: Item) {
  return digest(
    JSON.stringify([
      run.generation,
      item.id,
      run.items.map((v) => [v.id, v.status, v.revision, v.evidence?.revision]),
    ])
  );
}

export function admission(run: Run, now: number) {
  if (now >= run.deadline) checkpoint(run, "deadline");
  else if (run.tokens >= run.limits.tokens) checkpoint(run, "token_limit", "quota");
  else if (run.seen.length >= 1024) checkpoint(run, "event_limit");
  else return true;
  return false;
}

function decide(run: Run, root: string, e: Event, now: number): Reply {
  const mapped = e.hook_event_name === "TaskCompleted";
  const task = mappedTask(e, run, mapped);
  if (mapped && !task) return {};
  if (!ready(run, root, e, now, mapped)) return {};
  if (task && !actionable(run, task)) return {};
  const next = task ?? run.items.find((i) => actionable(run, i));
  if (!next) {
    checkpoint(run, "no_authorized_step", "blocked");
    return {};
  }
  if (!budget(run)) return {};
  const key = decisionKey(run, next);
  if (run.lastDecision === key || run.reservation) {
    if (!mapped && (e.stop_hook_active || ++run.unchanged >= run.limits.unchanged))
      checkpoint(run, "no_progress");
    return {};
  }
  run.lastMeter = run.receipts;
  run.lastDecision = key;
  run.reservation = key;
  run.followUps++;
  run.reason = "follow_up_requested";
  return followUp(run, next);
}
function ready(run: Run, root: string, e: Event, now: number, mapped: boolean) {
  if (!admission(run, now)) return false;
  if (!checkScope(run, root)) {
    checkpoint(run, "scope_changed");
    return false;
  }
  if (reconcile(run, root)) delete run.reservation;
  if (run.children.length || e.background_tasks?.length || Object.keys(run.pending).length) {
    checkpoint(run, "pending_work", "waiting");
    return false;
  }
  if (!openIds(run).length) {
    if (!mapped) checkpoint(run, "all_verified", "verified");
    return false;
  }
  return true;
}
function budget(run: Run) {
  if (run.limits.strict && (run.usageGap || run.receipts === run.lastMeter)) {
    checkpoint(run, "usage_missing");
    return false;
  }
  if (run.followUps >= run.limits.turns) {
    checkpoint(run, "follow_up_limit");
    return false;
  }
  return true;
}
function followUp(run: Run, next: Item): Reply {
  const ids = run.items.filter((i) => actionable(run, i)).map((i) => i.id);
  const check =
    next.kind === "test"
      ? "Run its approved test against the current files."
      : next.kind === "write"
        ? "Verify the requested file change."
        : "Provide evidence for review. Ask for confirmation if necessary.";
  const warning =
    run.tokens >= run.limits.tokens * 0.8
      ? " At least 80% of the reported token budget is used."
      : "";
  return {
    decision: "block",
    reason:
      "Open permitted items: " +
      ids.join(", ") +
      ". Continue " +
      next.id +
      ". " +
      check +
      " Stay in scope. Never retry a denied action." +
      warning,
  };
}

export function processEvent(run: Run, root: string, e: Event, now: number): Reply {
  const kind = e.hook_event_name;
  const child = e.agent_id ? digest(e.agent_id) : undefined;
  if (kind === "SubagentStart" && child) {
    if (!run.children.includes(child) && !run.finished.includes(child)) run.children.push(child);
    return {};
  }
  if (child && !run.children.includes(child)) return {};
  if (kind === "SubagentStop" && child) {
    finishChild(run, child);
    return {};
  }
  if (
    child &&
    !["PreToolUse", "PostToolUse", "PostToolUseFailure", "PermissionDenied"].includes(kind)
  )
    return {};
  if (["StopFailure", "Interrupt", "SessionEnd", "PostModelSwitch"].includes(kind))
    stopReason(run, e);
  else return eventUpdate(run, root, e, now);
  return {};
}
function stopReason(run: Run, e: Event) {
  const kind = e.hook_event_name;
  if (kind === "StopFailure") {
    const why = e.error ?? "unknown";
    if (["rate_limit", "billing_error", "account_on_hold"].includes(why))
      checkpoint(run, "provider_quota", "quota");
    else
      checkpoint(
        run,
        [
          "authentication_failed",
          "oauth_org_not_allowed",
          "cloud_credential_error",
          "model_not_found",
          "invalid_request",
        ].includes(why)
          ? why
          : "provider_failure"
      );
  } else if (kind === "Interrupt" || kind === "SessionEnd" || kind === "PostModelSwitch") {
    checkpoint(
      run,
      kind === "Interrupt"
        ? "interrupted"
        : kind === "SessionEnd"
          ? "session_ended"
          : "model_changed"
    );
  }
}
function eventUpdate(run: Run, root: string, e: Event, now: number): Reply {
  const kind = e.hook_event_name;
  if (kind === "TaskCreated" && e.task_id) {
    const id = /^\[(R[1-9]\d?)\]/.exec(e.task_subject ?? "")?.[1];
    const item = run.items.find((i) => i.id === id);
    if (item && !item.task) item.task = digest(e.task_id);
  } else if (
    ["PreToolUse", "PostToolUse", "PostToolUseFailure", "PermissionDenied"].includes(kind)
  ) {
    observe(run, root, e);
    if (run.state === "waiting" && !run.children.length && !Object.keys(run.pending).length)
      run.state = "active";
  } else if (kind === "Stop" || kind === "TaskCompleted") return decide(run, root, e, now);
  return {};
}

function mappedTask(e: Event, run: Run, mapped: boolean) {
  const task =
    mapped && e.task_id ? run.items.find((i) => i.task === digest(e.task_id!)) : undefined;
  return task;
}
