import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";

import { runRtkFilterTests } from "../../../open-sse/services/compression/engines/rtk/verify.ts";

function installFilter(t: TestContext, tests: { name: string; input: string; expected: string }[]) {
  const previous = process.env.DATA_DIR;
  const originalCwd = process.cwd();
  const dir = mkdtempSync(join(tmpdir(), "rtk-verify-"));
  t.after(() => {
    process.chdir(originalCwd);
    if (previous === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = previous;
    rmSync(dir, { recursive: true, force: true });
  });
  mkdirSync(join(dir, "rtk"));
  writeFileSync(
    join(dir, "rtk", "filters.json"),
    JSON.stringify({
      id: "fixture-verify",
      label: "Verification fixture",
      category: "generic",
      match: { commands: ["^fixture-verify"], patterns: [], outputTypes: [] },
      rules: {},
      preserve: { errorPatterns: [], summaryPatterns: [] },
      tests,
    })
  );
  process.env.DATA_DIR = dir;
  process.chdir(dir);
}

test("a missing inline test is reported in both modes but fails only strict verification", (t) => {
  installFilter(t, []);
  for (const requireAll of [false, true]) {
    const result = runRtkFilterTests({ requireAll });
    assert.deepEqual(result.diagnostics, []);
    assert.deepEqual(result.filtersWithoutTests, ["fixture-verify"]);
    assert.equal(result.passed, !requireAll);
    assert.ok(!result.outcomes.some((row) => row.filterId === "fixture-verify"));
  }
});

test("an output mismatch fails optional verification and preserves the comparison", (t) => {
  installFilter(t, [
    { name: "empty", input: "", expected: "" },
    { name: "mismatch", input: "actual\n", expected: "expected\n\n" },
  ]);
  const result = runRtkFilterTests({ requireAll: false });
  assert.equal(result.passed, false);
  assert.deepEqual(result.filtersWithoutTests, []);
  assert.deepEqual(
    result.outcomes.filter((row) => row.filterId === "fixture-verify"),
    [
      { filterId: "fixture-verify", testName: "empty", passed: true, actual: "", expected: "" },
      {
        filterId: "fixture-verify",
        testName: "mismatch",
        passed: false,
        actual: "actual",
        expected: "expected",
      },
    ]
  );
  const category = result.benchmark.find((row) => row.category === "generic");
  assert.ok(category && Number.isFinite(category.averageSavingsPercent));
});
