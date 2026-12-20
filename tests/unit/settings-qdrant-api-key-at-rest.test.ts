// The Qdrant API key is a stored setting that holds a credential. It was written to SQLite in
// plain text; it is now encrypted at rest like the other secret settings, and a key saved in plain
// text before this change is still read back.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { after } from "node:test";

const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-qdrant-key-at-rest-"));
process.env.DATA_DIR = path.join(scratch, "data");
process.env.STORAGE_ENCRYPTION_KEY = "qdrant-at-rest-test-key-0123456789abcdef";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";
process.env.CLOUD_URL = "false";
delete process.env.QDRANT_API_KEY;

const { getDbInstance, resetDbInstance } = await import("@/lib/db/core");
const { getSettings, updateSettings } = await import("@/lib/db/settings");
const { invalidateDbCache } = await import("@/lib/db/readCache");
const { getQdrantConfig } = await import("@/lib/memory/qdrant");

after(() => {
  resetDbInstance();
  fs.rmSync(scratch, { recursive: true, force: true });
});

function storedValue(key: string): unknown {
  const row = getDbInstance()
    .prepare("SELECT value FROM key_value WHERE namespace = 'settings' AND key = ?")
    .get(key) as { value: string } | undefined;
  return row ? JSON.parse(row.value) : undefined;
}

test("a saved Qdrant API key is encrypted in SQLite and read back in clear", async () => {
  await updateSettings({ qdrantApiKey: "qdrant-secret-value-1234" });

  const stored = storedValue("qdrantApiKey");
  assert.equal(typeof stored, "string");
  assert.ok((stored as string).startsWith("enc:v1:"), `stored in clear: ${String(stored)}`);
  assert.ok(!(stored as string).includes("qdrant-secret-value-1234"));

  const settings = (await getSettings()) as Record<string, unknown>;
  assert.equal(settings.qdrantApiKey, "qdrant-secret-value-1234");
  assert.equal((await getQdrantConfig()).apiKey, "qdrant-secret-value-1234");
});

test("a Qdrant API key stored in plain text before the change is still read", async () => {
  getDbInstance()
    .prepare("INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', ?, ?)")
    .run("qdrantApiKey", JSON.stringify("legacy-plain-qdrant-key"));
  invalidateDbCache("settings");

  const settings = (await getSettings()) as Record<string, unknown>;
  assert.equal(settings.qdrantApiKey, "legacy-plain-qdrant-key");
  assert.equal((await getQdrantConfig()).apiKey, "legacy-plain-qdrant-key");
});

test("clearing the Qdrant API key stores no value", async () => {
  await updateSettings({ qdrantApiKey: null });
  assert.equal(storedValue("qdrantApiKey"), null);
  assert.equal((await getQdrantConfig()).apiKey, null);
});
