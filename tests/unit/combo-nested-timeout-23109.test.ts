import test from "node:test";
import assert from "node:assert/strict";
import { executeRuntimeUnitCombo } from "../../open-sse/services/combo/runtimeUnits.ts";

test("#23109: executeRuntimeUnitCombo enforces parent comboTimeoutMs across nested units", async (t) => {
  // Simulated clock: the 40 ms budget runs out only when the child combo takes its 70 ms, so
  // the time the machine spends before the first dispatch cannot expire it early.
  let now = 1_000_000;
  t.mock.method(Date, "now", () => now);
  let dispatchedUnits: string[] = [];
  const log = {
    info: () => {},
    warn: () => {},
    error: () => {},
    debug: () => {},
  };

  const result = await executeRuntimeUnitCombo({
    body: { model: "parent", messages: [{ role: "user", content: "hi" }] },
    combo: { id: "parent", name: "parent", models: [] } as never,
    strategy: "priority",
    units: [
      {
        kind: "combo-ref",
        comboName: "child",
        executionKey: "combo:child",
        weight: 0,
      } as never,
      {
        kind: "model",
        provider: "openai",
        modelStr: "openai/gpt-4o-mini",
        executionKey: "openai/gpt-4o-mini",
        weight: 0,
      } as never,
    ],
    handleSingleModel: async ({ modelStr }) => {
      dispatchedUnits.push(modelStr);
      return new Response("ok", { status: 200 });
    },
    log: log as never,
    config: {
      comboTimeoutMs: 40,
      maxRetries: 0,
    },
    allCombos: [{ id: "child", name: "child", models: ["openai/gpt-4o"] }] as never,
    nesting: {
      depth: 0,
      maxDepth: 5,
      visitedComboNames: ["parent"],
      attemptBudget: { count: 0, limit: 10 },
    } as never,
    baseOptions: {
      body: { model: "parent", messages: [{ role: "user", content: "hi" }] },
      log,
    } as never,
    runCombo: async () => {
      dispatchedUnits.push("combo:child");
      now += 70;
      return new Response(JSON.stringify({ error: "child failed" }), { status: 502 });
    },
  });

  assert.deepEqual(
    dispatchedUnits,
    ["combo:child"],
    "later units must not be dispatched after parent comboTimeoutMs expires"
  );
  assert.equal(result.response.status, 502);
});

test("#23109: a retry wait that outlasts comboTimeoutMs does not dispatch the retry", async () => {
  const calls: number[] = [];
  const nesting = {
    depth: 0,
    maxDepth: 5,
    visitedComboNames: ["parent"],
    attemptBudget: { count: 0, limit: 10 },
  };
  const log = { info: () => {}, warn: () => {}, error: () => {}, debug: () => {} };
  const startedAt = Date.now();

  const result = await executeRuntimeUnitCombo({
    body: { model: "parent", messages: [{ role: "user", content: "hi" }] },
    combo: { id: "parent", name: "parent", models: [] } as never,
    strategy: "priority",
    units: [
      {
        kind: "model",
        provider: "openai",
        modelStr: "openai/gpt-4o-mini",
        executionKey: "openai/gpt-4o-mini",
        weight: 0,
      } as never,
    ],
    handleSingleModel: async () => {
      calls.push(Date.now() - startedAt);
      return new Response(JSON.stringify({ error: "upstream failed" }), { status: 502 });
    },
    log: log as never,
    // The first attempt fails well inside the budget; the retry wait alone runs past it.
    config: { comboTimeoutMs: 1000, maxRetries: 1, retryDelayMs: 1500 },
    allCombos: [] as never,
    nesting: nesting as never,
    baseOptions: {
      body: { model: "parent", messages: [{ role: "user", content: "hi" }] },
      log,
    } as never,
    runCombo: async () => new Response("unused", { status: 500 }),
  });

  assert.equal(calls.length, 1, "the retry must not be dispatched after comboTimeoutMs expires");
  assert.ok(calls[0] < 1000, "the first attempt ran inside the budget");
  assert.equal(result.response.status, 502);
  assert.equal(nesting.attemptBudget.count, 1, "only the dispatched attempt counts");
});
