import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-usage-agg-lc-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET = "usage-agg-lc-secret-at-least-32-chars-long-0123";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const { updatePricing } = await import("../../src/lib/db/settings.ts");
const { saveRequestUsage } = await import("../../src/lib/usage/usageHistory.ts");
const { getConnectionSpendUsdSinceAdded } = await import("../../src/lib/usage/usageStats.ts");
const historyRoute = await import("../../src/app/api/usage/history/route.ts");
const comboForecastRoute = await import("../../src/app/api/usage/combo-forecast/route.ts");
const combos = await import("../../src/lib/db/combos.ts");
const callLogs = await import("../../src/lib/usage/callLogs.ts");
const { normalizeComboStep } = await import("../../src/lib/combos/steps.ts");

// 20 requests of 6,000 prompt + 100 completion tokens. Every request is far below the 100k
// per-request threshold, so the whole history costs the flat rate: $0.13. The long-context tier
// applied to the 120k SUM would give $0.65.
const FLAT_COST = (120_000 * 1 + 2_000 * 5) / 1_000_000;
const MODEL = "claude-haiku-5-5";

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test.before(async () => {
  await updatePricing({
    anthropic: {
      [MODEL]: { input: 1, output: 5, long_context: { threshold: 100_000, input: 5, output: 25 } },
    },
  });
});

test("usage history totalCost does not apply the per-request long-context tier to summed tokens", async () => {
  for (let i = 0; i < 20; i++) {
    await saveRequestUsage(
      {
        provider: "anthropic",
        model: MODEL,
        success: true,
        status: "200",
        tokens: { input: 6_000, output: 100 },
        timestamp: new Date(Date.now() - (i + 1) * 60_000).toISOString(),
        latencyMs: 1,
      } as never,
      { deduplicate: false }
    );
  }
  const res = await historyRoute.GET(new Request("http://localhost/api/usage/history"));
  assert.equal(res.status, 200);
  const stats = await res.json();
  assert.equal(stats.totalRequests, 20);
  assert.ok(
    Math.abs(stats.totalCost - FLAT_COST) < 0.001,
    `totalCost ${stats.totalCost}, expected ~${FLAT_COST}`
  );
});

test("spend since a connection was added does not apply the long-context tier to summed tokens", async () => {
  const db = core.getDbInstance();
  const insert = db.prepare(
    `INSERT INTO usage_history (provider, model, connection_id, tokens_input, tokens_output, success, timestamp)
     VALUES (?, ?, ?, ?, ?, 1, ?)`
  );
  for (let i = 0; i < 20; i++) {
    insert.run("anthropic", MODEL, "conn-lc-spend", 6_000, 100, new Date().toISOString());
  }
  const spend = await getConnectionSpendUsdSinceAdded("anthropic", "conn-lc-spend");
  assert.equal(spend.requests, 20);
  assert.ok(
    Math.abs(spend.costUsd - FLAT_COST) < 0.001,
    `costUsd ${spend.costUsd}, expected ~${FLAT_COST}`
  );
});

test("combo forecast history cost does not apply the long-context tier to a step's summed tokens", async () => {
  const input = {
    name: "lc-forecast-combo",
    strategy: "priority",
    models: [
      {
        kind: "model",
        providerId: "anthropic",
        model: `anthropic/${MODEL}`,
        connectionId: "conn-lc-forecast",
      },
    ],
  };
  const combo = await combos.createCombo(input);
  const step = normalizeComboStep(input.models[0], { comboName: input.name, index: 0 });
  const ts = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  for (let i = 0; i < 20; i++) {
    await callLogs.saveCallLog({
      id: `lc-forecast-${i}`,
      timestamp: ts,
      status: 200,
      model: `anthropic/${MODEL}`,
      requestedModel: input.name,
      provider: "anthropic",
      connectionId: "conn-lc-forecast",
      tokens: { prompt_tokens: 6_000, completion_tokens: 100 },
      comboName: input.name,
      comboStepId: step.id,
      comboExecutionKey: step.id,
    });
  }
  const res = await comboForecastRoute.GET(
    new Request(`http://localhost/api/usage/combo-forecast?range=7d&horizon=7d&comboId=${combo.id}`)
  );
  assert.equal(res.status, 200);
  const history = (await res.json()).combos[0].history;
  assert.equal(history.requests, 20);
  assert.ok(
    Math.abs(history.costUsd - FLAT_COST) < 0.001,
    `history.costUsd ${history.costUsd}, expected ~${FLAT_COST}`
  );
});
