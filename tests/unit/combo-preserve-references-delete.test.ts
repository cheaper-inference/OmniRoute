import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-combo-reference-delete-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createCombo, getComboById } = await import("../../src/lib/db/combos.ts");
const { DELETE } = await import("../../src/app/api/combos/[id]/route.ts");

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

function remove(id: string, preserveReferences = "true") {
  return DELETE(
    new Request(`http://localhost/api/combos/${id}?preserveReferences=${preserveReferences}`, {
      method: "DELETE",
    }),
    { params: Promise.resolve({ id }) }
  );
}

test("guarded deletion preserves references in hidden capability routes", async () => {
  const child = await createCombo({ name: "target-child", models: ["openai/gpt-4o"] });
  const parent = await createCombo({
    name: "parent",
    models: ["openai/gpt-4o"],
    routes: { chat: { models: [{ kind: "combo-ref", comboName: "target-child" }] } },
    isHidden: true,
  });
  const independent = await createCombo({ name: "independent", models: ["openai/gpt-4o"] });

  const blocked = await remove(String(child.id));
  assert.equal(blocked.status, 409);
  assert.equal((await blocked.json()).error.code, "COMBO_009");
  assert.ok(await getComboById(String(child.id)));
  assert.ok(await getComboById(String(parent.id)));

  assert.equal((await remove(String(independent.id))).status, 200);
  assert.equal(await getComboById(String(independent.id)), null);
  assert.equal((await remove(String(parent.id))).status, 200);
  assert.equal((await remove(String(child.id))).status, 200);
});

test("delete rejects an invalid preserveReferences value without deleting the combo", async () => {
  const combo = await createCombo({ name: "invalid-delete-guard", models: ["openai/gpt-4o"] });
  const id = String(combo.id);

  const response = await remove(id, "1");
  assert.equal(response.status, 400);
  assert.match((await response.json()).error.message, /Invalid preserveReferences value/);
  assert.ok(await getComboById(id));
});
