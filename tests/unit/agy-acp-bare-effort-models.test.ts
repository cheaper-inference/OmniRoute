/**
 * A bare-effort id on an authoritative ACP catalog.
 *
 * `agy models` lists only `-high|medium|low|xhigh` variants, and the CLI takes
 * the base id plus `--effort`, so a caller that lets its own harness pick the
 * effort sends the bare id. The live-catalog guard must accept it instead of
 * answering "not available in the active live catalog".
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-agy-bare-"));

process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "agy-bare-test-secret";

const core = await import("../../src/lib/db/core.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { getModelInfo } = await import("../../src/sse/services/model.ts");

const PROVIDER = "agy-acp";
const CONNECTION_ID = "agy-bare-test-connection";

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

test("the suffixed live ids themselves resolve (sanity)", async () => {
  await seedLiveCatalog(["gemini-4-hydrogen-high", "gemini-4-hydrogen-medium"]);
  const resolved = await getModelInfo("agy-acp/gemini-4-hydrogen-high");
  assert.equal(resolved.errorType, undefined, JSON.stringify(resolved));
});

test("a bare id resolves when the live catalog lists only its effort variants", async () => {
  await seedLiveCatalog(["gemini-4-hydrogen-high", "gemini-4-hydrogen-medium"]);
  const resolved = await getModelInfo("agy-acp/gemini-4-hydrogen");
  assert.equal(resolved.errorType, undefined, JSON.stringify(resolved));
});

test("a bare id with no live variant at all is still refused, naming the plan restriction", async () => {
  await seedLiveCatalog(["claude-sonnet-5-5-high"]);
  const resolved = await getModelInfo("agy-acp/gemini-4-hydrogen");
  assert.equal(resolved.errorType, "model_not_found");
  assert.match(resolved.errorMessage, /paid-plan restriction/);
  assert.match(resolved.errorMessage, /claude-sonnet-5-5-high/);
});

test("an id the account never had lists what the account does offer", async () => {
  await seedLiveCatalog(["gemini-4-hydrogen-high"]);
  const resolved = await getModelInfo("agy-acp/made-up-model");
  assert.equal(resolved.errorType, "model_not_found");
  assert.match(resolved.errorMessage, /only offers: gemini-4-hydrogen-high/);
});
