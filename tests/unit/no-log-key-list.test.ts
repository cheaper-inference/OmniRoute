// NO_LOG_API_KEY_IDS names keys whose request and response bodies are never stored.
// Reading a key (its first use) must not undo that list.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-no-log-list-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "no-log-list-test-secret-key";
process.env.NO_LOG_API_KEY_IDS = "listed-key";

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const compliance = await import("../../src/lib/compliance/index.ts");
const callLogs = await import("../../src/lib/usage/callLogs.ts");

test.after(() => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  delete process.env.NO_LOG_API_KEY_IDS;
});

async function createKey(name: string, id: string) {
  const created = await apiKeysDb.createApiKey(name, "machine-test");
  core.getDbInstance().prepare("UPDATE api_keys SET id = ? WHERE id = ?").run(id, created.id);
  apiKeysDb.resetApiKeyState();
  return created.key;
}

async function storedBodies(apiKeyId: string) {
  await callLogs.saveCallLog({
    method: "POST",
    path: "/v1/chat/completions",
    status: 200,
    model: "openai/gpt-4.1",
    provider: "openai",
    apiKeyId,
    requestBody: { text: "hello" },
    responseBody: { text: "world" },
  });
  const rows = await callLogs.getCallLogs({ limit: 10 });
  const row = rows.find((item) => item.apiKeyId === apiKeyId);
  return [row?.hasRequestBody, row?.hasResponseBody];
}

test("a listed key stays without stored bodies after its first use", async () => {
  const key = await createKey("listed", "listed-key");
  assert.equal(compliance.isNoLog("listed-key"), true);

  const metadata = await apiKeysDb.getApiKeyMetadata(key);
  assert.equal(metadata?.noLog, false, "the saved flag of the key is not changed");
  await apiKeysDb.getApiKeyById("listed-key");
  await apiKeysDb.getApiKeys();

  assert.equal(compliance.isNoLog("listed-key"), true);
  assert.deepEqual(await storedBodies("listed-key"), [false, false]);
});

test("a listed key stays listed when its saved flag is switched off", async () => {
  await apiKeysDb.updateApiKeyPermissions("listed-key", { noLog: true });
  await apiKeysDb.updateApiKeyPermissions("listed-key", { noLog: false });
  assert.equal(compliance.isNoLog("listed-key"), true);
});

test("the saved flag of an unlisted key still works both ways", async () => {
  const key = await createKey("other", "other-key");
  await apiKeysDb.getApiKeyMetadata(key);
  assert.equal(compliance.isNoLog("other-key"), false);
  assert.deepEqual(await storedBodies("other-key"), [true, true]);

  await apiKeysDb.updateApiKeyPermissions("other-key", { noLog: true });
  assert.equal(compliance.isNoLog("other-key"), true);
  await apiKeysDb.updateApiKeyPermissions("other-key", { noLog: false });
  assert.equal(compliance.isNoLog("other-key"), false);
});
