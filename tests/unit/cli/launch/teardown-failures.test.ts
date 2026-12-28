import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { test } from "node:test";

import { runTeardown } from "../../../../bin/cli/launch/core/teardown.mjs";

function step(command: string) {
  return { argv: [command], timeoutMs: 0, onError: "warn" as const };
}

test("teardown continues after synchronous spawn failures and respects ignored steps", async () => {
  const calls: string[] = [];
  const warnings = await runTeardown(
    [step("first"), { ...step("ignored"), onError: "ignore" }, step("last")],
    {
      spawn(command: string) {
        calls.push(command);
        if (command === "last") throw new Error();
        throw new Error("cannot start");
      },
    }
  );

  assert.deepEqual(calls, ["first", "ignored", "last"]);
  assert.deepEqual(warnings, [
    "teardown step first failed: cannot start",
    "teardown step last failed: spawn failed",
  ]);
});

test("teardown keeps the first error when close follows and reports signal exits in order", async () => {
  const warnings = await runTeardown([step("cleanup"), step("terminated"), step("unknown")], {
    spawn(command: string) {
      const child = new EventEmitter();
      queueMicrotask(() => {
        if (command === "cleanup") child.emit("error", new Error("child failed"));
        child.emit("close", null, command === "terminated" ? "SIGTERM" : null);
      });
      return child;
    },
  });

  assert.deepEqual(warnings, [
    "teardown step cleanup failed: child failed",
    "teardown step terminated failed: killed by SIGTERM",
    "teardown step unknown failed: killed by signal",
  ]);
});
