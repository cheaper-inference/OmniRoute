import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("plugin-metrics-cleanup-");
const { getDbInstance } = await import("../../src/lib/db/core.ts");
const { clearPluginMetrics, getPluginMetrics, recordPluginMetric } =
  await import("../../src/lib/db/pluginMetrics.ts");

test.after(cleanup);
test.beforeEach(() => {
  clearPluginMetrics();
});

test("clearing metrics counts distinct event rows and respects the plugin filter", () => {
  recordPluginMetric("first", "onRequest", 3, false);
  recordPluginMetric("first", "onRequest", 4, true);
  recordPluginMetric("first", "onResponse", 1, false);
  recordPluginMetric("second", "onRequest", 2, false);

  assert.equal(clearPluginMetrics("first"), 2);
  assert.equal(clearPluginMetrics("first"), 0);
  assert.deepEqual(
    getPluginMetrics().map((row) => row.pluginName),
    ["second"]
  );
  assert.equal(clearPluginMetrics(), 1);
  assert.deepEqual(getPluginMetrics(), []);
  assert.equal(clearPluginMetrics(), 0);
});

test("a database outage leaves hook execution intact and reports failed cleanup", (t) => {
  recordPluginMetric("example", "onRequest", 5, false);
  const original = getPluginMetrics("example");
  assert.equal(original.length, 1);

  const failure = new Error("metrics unavailable");
  const prepare = t.mock.method(getDbInstance(), "prepare", () => {
    throw failure;
  });
  assert.doesNotThrow(() => recordPluginMetric("example", "onRequest", 7, true));
  assert.deepEqual(getPluginMetrics("example"), []);
  assert.throws(
    () => clearPluginMetrics(),
    (error) => error === failure
  );

  prepare.mock.restore();
  assert.deepEqual(getPluginMetrics("example"), original);
});
