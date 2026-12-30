import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

test("pool and member caches evict the earliest scope only when adding a new scope", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "pool-observation-"));
  const previous = process.env;
  process.env = { ...previous, DATA_DIR: dir, PROXY_POOL_EGRESS_OBSERVATION: "true" };
  t.after(() => {
    process.env = previous;
    rmSync(dir, { recursive: true, force: true });
  });
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  const observation = await import("../../src/lib/proxyPoolEgressObservation.ts");
  const now = Date.now();
  const read = async (id: string) => {
    const pool = observation.readPoolEgressObservation("provider", id, now);
    const members = await observation.readPoolMemberEgressObservation("provider", id, now);
    assert.ok(pool);
    assert.ok(members);
    return { pool, members };
  };

  try {
    const first = await read("first");
    const second = await read("second");
    for (let i = 2; i < 200; i++) await read("scope-" + i);
    const hit = await read("first");
    assert.equal(hit.pool, first.pool);
    assert.equal(hit.members, first.members);
    await read("overflow");
    const retained = await read("second");
    assert.equal(retained.pool, second.pool);
    assert.equal(retained.members, second.members);
    const refreshed = await read("first");
    assert.notEqual(refreshed.pool, first.pool);
    assert.notEqual(refreshed.members, first.members);
  } finally {
    observation.resetPoolEgressObservationCache();
    observation.resetPoolMemberEgressObservationCache();
    resetDbInstance();
  }
});
