import type { Host } from "./session.mjs";
import type { Task } from "./task.js";

function summary(task: Task) {
  if (task.cancelled) return { state: "cancelled", reason: "cancelled" };
  if (task.handedOff) return { state: "handed_back", reason: "review" };
  const states = task.readers.map((r) => r.state);
  if (states.includes("waiting")) return { state: "waiting", reason: "pending" };
  if (states.includes("denied")) return { state: "blocked", reason: "denied" };
  if (states.includes("paused")) return { state: "paused", reason: "paused" };
  if (states.some((s) => ["invalid", "failed", "stopped", "unconfirmed"].includes(s)))
    return { state: "interrupted", reason: "review" };
  return { state: "active", reason: "ready" };
}

// A write failure must never retry a spawn or an answer. The next status
// read can publish the same committed revision again.
export async function publish($: Host, task: Task, revision: number) {
  try {
    if (!task.activity) return;
    const dir = await $.env.get("OMNIROUTE_DELEGATION_OUTBOX");
    if (!dir || !/^([a-z]:[\\/]|\/)/i.test(dir)) return;
    const id = task.activity;
    const event = {
      version: 1,
      kind: "delegation",
      id,
      revision,
      at: await $.clock.now(),
      ...summary(task),
      completedSteps: task.readers.filter((r) => r.state === "completed").length,
      denials: task.readers.filter((r) => r.state === "denied").length,
    };
    await $.fs.write(dir + "/" + id + "-" + revision + ".json", JSON.stringify(event), {
      ifVersion: 0,
    });
  } catch {
    $.ui.log(
      "[" +
        new Date(await $.clock.now()).toISOString() +
        "] WARNING Local activity delivery deferred.",
      { to: "debug" }
    );
  }
}
