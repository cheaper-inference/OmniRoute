import assert from "node:assert/strict";
import { test } from "node:test";

import { usageExitOverride } from "../../../../bin/cli/launch/command/shared.mjs";

test("usageExitOverride remaps only Commander usage failures and rethrows the same error", () => {
  for (const [code, exitCode, expected] of [
    ["commander.unknownOption", 1, 2],
    ["commander.helpDisplayed", 0, 0],
    ["commander.other", 7, 7],
    ["tool.commander.unknownOption", 1, 1],
    [undefined, 1, 1],
  ] as const) {
    const error = Object.assign(new Error("command stopped"), { code, exitCode });
    assert.throws(
      () => usageExitOverride(error),
      (caught: unknown) => caught === error
    );
    assert.equal(error.exitCode, expected, String(code));
    assert.equal(error.code, code);
  }
});
