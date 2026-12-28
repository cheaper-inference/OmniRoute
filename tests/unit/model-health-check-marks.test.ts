import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("model-health-marks-");
test.after(cleanup);
const { getDbInstance } = await import("../../src/lib/db/core.ts");
const {
  clearHealthCheckHiddenMarks,
  getHealthCheckHiddenModelIds,
  isHiddenByHealthCheck,
  markHiddenByHealthCheck,
} = await import("../../src/lib/db/modelHealthAutoHidden.ts");

function seed(provider: string, value: string) {
  getDbInstance()
    .prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES (?, ?, ?)")
    .run("modelHealthAutoHidden", provider, value);
}

test("unreadable marks cannot authorize a restore and a fresh probe can record its own mark", () => {
  for (const raw of ["{", "null", "42", '"model"']) {
    seed("damaged", raw);
    assert.equal(isHiddenByHealthCheck("damaged", "model", "a"), false);
    assert.equal(getHealthCheckHiddenModelIds("damaged").size, 0);
    markHiddenByHealthCheck("damaged", "model", "b");
    assert.equal(isHiddenByHealthCheck("damaged", "model", "b"), true);
    assert.equal(isHiddenByHealthCheck("damaged", "model", "a"), false);
  }
});

test("mixed legacy lists keep only distinct nonempty model ids across a write", () => {
  seed("legacy", JSON.stringify(["old", null, 2, "", "old"]));
  markHiddenByHealthCheck("legacy", "new", "a");
  assert.deepEqual(getHealthCheckHiddenModelIds("legacy"), new Set(["old", "new"]));
  assert.equal(isHiddenByHealthCheck("legacy", "old", "b"), true);
  assert.equal(isHiddenByHealthCheck("legacy", "new", "b"), false);
});

test("duplicate probes and empty identifiers cannot change existing ownership", () => {
  seed("mixed", JSON.stringify({ "": "a", shared: null, owned: "a" }));
  markHiddenByHealthCheck("mixed", "owned", "b");
  markHiddenByHealthCheck("mixed", "", "b");
  markHiddenByHealthCheck("", "owned", "b");
  clearHealthCheckHiddenMarks("", ["owned"]);
  assert.deepEqual(getHealthCheckHiddenModelIds("mixed"), new Set(["shared", "owned"]));
  assert.equal(getHealthCheckHiddenModelIds("").size, 0);
  assert.equal(isHiddenByHealthCheck("mixed", ""), false);
  assert.equal(isHiddenByHealthCheck("mixed", "shared", "b"), true);
  assert.equal(isHiddenByHealthCheck("mixed", "owned", "a"), true);
  assert.equal(isHiddenByHealthCheck("mixed", "owned", "b"), false);
});
