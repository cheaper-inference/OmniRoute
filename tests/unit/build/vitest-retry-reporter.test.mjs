// On an omni-queue candidate Vitest runs with --retry=1 and this reporter, which prints the
// same annotations as scripts/ci/run-tests-with-retry.mjs. The test drives the installed
// Vitest over a toy project: the reporter depends on its TestCase API.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
const REPORTER = join(ROOT, "scripts/ci/vitest-retry-reporter.mjs");
const VITEST = join(ROOT, "node_modules/vitest/vitest.mjs");
const FLAKY = "::warning title=Flaky test (passed on retry)::";
const TWICE = "::error title=Test failed twice::";

function runVitest(t, extraArgs) {
  const dir = mkdtempSync(join(tmpdir(), "vitest-retry-reporter-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, "toy"));
  writeFileSync(
    join(dir, "vitest.config.mjs"),
    'export default { test: { globals: true, environment: "node", include: ["toy/*.test.mjs"] } };\n'
  );
  writeFileSync(
    join(dir, "toy/sample.test.mjs"),
    'import fs from "node:fs";\n' +
      'describe("group", () => {\n' +
      '  it("passes", () => expect(1).toBe(1));\n' +
      '  it("is flaky once", () => {\n' +
      "    const seen = fs.existsSync(process.env.TOY_MARKER);\n" +
      '    fs.writeFileSync(process.env.TOY_MARKER, "1");\n' +
      "    expect(seen).toBe(true);\n" +
      "  });\n" +
      '  it("always fails", () => expect(1).toBe(2));\n' +
      "});\n"
  );
  // A module that cannot be collected has no test to repeat.
  writeFileSync(join(dir, "toy/broken.test.mjs"), 'throw new Error("cannot collect");\n');
  const args = ["run", "--root", dir, "--config", join(dir, "vitest.config.mjs")];
  const result = spawnSync(
    process.execPath,
    [VITEST, ...args, "--reporter=default", "--reporter=" + REPORTER, ...extraArgs],
    {
      cwd: dir,
      encoding: "utf8",
      timeout: 120_000,
      env: { ...process.env, NODE_TEST_CONTEXT: undefined, TOY_MARKER: join(dir, "marker") },
    }
  );
  assert.ifError(result.error);
  return result;
}

test("with --retry=1 a flaky test is a warning and a test that failed twice is an error", (t) => {
  const result = runVitest(t, ["--retry=1"]);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  const annotations = result.stdout.split("\n").filter((line) => line.startsWith("::"));
  assert.deepEqual(annotations, [
    TWICE + "toy/sample.test.mjs › group > always fails",
    FLAKY + "toy/sample.test.mjs › group > is flaky once",
  ]);
});

test("a test that was not repeated is never reported as failed twice", (t) => {
  const result = runVitest(t, []);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stdout, /2 failed \| 1 passed/);
  assert.deepEqual(
    result.stdout.split("\n").filter((line) => line.startsWith("::")),
    []
  );
});
