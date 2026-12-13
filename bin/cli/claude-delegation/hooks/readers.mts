import { READER, type Task } from "./task.js";
import { snapshot, hasCapacity, update, type Host } from "./session.mjs";
import { selectedRoute } from "./profile.mjs";

export async function reconcile($: Host, original: Task) {
  if (original.handedOff || !original.readers.some((r) => r.intent && !r.id)) return original;
  const agents = await $.agent.list().catch(() => []);
  const now = await $.clock.now();
  const saved = await update(
    $,
    original,
    (next) => {
      let changed = false;
      for (const reader of next.readers) {
        if (!reader.intent || reader.id || !["unconfirmed", "starting"].includes(reader.state))
          continue;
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
    if (!reader || reader.intent !== task.readers[index].intent || reader.id) return false;
    if (id && next.readers.some((r) => r.id === id)) return false;
    if (!["starting", "unconfirmed"].includes(reader.state)) return false;
    reader.state = state;
    reader.id = id;
    reader.model = model ?? reader.model;
    if (state !== "running") reader.endedAt = now;
    return true;
  });
}
function mayStart(task: Task, index: number) {
  return (
    task.readers[index]?.state === "unstarted" &&
    task.readers.slice(0, index).every((r) => ["running", "completed", "waiting"].includes(r.state))
  );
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
    if (started.agentId) return result($, task, index, "running", started.agentId, started.model);
    return reconcile($, task);
  } catch {
    // Spawn can throw after dispatch. Recover by nonce, never by list position.
  }
  await result($, task, index, "unconfirmed");
  await reconcile($, task);
  return;
}

export async function startReader($: Host, task: Task, index: number, objective: string) {
  const remaining = task.readers.filter((r) => r.state === "unstarted").length;
  const route = await selectedRoute($, task.model, remaining);
  if (!route || route.bindingId !== task.bindingId || route.model !== task.route) return;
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
    if (!mayStart(next, index)) return false;
    Object.assign(next.readers[index], {
      state: "starting",
      intent: input.description,
      model: route.model,
      startedAt: now,
    });
    return true;
  });
  if (!intent) return;
  const checked = await $.tool.check({ tool: "Agent", input }).catch(() => undefined);
  if (!checked) return result($, intent, index, "failed");
  if (checked.decision !== "allow")
    return result($, intent, index, checked.decision === "deny" ? "denied" : "paused");
  const latest = await selectedRoute($, task.model, remaining);
  if (
    !latest ||
    latest.model !== route.model ||
    latest.bindingId !== route.bindingId ||
    !(await hasCapacity($, remaining))
  )
    return result($, intent, index, "paused");
  const current = (await snapshot($)).task;
  if (
    !current ||
    current.cancelled ||
    current.readers[index]?.intent !== input.description ||
    current.readers[index].state !== "starting"
  )
    return;
  return spawn($, intent, index, objective);
}
