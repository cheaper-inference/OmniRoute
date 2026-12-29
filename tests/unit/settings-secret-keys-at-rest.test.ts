// Stored settings that hold a credential and that the settings API already returns masked
// (SETTINGS_SECRET_KEYS): the SkillsMP key, the dedicated CLIProxyAPI key and the ngrok authtoken.
// They were written to SQLite in plain text; they are now encrypted at rest like the OIDC, Entra
// and Qdrant secrets, and a value saved in plain text before this change is still read back.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { after } from "node:test";

const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-secret-settings-at-rest-"));
process.env.DATA_DIR = path.join(scratch, "data");
process.env.STORAGE_ENCRYPTION_KEY = "secret-settings-at-rest-test-key-0123456789";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.APP_LOG_TO_FILE = "false";
process.env.CLOUD_URL = "false";
delete process.env.CLIPROXYAPI_API_KEY;

const { getDbInstance, resetDbInstance } = await import("@/lib/db/core");
const { getSettings, updateSettings, getCachedSettings } = await import("@/lib/db/settings");
const { invalidateDbCache } = await import("@/lib/db/readCache");
const { SETTINGS_SECRET_KEYS } = await import("@/lib/api/settingsSecrets");
const { resolveDedicatedCliproxyapiApiKey } =
  await import("../../open-sse/handlers/chatCore/cliproxyapiCredentials.ts");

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

const SECRETS: Record<string, string> = {
  skillsmpApiKey: "skillsmp-secret-value-1234",
  cliproxyapi_api_key: "cliproxyapi-secret-value-1234",
  ngrokAuthToken: "ngrok-secret-value-1234",
};

test("every masked secret setting is also encrypted at rest", async () => {
  await updateSettings({ ...SECRETS });
  for (const key of SETTINGS_SECRET_KEYS) {
    const stored = storedValue(key);
    if (stored === undefined) continue;
    assert.equal(typeof stored, "string", key);
    assert.ok((stored as string).startsWith("enc:v1:"), `${key} stored in clear`);
  }
  for (const [key, value] of Object.entries(SECRETS)) {
    const stored = storedValue(key) as string;
    assert.ok(stored.startsWith("enc:v1:"), `${key} stored in clear: ${stored}`);
    assert.ok(!stored.includes(value), key);
  }
});

test("the readers get the values back in clear", async () => {
  invalidateDbCache("settings");
  const settings = (await getSettings()) as Record<string, unknown>;
  for (const [key, value] of Object.entries(SECRETS)) assert.equal(settings[key], value, key);
  // The chat path reads the dedicated CLIProxyAPI key through the settings read cache.
  assert.equal(
    resolveDedicatedCliproxyapiApiKey(await getCachedSettings()),
    "cliproxyapi-secret-value-1234"
  );
});

test("values stored in plain text before the change are still read", async () => {
  const insert = getDbInstance().prepare(
    "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', ?, ?)"
  );
  insert.run("skillsmpApiKey", JSON.stringify("legacy-plain-skillsmp"));
  insert.run("cliproxyapi_api_key", JSON.stringify("legacy-plain-cliproxyapi"));
  insert.run("ngrokAuthToken", JSON.stringify("legacy-plain-ngrok"));
  invalidateDbCache("settings");

  const settings = (await getSettings()) as Record<string, unknown>;
  assert.equal(settings.skillsmpApiKey, "legacy-plain-skillsmp");
  assert.equal(settings.cliproxyapi_api_key, "legacy-plain-cliproxyapi");
  assert.equal(settings.ngrokAuthToken, "legacy-plain-ngrok");
});
