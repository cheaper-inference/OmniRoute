import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test, type TestContext } from "node:test";

import {
  readToolDefaults,
  readLastLaunch,
  writeToolDefaults,
  writeLastLaunch,
  toolStateDir,
} from "../../../../bin/cli/launch/core/state.mjs";

function dataDir(t: TestContext) {
  const dir = mkdtempSync(join(tmpdir(), "saved-models-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test("default and last model remain independent across updates and tools", (t) => {
  const dir = dataDir(t);
  const last = { model: "local/latest", at: 123 };
  writeToolDefaults(dir, "editor", { model: "local/old" });
  writeLastLaunch(dir, "editor", last);
  writeToolDefaults(dir, "editor", { model: "local/new" });
  assert.deepEqual(readToolDefaults(dir, "editor"), { model: "local/new" });
  assert.deepEqual(readLastLaunch(dir, "editor"), last);
  assert.deepEqual(readToolDefaults(dir, "other"), {});
  assert.equal(readLastLaunch(dir, "other"), null);
});

test("malformed or scalar state falls back independently and valid writes restore it", (t) => {
  const dir = dataDir(t);
  const defaults = { model: "local/base" };
  const last = { model: "local/other", at: 42 };
  writeToolDefaults(dir, "editor", defaults);
  for (const raw of ["{", '"invalid"', "null"]) {
    writeFileSync(join(dir, "launch", "editor", "last-launch.json"), raw);
    assert.equal(readLastLaunch(dir, "editor"), null);
    assert.deepEqual(readToolDefaults(dir, "editor"), defaults);
    writeLastLaunch(dir, "editor", last);
    writeFileSync(join(dir, "launch", "editor", "defaults.json"), raw);
    assert.deepEqual(readToolDefaults(dir, "editor"), {});
    assert.deepEqual(readLastLaunch(dir, "editor"), last);
    writeToolDefaults(dir, "editor", defaults);
  }
});

test("tool state directories are stable per workspace and require a valid tool id", (t) => {
  const dir = dataDir(t);
  const first = toolStateDir(dir, "editor-2", "project-a");
  assert.equal(dirname(first), join(dir, "launch", "editor-2"));
  assert.equal(first, toolStateDir(dir, "editor-2", "project-a"));
  assert.notEqual(first, toolStateDir(dir, "editor-2", "project-b"));
  assert.throws(() => toolStateDir(dir, "", "project-a"), {
    code: "Internal",
    message: 'invalid tool id for state path: ""',
  });
});
