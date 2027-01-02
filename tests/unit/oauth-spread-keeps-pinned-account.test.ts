// OAuth session spreading moves a request to a peer account with fewer live sessions. It may move
// the strategy's choice only: a live session pin or an active lease keeps its account.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// The shared logger builds its transport at import time, so configure file logging first.
const dir = mkdtempSync(join(tmpdir(), "omniroute-oauth-spread-pin-"));
const logFile = join(dir, "app.log");
process.env.DATA_DIR = dir;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "oauth-spread-pin-test-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.NODE_ENV = "production";
process.env.APP_LOG_TO_FILE = "true";
process.env.APP_LOG_FILE_PATH = logFile;
process.env.APP_LOG_LEVEL = "debug";
delete process.env.REDIS_URL;
delete process.env.OMNIROUTE_SESSION_AFFINITY_STORE;
delete process.env.OAUTH_MAX_SESSIONS_PER_ACCOUNT;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const leases = await import("../../src/lib/db/exclusiveConnectionLeases.ts");
const affinityDb = await import("../../src/lib/db/sessionAccountAffinity.ts");
const auth = await import("../../src/sse/services/auth.ts");
const occupancy = await import("../../open-sse/services/oauthSessionOccupancy.ts");

const PROVIDER = "codex";
const MODEL = "gpt-5.5";
const TTL = 60_000;

type SelectionOptions = NonNullable<Parameters<typeof auth.getProviderCredentials>[4]>;

/** Two OAuth accounts; an unpinned or new session starts on `busy`, which serves another session. */
async function seedPair(sessionAffinityTtlMs: number) {
  await settingsDb.updateSettings({ fallbackStrategy: "least-used", sessionAffinityTtlMs });
  const ids: string[] = [];
  for (const name of ["busy", "idle"]) {
    const created = await providersDb.createProviderConnection({
      provider: PROVIDER,
      authType: "oauth",
      name: `spread-pin-${name}`,
      email: `spread-pin-${name}@example.com`,
      accessToken: `access-${name}`,
      refreshToken: `refresh-${name}`,
      isActive: true,
      testStatus: "active",
      providerSpecificData: {},
    });
    ids.push(String(created.id));
  }
  const [busy, idle] = ids;
  await providersDb.updateProviderConnection(idle, { lastUsedAt: new Date().toISOString() });
  occupancy.reserveOAuthSession(busy, "foreign-session", TTL);
  return { busy, idle };
}

async function select(sessionKey: string, options: SelectionOptions = {}) {
  const creds = (await auth.getProviderCredentials(PROVIDER, null, null, MODEL, {
    sessionKey,
    reserveOAuthSession: true,
    ...options,
  })) as { connectionId?: string; releaseOAuthSession?: () => void } | null;
  creds?.releaseOAuthSession?.();
  return creds?.connectionId;
}

function pinOf(sessionKey: string) {
  return affinityDb.getSessionAccountAffinity(sessionKey, PROVIDER, TTL)?.connectionId;
}

function readLog() {
  return existsSync(logFile) ? readFileSync(logFile, "utf8") : "";
}

/** The swap line that names `from`; account ids are unique per test. */
async function swapLine(from: string) {
  for (let i = 0; i < 80; i++) {
    const line = readLog()
      .split("\n")
      .find((l) => l.includes("OAuth session spreading") && l.includes(from.slice(0, 8)));
    if (line) return line;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  return undefined;
}

test.beforeEach(async () => {
  occupancy._clearOAuthSessionOccupancyForTest();
  delete process.env.OAUTH_MAX_SESSIONS_PER_ACCOUNT;
  for (const { id } of await providersDb.getProviderConnections())
    await providersDb.deleteProviderConnection(id as string);
});

test.after(() => {
  occupancy._clearOAuthSessionOccupancyForTest();
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a reused session pin keeps its account when a peer has fewer live sessions", async () => {
  const { busy } = await seedPair(TTL);
  affinityDb.upsertSessionAccountAffinity("session-pinned", PROVIDER, busy, Date.now(), TTL);

  assert.equal(await select("session-pinned"), busy);
  assert.equal(pinOf("session-pinned"), busy);
});

test("an active exclusive lease keeps its account when a peer has fewer live sessions", async () => {
  const { busy, idle } = await seedPair(0);
  const key = await apiKeysDb.createApiKey("managed-key", "test", ["lease:exclusive"], {
    allowedConnections: [busy, idle],
  });
  const owner = `vlo_${"S".repeat(43)}`;
  const acquired = leases.acquireExclusiveConnectionLease({
    leaseOwnerId: owner,
    apiKeyId: key.id,
    provider: PROVIDER,
    connectionId: busy,
  });
  assert.equal(acquired.kind, "ACQUIRED");
  if (acquired.kind !== "ACQUIRED") return;

  const selected = await select("session-leased", {
    lease: {
      apiKeyId: key.id,
      context: {
        leaseOwnerId: owner,
        generation: acquired.lease.generation,
      },
      mode: "request",
    },
  });

  assert.equal(selected, busy);
  assert.equal(leases.getActiveExclusiveConnectionLease(owner)?.connectionId, busy);
});

test("an unpinned session still spreads to the idle peer, and the move is logged", async () => {
  const { busy, idle } = await seedPair(0);

  assert.equal(await select("session-unpinned"), idle);

  const line = await swapLine(busy);
  assert.ok(line, "the move is logged");
  assert.ok(line.includes(idle.slice(0, 8)), "the log names the account that serves the request");
  assert.ok(!line.includes(busy) && !line.includes(idle), "only id prefixes are logged");
});

test("a new session is pinned to the account spreading chose, so its next turn stays there", async () => {
  const { idle } = await seedPair(TTL);

  const firstTurn = await select("session-new");
  const pinAfterFirstTurn = pinOf("session-new");
  const secondTurn = await select("session-new");

  assert.deepEqual([firstTurn, pinAfterFirstTurn, secondTurn], [idle, idle, idle]);
});

test("the session cap moves a new session before it is pinned", async () => {
  const { busy, idle } = await seedPair(TTL);
  process.env.OAUTH_MAX_SESSIONS_PER_ACCOUNT = "1";
  // Outside the +1 priority window of the occupancy ranking: only the cap can move the session.
  await providersDb.updateProviderConnection(idle, { priority: 10 });

  assert.equal(await select("session-capped"), idle);
  assert.equal(pinOf("session-capped"), idle);
  assert.ok(await swapLine(busy), "the move is logged");
});

test("the session cap still moves a pinned conversation while its account is full", async () => {
  const { busy, idle } = await seedPair(TTL);
  process.env.OAUTH_MAX_SESSIONS_PER_ACCOUNT = "1";
  affinityDb.upsertSessionAccountAffinity("session-back", PROVIDER, busy, Date.now(), TTL);

  assert.equal(
    await select("session-back"),
    idle,
    "the full account does not get one more session"
  );
  assert.equal(pinOf("session-back"), busy, "the pin is kept");
  assert.ok(await swapLine(busy), "the move is logged");

  occupancy._clearOAuthSessionOccupancyForTest();
  assert.equal(await select("session-back"), busy, "it returns when its account has room");
});

test("the session cap never moves a lease, a key preference or the account of a combo", async () => {
  const { busy, idle } = await seedPair(TTL);
  process.env.OAUTH_MAX_SESSIONS_PER_ACCOUNT = "1";

  assert.equal(await select("session-preferred", { preferredConnectionIds: [busy] }), busy);
  assert.equal(await select("session-combo", { stickyPreferredConnectionId: busy }), busy);

  const key = await apiKeysDb.createApiKey("capped-key", "test", ["lease:exclusive"], {
    allowedConnections: [busy, idle],
  });
  const leaseOwnerId = `vlo_${"C".repeat(43)}`;
  const acquired = leases.acquireExclusiveConnectionLease({
    leaseOwnerId,
    apiKeyId: key.id,
    provider: PROVIDER,
    connectionId: busy,
  });
  assert.equal(acquired.kind, "ACQUIRED");
  if (acquired.kind !== "ACQUIRED") return;
  const context = { leaseOwnerId, generation: acquired.lease.generation };
  // A pin on the other account does not pull the request off the lease either.
  affinityDb.upsertSessionAccountAffinity("session-leased-full", PROVIDER, idle, Date.now(), TTL);

  assert.equal(
    await select("session-leased-full", {
      lease: { apiKeyId: key.id, context, mode: "request" },
    }),
    busy
  );
  assert.equal(leases.getActiveExclusiveConnectionLease(leaseOwnerId)?.connectionId, busy);
});
