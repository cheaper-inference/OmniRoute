/**
 * #15659 / #18917: the authoritative live-catalog check in getModelInfo() must accept an
 * Antigravity display id when the account's live catalog lists its alias target, accept tier
 * ids the account lists, and still refuse ids the account does not list.
 *
 * The original subjects (Gemini 3.7 / 3.8 Flash on tiered-only accounts, and the
 * `liveCatalogIds` fold) left the roster when Google removed those models; the general
 * behaviour is exercised here through Gemini 4 Hydrogen.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ag38-15659-"));

process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "ag38-15659-test-secret";

const core = await import("../../src/lib/db/core.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { getModelInfo } = await import("../../src/sse/services/model.ts");

const PROVIDER = "antigravity";
const CONNECTION_ID = "ag-15659-test-connection";
const HYDROGEN_TIERS = [
  "gemini-4-hydrogen-xhigh",
  "gemini-4-hydrogen-high",
  "gemini-4-hydrogen-medium",
  "gemini-4-hydrogen-low",
];

async function seedLiveCatalog(ids: string[]): Promise<void> {
  const db = core.getDbInstance();
  const now = new Date().toISOString();
  db.prepare(
    `INSERT OR REPLACE INTO provider_connections (id, provider, is_active, created_at, updated_at)
     VALUES (?, ?, 1, ?, ?)`
  ).run(CONNECTION_ID, PROVIDER, now, now);
  await replaceSyncedAvailableModelsForConnection(
    PROVIDER,
    CONNECTION_ID,
    ids.map((id) => ({ id, name: id, source: "imported" }))
  );
}

test.beforeEach(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("#15659: a display id resolves when the live catalog lists only its alias target", async () => {
  await seedLiveCatalog(["gemini-4-hydrogen-high"]);
  const resolved = await getModelInfo("antigravity/gemini-4-hydrogen");
  assert.equal(resolved.errorType, undefined, JSON.stringify(resolved));
  assert.equal(resolved.provider, PROVIDER);
});

test("#15659: a provisioned account that lists the tier ids directly is unaffected", async () => {
  await seedLiveCatalog(HYDROGEN_TIERS);
  const resolved = await getModelInfo("antigravity/gemini-4-hydrogen-medium");
  assert.equal(resolved.errorType, undefined, JSON.stringify(resolved));
});

test("#15659: an unrelated id is still refused by the live-catalog check", async () => {
  await seedLiveCatalog(["gemini-4-hydrogen-high"]);
  const resolved = await getModelInfo("antigravity/gemini-9-nonexistent");
  assert.equal(resolved.errorType, "model_not_found");
});

for (const tier of ["-xhigh", "-high", "-medium", "-low"]) {
  test(`#18917: bare gemini-4-hydrogen${tier} resolves on an account that lists the tier ids`, async () => {
    await seedLiveCatalog(HYDROGEN_TIERS);
    const resolved = await getModelInfo(`gemini-4-hydrogen${tier}`);
    assert.equal(resolved.errorType, undefined, JSON.stringify(resolved));
    assert.equal(resolved.provider, PROVIDER);
    assert.equal(resolved.model, `gemini-4-hydrogen${tier}`);
  });
}

test("#18917: a bare tier the roster does not list is still refused", async () => {
  await seedLiveCatalog(["gemini-4-hydrogen-high"]);
  assert.equal((await getModelInfo("gemini-4-hydrogen-high")).provider, PROVIDER);
  for (const tier of ["-xhigh", "-medium", "-low"]) {
    const resolved = await getModelInfo(`gemini-4-hydrogen${tier}`);
    assert.equal(resolved.errorType, "model_not_found", JSON.stringify(resolved));
    assert.equal(resolved.provider, null);
  }
});
