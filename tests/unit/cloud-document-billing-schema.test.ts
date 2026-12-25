import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const state = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cloud-billing-"));
process.env.DATA_DIR = state;
const previousCaches = Object.getOwnPropertyDescriptor(globalThis, "caches");
Object.defineProperty(globalThis, "caches", { value: {}, configurable: true });
const core = await import("../../src/lib/db/core.ts");
const { ensureUsageHistoryColumns } = await import("../../src/lib/db/schemaColumns.ts");
const { getApiKeySpendRows } = await import("../../src/lib/db/apiKeySpend.ts");

test.after(() => {
  core.resetDbInstance();
  if (previousCaches) Object.defineProperty(globalThis, "caches", previousCaches);
  else Reflect.deleteProperty(globalThis, "caches");
  fs.rmSync(state, { recursive: true, force: true });
});

test("cloud bootstrap supports document-cost queries without filesystem migrations", () => {
  assert.equal(core.isCloud, true);
  const db = core.getDbInstance();
  const columns = db.prepare<{ name: string }>("PRAGMA table_info(usage_history)").all();
  for (const name of [
    "provider_cost_usd",
    "calculated_cost_usd",
    "billing_unit",
    "billing_quantity",
    "billing_unit_price_usd",
  ]) {
    assert.ok(
      columns.some((column) => column.name === name),
      `missing ${name}`
    );
  }
  ensureUsageHistoryColumns(db);
  ensureUsageHistoryColumns(db);
  const insert = db.prepare(`INSERT INTO usage_history
    (provider, model, api_key_id, tokens_input, success, timestamp,
      provider_cost_usd, calculated_cost_usd, billing_unit)
    VALUES ('mistral', 'document-billing', 'cloud-key', 100, 1, ?, ?, ?, 'page')`);
  const timestamp = new Date().toISOString();
  insert.run(timestamp, 0.123, 0.6);
  insert.run(timestamp, null, 0.02);
  insert.run(timestamp, null, null);
  const rows = getApiKeySpendRows("cloud-key", "1970-01-01T00:00:00.000Z");
  // Rows with a stored cost keep one group; the unmetered row groups by its token vector.
  assert.equal(rows.length, 2);
  const priced = rows.find((row) => Number(row.unmeteredRequests) === 0);
  const unmetered = rows.find((row) => Number(row.unmeteredRequests) === 1);
  assert.ok(priced && unmetered);
  assert.ok(Math.abs(Number(priced.storedCost) - 0.143) < 1e-12);
  assert.equal(Number(unmetered.storedCost), 0);
  assert.equal(priced.promptTokens, 0, "stored costs must not also be token-priced");
  assert.equal(unmetered.promptTokens, 100);
  assert.equal(priced.unpricedUnitRequests, 0);
  assert.equal(unmetered.unpricedUnitRequests, 1);
});
