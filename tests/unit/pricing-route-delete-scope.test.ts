import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-pricing-delete-scope-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const pricingRoute = await import("../../src/app/api/pricing/route.ts");

const userKeys = () =>
  (
    core
      .getDbInstance()
      .prepare("SELECT key FROM key_value WHERE namespace = 'pricing' ORDER BY key")
      .all() as Array<{ key: string }>
  ).map((row) => row.key);

test.beforeEach(async () => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  await settingsDb.updatePricing({
    acmeprov: { "model-a": { input: 11, output: 22 }, "model-c": { input: 1, output: 2 } },
    otherprov: { "model-b": { input: 33, output: 44 } },
  });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const del = (query: string) =>
  pricingRoute.DELETE(new Request(`http://localhost/api/pricing${query}`, { method: "DELETE" }));

test("DELETE /api/pricing?model=x without a provider is refused and removes nothing", async () => {
  assert.deepEqual(userKeys(), ["acmeprov", "otherprov"], "control: both overrides stored");
  const res = await del("?model=model-a");
  assert.equal(res.status, 400);
  const body = (await res.json()) as { error?: unknown };
  assert.equal(typeof body.error, "string");
  assert.match(String(body.error), /provider/i);
  assert.deepEqual(userKeys(), ["acmeprov", "otherprov"]);
});

test("DELETE /api/pricing?provider=&model=x (empty provider) is refused too", async () => {
  const res = await del("?provider=&model=model-a");
  assert.equal(res.status, 400);
  assert.deepEqual(userKeys(), ["acmeprov", "otherprov"]);
});

test("DELETE /api/pricing?provider=p&model=m still resets only that model", async () => {
  const res = await del("?provider=acmeprov&model=model-a");
  assert.equal(res.status, 200);
  assert.deepEqual(userKeys(), ["acmeprov", "otherprov"]);
  const rows = core
    .getDbInstance()
    .prepare("SELECT value FROM key_value WHERE namespace = 'pricing' AND key = 'acmeprov'")
    .get() as { value: string };
  assert.deepEqual(Object.keys(JSON.parse(rows.value)), ["model-c"]);
});

test("DELETE /api/pricing?provider=p still resets only that provider", async () => {
  const res = await del("?provider=acmeprov");
  assert.equal(res.status, 200);
  assert.deepEqual(userKeys(), ["otherprov"]);
});

test("DELETE /api/pricing with no parameters still resets every override (documented)", async () => {
  const res = await del("");
  assert.equal(res.status, 200);
  assert.deepEqual(userKeys(), []);
});
