import assert from "node:assert/strict";
import test from "node:test";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("combo-forecast-rows-");
test.after(cleanup);
const { getDbInstance } = await import("../../src/lib/db/core.ts");
const { getComboForecastUsageRows } = await import("../../src/lib/db/comboForecast.ts");

test("forecast groups include both window boundaries and fall back to the step for legacy calls", () => {
  const since = "2026-03-01T10:00:00.000Z";
  const until = "2026-03-01T11:00:00.000Z";
  const insert = getDbInstance().prepare(`
    INSERT INTO call_logs (
      id, timestamp, method, path, status, combo_name, combo_execution_key,
      combo_step_id, provider, model, requested_model, connection_id, duration,
      tokens_in, tokens_out, tokens_cache_read, tokens_cache_creation, tokens_reasoning
    ) VALUES (?, ?, 'POST', '/v1/chat/completions', ?, ?, ?, ?, ?, ?, ?, ?, ?, 10, 4, 3, 2, 1)
  `);
  const legacy = ["route", "", "step", "alpha", "small", "requested", "connection"];
  insert.run("early", "2026-03-01T09:59:59.999Z", 200, ...legacy, 900);
  insert.run("first", since, 200, ...legacy, 100);
  insert.run("last", until, 400, ...legacy, 300);
  insert.run("late", "2026-03-01T11:00:00.001Z", 200, ...legacy, 900);
  insert.run(
    "distinct",
    since,
    200,
    "route",
    "run",
    "step",
    "alpha",
    "small",
    "requested",
    "connection",
    50
  );
  insert.run("other", since, 200, "other", "", "", " ", "", "", "", 60);

  const rows = getComboForecastUsageRows({ since, until, comboName: "route" });
  assert.equal(rows.length, 2);
  assert.deepEqual(rows[0], {
    comboName: "route",
    executionKey: "step",
    stepId: "step",
    provider: "alpha",
    model: "small",
    requestedModel: "requested",
    connectionId: "connection",
    requests: 2,
    successCount: 1,
    inputTokens: 20,
    outputTokens: 8,
    cacheReadTokens: 6,
    cacheCreationTokens: 4,
    reasoningTokens: 2,
    totalTokens: 28,
    avgLatencyMs: 200,
    lastUsedAt: until,
  });
  assert.equal(rows[1].executionKey, "run");
  assert.equal(rows[1].requests, 1);

  const [other] = getComboForecastUsageRows({ since, until, comboName: "other" });
  assert.equal(other.provider, "unknown");
  assert.equal(other.model, "unknown");
  assert.equal(other.executionKey, null);
  assert.equal(other.stepId, null);
  assert.equal(other.requestedModel, null);
  assert.equal(other.connectionId, null);
});
