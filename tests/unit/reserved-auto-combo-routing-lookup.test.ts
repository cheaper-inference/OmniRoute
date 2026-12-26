import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const previous = process.env.DATA_DIR;
const dir = mkdtempSync(join(tmpdir(), "stored-auto-lookup-"));
process.env.DATA_DIR = dir;

const { resetDbInstance } = await import("@/lib/db/core");
test.after(() => {
  resetDbInstance();
  if (previous === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previous;
  rmSync(dir, { recursive: true, force: true });
});

const { createCombo, updateCombo } = await import("@/lib/db/combos");
const { getStoredAutoComboByName, resolveStoredAutoCombo } =
  await import("@/lib/combos/storedAutoCombo");

test("ordinary names and built-in routes stay outside stored auto resolution even when saved", async () => {
  for (const name of ["custom-route", "auto/coding"]) {
    const saved = await createCombo({ name, strategy: "priority", models: ["openai/gpt-4o-mini"] });
    assert.equal((await getStoredAutoComboByName(name))?.id, saved.id);
    assert.equal(await resolveStoredAutoCombo(name), null);
  }
});

test("an empty saved route yields to its populated legacy alias until models are added", async () => {
  const name = "auto/legacy-fixture";
  const empty = await createCombo({ name, strategy: "priority", models: [] });
  assert.equal(await getStoredAutoComboByName(name), null);
  assert.equal(await getStoredAutoComboByName(name.toUpperCase()), null);
  const legacy = await createCombo({
    name: "auto/best-legacy-fixture",
    strategy: "priority",
    models: ["openai/gpt-4o-mini"],
  });
  assert.equal((await resolveStoredAutoCombo(name))?.id, legacy.id);
  await updateCombo(String(empty.id), { models: ["openai/gpt-4o"] });
  assert.equal((await resolveStoredAutoCombo(name))?.id, empty.id);
});
