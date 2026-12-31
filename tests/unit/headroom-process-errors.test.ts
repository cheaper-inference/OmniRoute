import assert from "node:assert/strict";
import test from "node:test";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import { isPidAlive } from "../../src/lib/headroom/process.ts";

test.after(() => resetDbInstance());

for (const [failure, expected] of [
  [Object.assign(new Error("not permitted"), { code: "EPERM" }), true],
  [{ code: "ESRCH" }, false],
  [new Error("EPERM"), false],
  ["EPERM", false],
] as const) {
  test(`PID probe returns ${expected} for ${JSON.stringify(failure)}`, (t) => {
    const probe = t.mock.method(process, "kill", () => {
      throw failure;
    });
    assert.equal(isPidAlive(1234), expected);
    assert.deepEqual(probe.mock.calls[0].arguments, [1234, 0]);
  });
}
