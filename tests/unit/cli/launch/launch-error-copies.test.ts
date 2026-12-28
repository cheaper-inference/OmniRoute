import assert from "node:assert/strict";
import { test } from "node:test";

import { LaunchError, isLaunchError } from "../../../../bin/cli/launch/contract.mjs";

test("isLaunchError recognizes an error created by a separate module instance", async () => {
  const copy = new URL("../../../../bin/cli/launch/contract/errors.mjs", import.meta.url);
  copy.searchParams.set("instance", "second");
  const { LaunchError: OtherLaunchError } = await import(copy.href);
  const error = new OtherLaunchError("UsageError", "missing argument");

  assert.equal(error instanceof LaunchError, false);
  assert.equal(isLaunchError(error), true);
});

test("isLaunchError requires an Error with a known string code from other modules", () => {
  assert.equal(isLaunchError({ name: "LaunchError", code: "UsageError" }), false);
  for (const code of [undefined, 2, "UnknownCode", "toString"]) {
    const error = Object.assign(new Error("invalid command"), { name: "LaunchError", code });
    assert.equal(isLaunchError(error), false, String(code));
  }
});
