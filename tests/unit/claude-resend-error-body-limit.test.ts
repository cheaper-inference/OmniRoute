// @ts-nocheck
/**
 * The error body of a refused request is read with a time limit: a body that never ends does
 * not hold the request, and the recovery gives up without a resend.
 */
import assert from "node:assert/strict";
import test, { mock } from "node:test";

const { applyHistoryRecovery } = await import("../../open-sse/executors/base/historyRecovery.ts");
const { applyClaudeFeatureRecovery } =
  await import("../../open-sse/executors/base/claudeFeatureRecovery.ts");

const stalledResponse = (status) =>
  // never yields a byte and never closes
  new Response(new ReadableStream({ start() {} }), {
    status,
    headers: { "content-type": "application/json" },
  });

const settles = (promise) =>
  Promise.race([promise, new Promise((resolve) => setImmediate(() => resolve("pending")))]);

for (const [name, apply] of [
  ["history recovery", applyHistoryRecovery],
  ["Claude feature recovery", applyClaudeFeatureRecovery],
]) {
  test(`${name}: an error body that stalls is given up after the read limit`, async () => {
    mock.timers.enable({ apis: ["setTimeout"] });
    try {
      const response = stalledResponse(400);
      let resent = 0;
      const pending = apply({
        response,
        url: "https://relay.example/v1/messages",
        provider: "anthropic-compatible-relay",
        body: { model: "m", messages: [{ role: "user", content: "x" }], tools: [] },
        fetchOptions: {},
        fetchFn: async () => {
          resent++;
          return new Response("{}", { status: 200 });
        },
        serializeBody: (next) => JSON.stringify(next),
        dropped: new Set(),
      });
      await new Promise((resolve) => setImmediate(resolve));
      mock.timers.tick(6000);
      const outcome = await settles(pending);
      assert.notEqual(outcome, "pending", "the recovery returned after the read limit");
      assert.equal(outcome.response, response);
      assert.equal(resent, 0, "nothing was resent");
    } finally {
      mock.timers.reset();
    }
  });
}
