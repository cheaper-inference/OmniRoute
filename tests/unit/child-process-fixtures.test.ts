import assert from "node:assert/strict";
import test from "node:test";

import { resolve } from "../_cp_mock_hook.mts";
import { resetSpawnCalls, spawn, spawnCalls } from "../_cp_mock_module.mts";

test("the loader only redirects bare child_process imports, including query suffixes", async () => {
  const context = { conditions: ["node"], importAttributes: {}, parentURL: import.meta.url };
  const expected = new URL("../_cp_mock_module.mts", import.meta.url).href;
  for (const name of ["child_process", "child_process?fresh"]) {
    assert.deepEqual(await resolve(name, context, () => assert.fail("unexpected delegation")), {
      shortCircuit: true,
      url: expected,
    });
  }
  const result = await resolve("node:child_process", context, (name: string, received: unknown) => {
    assert.equal(received, context);
    assert.equal(name, "node:child_process");
    return { url: name };
  });
  assert.deepEqual(result, { url: "node:child_process" });
});

test("the spawn fixture records options, defaults arguments and clears its log", (t) => {
  t.after(resetSpawnCalls);
  const options = { cwd: "/fixture" };
  spawn("first", ["one"], options);
  spawn("second");
  assert.deepEqual(spawnCalls, [
    { command: "first", args: ["one"], options },
    { command: "second", args: [], options: undefined },
  ]);
  resetSpawnCalls();
  assert.equal(spawnCalls.length, 0);
});
