/**
 * A2A 1.0 `SendMessageConfiguration.returnImmediately`: with the flag set, `message/send` must
 * answer as soon as the task exists, in an in-progress state, and the client follows the task
 * with `tasks/get`. Before, the route never read the flag: every `message/send` waited for the
 * skill, so a long request held the HTTP call open until the skill ended or timed out.
 * Blocking stays the default.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { NextRequest } from "next/server";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-a2a-return-immediately-"));
process.env.DATA_DIR = TEST_DATA_DIR;
delete process.env.OMNIROUTE_API_KEY;
// The memory recall is not under test; keep it from reaching a memory backend.
process.env.OMNIROUTE_A2A_MEMORY_HITS = "0";

const GATED_SKILL = "test-gated-skill";
const RAW_ERROR = "x /home/u/.omniroute/storage.sqlite\n    at f (/abs/a.ts:1:1)";

type SkillResult = {
  artifacts: Array<{ type: "text"; content: string }>;
  metadata: Record<string, unknown>;
};
type Gate = { resolve: (result: SkillResult) => void; reject: (err: Error) => void };

// One entry per running gated skill, in start order. The test decides when each one ends.
const gates: Gate[] = [];
let skillStarted: (() => void) | undefined;

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const taskExecution = await import("../../src/lib/a2a/taskExecution.ts");
// The route copies the handler table into a Map when it loads, so register the gated skill
// before importing it.
taskExecution.A2A_SKILL_HANDLERS[GATED_SKILL] = () =>
  new Promise<SkillResult>((resolve, reject) => {
    gates.push({ resolve, reject });
    skillStarted?.();
  });
const a2aRoute = await import("../../src/app/a2a/route.ts");
const { getTaskManager } = await import("../../src/lib/a2a/taskManager.ts");
const { memoryManager } = await import("../../src/lib/memory/manager.ts");

const DONE: SkillResult = { artifacts: [{ type: "text", content: "done" }], metadata: {} };

function makeJsonRpcRequest(body: unknown): NextRequest {
  return new Request("http://localhost/a2a", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  }) as unknown as NextRequest;
}

function sendRequest(method: string, configuration?: Record<string, unknown>) {
  return a2aRoute.POST(
    makeJsonRpcRequest({
      jsonrpc: "2.0",
      id: "1",
      method,
      params: {
        skill: GATED_SKILL,
        messages: [{ role: "user", content: "hi" }],
        ...(configuration ? { configuration } : {}),
      },
    })
  );
}

/** Resolves once the next gated skill is running. */
function nextSkillStart(): Promise<void> {
  return new Promise<void>((resolve) => {
    skillStarted = () => {
      skillStarted = undefined;
      resolve();
    };
  });
}

type SendBody = {
  result?: {
    task?: { id?: string; state?: string; status?: { state?: string } };
    artifacts?: unknown;
  };
  error?: { code?: number; message?: string };
};

/**
 * Sends `message/send` and returns its reply, or `null` when the route is still waiting for
 * the skill 300 ms after the skill started. A blocking route never answers while the gate is
 * closed, so the race is what tells the two modes apart without hanging the test.
 */
async function sendWhileSkillRuns(
  method: string,
  configuration?: Record<string, unknown>
): Promise<{ reply: SendBody | null; pending: Promise<Response> }> {
  const started = nextSkillStart();
  const pending = sendRequest(method, configuration);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const stillWaiting = started.then(
    () => new Promise<null>((resolve) => (timer = setTimeout(() => resolve(null), 300)))
  );
  const winner = await Promise.race([pending, stillWaiting]);
  if (timer) clearTimeout(timer);
  return { reply: winner ? ((await winner.json()) as SendBody) : null, pending };
}

type TaskView = {
  id: string;
  state: string;
  artifacts: Array<{ type: string; content: string }>;
};

async function tasksGet(taskId: string): Promise<TaskView> {
  const res = await a2aRoute.POST(
    makeJsonRpcRequest({ jsonrpc: "2.0", id: "get", method: "tasks/get", params: { taskId } })
  );
  const body = (await res.json()) as { result?: { task?: TaskView } };
  assert.ok(body.result?.task, `tasks/get returns the task: ${JSON.stringify(body)}`);
  return body.result.task;
}

/** Polls `tasks/get` until the task leaves `working`, the way a client follows a task. */
async function followUntilSettled(taskId: string): Promise<TaskView> {
  for (let i = 0; i < 200; i++) {
    const task = await tasksGet(taskId);
    if (task.state !== "working") return task;
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
  throw new Error(`task ${taskId} never left the working state`);
}

test.before(async () => {
  await settingsDb.updateSettings({ a2aEnabled: true });
});

test.afterEach(() => {
  // A test that failed half-way must not leave a skill (and a blocking request) pending.
  while (gates.length > 0) gates.pop()?.resolve(DONE);
  skillStarted = undefined;
});

test.after(() => {
  delete taskExecution.A2A_SKILL_HANDLERS[GATED_SKILL];
  getTaskManager().destroy();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("returnImmediately: message/send answers `working` while the skill is still running", async () => {
  const { reply } = await sendWhileSkillRuns("message/send", { returnImmediately: true });

  assert.ok(reply, "message/send waited for the skill instead of returning immediately");
  assert.equal(reply.error, undefined, JSON.stringify(reply));
  assert.ok(reply.result?.task?.id, "the reply carries the task id");
  assert.equal(reply.result?.task?.state, "working");
  assert.equal(reply.result?.artifacts, undefined, "no artifacts exist yet");
});

test("returnImmediately: tasks/get follows the task from `working` to `completed`", async () => {
  const { reply } = await sendWhileSkillRuns("message/send", { returnImmediately: true });
  assert.ok(reply, "message/send waited for the skill instead of returning immediately");
  const taskId = reply.result?.task?.id as string;

  const running = await tasksGet(taskId);
  assert.equal(running.state, "working");
  assert.deepEqual(running.artifacts, []);

  gates.shift()?.resolve({ artifacts: [{ type: "text", content: "late answer" }], metadata: {} });

  const settled = await followUntilSettled(taskId);
  assert.equal(settled.state, "completed");
  assert.deepEqual(settled.artifacts, [{ type: "text", content: "late answer" }]);
});

test("return_immediately (snake_case) is honored the same way", async () => {
  const { reply } = await sendWhileSkillRuns("message/send", { return_immediately: true });

  assert.ok(reply, "message/send waited for the skill instead of returning immediately");
  assert.equal(reply.result?.task?.state, "working");
});

test("returnImmediately: a skill that fails in the background leaves the task `failed`", async () => {
  const { reply } = await sendWhileSkillRuns("message/send", { returnImmediately: true });
  assert.ok(reply, "message/send waited for the skill instead of returning immediately");
  const taskId = reply.result?.task?.id as string;

  gates.shift()?.reject(new Error(RAW_ERROR));

  const settled = await followUntilSettled(taskId);
  assert.equal(settled.state, "failed");
  assert.equal(settled.artifacts.length, 1);
  assert.equal(settled.artifacts[0].type, "error");
  const content = settled.artifacts[0].content;
  assert.ok(content.length > 0, "the failed task carries the error message");
  assert.ok(!content.includes("/home/"), `the error leaks an absolute path: ${content}`);
  assert.ok(!content.includes("    at "), `the error leaks a stack frame: ${content}`);
});

test("returnImmediately: a task cancelled while it runs stays `cancelled` when the skill ends", async () => {
  const { reply } = await sendWhileSkillRuns("message/send", { returnImmediately: true });
  assert.ok(reply, "message/send waited for the skill instead of returning immediately");
  const taskId = reply.result?.task?.id as string;

  const res = await a2aRoute.POST(
    makeJsonRpcRequest({ jsonrpc: "2.0", id: "c", method: "tasks/cancel", params: { taskId } })
  );
  assert.equal(res.status, 200);
  gates.shift()?.resolve(DONE);
  // Let the background run reach its (refused) completion.
  await new Promise((resolve) => setTimeout(resolve, 20));

  const task = await tasksGet(taskId);
  assert.equal(task.state, "cancelled");
  assert.deepEqual(task.artifacts, []);
});

test("returnImmediately: a task cancelled before the skill starts never starts it", async () => {
  // The memory recall runs before the skill. Hold it open so the cancel lands in between.
  let releaseRecall!: () => void;
  const recall = new Promise<never[]>((resolve) => (releaseRecall = () => resolve([])));
  const originalBackend = memoryManager.getPrimaryBackend;
  memoryManager.getPrimaryBackend = (() => ({
    search: () => recall,
  })) as unknown as typeof memoryManager.getPrimaryBackend;
  process.env.OMNIROUTE_A2A_MEMORY_HITS = "1";

  try {
    const res = await sendRequest("message/send", { returnImmediately: true });
    const reply = (await res.json()) as SendBody;
    const taskId = reply.result?.task?.id as string;
    assert.equal(reply.result?.task?.state, "working");
    assert.equal(gates.length, 0, "the skill waits for the memory recall");

    await a2aRoute.POST(
      makeJsonRpcRequest({ jsonrpc: "2.0", id: "c", method: "tasks/cancel", params: { taskId } })
    );
    releaseRecall();
    await new Promise((resolve) => setTimeout(resolve, 20));

    assert.equal(gates.length, 0, "the skill of a cancelled task was started");
    assert.equal((await tasksGet(taskId)).state, "cancelled");
  } finally {
    releaseRecall();
    memoryManager.getPrimaryBackend = originalBackend;
    process.env.OMNIROUTE_A2A_MEMORY_HITS = "0";
  }
});

test("a smart-routing task cancelled while the skill module loads never calls upstream", async () => {
  const originalFetch = globalThis.fetch;
  let upstreamCalls = 0;
  globalThis.fetch = (async () => {
    upstreamCalls++;
    return Response.json({ choices: [{ message: { content: "done" } }] });
  }) as typeof globalThis.fetch;

  try {
    const tm = getTaskManager();
    const task = tm.createTask({
      skill: "smart-routing",
      messages: [{ role: "user", content: "hi" }],
    });
    tm.updateTask(task.id, "working");

    // The handler awaits its skill module before it runs the skill, so a cancel issued right
    // after the call lands in between. The task's abort signal is gone by then.
    const running = taskExecution.A2A_SKILL_HANDLERS["smart-routing"](task);
    tm.cancelTask(task.id);

    await assert.rejects(running, /is cancelled/);
    assert.equal(upstreamCalls, 0, "the upstream call of a cancelled task was started");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("returnImmediately: the A2A 1.0 SendMessage alias answers TASK_STATE_WORKING", async () => {
  const { reply } = await sendWhileSkillRuns("SendMessage", { returnImmediately: true });

  assert.ok(reply, "SendMessage waited for the skill instead of returning immediately");
  assert.ok(reply.result?.task?.id, "the reply carries the task id");
  assert.equal(reply.result?.task?.status?.state, "TASK_STATE_WORKING");
  assert.equal(reply.result?.task?.state, undefined, "a 1.0 reply has no v0.3 state field");
});

for (const [label, configuration] of [
  ["no configuration", undefined],
  ["returnImmediately: false", { returnImmediately: false }],
  ['a non-boolean returnImmediately ("true")', { returnImmediately: "true" }],
] as const) {
  test(`blocking stays the default: ${label} waits for the skill`, async () => {
    const { reply, pending } = await sendWhileSkillRuns("message/send", configuration);
    assert.equal(reply, null, "message/send answered before the skill finished");

    gates.shift()?.resolve(DONE);
    const body = (await (await pending).json()) as SendBody;
    assert.equal(body.error, undefined, JSON.stringify(body));
    assert.equal(body.result?.task?.state, "completed");
    assert.deepEqual(body.result?.artifacts, DONE.artifacts);
  });
}
