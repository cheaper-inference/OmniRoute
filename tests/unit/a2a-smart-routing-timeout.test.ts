/**
 * The smart-routing skill bounds its upstream /v1/chat/completions call with a timeout. It was a
 * hard-coded 30 s: a request that needs longer failed with "The operation was aborted due to
 * timeout" and the operator had no setting to change. OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS
 * sets it; unset or invalid keeps the 30 s default.
 */
import assert from "node:assert/strict";
import { test } from "node:test";

// Keep the task manager's persistence away from a real user database.
import "../_setup/isolateDataDir.ts";

const core = await import("../../src/lib/db/core.ts");
const { getTaskManager } = await import("../../src/lib/a2a/taskManager.ts");
const smartRouting = await import("../../src/lib/a2a/skills/smartRouting.ts");

const ENV = "OMNIROUTE_A2A_SMART_ROUTING_TIMEOUT_MS";
const completion = { choices: [{ message: { content: "done" } }], model: "m", provider: "p" };

function newWorkingTask() {
  const tm = getTaskManager();
  const task = tm.createTask({
    skill: "smart-routing",
    messages: [{ role: "user", content: "hi" }],
  });
  tm.updateTask(task.id, "working");
  return task;
}

/** Runs the skill against a fetch that answers at once; returns every AbortSignal.timeout delay. */
async function timeoutDelaysOfOneRun(): Promise<number[]> {
  const originalFetch = globalThis.fetch;
  const originalTimeout = AbortSignal.timeout;
  const delays: number[] = [];
  AbortSignal.timeout = (ms: number) => {
    delays.push(ms);
    return originalTimeout.call(AbortSignal, ms);
  };
  globalThis.fetch = (async () => Response.json(completion)) as typeof globalThis.fetch;
  try {
    await smartRouting.executeSmartRouting(newWorkingTask());
  } finally {
    globalThis.fetch = originalFetch;
    AbortSignal.timeout = originalTimeout;
  }
  return delays;
}

test.afterEach(() => {
  delete process.env[ENV];
});

test.after(() => {
  getTaskManager().destroy();
  // newWorkingTask() persists the task, which opens the SQLite handle.
  core.resetDbInstance();
});

test("the upstream call keeps the 30 s timeout when the variable is unset", async () => {
  delete process.env[ENV];
  assert.deepEqual(await timeoutDelaysOfOneRun(), [30000]);
});

test("the upstream call uses the configured timeout", async () => {
  process.env[ENV] = "120000";
  assert.deepEqual(await timeoutDelaysOfOneRun(), [120000]);
});

for (const invalid of ["", "   ", "abc", "0", "-5", "1.5", "120000ms"]) {
  test(`an invalid value (${JSON.stringify(invalid)}) falls back to 30 s`, async () => {
    process.env[ENV] = invalid;
    assert.deepEqual(await timeoutDelaysOfOneRun(), [30000]);
  });
}

test("a value above the longest timer Node accepts is capped, not turned into 1 ms", async () => {
  process.env[ENV] = "99999999999";
  assert.deepEqual(await timeoutDelaysOfOneRun(), [2_147_483_647]);
});

test("a short configured timeout aborts an upstream call that outlasts it", async () => {
  process.env[ENV] = "40";
  const originalFetch = globalThis.fetch;
  // Never answers: only the abort signal ends the call. The 5 s guard fails the test instead
  // of letting a missing wiring wait for the 30 s default.
  globalThis.fetch = ((_input: RequestInfo | URL, init?: RequestInit) =>
    new Promise<Response>((_resolve, reject) => {
      const guard = setTimeout(() => reject(new Error("the timeout never fired")), 5000);
      init?.signal?.addEventListener("abort", () => {
        clearTimeout(guard);
        reject(init.signal?.reason);
      });
    })) as typeof globalThis.fetch;

  try {
    const started = Date.now();
    await assert.rejects(
      smartRouting.executeSmartRouting(newWorkingTask()),
      (err: Error) => err.name === "TimeoutError"
    );
    assert.ok(Date.now() - started < 4000, "the configured timeout was not applied");
  } finally {
    globalThis.fetch = originalFetch;
  }
});
