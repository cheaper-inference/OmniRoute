import assert from "node:assert/strict";
import test from "node:test";

test("the file process runs with the options of the runner command", () => {
  for (const flag of ["--no-concurrent-sparkplug", "--no-concurrent-recompilation"]) {
    assert.ok(process.execArgv.includes(flag), `${flag} did not reach the file process`);
  }
});
