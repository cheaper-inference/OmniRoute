import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

// #20399: turning semantic caching off or on from Settings goes through PATCH /api/settings.
// The runtime needs both the flat flag and databaseSettings.cache.semanticCacheEnabled.

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-settings-semantic-cache-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
delete process.env.INITIAL_PASSWORD;

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const settingsRoute = await import("../../src/app/api/settings/route.ts");
const { isSemanticCacheDbEnabled } = await import("../../src/lib/db/databaseSettings.ts");
const { isSemanticCacheEnabled } =
  await import("../../open-sse/handlers/chatCore/semanticCache.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function patch(body: Record<string, unknown>) {
  const response = await settingsRoute.PATCH(
    await makeManagementSessionRequest("http://localhost/api/settings", { method: "PATCH", body })
  );
  assert.equal(response.status, 200);
  return (await response.json()) as Record<string, unknown>;
}

test("PATCH /api/settings with semanticCacheEnabled turns semantic caching off and on", async () => {
  const off = await patch({ semanticCacheEnabled: false });
  assert.equal("ignoredKeys" in off, false);
  assert.equal((await settingsDb.getSettings()).semanticCacheEnabled, false);
  assert.equal(isSemanticCacheDbEnabled(), false);
  assert.equal(isSemanticCacheEnabled(await settingsDb.getSettings(), null), false);

  await patch({ semanticCacheEnabled: true });
  assert.equal((await settingsDb.getSettings()).semanticCacheEnabled, true);
  assert.equal(isSemanticCacheDbEnabled(), true);
  assert.equal(isSemanticCacheEnabled(await settingsDb.getSettings(), null), true);
});
