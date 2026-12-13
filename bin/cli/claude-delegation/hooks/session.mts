import type { AgentInfo, EngineInterface, SessionRateLimit } from "claude-code";
import { publish } from "./activity.mjs";
import { belongs, phase, type Reader, type Scope, type Task } from "./task.js";

export type Host = EngineInterface;

export async function audit(
  $: Host,
  level: "INFO" | "WARNING" | "DEBUG" | "ERROR",
  message: string
) {
  $.ui.log(`[${new Date(await $.clock.now()).toISOString()}] ${level} ${message}`, { to: "debug" });
}

export async function current($: Host): Promise<Scope> {
  const owner = await $.env.get("OMNIROUTER_SESSION_ID");
  const model = await $.env.get("CLAUDE_CODE_SUBAGENT_MODEL");
  if (!owner || !model || model !== (await $.session.model())) {
    throw new Error("Delegation requires the original launch and direct model.");
  }
  return { owner, model, root: await $.session.root(), session: await $.session.id() };
}

export async function snapshot($: Host) {
  const scope = await current($);
  const key = `delegation-v1/${scope.owner}/${scope.session}`;
  const { version, value } = await $.store.get(key, { isVersioned: true });
  const task = value as Task | undefined;
  if (task && (!belongs(task, scope) || !Array.isArray(task.readers))) {
    throw new Error("This workspace no longer matches the original task.");
  }
  return { scope, key, version, task };
}

// A conditional write may lose a race with an independent reader. Only replay
// a pure state transition. A spawn, send or draft is always outside this loop.
export async function update(
  $: Host,
  original: Task,
  transition: (task: Task) => boolean,
  includeCancelled = false
) {
  for (let attempt = 0; attempt < 8; attempt++) {
    const { task, key, version } = await snapshot($);
    if (
      !task ||
      task.task !== original.task ||
      !belongs(task, original) ||
      (!includeCancelled && task.cancelled)
    )
      return;
    if (!transition(task)) return;
    const saved = await $.store.set(key, task, { ifVersion: version });
    if (saved.isSet) {
      await publish($, task, saved.version);
      return task;
    }
  }
  throw new Error("Delegation status changed. Check /omni-status.");
}

export function available(list: readonly AgentInfo[], max: number) {
  const active = list.filter((agent) => ["running", "pending", "waiting"].includes(agent.status));
  return Math.max(0, max - active.length);
}

export async function hasCapacity($: Host, needed: number) {
  const limits = await $.agent.limits();
  if (!limits.isBackgroundEnabled || limits.depth < 1) return false;
  if (available(await $.agent.list(), limits.concurrent) < needed) return false;
  return !(await $.session.usage()).rateLimits.some((limit) => limit.percentUsed >= 100);
}

function usage(agent?: AgentInfo) {
  if (!agent?.usage?.length) return "usage unavailable";
  // Claude Code already includes these cumulative readings in the session.
  return agent.usage
    .map(
      (u) =>
        `${u.model} · ${u.input_tokens} in · ${u.output_tokens} out · ${u.cache_read_input_tokens} cache read · ${u.cache_creation_input_tokens} cache write`
    )
    .join(" / ");
}

function formatReader(reader: Reader, now: number, agent?: AgentInfo) {
  const elapsed = Math.max(0, Math.floor(((reader.endedAt ?? now) - reader.startedAt) / 1000));
  const request = agent?.lastRequest;
  const model = request?.model ?? agent?.model ?? reader.model ?? "model unavailable";
  const evidence = reader.state === "completed" ? " · see evidence in the native report" : "";
  return `Reader ${reader.slot} · ${reader.state} · ${elapsed}s · ${model} · effort ${request?.effort ?? "unreported"} · requested max · ${usage(agent)}${evidence}`;
}

export function remaining(limits: readonly SessionRateLimit[]) {
  return (
    limits
      .map((limit) => `${limit.kind} ${Math.max(0, 100 - limit.percentUsed).toFixed(1)}% left`)
      .join(" · ") || "shared quota unavailable"
  );
}

export async function status($: Host, task: Task) {
  const now = await $.clock.now();
  const agents = await $.agent.list();
  const { concurrent } = await $.agent.limits();
  const { rateLimits } = await $.session.usage();
  const rows = task.readers.map((r) =>
    formatReader(
      r,
      now,
      agents.find((a) => a.id === r.id)
    )
  );
  return [
    phase(task),
    `Parent · ${task.model} · max requested · /effort · Applies next turn`,
    ...rows,
    `${available(agents, concurrent)} of ${concurrent} agent slots free · ${remaining(rateLimits)}`,
  ].join("\n");
}
