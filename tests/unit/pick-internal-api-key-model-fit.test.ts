import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// When every key has a model list, the most recently used key is not always one that can run the internal request.
// A caller that knows the model gets a key that allows it, and an expired key is never picked.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omr-pick-internal-key-fit-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
delete process.env.ROUTER_API_KEY;

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const comboTestRoute = await import("../../src/app/api/combos/test/route.ts");
const agentBridgeRoute = await import("../../src/app/api/tools/agent-bridge/server/route.ts");

const originalFetch = globalThis.fetch;
const CHAT = "openai/gpt-4o";
const OTHER = "openai/gpt-4o-mini";
const DAY_MS = 24 * 60 * 60 * 1000;

test.beforeEach(() => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});
test.afterEach(() => {
  globalThis.fetch = originalFetch;
});
test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function restrictedKey(name: string, allowedModels: string[], usedDaysAgo: number) {
  const key = await apiKeysDb.createApiKey(name, "machine-a", ["self:usage"]);
  await apiKeysDb.updateApiKeyPermissions(key.id, {
    modelAccessMode: "restricted",
    allowedModels,
  });
  core
    .getDbInstance()
    .prepare("UPDATE api_keys SET last_used_at = ? WHERE id = ?")
    .run(new Date(Date.now() - usedDaysAgo * DAY_MS).toISOString(), key.id);
  apiKeysDb.resetApiKeyState();
  return key;
}

const expire = (id: string) =>
  apiKeysDb.setApiKeyExpiry(id, new Date(Date.now() - 60_000).toISOString());

test("a key that allows the model beats a more recently used key that does not", async () => {
  const fits = await restrictedKey("fits", [CHAT], 9);
  await restrictedKey("recent", [OTHER], 1);
  assert.equal(await apiKeysDb.pickApiKeyForInternalUse("combo-health-check", CHAT), fits.key);
});

test("of two keys that allow the model, the most recently used one is picked", async () => {
  await restrictedKey("older", [CHAT], 9);
  const newer = await restrictedKey("newer", [CHAT, OTHER], 2);
  await restrictedKey("recent", [OTHER], 1);
  assert.equal(await apiKeysDb.pickApiKeyForInternalUse("combo-health-check", CHAT), newer.key);
});

test("with no key that allows the model, the most recently used one is still picked", async () => {
  await restrictedKey("older", [OTHER], 9);
  const recent = await restrictedKey("recent", [OTHER], 1);
  assert.equal(await apiKeysDb.pickApiKeyForInternalUse("combo-health-check", CHAT), recent.key);
});

test("an expired key is not picked, even when it is the most recently used one", async () => {
  const valid = await restrictedKey("valid", [CHAT], 9);
  const expired = await restrictedKey("expired", [CHAT], 1);
  await expire(expired.id);
  assert.equal(await apiKeysDb.pickApiKeyForInternalUse("internal-probe"), valid.key);
  assert.equal(await apiKeysDb.pickApiKeyForInternalUse("internal-probe", CHAT), valid.key);
});

test("an expired management key gives way to a valid key", async () => {
  const manager = await apiKeysDb.createApiKey("manager", "machine-a", ["manage"]);
  const valid = await restrictedKey("valid", [CHAT], 1);
  await expire(manager.id);
  assert.equal(await apiKeysDb.pickApiKeyForInternalUse("internal-probe"), valid.key);
});

test("a key that expires later is still usable, and only expired keys means no key", async () => {
  const key = await restrictedKey("only", [CHAT], 1);
  await apiKeysDb.setApiKeyExpiry(key.id, new Date(Date.now() + DAY_MS).toISOString());
  assert.equal(await apiKeysDb.pickApiKeyForInternalUse("internal-probe"), key.key);
  await expire(key.id);
  assert.equal(await apiKeysDb.pickApiKeyForInternalUse("internal-probe"), null);
});

test("the Agent Bridge keeps the first usable key, whatever the last use", async () => {
  const first = await restrictedKey("first", [CHAT], 9);
  const recent = await restrictedKey("recent", [CHAT], 1);
  assert.equal(await agentBridgeRoute.resolveRouterApiKey(""), first.key);
  await expire(first.id);
  assert.equal(await agentBridgeRoute.resolveRouterApiKey(""), recent.key);
});

test("the Agent Bridge still prefers a management key", async () => {
  await restrictedKey("first", [CHAT], 1);
  const manager = await apiKeysDb.createApiKey("manager", "machine-a", ["manage"]);
  assert.equal(await agentBridgeRoute.resolveRouterApiKey(""), manager.key);
});

test("the combo test sends each target with a key that allows its model", async () => {
  const chat = await restrictedKey("chat", [CHAT], 9);
  const other = await restrictedKey("other", [OTHER], 1);
  await combosDb.createCombo({ name: "two-keys", models: [CHAT, OTHER], strategy: "priority" });

  const sent: Record<string, string | null> = {};
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    const { model } = JSON.parse(String(init?.body)) as { model: string };
    sent[model] = new Headers(init?.headers).get("authorization");
    return new Response('data: {"choices":[{"delta":{"content":"OK"}}]}\n\ndata: [DONE]\n\n', {
      headers: { "content-type": "text/event-stream" },
    });
  }) as typeof globalThis.fetch;

  const response = await comboTestRoute.POST(
    new Request("http://localhost/api/combos/test", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ comboName: "two-keys" }),
    })
  );
  assert.equal(response.status, 200);
  assert.deepEqual(sent, { [CHAT]: `Bearer ${chat.key}`, [OTHER]: `Bearer ${other.key}` });
});
