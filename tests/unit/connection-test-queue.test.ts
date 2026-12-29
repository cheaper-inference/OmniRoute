import assert from "node:assert/strict";
import test from "node:test";

const { CONNECTION_TEST_MAX_WAIT_MS, runQueuedConnectionTest } =
  await import("../../src/app/api/providers/[id]/test/connectionTestQueue.ts");
const { getProcessStore } = await import("../../src/shared/utils/processSingleton.ts");

const queueSize = () =>
  getProcessStore("providerConnectionTestQueue", () => new Map<string, unknown>()).size;
const pause = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

test("the third in line still starts before the 30 s batch and CLI deadline", () => {
  assert.ok(CONNECTION_TEST_MAX_WAIT_MS * 2 < 30_000);
});

test("probes of one connection never overlap and other connections do not wait", async () => {
  const events: string[] = [];
  const probe = (name: string) => async () => {
    events.push(`${name} starts`);
    await pause(10);
    events.push(`${name} ends`);
    return name;
  };
  const results = await Promise.all([
    runQueuedConnectionTest("same", probe("a")),
    runQueuedConnectionTest("same", probe("b")),
    runQueuedConnectionTest("same", probe("c")),
    runQueuedConnectionTest("other", async () => {
      events.push("other");
      return "other";
    }),
  ]);
  assert.deepEqual(results, ["a", "b", "c", "other"]);
  assert.ok(events.indexOf("other") < events.indexOf("a ends"));
  assert.deepEqual(
    events.filter((event) => event !== "other"),
    ["a starts", "a ends", "b starts", "b ends", "c starts", "c ends"]
  );
  assert.equal(queueSize(), 0, "finished probes leave nothing behind");
});

test("a failing probe reaches its own caller only", async () => {
  const failing = runQueuedConnectionTest("failing", async () => {
    throw new Error("probe failed");
  });
  const next = runQueuedConnectionTest("failing", async () => "ok");
  await assert.rejects(failing, /probe failed/);
  assert.equal(await next, "ok");
  assert.equal(queueSize(), 0);
});

test("those behind a stuck probe are released one at a time", async () => {
  const stuck = Promise.withResolvers<string>();
  const events: string[] = [];
  const probe = (name: string) => async () => {
    events.push(`${name} starts`);
    await pause(10);
    events.push(`${name} ends`);
  };
  const first = runQueuedConnectionTest("stuck", () => stuck.promise, 100);
  await Promise.all([
    runQueuedConnectionTest("stuck", probe("b"), 100),
    runQueuedConnectionTest("stuck", probe("c"), 100),
  ]);
  assert.deepEqual(events, ["b starts", "b ends", "c starts", "c ends"]);
  assert.equal(await runQueuedConnectionTest("stuck", async () => "free"), "free");
  stuck.resolve("late");
  assert.equal(await first, "late");
  assert.equal(queueSize(), 0);
});
