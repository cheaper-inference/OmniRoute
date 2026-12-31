/**
 * An A2A 1.0 client that sends with `returnImmediately` follows the task with `GetTask` and stops it
 * with `CancelTask`. Both return the task itself, in the 1.0 shape. The 0.3 names keep their replies.
 */
import test from "node:test";
import assert from "node:assert/strict";
import type { NextRequest } from "next/server";

import "../_setup/isolateDataDir.ts";

delete process.env.OMNIROUTE_API_KEY;
process.env.OMNIROUTE_A2A_MEMORY_HITS = "0";

const SKILL = "test-v1-task-methods";

type SkillResult = {
  artifacts: Array<{ type: "text"; content: string }>;
  metadata: Record<string, unknown>;
};
type V1Task = {
  id?: string;
  task?: unknown;
  state?: string;
  status?: { state?: string; message?: { parts?: Array<{ text?: string }> } };
  artifacts?: Array<{ parts?: Array<{ text?: string }> }>;
};
type Reply<T> = { result?: T; error?: { code: number; message: string } };

let endSkill: { resolve: (result: SkillResult) => void; reject: (err: Error) => void };

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const taskExecution = await import("../../src/lib/a2a/taskExecution.ts");
// The route copies the handlers when it loads, so the skill is registered first.
taskExecution.A2A_SKILL_HANDLERS[SKILL] = () =>
  new Promise<SkillResult>((resolve, reject) => {
    endSkill = { resolve, reject };
  });
const route = await import("../../src/app/a2a/route.ts");
const { getTaskManager } = await import("../../src/lib/a2a/taskManager.ts");

test.before(async () => {
  await settingsDb.updateSettings({ a2aEnabled: true });
});

test.after(() => {
  delete taskExecution.A2A_SKILL_HANDLERS[SKILL];
  getTaskManager().destroy();
  core.resetDbInstance();
});

async function call<T>(method: string, params: Record<string, unknown>): Promise<Reply<T>> {
  const request = new Request("http://localhost/a2a", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: "1", method, params }),
  }) as unknown as NextRequest;
  return (await (await route.POST(request)).json()) as Reply<T>;
}

/** Starts the skill with `returnImmediately` and returns the id of the running task. */
async function startTask(): Promise<string> {
  const reply = await call<{ task?: V1Task }>("SendMessage", {
    skill: SKILL,
    message: { role: "ROLE_USER", parts: [{ text: "hi" }] },
    configuration: { returnImmediately: true },
  });
  const id = reply.result?.task?.id;
  assert.ok(id, JSON.stringify(reply));
  return id;
}

async function getTask(id: string): Promise<V1Task> {
  const reply = await call<V1Task>("GetTask", { id });
  assert.ok(reply.result, JSON.stringify(reply));
  return reply.result;
}

const nextTurn = () => new Promise((resolve) => setImmediate(resolve));

test("GetTask returns the running task itself, with no text yet", async () => {
  const id = await startTask();

  assert.deepEqual(await getTask(id), { id, status: { state: "TASK_STATE_WORKING" } });

  endSkill.resolve({ artifacts: [], metadata: {} });
  await nextTurn();
});

test("GetTask returns the text of a finished task where SendMessage puts it", async () => {
  const id = await startTask();
  endSkill.resolve({ artifacts: [{ type: "text", content: "late answer" }], metadata: {} });
  await nextTurn();

  const task = await getTask(id);

  assert.equal(task.id, id);
  assert.equal(task.task, undefined, "GetTask has no `task` wrapper");
  assert.equal(task.state, undefined, "a 1.0 task has no 0.3 state field");
  assert.equal(task.status?.state, "TASK_STATE_COMPLETED");
  assert.equal(task.status?.message?.parts?.[0]?.text, "late answer");
  assert.equal(task.artifacts?.[0]?.parts?.[0]?.text, "late answer");
});

test("GetTask reports a skill that failed, without the raw error", async () => {
  const id = await startTask();
  endSkill.reject(
    new Error("no answer from /home/u/.omniroute/storage.sqlite\n    at f (/abs/a.ts:1:1)")
  );
  await nextTurn();

  const task = await getTask(id);

  assert.equal(task.status?.state, "TASK_STATE_FAILED");
  const text = task.status?.message?.parts?.[0]?.text ?? "";
  assert.match(text, /no answer from/);
  assert.doesNotMatch(text, /\/home\/|    at /);
});

test("GetTask says why a task that outlived its limit failed", async () => {
  const id = await startTask();
  const stored = getTaskManager().getTask(id);
  assert.ok(stored);
  stored.expiresAt = new Date(0).toISOString();

  const task = await getTask(id);

  assert.equal(task.status?.state, "TASK_STATE_FAILED");
  assert.equal(task.status?.message?.parts?.[0]?.text, "Task expired");

  endSkill.resolve({ artifacts: [], metadata: {} });
  await nextTurn();
});

test("CancelTask stops the task and spells the state the 1.0 way", async () => {
  const id = await startTask();

  const reply = await call<V1Task>("CancelTask", { id });
  assert.deepEqual(reply.result, { id, status: { state: "TASK_STATE_CANCELED" } });

  endSkill.resolve({ artifacts: [{ type: "text", content: "too late" }], metadata: {} });
  await nextTurn();
  assert.deepEqual(await getTask(id), { id, status: { state: "TASK_STATE_CANCELED" } });
});

test("tasks/get and tasks/cancel keep their 0.3 replies", async () => {
  const id = await startTask();

  const running = await call<{ task?: { id?: string; state?: string } }>("tasks/get", {
    taskId: id,
  });
  assert.equal(running.result?.task?.id, id);
  assert.equal(running.result?.task?.state, "working");

  const cancelled = await call<unknown>("tasks/cancel", { taskId: id });
  assert.deepEqual(cancelled.result, { task: { id, state: "cancelled" } });

  endSkill.resolve({ artifacts: [], metadata: {} });
  await nextTurn();
});
