import assert from "node:assert/strict";
import { test } from "node:test";

import { liteEngine } from "../../../open-sse/services/compression/engines/cavemanAdapter.ts";
import {
  getCompressionEngine,
  getEngineEntry,
  listCompressionEngines,
  registerCompressionEngine,
  registerEngine,
  setEngineEnabled,
  unregisterCompressionEngine,
  updateEngineConfig,
} from "../../../open-sse/services/compression/engines/registry.ts";

test("rejected registration leaves the previous engine disabled with its original settings", (t) => {
  const id = "fixture-disabled-lite";
  const engine = { ...liteEngine, id };
  registerEngine(engine, { maxToolLength: 512 });
  t.after(() => {
    unregisterCompressionEngine(id);
  });
  assert.equal(setEngineEnabled(id, false), true);

  const replacement = { ...engine, name: "Replacement" };
  assert.throws(
    () => registerEngine(replacement, { maxToolLength: 10 }),
    /Invalid default config for fixture-disabled-lite/
  );
  assert.equal(getCompressionEngine(id), engine);
  assert.deepEqual(getEngineEntry(id), { engine, enabled: false, config: { maxToolLength: 512 } });
});

test("an empty engine ID is rejected before registration", () => {
  assert.throws(
    () => registerCompressionEngine({ ...liteEngine, id: "" }),
    /Invalid compression engine registration/
  );
  assert.equal(getEngineEntry(""), null);
});

test("removed engines cannot be toggled or recreated by a config update", (t) => {
  const id = "fixture-removed-lite";
  const engine = { ...liteEngine, id };
  registerCompressionEngine(engine);
  t.after(() => {
    unregisterCompressionEngine(id);
  });
  assert.ok(listCompressionEngines().includes(engine));
  assert.equal(unregisterCompressionEngine(id), true);
  assert.equal(unregisterCompressionEngine(id), false);
  assert.equal(setEngineEnabled(id, true), false);
  assert.deepEqual(updateEngineConfig(id, { maxToolLength: 512 }), {
    valid: false,
    errors: [`Unknown compression engine: ${id}`],
  });
  assert.equal(getCompressionEngine(id), null);
  assert.equal(getEngineEntry(id), null);
  assert.ok(!listCompressionEngines().includes(engine));
});
