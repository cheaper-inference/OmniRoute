/**
 * GET /api/v1/search/analytics returns instance-wide totals (all keys, all providers).
 * It is a client-API route, so any valid key (or anyone while login is off) reaches it.
 * The handler itself must admit only a management principal: a dashboard session or a
 * key with the manage scope.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-search-analytics-scope-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.API_KEY_SECRET = "synthetic-search-analytics-secret";

const core = await import("../../src/lib/db/core.ts");
const settings = await import("../../src/lib/db/settings.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const route = await import("../../src/app/api/v1/search/analytics/route.ts");

const URL_ANALYTICS = "http://localhost/api/v1/search/analytics";

test.beforeEach(async () => {
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  await settings.updateSettings({ requireLogin: true, password: "hashed-placeholder" });
  const db = core.getDbInstance();
  const insert = db.prepare(
    `INSERT INTO call_logs (id, timestamp, method, path, status, model, provider, account,
       detail_state, request_type, api_key_id, duration)
     VALUES (?, ?, 'POST', '/v1/search', 200, 'm', 'tavily-search', 'a', 'ready', 'search', ?, 10)`
  );
  insert.run("search-log-a", new Date().toISOString(), "key-a");
  insert.run("search-log-b", new Date().toISOString(), "key-b");
});

test.after(() => {
  apiKeysDb.resetApiKeyState();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function withBearer(secret: string) {
  return new Request(URL_ANALYTICS, { headers: { authorization: `Bearer ${secret}` } });
}

test("an ordinary inference key is refused", async () => {
  const key = await apiKeysDb.createApiKey("plain", "machine-plain");
  const res = await route.GET(withBearer(key.key));
  assert.ok([401, 403].includes(res.status), `got ${res.status}`);
});

test("a request with no credential is refused when login is required", async () => {
  const res = await route.GET(new Request(URL_ANALYTICS));
  assert.equal(res.status, 401);
});

test("a dashboard session gets the instance totals", async () => {
  const req = await makeManagementSessionRequest(URL_ANALYTICS);
  const res = await route.GET(req as unknown as Request);
  assert.equal(res.status, 200);
  const body = (await res.json()) as {
    total: number;
    byProvider: Record<string, { count: number }>;
  };
  assert.equal(body.total, 2);
  assert.equal(body.byProvider["tavily-search"].count, 2);
});

test("a key with the manage scope gets the instance totals", async () => {
  const key = await apiKeysDb.createApiKey("manager", "machine-manager", ["manage"]);
  const res = await route.GET(withBearer(key.key));
  assert.equal(res.status, 200);
  assert.equal(((await res.json()) as { total: number }).total, 2);
});
