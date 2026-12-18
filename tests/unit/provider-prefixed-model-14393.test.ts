/**
 * #14393: a live catalog can expose its upstream model literally as
 * "helixmind/auto" (an id that already carries a provider-shaped prefix). When a
 * client addresses it the natural way — "helixmind/auto" — parseModel() splits on
 * the first "/" into provider "helixmind" + model "auto", and the synced-catalog
 * lookup then searches for a model whose id is the bare "auto", which does not
 * exist (the real synced row's id is "helixmind/auto"). The model is wrongly
 * rejected as unavailable. Only the doubled "helixmind/helixmind/auto" (which
 * splits into provider "helixmind" + model "helixmind/auto") reaches the real id.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-prefixed-14393-"));

process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "prefixed-14393-test-secret";

const core = await import("../../src/lib/db/core.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { getModelInfo } = await import("../../src/sse/services/model.ts");

const PROVIDER = "helixmind";
const CONNECTION_ID = "helixmind-14393-test-connection";
// The provider-prefixed shape #14393 is about: an upstream id that already
// looks like "<provider>/auto" before any client-side prefixing happens.
const UPSTREAM_MODEL_ID = "helixmind/auto";

async function seedSyncedCatalog(): Promise<void> {
  const db = core.getDbInstance();
  const now = new Date().toISOString();
  db.prepare(
    `INSERT OR REPLACE INTO provider_connections (id, provider, is_active, created_at, updated_at)
     VALUES (?, ?, 1, ?, ?)`
  ).run(CONNECTION_ID, PROVIDER, now, now);

  await replaceSyncedAvailableModelsForConnection(PROVIDER, CONNECTION_ID, [
    { id: UPSTREAM_MODEL_ID, name: "Helixmind Auto", source: "imported" },
  ]);
}

test.beforeEach(async () => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  await seedSyncedCatalog();
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("#14393: doubled prefix reaches the real upstream id (sanity — this already works)", async () => {
  const resolved = await getModelInfo(`${PROVIDER}/${UPSTREAM_MODEL_ID}`); // "helixmind/helixmind/auto"

  assert.equal(resolved.provider, PROVIDER);
  assert.equal(resolved.model, UPSTREAM_MODEL_ID);
  assert.equal(resolved.errorType, undefined);
});

test("#14393: BUG — the natural single-prefixed id 'helixmind/auto' is wrongly rejected", async () => {
  const resolved = await getModelInfo(UPSTREAM_MODEL_ID); // "helixmind/auto"

  // This is the defect: the synced catalog DOES hold a model whose id is
  // exactly "helixmind/auto" (seeded above), so this request should resolve to
  // provider "helixmind" + model "helixmind/auto" (or otherwise succeed), NOT be
  // rejected as "not available in the active live catalog".
  assert.equal(
    resolved.provider,
    PROVIDER,
    `expected provider-prefixed synced model id to resolve; got errorMessage=${resolved.errorMessage}`
  );
  assert.equal(resolved.errorType, undefined, `expected no error, got ${resolved.errorMessage}`);
});
