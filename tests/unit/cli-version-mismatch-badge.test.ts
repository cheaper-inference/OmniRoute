/**
 * CLI_VERSION_MISMATCH_BADGE (opt-in): with two OpenCode copies on the machine (the one the PATH or a
 * known path resolves, and ~/.opencode/bin/opencode), the runtime status lists both with their
 * versions and says when they differ. OpenCode's own updater only updates the copy it runs from, so
 * the other one goes stale. With the flag off the status keeps exactly its old keys.
 * Runs against a throwaway HOME and DATA_DIR.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const FLAG = "CLI_VERSION_MISMATCH_BADGE";
const RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");
const globalStore = globalThis as Record<symbol, unknown>;

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omr-cli-copies-"));
const TEST_HOME = path.join(TEST_ROOT, "home");
fs.mkdirSync(TEST_HOME, { recursive: true });

const originalHomedir = os.homedir;
const savedEnv: Record<string, string | undefined> = {};
const ENV_OVERRIDES: Record<string, string | undefined> = {
  HOME: TEST_HOME,
  USERPROFILE: TEST_HOME,
  DATA_DIR: path.join(TEST_ROOT, "data"),
  CLI_CONFIG_HOME: undefined,
  CLI_OPENCODE_BIN: undefined,
  CLI_CLAUDE_BIN: undefined,
  [FLAG]: undefined,
};
for (const [key, value] of Object.entries(ENV_OVERRIDES)) {
  savedEnv[key] = process.env[key];
  if (value === undefined) delete process.env[key];
  else process.env[key] = value;
}
os.homedir = () => TEST_HOME;
// Read the flag from the environment only, never from a DB override another suite left behind.
const savedResolver = globalStore[RESOLVER_KEY];
delete globalStore[RESOLVER_KEY];

const { getCliRuntimeStatus } = await import("../../src/shared/services/cliRuntime.ts");
const { FEATURE_FLAG_DEFINITIONS } =
  await import("../../src/shared/constants/featureFlagDefinitions.ts");

const PRIMARY = path.join(TEST_ROOT, "path-bin", "opencode");
const SECOND = path.join(TEST_HOME, ".opencode", "bin", "opencode");

function writeCli(file: string, version: string) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `#!/bin/sh\necho ${version}\n# padding padding padding padding\n`);
  fs.chmodSync(file, 0o755);
}

test.beforeEach(() => {
  fs.rmSync(path.join(TEST_ROOT, "path-bin"), { recursive: true, force: true });
  fs.rmSync(path.join(TEST_HOME, ".opencode"), { recursive: true, force: true });
  process.env.CLI_OPENCODE_BIN = PRIMARY;
  delete process.env[FLAG];
});

test.after(() => {
  os.homedir = originalHomedir;
  if (savedResolver !== undefined) globalStore[RESOLVER_KEY] = savedResolver;
  for (const [key, value] of Object.entries(savedEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const OLD_KEYS = [
  "command",
  "commandPath",
  "installed",
  "reason",
  "requiresBinary",
  "runnable",
  "runtimeMode",
  "version",
];

test("the flag is registered, in the cli category, and defaults to off", () => {
  const def = FEATURE_FLAG_DEFINITIONS.find((d) => d.key === FLAG);
  assert.ok(def, `${FLAG} must be defined`);
  assert.equal(def.defaultValue, "false");
  assert.equal(def.category, "cli");
});

test("flag off: two differing copies change nothing in the status", async () => {
  writeCli(PRIMARY, "2.4.5");
  writeCli(SECOND, "2.4.1");
  const status = await getCliRuntimeStatus("opencode");
  assert.equal(status.runnable, true);
  assert.equal(status.version, "2.4.5");
  assert.deepEqual(Object.keys(status).sort(), OLD_KEYS);
});

test("flag on: both copies and a mismatch flag are reported", async () => {
  process.env[FLAG] = "true";
  writeCli(PRIMARY, "2.4.5");
  writeCli(SECOND, "2.4.1");
  const status = (await getCliRuntimeStatus("opencode")) as Record<string, unknown>;
  assert.equal(status.version, "2.4.5");
  assert.deepEqual(status.copies, [
    { path: PRIMARY, version: "2.4.5" },
    { path: SECOND, version: "2.4.1" },
  ]);
  assert.equal(status.versionMismatch, true);
});

test("flag on: equal versions are listed without a mismatch", async () => {
  process.env[FLAG] = "true";
  writeCli(PRIMARY, "opencode 2.4.5");
  writeCli(SECOND, "2.4.5");
  const status = (await getCliRuntimeStatus("opencode")) as Record<string, unknown>;
  assert.equal((status.copies as unknown[]).length, 2);
  assert.equal(status.versionMismatch, false);
});

test("flag on: a missing second copy gives one entry and no mismatch", async () => {
  process.env[FLAG] = "true";
  writeCli(PRIMARY, "2.4.5");
  const status = (await getCliRuntimeStatus("opencode")) as Record<string, unknown>;
  assert.deepEqual(status.copies, [{ path: PRIMARY, version: "2.4.5" }]);
  assert.equal(status.versionMismatch, false);
});

test("flag on: a second path that is a link to the first is one copy", async () => {
  process.env[FLAG] = "true";
  writeCli(PRIMARY, "2.4.5");
  fs.mkdirSync(path.dirname(SECOND), { recursive: true });
  fs.symlinkSync(PRIMARY, SECOND);
  const status = (await getCliRuntimeStatus("opencode")) as Record<string, unknown>;
  assert.equal((status.copies as unknown[]).length, 1);
  assert.equal(status.versionMismatch, false);
});

test("flag on: a second copy that hangs does not hold the status for long", async () => {
  process.env[FLAG] = "true";
  writeCli(PRIMARY, "2.4.5");
  fs.mkdirSync(path.dirname(SECOND), { recursive: true });
  fs.writeFileSync(
    SECOND,
    '#!/bin/sh\n[ "$1" = "-v" ] && echo 2.4.1 && exit\nexec sleep 60\n# padding padding padding\n'
  );
  fs.chmodSync(SECOND, 0o755);
  const start = Date.now();
  const status = (await getCliRuntimeStatus("opencode")) as Record<string, unknown>;
  assert.ok(Date.now() - start < 12_000, "the second probe must not wait OpenCode's 15 s");
  assert.equal(status.version, "2.4.5");
  assert.equal(status.versionMismatch, true);
});

test("flag on: other tools keep their old status keys", async () => {
  process.env[FLAG] = "true";
  const claude = path.join(TEST_ROOT, "path-bin", "claude");
  writeCli(claude, "1.0.0");
  process.env.CLI_CLAUDE_BIN = claude;
  try {
    const status = await getCliRuntimeStatus("claude");
    assert.equal(status.runnable, true);
    assert.deepEqual(Object.keys(status).sort(), OLD_KEYS);
  } finally {
    delete process.env.CLI_CLAUDE_BIN;
  }
});
