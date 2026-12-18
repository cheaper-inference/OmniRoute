import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #20399: updateDatabaseSettings mirrors semanticCacheEnabled into the flat settings the runtime
// reads. The Storage tab resends the whole cache section on every save, so the mirror and the
// settings revision bump must happen only when the flat copy actually changes.

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-semantic-cache-revision-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const databaseSettings = await import("../../src/lib/db/databaseSettings.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a save that resends the same semanticCacheEnabled leaves the settings revision alone", async () => {
  databaseSettings.updateDatabaseSettings({ cache: { semanticCacheEnabled: false } });
  const before = await settingsDb.getSettingsRevision();

  databaseSettings.updateDatabaseSettings({
    cache: { semanticCacheEnabled: false, semanticCacheMaxSize: 321 },
  });

  assert.equal(await settingsDb.getSettingsRevision(), before);
  assert.equal((await settingsDb.getSettings()).semanticCacheEnabled, false);
});

test("changing semanticCacheEnabled mirrors it to the flat settings and bumps the revision once", async () => {
  databaseSettings.updateDatabaseSettings({ cache: { semanticCacheEnabled: false } });
  const before = await settingsDb.getSettingsRevision();

  databaseSettings.updateDatabaseSettings({ cache: { semanticCacheEnabled: true } });

  assert.equal(await settingsDb.getSettingsRevision(), before + 1);
  assert.equal((await settingsDb.getSettings()).semanticCacheEnabled, true);
});

test("a save matching databaseSettings still repairs a flat copy that drifted", async () => {
  databaseSettings.updateDatabaseSettings({ cache: { semanticCacheEnabled: true } });
  // The #20399 state: the flat copy says off while databaseSettings says on.
  core
    .getDbInstance()
    .prepare(
      "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'semanticCacheEnabled', 'false')"
    )
    .run();
  const before = await settingsDb.getSettingsRevision();

  databaseSettings.updateDatabaseSettings({ cache: { semanticCacheEnabled: true } });

  assert.equal((await settingsDb.getSettings()).semanticCacheEnabled, true);
  assert.equal(await settingsDb.getSettingsRevision(), before + 1);
});
