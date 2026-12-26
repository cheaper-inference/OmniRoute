import assert from "node:assert/strict";
import childProcess from "node:child_process";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import { join } from "node:path";
import test from "node:test";

async function simulate(t, invalidTiming) {
  const calls = [];
  const files = [];
  let output = "";
  const original = globalThis.process;
  t.mock.method(childProcess, "spawnSync", (cmd, args) => {
    if (cmd === "git") {
      assert.deepEqual(args, ["show", "fixture:open-sse/services/model.ts"]);
      return { status: 0, stdout: "fixture source" };
    }
    assert.equal(cmd, "mock-node");
    const variant = args.at(-1);
    calls.push(variant);
    const ms = variant === "baseline" ? 10 : 8;
    return { stderr: invalidTiming ? "missing timing" : `${variant}\t${ms}` };
  });
  t.mock.method(fs, "writeFileSync", (path, data) => files.push(["write", path, data]));
  t.mock.method(fs, "rmSync", (path) => files.push(["remove", path]));
  syncBuiltinESMExports();
  try {
    globalThis.process = {
      env: { BASE_REF: "fixture" },
      execPath: "mock-node",
      stdout: {
        write(text) {
          output += text;
        },
      },
    };
    const run = import(`../../../scripts/perf/parse-model-ab.mjs?invalid=${invalidTiming}`);
    if (invalidTiming) await assert.rejects(run, /FAILED baseline: missing timing/);
    else await run;
  } finally {
    globalThis.process = original;
    t.mock.restoreAll();
    syncBuiltinESMExports();
  }
  const fixture = join(import.meta.dirname, "../../../open-sse/services/modelBaseline.ts");
  assert.deepEqual(files, [
    ["write", fixture, "fixture source"],
    ["remove", fixture],
  ]);
  return { calls, output };
}

test("alternates the two variants and reports the median improvement", async (t) => {
  const { calls, output } = await simulate(t, false);
  assert.equal(calls.length, 22);
  assert.deepEqual(calls.slice(0, 4), ["baseline", "fixed", "fixed", "baseline"]);
  assert.match(output, /median delta: 2\.0 ms \/ 20k calls = 20\.0% faster/);
});

test("cleans up the temporary baseline on malformed timing output", async (t) => {
  const { calls, output } = await simulate(t, true);
  assert.deepEqual(calls, ["baseline"]);
  assert.equal(output, "");
});
