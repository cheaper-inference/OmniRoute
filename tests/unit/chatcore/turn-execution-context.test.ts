import assert from "node:assert/strict";
import test from "node:test";
import { setImmediate } from "node:timers/promises";

import {
  getTurnExecutionOwnership,
  runWithoutTurnExecutionOwnership,
  runWithTurnExecutionOwnership,
} from "../../../open-sse/handlers/chatCore/turnExecutionContext.ts";

test("nested dispatch shares the original turn keys across asynchronous work", async () => {
  await runWithTurnExecutionOwnership(async () => {
    const owner = getTurnExecutionOwnership();
    assert.ok(owner);
    owner.keys.add("outer");

    const result = await runWithTurnExecutionOwnership(async () => {
      await setImmediate();
      const nested = getTurnExecutionOwnership();
      assert.equal(nested, owner);
      assert.ok(nested.keys.has("outer"));
      nested.keys.add("inner");
      return "completed";
    });

    assert.equal(result, "completed");
    assert.deepEqual(owner.keys, new Set(["outer", "inner"]));
  });
  assert.equal(getTurnExecutionOwnership(), null);
});

test("a failed independent dispatch restores the enclosing turn without leaking keys", async () => {
  await runWithTurnExecutionOwnership(async () => {
    const owner = getTurnExecutionOwnership();
    assert.ok(owner);
    owner.keys.add("outer");
    const failure = new Error("dispatch failed");

    await assert.rejects(
      runWithoutTurnExecutionOwnership(() =>
        runWithTurnExecutionOwnership(async () => {
          const independent = getTurnExecutionOwnership();
          assert.ok(independent);
          assert.equal(independent.keys.size, 0);
          independent.keys.add("independent");
          await setImmediate();
          throw failure;
        })
      ),
      (error: unknown) => error === failure
    );

    assert.equal(getTurnExecutionOwnership(), owner);
    assert.deepEqual(owner.keys, new Set(["outer"]));
  });
  assert.equal(getTurnExecutionOwnership(), null);
});
