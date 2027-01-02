import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const previous = process.env.DATA_DIR;
const dir = mkdtempSync(join(tmpdir(), "cache-mode-refresh-"));
process.env.DATA_DIR = dir;

const { getDbInstance, resetDbInstance } = await import("@/lib/db/core");
test.after(() => {
  resetDbInstance();
  if (previous === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previous;
  rmSync(dir, { recursive: true, force: true });
});

const { getCacheControlSettings, invalidateCacheControlSettingsCache } =
  await import("@/lib/cacheControlSettings");

test("the cached client cache policy changes only after invalidation on an external write", async () => {
  // Simulate another process writing settings without triggering local hot reload.
  const write = getDbInstance().prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'alwaysPreserveClientCache', ?)"
  );
  write.run(JSON.stringify("never"));
  invalidateCacheControlSettingsCache();
  assert.equal(await getCacheControlSettings(), "never");

  write.run(JSON.stringify("always"));
  assert.equal(await getCacheControlSettings(), "never");
  invalidateCacheControlSettingsCache();
  assert.equal(await getCacheControlSettings(), "always");
});
