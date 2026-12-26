import assert from "node:assert/strict";
import test from "node:test";

import { getMiniMaxUsage } from "../../open-sse/services/usage/minimax.ts";

test("MiniMax selects session and weekly totals independently among text models", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      modelRemains: [
        { modelName: "video", currentIntervalTotalCount: 900, currentWeeklyTotalCount: 900 },
        { modelName: "general", currentIntervalTotalCount: 50, currentWeeklyTotalCount: 100 },
        { modelName: "minimax-m1", currentIntervalTotalCount: 20, currentWeeklyTotalCount: 500 },
      ],
    })
  );
  const result = await getMiniMaxUsage("test", "minimax");
  assert.ok("quotas" in result);
  assert.equal(result.quotas["session (5h)"].total, 50);
  assert.equal(result.quotas["weekly (7d)"].total, 500);
});

for (const status of [404, 405, 500, 400]) {
  test(`MiniMax fallback policy for HTTP ${status}`, async (t) => {
    let calls = 0;
    t.mock.method(globalThis, "fetch", async () => {
      calls++;
      if (calls === 1) return new Response("error", { status });
      return Response.json({
        modelRemains: [
          { modelName: "general", currentIntervalTotalCount: 50, currentIntervalUsageCount: 10 },
        ],
      });
    });
    const result = await getMiniMaxUsage("test", "minimax");
    if (status === 400) {
      assert.equal(calls, 1);
      assert.ok("message" in result);
      return;
    }
    assert.equal(calls, 2);
    assert.ok("quotas" in result);
    assert.equal(result.quotas["session (5h)"].used, 40);
  });
}
