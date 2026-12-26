// GET /api/settings/proxy answered proxy usernames and passwords in plain text on every read
// path (level, full config, resolve, resolveIds) and in the PUT/DELETE answers, while
// GET /api/settings/proxies already redacted them. Every read now carries "***" instead, and a
// PUT that sends "***" back keeps the stored value.
import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-proxy-redaction-"));

process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "proxy-redaction-api-key-secret";
delete process.env.INITIAL_PASSWORD;

// DATA_DIR must be set before src/lib/db/* resolves its storage paths at module load.
const core = await import("../../../src/lib/db/core.ts");
const settings = await import("../../../src/lib/db/settings.ts");
const proxies = await import("../../../src/lib/db/proxies.ts");
const route = await import("../../../src/app/api/settings/proxy/route.ts");

const SECRETS = ["reg-user", "reg-secret", "leg-user", "leg-secret", "prov-user", "prov-secret"];

function assertNoSecret(text: string, where: string) {
  for (const secret of SECRETS) {
    assert.ok(!text.includes(secret), `${where} carries ${secret}`);
  }
}

async function get(query: string) {
  const response = await route.GET(new Request(`http://localhost/api/settings/proxy${query}`));
  const text = await response.text();
  assert.equal(response.status, 200, text);
  assertNoSecret(text, `GET ${query || "(full config)"}`);
  return JSON.parse(text);
}

async function put(body: unknown) {
  const response = await route.PUT(
    new Request("http://localhost/api/settings/proxy", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    })
  );
  const text = await response.text();
  assert.equal(response.status, 200, text);
  return text;
}

let registryProxyId: string;

before(async () => {
  core.resetDbInstance();
  core.getDbInstance();
  // Fresh isolated DB: disarms requireManagementAuth (cf. isAuthRequired).
  await settings.updateSettings({ requireLogin: false });
  const proxy = await proxies.createProxy({
    name: "Registry proxy",
    type: "http",
    host: "registry.local",
    port: 3128,
    username: "reg-user",
    password: "reg-secret",
  });
  registryProxyId = proxy.id;
});

after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a level read of a registry proxy answers its credentials as ***", async () => {
  await proxies.assignProxyToScope("combo", "combo-r", registryProxyId);
  const body = await get("?level=combo&id=combo-r");
  assert.equal(body.proxy.host, "registry.local");
  assert.equal(body.proxy.username, "***");
  assert.equal(body.proxy.password, "***");
});

test("legacy level reads, the full config and the PUT answer redact every entry", async () => {
  const putText = await put({
    global: {
      type: "http",
      host: "legacy.local",
      port: "8080",
      username: "leg-user",
      password: "leg-secret",
    },
    providers: {
      openai: {
        type: "http",
        host: "prov.local",
        port: "8081",
        username: "prov-user",
        password: "prov-secret",
      },
    },
  });
  assertNoSecret(putText, "PUT answer");

  const level = await get("?level=global");
  assert.equal(level.proxy.host, "legacy.local");
  assert.equal(level.proxy.username, "***");
  assert.equal(level.proxy.password, "***");

  await proxies.assignProxyToScope("provider", "anthropic", registryProxyId);
  const full = await get("");
  assert.equal(full.global.password, "***");
  assert.equal(full.providers.openai.host, "prov.local");
  assert.equal(full.providers.openai.password, "***");
  assert.equal(full.providers.anthropic.host, "registry.local");
  assert.equal(full.providers.anthropic.password, "***");
});

test("resolve and resolveIds answer the effective proxy without its credentials", async () => {
  await proxies.assignProxyToScope("account", "conn-r", registryProxyId);
  const single = await get("?resolve=conn-r");
  assert.equal(single.proxy.host, "registry.local");
  assert.equal(single.proxy.password, "***");

  const batch = await get("?resolveIds=conn-r");
  assert.equal(batch.results["conn-r"].proxy.host, "registry.local");
  assert.equal(batch.results["conn-r"].proxy.username, "***");
});

test("a PUT that sends *** back keeps the stored username and password", async () => {
  await put({
    level: "provider",
    id: "groq",
    proxy: {
      type: "http",
      host: "keep.local",
      port: "8080",
      username: "keep-user",
      password: "keep-secret",
    },
  });
  await put({
    level: "provider",
    id: "groq",
    proxy: { type: "http", host: "moved.local", port: "8080", username: "***", password: "***" },
  });
  let stored = (await settings.getProxyForLevel("provider", "groq")) as Record<string, unknown>;
  assert.equal(stored.host, "moved.local");
  assert.equal(stored.username, "keep-user");
  assert.equal(stored.password, "keep-secret");

  await put({
    providers: {
      groq: { type: "http", host: "again.local", port: "8080", username: "***", password: "***" },
    },
  });
  stored = (await settings.getProxyForLevel("provider", "groq")) as Record<string, unknown>;
  assert.equal(stored.host, "again.local");
  assert.equal(stored.password, "keep-secret");

  await put({
    level: "combo",
    id: "combo-new",
    proxy: { type: "http", host: "new.local", port: "8080", username: "***", password: "***" },
  });
  stored = (await settings.getProxyForLevel("combo", "combo-new")) as Record<string, unknown>;
  assert.equal(stored.host, "new.local");
  assert.equal(stored.username, undefined, "a placeholder with nothing stored is not written");
  assert.equal(stored.password, undefined);
});
