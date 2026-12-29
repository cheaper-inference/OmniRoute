import assert from "node:assert/strict";
import test from "node:test";
import { withTimeout } from "../../src/shared/utils/requestTimeout.ts";

test("the timeout error carries the configured delay and operation label", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const pending = withTimeout(() => new Promise<never>(() => {}), 125, "Catalog");
  const check = assert.rejects(pending, (error: unknown) => {
    assert.ok(error instanceof Error);
    assert.equal(error.name, "TimeoutError");
    assert.equal(error.message, "Catalog timed out after 125ms");
    assert.ok("timeoutMs" in error);
    assert.equal(error.timeoutMs, 125);
    return true;
  });
  t.mock.timers.tick(125);
  await check;
});

test("an early non-Error rejection passes through by identity", async () => {
  const reason = { code: "cancelled" };
  await assert.rejects(
    withTimeout(() => Promise.reject(reason), 1000),
    (error: unknown) => error === reason
  );
});
