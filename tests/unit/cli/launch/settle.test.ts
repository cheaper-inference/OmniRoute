import assert from "node:assert/strict";
import test from "node:test";

import { settle, unwrap } from "../../../../bin/cli/launch/core/pipeline/settle.mjs";

test("settle captures a synchronous launch failure and unwrap rethrows the original error", async () => {
  const failure = new Error("launch step failed before returning a promise");
  const pending = settle(() => {
    throw failure;
  });

  assert.ok(pending instanceof Promise);
  const result = await pending;
  assert.deepEqual(result, { ok: false, error: failure });
  assert.throws(
    () => unwrap(result),
    (error: unknown) => error === failure
  );
});
