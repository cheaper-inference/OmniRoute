import assert from "node:assert/strict";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import {
  getModelPreferenceState,
  loadModelPreferences,
  modelPreferencesPath,
  rankPreferredModels,
  recordModelPreference,
} from "../../../bin/cli/model-preferences.mjs";

function temporaryPreferences(t: TestContext) {
  const previous = process.env.DATA_DIR;
  const dir = mkdtempSync(join(tmpdir(), "model-preferences-"));
  process.env.DATA_DIR = dir;
  t.after(() => {
    if (previous === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = previous;
    rmSync(dir, { recursive: true, force: true });
  });
  const path = join(dir, "model-preferences.json");
  assert.equal(modelPreferencesPath(), path);
  return path;
}

test("model preferences ignore missing selections and recover from invalid files", (t) => {
  const path = temporaryPreferences(t);
  const empty = { version: 1, targets: {}, contexts: {} };
  assert.deepEqual(recordModelPreference("", "model"), empty);
  assert.deepEqual(recordModelPreference("codex", ""), empty);
  assert.equal(existsSync(path), false);
  for (const raw of ["null", "[]", "42", '{"targets":false,"contexts":"bad"}', "{"]) {
    writeFileSync(path, raw);
    assert.deepEqual(loadModelPreferences(), empty);
  }
  recordModelPreference("codex", "first");
  assert.deepEqual(getModelPreferenceState("codex"), { favorites: [], recent: ["first"] });
});

test("model preferences inherit legacy favorites only for the default context", (t) => {
  const path = temporaryPreferences(t);
  writeFileSync(
    path,
    JSON.stringify({ targets: { codex: { favorites: ["b", null, "b"], recent: ["a", "b", 42] } } })
  );
  const catalog = ["a", "b", "c"];
  assert.deepEqual(rankPreferredModels("codex", catalog, undefined, "default"), ["b", "a", "c"]);
  assert.deepEqual(rankPreferredModels("codex", catalog, undefined, "work"), catalog);
  recordModelPreference("codex", "c", { context: "default", favorite: true });
  recordModelPreference("codex", "b", { context: "default", unfavorite: true });
  assert.deepEqual(getModelPreferenceState("codex", undefined, "default"), {
    favorites: ["c"],
    recent: ["b", "c", "a"],
  });
  assert.deepEqual(getModelPreferenceState("codex"), { favorites: ["b"], recent: ["a", "b"] });
});

test("model preferences bound favorites and recent history independently after reselection", (t) => {
  temporaryPreferences(t);
  const ids = Array.from({ length: 33 }, (_, i) => `model-${i}`);
  for (const id of ids) recordModelPreference("codex", id, { favorite: true });
  recordModelPreference("codex", "model-30", { favorite: true });
  const ordered = ["model-30", ...ids.reverse().filter((id) => id !== "model-30")];
  assert.deepEqual(getModelPreferenceState("codex"), {
    favorites: ordered.slice(0, 32),
    recent: ordered.slice(0, 12),
  });
});
