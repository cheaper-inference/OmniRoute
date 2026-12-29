/**
 * A VACUUM holds SQLite's write lock until it ends. Refreshed credentials and token-limit usage must
 * survive that: providers that rotate refresh tokens accept each one only once.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import Database from "better-sqlite3";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-vacuum-writes-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.CODEX_REFRESH_SPACING_MS = "0";

const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const tokenLimits = await import("../../src/lib/db/tokenLimits.ts");
const counter = await import("../../open-sse/services/tokenLimitCounter.ts");
const engine = await import("../../open-sse/services/tokenRefresh.ts");
const refresh = await import("../../src/sse/services/tokenRefresh.ts");
const health = await import("../../src/lib/tokenHealthCheck.ts");
const usage = await import("../../src/lib/usage/providerLimits/credentialRefresh.ts");
const breaker = await import("../../open-sse/services/tokenRefresh/circuitBreaker.ts");
const serializer = await import("../../open-sse/services/refreshSerializer.ts");
const settings = await import("../../src/lib/db/settings.ts");
const codexImport = await import("../../src/app/api/oauth/codex/import/route.ts");
const { BaseExecutor } = await import("../../open-sse/executors/base.ts");

const originalFetch = globalThis.fetch;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Hold the write lock the way a VACUUM in the child process does. */
function startVacuum() {
  const db = core.getDbInstance();
  const busyTimeout = db.pragma("busy_timeout", { simple: true });
  db.pragma("busy_timeout = 10");
  const writer = new Database(db.name);
  writer.exec("BEGIN IMMEDIATE");
  let finish = () => {};
  const done = new Promise<void>((resolve) => (finish = resolve)).finally(() => {
    globalThis.__omnirouteDbVacuum = undefined;
  });
  let ended = false;
  const end = () => {
    if (ended) return;
    ended = true;
    writer.exec("ROLLBACK");
    writer.close();
    db.pragma(`busy_timeout = ${busyTimeout}`);
    finish();
  };
  const controller = new AbortController();
  controller.signal.addEventListener("abort", end);
  globalThis.__omnirouteDbVacuum = { controller, done };
  return async () => {
    end();
    await done;
  };
}

/** Answer every refresh with a new token, and count them. */
function countRefreshes() {
  const calls: string[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    calls.push(String(input));
    return Response.json({
      access_token: "new-access",
      refresh_token: "new-refresh",
      expires_in: 3600,
    });
  }) as typeof fetch;
  return calls;
}

async function createConnection(expiresInMs: number) {
  const connection = await providers.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    accessToken: "old-access",
    refreshToken: "old-refresh",
    expiresAt: new Date(Date.now() + expiresInMs).toISOString(),
    testStatus: "active",
    isActive: true,
  });
  return { ...connection, connectionId: String(connection.id) };
}

const storedRefreshToken = async (id: string) =>
  (await providers.getProviderConnectionById(id))?.refreshToken;

test.beforeEach(() => {
  core.resetDbInstance();
  engine._clearTokenRotationMap();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
});

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  globalThis.__omnirouteDbVacuum = undefined;
  engine.setRefreshMutexMaxMsForTest(null);
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
});

test("a credential refreshed during a VACUUM is saved when it ends", async () => {
  const { connectionId } = await createConnection(3600_000);
  const endVacuum = startVacuum();
  const saved = refresh.updateProviderCredentials(connectionId, {
    accessToken: "new-access",
    refreshToken: "new-refresh",
  });
  await sleep(50);
  assert.equal(await storedRefreshToken(connectionId), "old-refresh");
  await endVacuum();
  assert.equal(await saved, true);
  assert.equal(await storedRefreshToken(connectionId), "new-refresh");
});

test("a request does not wait for the VACUUM to save its credentials", async () => {
  const { connectionId } = await createConnection(3600_000);
  const endVacuum = startVacuum();
  await refresh.saveCredentialsForRequest(connectionId, { refreshToken: "new-refresh" });
  assert.equal(await storedRefreshToken(connectionId), "old-refresh");
  await endVacuum();
  await sleep(50);
  assert.equal(await storedRefreshToken(connectionId), "new-refresh");
});

test("a write that fails without a VACUUM is not repeated", async () => {
  const { connectionId } = await createConnection(3600_000);
  const endVacuum = startVacuum();
  globalThis.__omnirouteDbVacuum = undefined;
  const saved = await refresh.updateProviderCredentials(connectionId, {
    refreshToken: "new-refresh",
  });
  assert.equal(saved, false);
  await endVacuum();
});

test("token limit usage recorded during a VACUUM is counted once when it ends", async () => {
  const limit = tokenLimits.upsertTokenLimit({
    apiKeyId: "key-1",
    scopeType: "global",
    scopeValue: "",
    tokenLimit: 1_000_000,
    resetInterval: "monthly",
  });
  const used = () => tokenLimits.getWindowUsage(limit, Date.now());
  const endVacuum = startVacuum();
  counter.recordTokenUsage("key-1", "openai", "gpt-4o", 70);
  counter.recordTokenUsage("key-1", "openai", "gpt-4o", 30);
  await sleep(50);
  assert.equal(used(), 0);
  await endVacuum();
  await sleep(50);
  assert.equal(used(), 100);
});

test("no refresh token is spent while a VACUUM blocks saving the new one", async () => {
  const calls = countRefreshes();
  engine.setRefreshMutexMaxMsForTest(200);
  const credentials = await createConnection(-1000);
  const endVacuum = startVacuum();
  await refresh.checkAndRefreshToken("claude", credentials);
  assert.deepEqual(calls, [], "the refresh must not reach the provider");
  await endVacuum();
  await sleep(300);
  assert.deepEqual(calls, [], "a refresh that gave up must not run later");

  engine.setRefreshMutexMaxMsForTest(null);
  const result = await refresh.checkAndRefreshToken("claude", credentials);
  assert.equal(result.accessToken, "new-access");
  assert.equal(calls.length, 1);
  assert.equal(await storedRefreshToken(credentials.connectionId), "new-refresh");
});

test("a token that is still valid is used as it is during a VACUUM", async () => {
  const calls = countRefreshes();
  const credentials = await createConnection(60_000);
  const endVacuum = startVacuum();
  const startedAt = Date.now();
  const result = await refresh.checkAndRefreshToken("claude", credentials);
  assert.ok(Date.now() - startedAt < 1000, "the request must not wait");
  assert.equal(result.accessToken, "old-access");
  await health.checkConnection(credentials);
  assert.deepEqual(calls, []);
  await endVacuum();
});

test("a refresh with retries waits for the VACUUM", async () => {
  let refreshes = 0;
  const endVacuum = startVacuum();
  const result = breaker.refreshWithRetry(async () => ({ accessToken: `new-${++refreshes}` }), 1);
  await sleep(50);
  assert.equal(refreshes, 0);
  await endVacuum();
  assert.deepEqual(await result, { accessToken: "new-1" });
});

test("a refresh given up during a VACUUM does not trip the circuit breaker", async (t) => {
  let refreshes = 0;
  const run = () =>
    breaker.refreshWithRetry(async () => ({ accessToken: `new-${++refreshes}` }), 1, null, "kiro", {
      connectionId: "vacuum",
      scope: "connection",
      failureThreshold: 1,
      cooldownMs: 60_000,
    });
  const endVacuum = startVacuum();
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const givenUp = run();
  t.mock.timers.tick(30_000);
  assert.equal(await givenUp, null);
  t.mock.timers.reset();
  assert.equal(refreshes, 0);
  await endVacuum();
  assert.deepEqual(await run(), { accessToken: "new-1" });
});

test("an executor sends its current token during a VACUUM", async () => {
  let refreshes = 0;
  class RotatingExecutor extends BaseExecutor {
    override needsRefresh() {
      return true;
    }
    override async refreshCredentials() {
      return { accessToken: `new-${++refreshes}` };
    }
  }
  const sent: (string | null)[] = [];
  globalThis.fetch = (async (_url: RequestInfo | URL, init?: RequestInit) => {
    sent.push(new Headers(init?.headers).get("authorization"));
    return Response.json({});
  }) as typeof fetch;
  const send = () =>
    new RotatingExecutor("test", { baseUrl: "https://provider.example/v1" }).execute({
      model: "m",
      body: { model: "m", messages: [] },
      stream: false,
      credentials: { accessToken: "current" },
    });
  const endVacuum = startVacuum();
  await send();
  await endVacuum();
  await send();
  assert.deepEqual(sent, ["Bearer current", "Bearer new-1"]);
});

test("a usage check requests no new token during a VACUUM", async () => {
  let refreshes = 0;
  const executor = {
    needsRefresh: () => true,
    refreshCredentials: async () => ({ accessToken: `new-${++refreshes}` }),
  };
  const connection = await createConnection(60_000);
  const check = () =>
    usage.refreshAndUpdateCredentialsWithResolver(
      connection as unknown as Parameters<typeof usage.refreshAndUpdateCredentialsWithResolver>[0],
      async () =>
        executor as unknown as Awaited<
          ReturnType<Parameters<typeof usage.refreshAndUpdateCredentialsWithResolver>[1]>
        >,
      { allowRotatingRefresh: true, force: true }
    );
  const endVacuum = startVacuum();
  assert.equal((await check()).refreshed, false);
  assert.equal(refreshes, 0);
  await endVacuum();
  assert.equal((await check()).refreshed, true);
});

test("a refresh queued before a VACUUM is not sent during it", async () => {
  const calls = countRefreshes();
  const credentials = await createConnection(-1000);
  let release = () => {};
  const ahead = serializer.serializeRefresh(
    "claude",
    () => new Promise<void>((resolve) => (release = resolve))
  );
  const viaToken = engine.getAccessToken("claude", credentials, null);
  const viaUsage = usage.refreshAndUpdateCredentialsWithResolver(
    credentials as unknown as Parameters<typeof usage.refreshAndUpdateCredentialsWithResolver>[0],
    async () =>
      ({
        needsRefresh: () => true,
        refreshCredentials: async () => {
          calls.push("usage");
          return { accessToken: "new-access" };
        },
      }) as unknown as Awaited<
        ReturnType<Parameters<typeof usage.refreshAndUpdateCredentialsWithResolver>[1]>
      >,
    { allowRotatingRefresh: true, force: true }
  );
  await sleep(50);
  const endVacuum = startVacuum();
  release();
  await ahead;
  assert.equal(await viaToken, null);
  assert.equal((await viaUsage).refreshed, false);
  assert.deepEqual(calls, []);
  await endVacuum();
});

test("a refresh waiting for a VACUUM is not sent when shutdown cancels it", async () => {
  const calls = countRefreshes();
  const credentials = await createConnection(-1000);
  startVacuum();
  const refreshed = engine.getAccessToken("claude", credentials, null);
  await sleep(20);
  await core.shutdownDbInstance();
  assert.equal(await refreshed, null);
  assert.deepEqual(calls, []);
});

test("a Codex import whose token was exchanged is saved when the VACUUM ends", async () => {
  await settings.updateSettings({ requireLogin: false });
  let endVacuum = async () => {};
  globalThis.fetch = (async () => {
    // The VACUUM starts while the provider answers.
    endVacuum = startVacuum();
    return Response.json({ access_token: "new-access", refresh_token: "new-refresh" });
  }) as typeof fetch;
  const imported = codexImport.POST(
    new Request("http://localhost:20128/api/oauth/codex/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        accounts: {
          access_token: "seed-access",
          refresh_token: "seed-refresh",
          email: "operator@example.com",
        },
      }),
    })
  );
  await sleep(300);
  await endVacuum();
  assert.equal((await (await imported).json()).imported, 1);
  const [saved] = await providers.getProviderConnections({ provider: "codex" });
  assert.equal(saved.refreshToken, "new-refresh");
});

test("only credential writes wait for the VACUUM", async () => {
  const { connectionId } = await createConnection(3600_000);
  const endVacuum = startVacuum();
  await assert.rejects(providers.updateProviderConnection(connectionId, { lastError: "x" }), {
    code: "SQLITE_BUSY",
  });
  await endVacuum();
});

test("a credential waiting for a VACUUM is saved before shutdown closes the database", async () => {
  const { connectionId } = await createConnection(3600_000);
  const file = core.getDbInstance().name;
  const encryptedBefore = readRefreshToken(file, connectionId);
  startVacuum();
  const saved = refresh.updateProviderCredentials(connectionId, { refreshToken: "new-refresh" });
  await sleep(20);
  await core.shutdownDbInstance();
  assert.equal(await saved, true);
  assert.notEqual(readRefreshToken(file, connectionId), encryptedBefore);
});

function readRefreshToken(file: string, id: string): unknown {
  const db = new Database(file, { readonly: true });
  try {
    return db
      .prepare("SELECT refresh_token FROM provider_connections WHERE id = ?")
      .pluck()
      .get(id);
  } finally {
    db.close();
  }
}
