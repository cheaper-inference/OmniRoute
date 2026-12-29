import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const previousDir = process.env.DATA_DIR;
const previousLogging = process.env.APP_LOG_TO_FILE;
process.env.APP_LOG_TO_FILE = "false";
const dir = mkdtempSync(join(tmpdir(), "proxy-reload-errors-"));
process.env.DATA_DIR = dir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { __resetCoreReloadTestState, parseReloadCommand, reloadCore } =
  await import("../../src/lib/proxySubscription/coreConfig/reload.ts");

test.after(() => {
  resetDbInstance();
  if (previousLogging === undefined) delete process.env.APP_LOG_TO_FILE;
  else process.env.APP_LOG_TO_FILE = previousLogging;
  if (previousDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDir;
  rmSync(dir, { recursive: true, force: true });
});

test.afterEach(() => __resetCoreReloadTestState());

test("reload declarations require an absolute command and nonempty string arguments", () => {
  for (const raw of ["[]", '["relative"]', '["/example",""]', '["/example",42]', "[null]"]) {
    assert.deepEqual(parseReloadCommand(raw), { kind: "absent" });
  }
  const argv = ["/example", "two words"];
  assert.deepEqual(parseReloadCommand(JSON.stringify(argv)), { kind: "command", argv });
});

const cases: [string, unknown, "timeout" | "exit-code"][] = [
  ["Node timeout code", { code: "ETIMEDOUT" }, "timeout"],
  ["timeout code", { code: "TIMEOUT" }, "timeout"],
  ["abort message", new Error("operation aborted"), "timeout"],
  ["numeric code", { code: 2 }, "exit-code"],
  ["non-string message", { message: ["timeout"] }, "exit-code"],
  ["bare string", "timeout", "exit-code"],
  ["null", null, "exit-code"],
];

for (const [label, failure, reason] of cases) {
  test(`reload classifies a rejection with ${label}`, async () => {
    const result = await reloadCore({
      subscriptionId: "test-reload",
      controlUrl: null,
      secret: null,
      configPath: "core.json",
      command: ["/example"],
      execFn: () => Promise.reject(failure),
    });
    assert.deepEqual(result, { kind: "failed", reason });
  });
}
