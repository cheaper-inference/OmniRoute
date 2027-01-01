import assert from "node:assert/strict";
import test from "node:test";

import { formatUpdateInstallError } from "../../src/lib/system/updateInstallError.ts";

const options = { platform: "win32", latest: "1.2.3" } as const;

test("an install failure without usable stderr retains the process error message", () => {
  for (const stderr of [undefined, "", null]) {
    const error = Object.assign(new Error("registry unavailable"), { stderr });
    assert.equal(formatUpdateInstallError(error, options), "registry unavailable");
  }
});

test("Windows recovery guidance includes only the last lock detail and bounds its length", () => {
  const detail = "npm error EPERM: rename " + "x".repeat(300);
  const stderr = ["npm error code EPERM", "", "  " + detail + "  ", "npm error log location"].join(
    "\r\n"
  );
  const message = formatUpdateInstallError({ stderr, message: "install failed" }, options);
  assert.equal(message.split("\n").at(-1), "npm said: " + detail.slice(0, 300));
  assert.doesNotMatch(message, /npm error code|log location|install failed/);
});
