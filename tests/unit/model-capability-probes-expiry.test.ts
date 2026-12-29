import assert from "node:assert/strict";
import test from "node:test";

import { MODEL_PROBE_TTL_MS } from "../../src/shared/contracts/modelCapabilityProbes.ts";
import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("capability-probe-expiry-");
test.after(cleanup);
const { getDbInstance } = await import("../../src/lib/db/core.ts");
const {
  deleteModelCapabilityProbes,
  getModelCapabilityProbes,
  listModelCapabilityProbes,
  saveModelCapabilityProbes,
} = await import("../../src/lib/db/modelCapabilityProbes.ts");

test("late results preserve newer verdicts and capabilities expire independently", () => {
  const start = Date.parse("2026-03-01T00:00:00Z");
  const target = { connectionId: "local", model: "first" };
  const other = { ...target, model: "second" };
  getDbInstance().exec(`
    INSERT INTO provider_connections (id, provider, is_active, created_at, updated_at)
    VALUES ('local', 'example', 1, '2026-02-01', '2026-02-01')
  `);
  saveModelCapabilityProbes(target, { chat: "answered", tools: "error" }, start);
  saveModelCapabilityProbes(target, { tools: "answered" }, start + 10);
  saveModelCapabilityProbes(target, { tools: "timeout" }, start + 5);
  saveModelCapabilityProbes(other, { vision: "answered" }, start + 10);

  const cutoff = start + MODEL_PROBE_TTL_MS;
  assert.deepEqual(getModelCapabilityProbes(target, cutoff - 1).capabilities, {
    chat: { verdict: "answered", probedAt: start },
    tools: { verdict: "answered", probedAt: start + 10 },
  });
  assert.deepEqual(getModelCapabilityProbes(target, cutoff).capabilities, {
    tools: { verdict: "answered", probedAt: start + 10 },
  });

  deleteModelCapabilityProbes([]);
  assert.equal(listModelCapabilityProbes(cutoff).length, 2);
  deleteModelCapabilityProbes();
  assert.deepEqual(listModelCapabilityProbes(cutoff), []);
  assert.deepEqual(getModelCapabilityProbes(target, cutoff), { ...target, capabilities: {} });
});
