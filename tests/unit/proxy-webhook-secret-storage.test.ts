/**
 * With STORAGE_ENCRYPTION_KEY set, proxy passwords and webhook signing secrets must not sit in
 * SQLite as plaintext, and the typed read APIs must
 * still hand back the plaintext (the proxy dispatcher and webhook signer need it).
 * Rows written before encryption was on (legacy plaintext) must keep working.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-secret-storage-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.API_KEY_SECRET = "test-secret";
// Synthetic key: must be set before the encryption module derives its key.
process.env.STORAGE_ENCRYPTION_KEY = "synthetic-secret-columns-storage-key-0001";

const core = await import("../../src/lib/db/core.ts");
const proxiesDb = await import("../../src/lib/db/proxies.ts");
const webhooksDb = await import("../../src/lib/db/webhooks.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const { decrypt } = await import("../../src/lib/db/encryption.ts");

const ENCRYPTED = /^enc:v1:/;

test.beforeEach(() => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function raw(sql: string, ...params: unknown[]) {
  return core
    .getDbInstance()
    .prepare(sql)
    .get(...params) as Record<string, unknown>;
}

test("proxy password is encrypted at rest and read back as plaintext", async () => {
  const proxy = await proxiesDb.createProxy({
    name: "p1",
    type: "http",
    host: "proxy.example.test",
    port: 8080,
    username: "user1",
    password: "pw-proxy-1",
  });
  assert.ok(proxy);

  const stored = raw("SELECT password FROM proxy_registry WHERE id = ?", proxy.id).password;
  assert.match(String(stored), ENCRYPTED);
  assert.notEqual(stored, "pw-proxy-1");

  const read = await proxiesDb.getProxyById(proxy.id, { includeSecrets: true });
  assert.equal(read?.password, "pw-proxy-1");
});

test("a proxy update re-encrypts a new password and keeps an omitted one readable", async () => {
  const proxy = await proxiesDb.createProxy({
    name: "p2",
    type: "http",
    host: "proxy2.example.test",
    port: 8080,
    password: "pw-old",
  });
  assert.ok(proxy);

  await proxiesDb.updateProxy(proxy.id, { name: "p2-renamed" });
  assert.equal(
    (await proxiesDb.getProxyById(proxy.id, { includeSecrets: true }))?.password,
    "pw-old"
  );

  await proxiesDb.updateProxy(proxy.id, { password: "pw-new" });
  const stored = raw("SELECT password FROM proxy_registry WHERE id = ?", proxy.id).password;
  assert.match(String(stored), ENCRYPTED);
  assert.equal(decrypt(String(stored)), "pw-new");
  assert.equal(
    (await proxiesDb.getProxyById(proxy.id, { includeSecrets: true }))?.password,
    "pw-new"
  );
});

test("a legacy plaintext proxy password still reads and resolves", async () => {
  const proxy = await proxiesDb.createProxy({
    name: "p3",
    type: "http",
    host: "proxy3.example.test",
    port: 8080,
    username: "u3",
  });
  assert.ok(proxy);
  core
    .getDbInstance()
    .prepare("UPDATE proxy_registry SET password = 'pw-legacy' WHERE id = ?")
    .run(proxy.id);
  await proxiesDb.assignProxyToScope("global", null, proxy.id);

  assert.equal(
    (await proxiesDb.getProxyById(proxy.id, { includeSecrets: true }))?.password,
    "pw-legacy"
  );
  const resolved = await proxiesDb.resolveProxyForScopeFromRegistry("global");
  assert.equal(resolved?.proxy?.password, "pw-legacy");
});

test("the pool resolution hands the dispatcher the plaintext password, not the envelope", async () => {
  const proxy = await proxiesDb.createProxy({
    name: "p4",
    type: "http",
    host: "proxy4.example.test",
    port: 8080,
    username: "u4",
    password: "pw-pool",
  });
  assert.ok(proxy);
  await proxiesDb.assignProxyToScope("global", null, proxy.id);

  const resolved = await proxiesDb.resolveProxyForScopeFromRegistry("global");
  assert.equal(resolved?.proxy?.password, "pw-pool");
});

test("the per-key proxy path hands the dispatcher the plaintext password", async () => {
  core
    .getDbInstance()
    .prepare(
      "INSERT OR REPLACE INTO key_value (namespace, key, value) VALUES ('settings', 'perKeyProxyEnabled', 'true')"
    )
    .run();
  const conn = (await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "conn-secret-storage",
    apiKey: "synthetic-connection-credential-0001",
  })) as unknown as { id: string };
  await providersDb.updateProviderConnection(conn.id, { perKeyProxyEnabled: true });
  const proxy = await proxiesDb.createProxy({
    name: "p5",
    type: "http",
    host: "proxy5.example.test",
    port: 8080,
    username: "u5",
    password: "pw-perkey",
  });
  assert.ok(proxy);
  const key = await apiKeysDb.createApiKey("storage-key", "machine-storage");
  await apiKeysDb.updateApiKeyPermissions(key.id, { proxyId: proxy.id });

  const resolved = (await settingsDb.resolveProxyForConnection(conn.id, key.id)) as unknown as {
    level: string;
    proxy: { password: string };
  };
  assert.equal(resolved.level, "apiKey");
  assert.equal(resolved.proxy.password, "pw-perkey");
});

test("webhook secret is encrypted at rest and read back as plaintext", () => {
  const hook = webhooksDb.createWebhook({
    url: "https://hooks.example.test/a",
    secret: "whsec_test_1",
  });
  const stored = raw("SELECT secret FROM webhooks WHERE id = ?", hook.id).secret;
  assert.match(String(stored), ENCRYPTED);
  assert.equal(webhooksDb.getWebhook(hook.id)?.secret, "whsec_test_1");

  webhooksDb.updateWebhook(hook.id, { secret: "whsec_test_2" });
  const updated = raw("SELECT secret FROM webhooks WHERE id = ?", hook.id).secret;
  assert.match(String(updated), ENCRYPTED);
  assert.equal(webhooksDb.getWebhook(hook.id)?.secret, "whsec_test_2");
  assert.equal(
    webhooksDb.getEnabledWebhooks().find((h) => h.id === hook.id)?.secret,
    "whsec_test_2"
  );
});

test("a legacy plaintext webhook secret still reads", () => {
  const hook = webhooksDb.createWebhook({ url: "https://hooks.example.test/b", secret: "whsec_x" });
  core
    .getDbInstance()
    .prepare("UPDATE webhooks SET secret = 'whsec_legacy' WHERE id = ?")
    .run(hook.id);
  assert.equal(webhooksDb.getWebhook(hook.id)?.secret, "whsec_legacy");
});
