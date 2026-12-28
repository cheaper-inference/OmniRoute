import test from "node:test";
import assert from "node:assert/strict";
import os from "node:os";
import {
  betterSqlite3Available,
  BETTER_SQLITE3_SKIP_REASON,
} from "./_helpers/betterSqlite3Availability.ts";

// The child process of the better-sqlite3 probe used to run `require('better-sqlite3')` from
// process.cwd(). A CLI started from another directory then failed the opt-in probe, and the
// server fell back to node:sqlite / sql.js without a reason. The parent now resolves the addon
// with the loader the driver cascade uses (runtimeRequire.ts) and hands the path to the child.
const { createBetterSqliteProbe } = await import("../../src/lib/db/adapters/driverFactory.ts");

const ENV = "OMNIROUTE_SQLITE_CHILD_PROBE";
const original = process.env[ENV];
const originalCwd = process.cwd();
test.beforeEach(() => {
  process.env[ENV] = "1";
});
test.afterEach(() => {
  if (original === undefined) delete process.env[ENV];
  else process.env[ENV] = original;
  process.chdir(originalCwd);
});

function recordingSpawn(status: number | null) {
  const calls: { args: string[] }[] = [];
  return {
    calls,
    spawn: (_command: string, args: string[]) => {
      calls.push({ args });
      return { status };
    },
  };
}

test("the child gets the addon path that the parent resolved", () => {
  const addon = "/opt/app/node_modules/better-sqlite3/lib/index.js";
  const { calls, spawn } = recordingSpawn(0);
  const probe = createBetterSqliteProbe({
    platform: "linux",
    execPath: "node",
    spawn,
    resolveAddon: () => addon,
  });
  assert.equal(probe(), true);
  assert.equal(calls.length, 1);
  assert.ok(calls[0].args.includes(addon), "the resolved path is an argument of the child");
  assert.ok(
    !calls[0].args.some((arg) => arg.includes("require('better-sqlite3')")),
    "the child must not look the addon up by name from its own working directory"
  );
});

test("an addon that cannot be resolved keeps the fallback and starts no child", () => {
  const { calls, spawn } = recordingSpawn(0);
  const probe = createBetterSqliteProbe({
    platform: "linux",
    execPath: "node",
    spawn,
    resolveAddon: () => {
      throw new Error("Cannot find module 'better-sqlite3'");
    },
  });
  assert.equal(probe(), false);
  assert.equal(probe(), false);
  assert.equal(calls.length, 0);
});

test(
  "the opt-in probe passes from another working directory",
  { skip: betterSqlite3Available() ? false : BETTER_SQLITE3_SKIP_REASON },
  () => {
    process.chdir(os.tmpdir());
    const probe = createBetterSqliteProbe({ platform: "linux" });
    assert.equal(probe(), true);
  }
);
