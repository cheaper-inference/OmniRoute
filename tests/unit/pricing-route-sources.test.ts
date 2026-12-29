import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-pricing-route-"));
process.env.DATA_DIR = TEST_DATA_DIR;

function assertObject(value: unknown): asserts value is Record<string, unknown> {
  assert.ok(value !== null && typeof value === "object" && !Array.isArray(value));
}

function assertMergedPricing(pricing: unknown) {
  assertObject(pricing);
  const provider = pricing["route-provider"];
  assertObject(provider);
  assert.deepEqual(provider["model-user"], { prompt: 2, completion: 4, cached: 5 });
}

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const pricingRoute = await import("../../src/app/api/pricing/route.ts");

function resetDb() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.beforeEach(() => {
  resetDb();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("pricing GET keeps legacy payload by default and exposes source metadata on demand", async () => {
  const db = core.getDbInstance();

  db.prepare("INSERT INTO key_value (namespace, key, value) VALUES (?, ?, ?)").run(
    "pricing_synced",
    "route-provider",
    JSON.stringify({
      "model-litellm": { prompt: 1 },
      "model-user": { prompt: 2 },
    })
  );
  db.prepare("INSERT INTO key_value (namespace, key, value) VALUES (?, ?, ?)").run(
    "models_dev_pricing",
    "route-provider",
    JSON.stringify({
      "model-modelsdev": { prompt: 3 },
      "model-user": { completion: 4 },
    })
  );

  await settingsDb.updatePricing({
    "route-provider": {
      "model-user": { cached: 5 },
    },
  });

  const legacyResponse = await pricingRoute.GET(new Request("http://localhost/api/pricing"));
  assert.equal(legacyResponse.status, 200);
  const legacyPayload: unknown = await legacyResponse.json();
  assertObject(legacyPayload);
  assert.equal("sourceMap" in legacyPayload, false);
  assertMergedPricing(legacyPayload);

  const sourceResponse = await pricingRoute.GET(
    new Request("http://localhost/api/pricing?includeSources=1")
  );
  assert.equal(sourceResponse.status, 200);

  const payload: unknown = await sourceResponse.json();
  assertObject(payload);
  assertMergedPricing(payload.pricing);
  const { sourceMap } = payload;
  assertObject(sourceMap);
  const provider = sourceMap["route-provider"];
  assertObject(provider);
  assert.equal(provider["model-litellm"], "litellm");
  assert.equal(provider["model-modelsdev"], "modelsDev");
  assert.equal(provider["model-user"], "user");
  assertObject(sourceMap.openai);
  assert.equal(sourceMap.openai["gpt-4o"], "default");
});
