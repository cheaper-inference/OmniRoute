import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("combo-mapping-patches-");
test.after(cleanup);
const { sqliteComboRepository: combos } =
  await import("../../src/lib/db/repositories/sqliteComboRepository.ts");
const { sqliteModelComboMappingRepository: mappings } =
  await import("../../src/lib/db/repositories/sqliteModelComboMappingRepository.ts");

test("partial mapping updates preserve routing state and accept explicit zero and empty values", async () => {
  const combo = await combos.create({
    name: "primary",
    models: [{ provider: "example", model: "small" }],
    strategy: "priority",
  });
  const mapping = await mappings.create({
    pattern: "demo-*",
    comboId: String(combo.id),
    enabled: false,
    priority: 12,
    description: "pending",
  });

  const edited = await mappings.update(mapping.id, { priority: 0 });
  assert.ok(edited);
  assert.equal(edited.priority, 0);
  assert.equal(edited.description, "pending");
  assert.equal(edited.pattern, "demo-*");
  assert.equal(edited.comboId, combo.id);
  assert.equal(edited.enabled, false);
  assert.equal(await mappings.resolveForModel("demo-small"), null);

  await mappings.update(mapping.id, { enabled: true });
  assert.equal((await mappings.resolveForModel("demo-small"))?.id, combo.id);

  const cleared = await mappings.update(mapping.id, { description: "" });
  assert.ok(cleared);
  assert.equal(cleared.description, "");
  assert.equal(cleared.priority, 0);
  assert.equal(cleared.enabled, true);
  assert.equal((await mappings.resolveForModel("demo-small"))?.id, combo.id);
});
