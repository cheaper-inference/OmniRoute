import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("cc-discovery-recovery-");
const { getDbInstance } = await import("../../src/lib/db/core.ts");
const { getCcDiscoveryMetrics, incrementCcAliasRequestCount, incrementCcDiscoveryHitCount } =
  await import("../../src/lib/db/ccDiscoveryMetrics.ts");

test.beforeEach(() => {
  getDbInstance().prepare("DELETE FROM key_value WHERE namespace = ?").run("ccDiscoveryMetrics");
});
test.after(cleanup);

test("an empty model ID counts the alias request without creating an unnamed bucket", () => {
  incrementCcAliasRequestCount("");
  assert.deepEqual(getCcDiscoveryMetrics(), { aliasRequests: 1, discoveryHits: 0, byModel: {} });
});

test("bad counters are isolated and a later increment repairs a nonnumeric model count", () => {
  const insert = getDbInstance().prepare(
    "INSERT INTO key_value (namespace, key, value) VALUES (?, ?, ?)"
  );
  insert.run("ccDiscoveryMetrics", "req:total", "5");
  insert.run("ccDiscoveryMetrics", "discovery:hits", "-4");
  insert.run("ccDiscoveryMetrics", "req:model:alpha", "invalid");
  insert.run("ccDiscoveryMetrics", "req:model:beta", "3");
  insert.run("ccDiscoveryMetrics", "unrelated", "42");
  assert.deepEqual(getCcDiscoveryMetrics(), {
    aliasRequests: 5,
    discoveryHits: 0,
    byModel: { alpha: 0, beta: 3 },
  });

  incrementCcAliasRequestCount("alpha");
  assert.deepEqual(getCcDiscoveryMetrics(), {
    aliasRequests: 6,
    discoveryHits: 0,
    byModel: { alpha: 1, beta: 3 },
  });
});

test("a temporary database failure leaves recorded counters intact and reads return zeros", (t) => {
  incrementCcDiscoveryHitCount();
  const prepare = t.mock.method(getDbInstance(), "prepare", () => {
    throw new Error("metrics store unavailable");
  });
  assert.doesNotThrow(() => incrementCcAliasRequestCount("alpha"));
  assert.doesNotThrow(() => incrementCcDiscoveryHitCount());
  assert.deepEqual(getCcDiscoveryMetrics(), { aliasRequests: 0, discoveryHits: 0, byModel: {} });

  prepare.mock.restore();
  assert.deepEqual(getCcDiscoveryMetrics(), { aliasRequests: 0, discoveryHits: 1, byModel: {} });
});

test("numeric adapter counts are accepted while rows without a text key are ignored", (t) => {
  const db = getDbInstance();
  const rows = db.prepare(`
    SELECT 'discovery:hits' AS key, 7 AS value WHERE ? = 'ccDiscoveryMetrics'
    UNION ALL SELECT NULL, 12
    UNION ALL SELECT 'req:model:alpha', 4
  `);
  t.mock.method(db, "prepare", () => rows);
  assert.deepEqual(getCcDiscoveryMetrics(), {
    aliasRequests: 0,
    discoveryHits: 7,
    byModel: { alpha: 4 },
  });
});
