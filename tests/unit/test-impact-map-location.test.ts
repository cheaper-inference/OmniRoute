import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { SECRET_SCAN_DIRS } from "../../scripts/check/check-secrets.mjs";
import {
  TEST_IMPACT_MAP_RELATIVE_PATH,
  defaultTestImpactMapPath,
} from "../../scripts/quality/build-test-impact-map.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const LEGACY_PATH = "config/quality/test-impact-map.json";

// The generated map is ~630 MB in CI. Under config/ the secret scan read it on every
// Fast Quality Gates run (83-126 s of the gate); it must stay out of every scanned dir.
test("the generated impact map lives outside every directory the secret scan walks", () => {
  const first = TEST_IMPACT_MAP_RELATIVE_PATH.split("/")[0];
  assert.ok(!SECRET_SCAN_DIRS.includes(first), `${TEST_IMPACT_MAP_RELATIVE_PATH} is scanned`);
  assert.ok(SECRET_SCAN_DIRS.includes("config"), "config/ is still scanned in full");
});

test("defaultTestImpactMapPath resolves the map under the given root", () => {
  assert.equal(
    defaultTestImpactMapPath("/repo"),
    path.join("/repo", ".artifacts", "test-impact-map.json")
  );
  assert.equal(defaultTestImpactMapPath(), path.join(ROOT, TEST_IMPACT_MAP_RELATIVE_PATH));
});

test("the generated impact map path is gitignored", () => {
  const out = execFileSync("git", ["check-ignore", "--no-index", TEST_IMPACT_MAP_RELATIVE_PATH], {
    cwd: ROOT,
    encoding: "utf8",
  });
  assert.equal(out.trim(), TEST_IMPACT_MAP_RELATIVE_PATH);
});

test("no writer or reader of the map still points at config/quality/", () => {
  for (const file of [
    ".github/workflows/quality.yml",
    "scripts/quality/build-test-impact-map.mjs",
    "scripts/quality/select-impacted-tests.mjs",
    "scripts/check/check-forgotten-sibling-tests.mjs",
    "scripts/quality/test-scoped.sh",
  ]) {
    const text = readFileSync(path.join(ROOT, file), "utf8");
    assert.ok(!text.includes(LEGACY_PATH), `${file} still references ${LEGACY_PATH}`);
  }
  const workflow = readFileSync(path.join(ROOT, ".github/workflows/quality.yml"), "utf8");
  assert.ok(workflow.includes(`[ -f ${TEST_IMPACT_MAP_RELATIVE_PATH} ]`));
  const scoped = readFileSync(path.join(ROOT, "scripts/quality/test-scoped.sh"), "utf8");
  assert.ok(scoped.includes(`MAP_FILE="$REPO_ROOT/${TEST_IMPACT_MAP_RELATIVE_PATH}"`));
});
