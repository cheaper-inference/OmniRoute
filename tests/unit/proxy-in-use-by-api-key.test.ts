// A proxy that an API key uses is in use: it is counted, and it is not deleted without force.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-proxy-key-use-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "proxy-key-use-test-secret";

const core = await import("../../src/lib/db/core.ts");
const proxiesDb = await import("../../src/lib/db/proxies.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const { handleProxyDelete } = await import("../../src/lib/api/proxyRegistryRouteHandlers.ts");

test.after(() => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function newProxy(port: number) {
  const proxy = await proxiesDb.createProxy({
    name: `proxy-${port}`,
    type: "http",
    host: "proxy.invalid",
    port,
  });
  assert.ok(proxy?.id);
  return proxy.id;
}

function remove(id: string, query = "") {
  return handleProxyDelete(
    new Request(`http://localhost/api/settings/proxies?id=${id}${query}`, { method: "DELETE" })
  );
}

// Runs first: no API key was read or written yet in this database.
test("a proxy that nothing uses is counted as unused and can be deleted", async () => {
  const id = await newProxy(1);
  assert.equal((await proxiesDb.getProxyWhereUsed(id)).count, 0);
  assert.equal((await remove(id)).status, 200);
});

test("a proxy that an API key uses is counted and is not deleted", async () => {
  const id = await newProxy(2);
  const key = await apiKeysDb.createApiKey("name-of-the-key", "machine-test");
  await apiKeysDb.updateApiKeyPermissions(key.id, { proxyId: id });

  const usage = await proxiesDb.getProxyWhereUsed(id);
  assert.equal(usage.count, 1);
  assert.deepEqual(usage.apiKeyIds, [key.id]);
  assert.ok(!JSON.stringify(usage).includes("name-of-the-key"));

  assert.equal((await remove(id)).status, 409);
  assert.ok(await proxiesDb.getProxyById(id));
});

test("the proxy can be deleted after the key lets it go, or with force", async () => {
  const released = await newProxy(3);
  const forced = await newProxy(4);
  const key = await apiKeysDb.createApiKey("second", "machine-test");

  await apiKeysDb.updateApiKeyPermissions(key.id, { proxyId: released });
  await apiKeysDb.updateApiKeyPermissions(key.id, { proxyId: forced });
  assert.equal((await remove(released)).status, 200);

  assert.equal((await remove(forced)).status, 409);
  assert.equal((await remove(forced, "&force=1")).status, 200);
});
