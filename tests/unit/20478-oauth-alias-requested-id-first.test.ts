/**
 * #20478 -- under `fill-first` and `priority`, the requested provider id must keep
 * its accounts ahead of a sibling id in the same search pool.
 *
 * The pool is built requested-id-first (`getProviderSearchPool` -> `[provider, ...group]`),
 * but the candidate sort in `auth.ts` compared `priority` across ids for OAuth pairs.
 * Priorities are numbered per provider id (create/delete renumber within one id), so a
 * sibling id's priority 1 was hoisted above the requested id's priority 2 and the strategy
 * picked it, even though the operator asked for the requested id.
 *
 * Casos cobertos aqui (o mesmo recorte da issue):
 *  - `antigravity` OAuth p2 + `agy` OAuth p1, asking for `antigravity`, picks `antigravity` p2;
 *  - the same rows behind an `agy/` model (it parses to `antigravity`) pick `antigravity` p2;
 *  - a lookup by the `agy` id still starts on `agy`;
 *  - a retry that excludes `antigravity` p1 picks `antigravity` p2 before `agy` p1;
 *  - with every `antigravity` account excluded, `agy` still serves;
 *  - control: API-key alias pools (`jina-ai` + `jina-reader`) keep the requested id first.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-20478-alias-order-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "20478-alias-order-test-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const auth = await import("../../src/sse/services/auth.ts");
const semaphore = await import("../../open-sse/services/accountSemaphore.ts");
const model = await import("../../open-sse/services/model.ts");

async function resetStorage() {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  semaphore.resetAll();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function seedOAuth(provider: string, name: string, priority: number): Promise<string> {
  const created = await providersDb.createProviderConnection({
    provider,
    authType: "oauth",
    name,
    email: `${name}@example.test`,
    accessToken: `tok-${name}`,
    isActive: true,
    testStatus: "active",
    providerSpecificData: { projectId: `project-${name}` },
  });
  assert.ok(created?.id, `connection not created for ${name}`);
  // Create renumbers priority within one provider id, so pin it afterwards.
  if (priority !== 1)
    await providersDb.updateProviderConnection(created.id as string, { priority });
  return created.id as string;
}

async function seedApiKey(provider: string, name: string, priority: number): Promise<string> {
  const created = await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name,
    apiKey: `sk-${name}`,
    isActive: true,
    testStatus: "active",
  });
  assert.ok(created?.id, `connection not created for ${name}`);
  if (priority !== 1)
    await providersDb.updateProviderConnection(created.id as string, { priority });
  return created.id as string;
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  semaphore.resetAll();
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

for (const strategy of ["fill-first", "priority"]) {
  test(`${strategy}: a request for antigravity starts on antigravity even when agy has the lower priority number`, async () => {
    await settingsDb.updateSettings({ fallbackStrategy: strategy, sessionAffinityTtlMs: 0 });
    const agy = await seedOAuth("agy", "agy-oauth-p1", 1);
    const antigravity = await seedOAuth("antigravity", "antigravity-oauth-p2", 2);

    const selected = await auth.getProviderCredentials("antigravity");
    assert.equal(selected?.connectionId, antigravity);
    assert.notEqual(selected?.connectionId, agy);
  });

  test(`${strategy}: an agy/ model (parsed to antigravity) also starts on antigravity`, async () => {
    await settingsDb.updateSettings({ fallbackStrategy: strategy, sessionAffinityTtlMs: 0 });
    await seedOAuth("agy", "agy-oauth-p1b", 1);
    const antigravity = await seedOAuth("antigravity", "antigravity-oauth-p2b", 2);

    const parsed = model.parseModel("agy/gemini-3-pro");
    assert.equal(parsed.provider, "antigravity");

    const selected = await auth.getProviderCredentials(parsed.provider as string);
    assert.equal(selected?.connectionId, antigravity);
  });

  test(`${strategy}: a lookup by the agy id still starts on agy`, async () => {
    await settingsDb.updateSettings({ fallbackStrategy: strategy, sessionAffinityTtlMs: 0 });
    const agy = await seedOAuth("agy", "agy-oauth-p1c", 1);
    await seedOAuth("antigravity", "antigravity-oauth-p2c", 2);

    const selected = await auth.getProviderCredentials("agy");
    assert.equal(selected?.connectionId, agy);
  });

  test(`${strategy}: a retry that excludes antigravity priority 1 picks antigravity priority 2 before agy`, async () => {
    await settingsDb.updateSettings({ fallbackStrategy: strategy, sessionAffinityTtlMs: 0 });
    const agy = await seedOAuth("agy", "agy-oauth-retry", 1);
    const antigravityP1 = await seedOAuth("antigravity", "antigravity-oauth-retry-p1", 1);
    const antigravityP2 = await seedOAuth("antigravity", "antigravity-oauth-retry-p2", 2);

    const selected = await auth.getProviderCredentials("antigravity", null, null, null, {
      excludeConnectionIds: [antigravityP1],
    });
    assert.equal(selected?.connectionId, antigravityP2);
    assert.notEqual(selected?.connectionId, agy);
  });

  test(`${strategy}: with every antigravity account excluded, agy still serves`, async () => {
    await settingsDb.updateSettings({ fallbackStrategy: strategy, sessionAffinityTtlMs: 0 });
    const agy = await seedOAuth("agy", "agy-oauth-fallback", 1);
    const antigravityP1 = await seedOAuth("antigravity", "antigravity-oauth-fallback-p1", 1);
    const antigravityP2 = await seedOAuth("antigravity", "antigravity-oauth-fallback-p2", 2);

    const selected = await auth.getProviderCredentials("antigravity", null, null, null, {
      excludeConnectionIds: [antigravityP1, antigravityP2],
    });
    assert.equal(selected?.connectionId, agy);
  });
}

for (const strategy of ["fill-first", "priority"]) {
  test(`${strategy}: control -- an API-key alias pool keeps the requested id first`, async () => {
    await settingsDb.updateSettings({ fallbackStrategy: strategy, sessionAffinityTtlMs: 0 });
    await seedApiKey("jina-reader", "jina-reader-p1", 1);
    const jinaAi = await seedApiKey("jina-ai", "jina-ai-p2", 2);

    const selected = await auth.getProviderCredentials("jina-ai");
    assert.equal(selected?.connectionId, jinaAi);
  });
}
