import { resolve } from "node:path";
import { z } from "zod";
import { launchedReader } from "./nativeReturn.ts";
import { checkResult } from "./checkResult.ts";
import {
  checkScope,
  dependenciesMet,
  digest,
  pathKey,
  proofContext,
  reconcile,
  revision,
  writeRevision,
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
  last_assistant_message: z.string().optional(),
});
export type Event = z.infer<typeof hookSchema>;
export type Reply = {
  decision?: "block";
  continue?: false;
  reason?: string;
  systemMessage?: string;
  hookSpecificOutput?: {
    hookEventName: string;
    additionalContext?: string;
    permissionDecision?: "deny";
    permissionDecisionReason?: string;
  };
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
  return (
    i.status !== "verified" &&
    i.status !== "blocked" &&
    i.blocker !== "check_incomplete" &&
    i.blocker !== "check_unverified" &&
    i.blocker !== "check_pending" &&
    dependenciesMet(run, i)
  );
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
function mutationPath(root: string, e: Event) {
  const file = e.tool_input?.file_path;
  if (typeof file === "string" && ["Write", "Edit", "MultiEdit"].includes(e.tool_name ?? ""))
    return pathKey(root, file);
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
  const path = mutationPath(root, e);
  if (path) {
    return run.items.find(
      (i) => i.kind === "write" && pathKey(root, i.files[0]) === path && actionable(run, i)
    );
  }
}

function denied(e: Event, response: Record<string, unknown>) {
  const failure =
    e.error ??
    (typeof e.tool_response === "string" ? e.tool_response : String(response.error ?? ""));
  return (
    e.hook_event_name === "PermissionDenied" ||
    response.denied === true ||
    (!/^Exit code \d+\b/.test(failure) &&
      /\b(?:denied|permission required|not authorized|not allowed|user rejected|declined|blocked by policy)\b/i.test(
        failure.split("\n", 1)[0]
      ))
  );
}

export function tracksTool(e: Event) {
  return !["TaskUpdate", "TaskCreate", "TaskList", "TaskGet"].includes(e.tool_name ?? "");
}

const writePrefix = "write:";
const writeRef = (path: string) => writePrefix + digest(path);

function unboundTool(root: string, e: Event) {
  if (e.tool_name === "AskUserQuestion") return "question";
  if (e.tool_name === "Agent") return "agent";
  // An edit can change a checked input even if the plan has no matching write.
  const path = mutationPath(root, e);
  return path ? writeRef(path) : "";
}

function beginTool(run: Run, root: string, e: Event, id: string, item?: Item) {
  if (!tracksTool(e)) return;
  if (id in run.pending) return;
  if (!item) {
    run.pending[id] = unboundTool(root, e);
    return;
  }
  run.pending[id] = {
    id: item.id,
    revision: revision(root, item),
    version: item.revision,
    context: proofContext(run, item),
    tool: e.tool_name,
    expected:
      e.tool_name === "Write" && typeof e.tool_input?.content === "string"
        ? writeRevision(e.tool_input.content)
        : undefined,
  };
  if (item.kind !== "test" || item.status === "blocked") return;
  // Order by admission, not completion. An older receipt can close only its
  // own pending slot, even across compaction or a parent/child handback.
  item.attempt = id;
  item.status = "pending";
  item.blocker = "check_pending";
  delete item.evidence;
  reconcileTools(run, root);
}

type Pending = Run["pending"][string] | undefined;

function pendingWrite(run: Run, root: string, info: Pending) {
  if (!info) return;
  if (typeof info === "string") return info.startsWith(writePrefix) ? info : undefined;
  const item = run.items.find((i) => i.id === info.id);
  if (item?.kind === "write") return writeRef(pathKey(root, item.files[0]));
}

// Dependencies point backward. One forward pass covers every proof that
// could change when a writer returns, including ordered edits of the same file.
function pendingProofs(run: Run, root: string) {
  const writes = new Set<string>();
  for (const info of Object.values(run.pending)) {
    const ref = pendingWrite(run, root, info);
    if (ref) writes.add(ref);
  }
  const deferred = new Set<string>();
  if (!writes.size) return deferred;
  for (const item of run.items) {
    if (
      item.files.some((file) => writes.has(writeRef(pathKey(root, file)))) ||
      item.depends.some((id) => deferred.has(id))
    )
      deferred.add(item.id);
  }
  return deferred;
}

function reconcileTools(run: Run, root: string) {
  if (reconcile(run, root, pendingProofs(run, root))) delete run.reservation;
}

function receiptId(run: Run, e: Event) {
  const current = digest(JSON.stringify([run.session, e.agent_id, e.tool_use_id]));
  const legacy = digest(JSON.stringify([run.generation, e.agent_id, e.tool_use_id]));
  const id = legacy in run.pending ? legacy : current;
  return run.seen.includes(id) || run.seen.includes(legacy) ? undefined : id;
}

// Cancellation stops continuation, but a matching tool can still hand back
// its desktop hold. Never credit a late result to a cancelled checklist.
export function cancelledHandback(run: Run, e: Event) {
  if (e.hook_event_name === "SubagentStop" && e.agent_id) {
    finishChild(run, digest(e.agent_id));
    return true;
  }
  if (
    !e.tool_use_id ||
    !["PostToolUse", "PostToolUseFailure", "PermissionDenied"].includes(e.hook_event_name)
  )
    return false;
  const id = receiptId(run, e);
  if (!id || !(id in run.pending)) return false;
  delete run.pending[id];
  run.seen.push(id);
  completeAgent(run, e, object(e.tool_response));
  return true;
}
function completeAgent(run: Run, e: Event, data: Record<string, unknown>) {
  if (e.tool_name === "Agent" && data.status === "completed" && typeof data.agentId === "string")
    finishChild(run, digest(data.agentId));
}

function observe(run: Run, root: string, e: Event) {
  const item = target(run, root, e);
  if (!e.tool_use_id) {
    if (item) blocked(run, item, "outcome_unknown");
    return;
  }
  const id = receiptId(run, e);
  if (!id) return;
  if (e.hook_event_name === "PreToolUse") {
    beginTool(run, root, e, id, item);
    return;
  }
  const info = run.pending[id];
  delete run.pending[id];
  run.seen.push(id);
  finishTool(run, root, e, id, info, item);
  if (!Object.keys(run.pending).length || pendingWrite(run, root, info)) reconcileTools(run, root);
}

function restricted(run: Run, id: string, e: Event, data: Record<string, unknown>, started?: Item) {
  if (e.is_interrupt || data.interrupted) {
    record(run, id, e, "interrupted");
    if (started && started.status !== "blocked") blocked(run, started, "interrupted");
    checkpoint(run, "interrupted");
    return true;
  }
  if (denied(e, data)) {
    record(run, id, e, "denied");
    run.denials = Math.min(Number.MAX_SAFE_INTEGER, run.denials + 1);
    blocked(run, started, "permission_denied");
    return true;
  }
  return false;
}
function failed(e: Event, data: Record<string, unknown>) {
  return (
    e.hook_event_name === "PostToolUseFailure" ||
    typeof e.tool_response === "string" ||
    Boolean(data.error) ||
    data.isError === true
  );
}

function finishTool(run: Run, root: string, e: Event, id: string, info: Pending, item?: Item) {
  const data = object(e.tool_response);
  const started = typeof info === "object" ? run.items.find((v) => v.id === info.id) : item;
  if (restricted(run, id, e, data, started)) return;
  if (info === "agent") launchedReader(run, e, data);
  completeAgent(run, e, data);
  if (started?.kind === "test" && typeof info === "object" && started.attempt !== id) {
    record(run, id, e, "superseded");
    return;
  }
  if (typeof info === "object" && (started !== item || info.tool !== e.tool_name)) {
    if (started?.kind === "test") blocked(run, started, "outcome_unknown");
    record(run, id, e, "mismatched");
    return;
  }
  const failure = failed(e, data);
  if (failure && e.tool_name === "AskUserQuestion") {
    blocked(
      run,
      run.items.find((i) => actionable(run, i)),
      "decision_required"
    );
  }
  verifyResult(run, root, item, info, id, e, data, failure);
}

function verifyResult(
  run: Run,
  root: string,
  item: Item | undefined,
  info: Pending,
  id: string,
  e: Event,
  data: Record<string, unknown>,
  failure: boolean
) {
  const ref = item ? revision(root, item) : "";
  record(run, id, e, failure ? "failure" : "observed", ref);
  if (!item || item.status === "blocked") return;
  if (typeof info !== "object") {
    blocked(run, item, "outcome_unknown");
    return;
  }
  if (!checkScope(run, root)) {
    blocked(run, item, "outcome_unknown");
    checkpoint(run, "scope_changed");
    return;
  }
  if (
    info.version !== item.revision ||
    info.context !== proofContext(run, item) ||
    !dependenciesMet(run, item)
  ) {
    if (item.kind === "write") blocked(run, item, "outcome_unknown");
    else {
      item.status = "stale";
      delete item.blocker;
      delete item.evidence;
    }
    return;
  }
  if (item.kind === "write") {
    if (failure || !matchingWrite(root, item, data, info.revision, ref, info.expected)) {
      blocked(run, item, "outcome_unknown");
      return;
    }
  } else if (!matchingCheck(run, item, e, data, info.revision, ref, failure)) return;
  finishItem(run, item, ref, id, info.revision);
}

function matchingWrite(
  root: string,
  item: Item,
  data: Record<string, unknown>,
  before: string,
  ref: string,
  expected?: string
) {
  return (
    ref &&
    before !== ref &&
    (expected === undefined || expected === ref) &&
    typeof data.filePath === "string" &&
    resolve(root, data.filePath) === resolve(root, item.files[0])
  );
}

function matchingCheck(
  run: Run,
  item: Item,
  e: Event,
  data: Record<string, unknown>,
  before: string,
  ref: string,
  failure: boolean
) {
  const result = checkResult(String(e.tool_input?.command ?? "").trim(), data, failure, e.error);
  if (result === "passed" && ref && before === ref) return true;
  if (result === "execution_metadata_missing" || result === "outcome_unknown") {
    blocked(run, item, result);
    return false;
  }
  delete item.evidence;
  item.status = "failed";
  item.blocker = result === "passed" ? "check_unverified" : result;
  delete run.reservation;
  return false;
}

function finishItem(run: Run, item: Item, ref: string, id: string, before: string) {
  delete item.blocker;
  item.evidence = {
    kind: item.kind,
    revision: ref,
    ref: id,
    context: proofContext(run, item),
    before: item.kind === "write" ? before : undefined,
  };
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

function nextStep(run: Run, task?: Item) {
  if (!task) return run.items.find((i) => actionable(run, i));
  if (actionable(run, task)) return task;
  const required = new Set(task.depends);
  // Dependencies point to earlier items, so one reverse pass covers all ancestors.
  for (const item of run.items.toReversed()) {
    if (required.has(item.id) && item.status !== "verified")
      for (const id of item.depends) required.add(id);
  }
  return run.items.find((item) => required.has(item.id) && actionable(run, item));
}

function keepOpen(task?: Item, deferred?: ReadonlySet<string>): Reply {
  if (!task || (task.status === "verified" && !deferred?.has(task.id))) return {};
  // This veto does not reserve another turn or authorize pending work.
  return {
    decision: "block",
    continue: false,
    reason: task.id + " is still open. Wait for its evidence and prerequisites.",
  };
}

function decide(run: Run, root: string, e: Event, now: number): Reply {
  const mapped = e.hook_event_name === "TaskCompleted";
  const task = mappedTask(e, run, mapped);
  if (mapped && !task) return {};
  if (!ready(run, root, e, now, mapped)) return keepOpen(task, pendingProofs(run, root));
  if (task?.status === "verified") return {};
  const next = nextStep(run, task);
  if (!next) {
    if (!mapped) checkpoint(run, "no_authorized_step", "blocked");
    return keepOpen(task);
  }
  const key = decisionKey(run, next);
  if (run.lastDecision === key || run.reservation) {
    if (!mapped && (e.stop_hook_active || ++run.unchanged >= run.limits.unchanged))
      checkpoint(run, "no_progress");
    return keepOpen(task);
  }
  if (!budget(run)) return keepOpen(task);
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
  if (run.children.length || e.background_tasks?.length || Object.keys(run.pending).length) {
    if (!mapped) checkpoint(run, "pending_work", "waiting");
    return false;
  }
  if (reconcile(run, root)) delete run.reservation;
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

function registerChild(run: Run, child: string) {
  if (run.children.includes(child) || run.finished.includes(child)) return;
  run.children.push(child);
  run.readers[child] ??= { prompt: run.prompt };
}

export function processEvent(run: Run, root: string, e: Event, now: number): Reply {
  const kind = e.hook_event_name;
  const child = e.agent_id ? digest(e.agent_id) : undefined;
  if (kind === "SubagentStart" && child) {
    registerChild(run, child);
    return {};
  }
  if (child && !run.children.includes(child)) return {};
  if (kind === "SubagentStop" && child) {
    const reader = run.readers[child];
    if (reader && e.last_assistant_message) reader.result = digest(e.last_assistant_message);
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
    if (kind === "SessionEnd") run.attachmentRequired = true;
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
