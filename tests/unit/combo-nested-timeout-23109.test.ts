import test from "node:test";
import assert from "node:assert/strict";
import { executeRuntimeUnitCombo } from "../../open-sse/services/combo/runtimeUnits.ts";

test("#23109: executeRuntimeUnitCombo enforces parent comboTimeoutMs across nested units", async () => {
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
      await new Promise((resolve) => setTimeout(resolve, 70));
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
