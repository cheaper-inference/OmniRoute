import assert from "node:assert/strict";
import test from "node:test";
import {
  __setProviderDefaultRateLimitsForTests,
  acquireProviderDefaultSlot,
  awaitProviderDefaultSlot,
} from "../../open-sse/services/providerDefaultRateLimit.ts";

for (const [label, reason, message] of [
  ["error", new Error("cancelled"), "cancelled"],
  ["string", "stopped", "stopped"],
  ["object", { message: "ignored" }, "The operation was aborted"],
] as const) {
  test(`provider slot wait handles an abort with reason type ${label}`, async (t) => {
    t.after(() => __setProviderDefaultRateLimitsForTests(null));
    __setProviderDefaultRateLimitsForTests({ sample: { requests: 1, windowMs: 10000 } });
    assert.equal(acquireProviderDefaultSlot("sample", null), 0);
    const controller = new AbortController();
    const waiting = awaitProviderDefaultSlot("sample", null, controller.signal);
    controller.abort(reason);
    await assert.rejects(waiting, (error: unknown) => {
      assert.ok(error instanceof Error);
      assert.equal(error.name, "AbortError");
      assert.equal(error.message, message);
      if (reason instanceof Error) assert.equal(error, reason);
      return true;
    });
  });
}
