import { belongs, READER, type Reader, type Task } from "./task.js";
import { commit, snapshot, hasCapacity, update, type Host } from "./session.mjs";
import { matchesRoute, selectedRoute } from "./profile.mjs";
import { publish } from "./activity.mjs";

function awaitingReceipt(reader: Reader) {
  return !!reader.intent && !reader.id && ["starting", "unconfirmed"].includes(reader.state);
}

function sameAttempt(reader: Reader | undefined, expected: Reader) {
  return (
    !!reader &&
    !reader.id &&
    reader.slot === expected.slot &&
    reader.intent === expected.intent &&
    reader.revision === expected.revision &&
    reader.model === expected.model
  );
}

export async function reconcile($: Host, original: Task) {
  const pending = original.readers.filter(awaitingReceipt);
  if (original.handedOff || !pending.length) return original;
  const agents = await $.agent.list().catch(() => []);
  const now = await $.clock.now();
  const saved = await update(
    $,
    original,
    (next) => {
      let changed = false;
      for (const expected of pending) {
        const reader = next.readers[expected.slot - 1];
        if (!sameAttempt(reader, expected) || !awaitingReceipt(reader)) continue;
        const matches = agents.filter(
          (a) =>
            a.spawnedBy === $.plugin.name &&
            a.type === READER &&
            !a.parentId &&
            a.description === reader.intent
        );
        const candidate = matches.length === 1 ? matches[0] : undefined;
        if (!candidate || next.readers.some((r) => r.id === candidate.id)) {
          if (reader.state === "starting") {
            reader.state = "unconfirmed";
            changed = true;
          }
          continue;
        }
        reader.id = candidate.id;
        reader.model = candidate.model ?? reader.model;
        reader.state = "running";
        if (next.cancelled || ["stopped", "failed", "completed"].includes(candidate.status)) {
          // A terminal roster entry contains no report. Never promote it to proof.
          reader.state = "unconfirmed";
          reader.endedAt = now;
        } else delete reader.endedAt;
        changed = true;
      }
      return changed;
    },
    true
  );
  return saved ?? (await snapshot($)).task ?? original;
}

async function result(
  $: Host,
  task: Task,
  index: number,
  state: "denied" | "unconfirmed" | "running" | "failed" | "paused",
  id?: string,
  model?: string
) {
  const now = await $.clock.now();
  return update($, task, (next) => {
    const reader = next.readers[index];
    const expected = task.readers[index];
    if (!sameAttempt(reader, expected)) return false;
    if (id && next.readers.some((r) => r.id === id)) return false;
    if (
      reader.state !== expected.state &&
      !(expected.state === "starting" && reader.state === "unconfirmed")
    )
      return false;
    reader.state = state;
    reader.id = id;
    reader.model = model ?? reader.model;
    if (state !== "running") reader.endedAt = now;
    return true;
  });
}
function mayStart(task: Task, index: number) {
  return (
    task.readers[index]?.slot === index + 1 &&
    task.readers[index].state === "unstarted" &&
    task.readers.slice(0, index).every((r) => ["running", "completed", "waiting"].includes(r.state))
  );
}

// Status can observe the native child before spawn resolves. Accept the
// matching receipt once without publishing or writing the same slot twice.
async function acknowledge($: Host, task: Task, index: number, id: string, model?: string) {
  const saved = await result($, task, index, "running", id, model);
  if (saved) return saved;

  const { task: live } = await snapshot($);
  if (
    !live ||
    !belongs(live, task) ||
    live.task !== task.task ||
    live.activity !== task.activity ||
    live.digest !== task.digest ||
    live.route !== task.route ||
    live.bindingId !== task.bindingId ||
    live.profileSelector !== task.profileSelector ||
    live.cancelled ||
    live.handedOff
  )
    return;

  const expected = task.readers[index];
  const reader = live.readers[index];
  if (
    expected.state === "starting" &&
    expected.intent &&
    reader?.state === "running" &&
    reader.endedAt === undefined &&
    reader.slot === expected.slot &&
    reader.intent === expected.intent &&
    reader.revision === expected.revision &&
    reader.model === expected.model &&
    (model === undefined || reader.model === model) &&
    reader.id === id &&
    !live.readers.some((other, i) => i !== index && other.id === id)
  )
    return live;
}

async function spawn($: Host, task: Task, index: number, prompt: string) {
  const reader = task.readers[index];
  try {
    const started = await $.agent.spawn({
      prompt,
      description: reader.intent!,
      subagentType: READER,
      model: reader.model,
    });
    if (started.deny !== undefined) return result($, task, index, "denied");
    if (started.agentId) return acknowledge($, task, index, started.agentId, started.model);
    return reconcile($, task);
  } catch {
    // Spawn can throw after dispatch. Recover by nonce, never by list position.
  }
  await result($, task, index, "unconfirmed");
  await reconcile($, task);
  return;
}

async function dispatch($: Host, intent: Task, index: number, objective: string) {
  const claimed = await commit($, intent, async (next) => {
    const reader = next.readers[index];
    if (
      !sameAttempt(reader, intent.readers[index]) ||
      reader.state !== "checking" ||
      next.handedOff
    )
      return false;
    const needed = 1 + next.readers.filter((r) => r.state === "unstarted").length;
    const route = await selectedRoute($, next.model, needed);
    if (
      matchesRoute(intent, route) &&
      matchesRoute(next, route) &&
      (await hasCapacity($, needed))
    ) {
      reader.state = "starting";
    } else {
      reader.state = "paused";
      reader.endedAt = await $.clock.now();
    }
    return true;
  });
  if (!claimed) return;
  // Invoke the host immediately after the conditional write. The activity
  // outbox must never hold an authorized launch between claim and dispatch.
  const { task, version } = claimed;
  const launch = task.readers[index].state === "starting" ? spawn($, task, index, objective) : task;
  const [saved] = await Promise.all([launch, publish($, task, version)]);
  return saved;
}

export async function startReader($: Host, task: Task, index: number, objective: string) {
  const remaining = task.readers.filter((r) => r.state === "unstarted").length;
  const route = await selectedRoute($, task.model, remaining);
  if (!matchesRoute(task, route)) return;
  const input = {
    prompt: objective,
    description: `Read-only analysis ${task.task}.${index + 1} ${crypto.randomUUID()}`,
    subagent_type: READER,
    model: route.model,
    run_in_background: true,
  };
  if (!(await hasCapacity($, remaining))) return;
  const now = await $.clock.now();
  const intent = await update($, task, (next) => {
    if (!mayStart(next, index) || !matchesRoute(next, route)) return false;
    Object.assign(next.readers[index], {
      state: "checking",
      intent: input.description,
      model: route.model,
      startedAt: now,
    });
    return true;
  });
  if (!intent) return;
  let checked;
  try {
    checked = await $.tool.check({ tool: "Agent", input });
  } catch {
    // No launch was attempted. A fresh confirmation must repeat the check.
    return update($, intent, (next) => {
      const reader = next.readers[index];
      if (next.handedOff || reader?.state !== "checking" || !sameAttempt(reader, intent.readers[index]))
        return false;
      next.readers[index] = task.readers[index];
      return true;
    });
  }
  if (checked.decision !== "allow")
    return result($, intent, index, checked.decision === "deny" ? "denied" : "paused");
  return dispatch($, intent, index, objective);
}
