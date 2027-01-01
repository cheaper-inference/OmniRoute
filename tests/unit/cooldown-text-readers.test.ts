/**
 * `setConnectionRateLimitUntil` binds a JS number to a TEXT column, so SQLite stores the
 * epoch as the text "<ms>.0" (geo-block and GCP-project parks of google / antigravity
 * connections, 24 h). `cooldownUntilMs` in accountFallback.ts reads that shape; these
 * readers parsed it with `new Date(...)` / `Date.parse(...)` / `/^\d+$/` and got NaN, so
 * they treated a parked connection as free. Each test below uses a real park shape.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cooldown-readers-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const modelsDb = await import("../../src/lib/db/models.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const intelligenceDb = await import("../../src/lib/db/modelIntelligence.ts");
const callLogs = await import("../../src/lib/usage/callLogs.ts");
const routeExplain = await import("../../src/lib/usage/routeExplain.ts");
const rankingsRoute = await import("../../src/app/api/free-provider-rankings/route.ts");
const quotaAutoPing = await import("../../src/lib/services/quotaAutoPing.ts");
const tokenHealth = await import("../../src/lib/tokenHealthCheck.ts");
const { isRecoverableInactiveConnection } =
  await import("../../src/sse/services/explicitInactiveProbe.ts");
const wakeups = await import("../../src/lib/services/codexWakeups.ts");

const DAY = 24 * 3_600_000;

type Row = Record<string, unknown> & { rateLimitedUntil?: string | null };
type Db = { prepare: (sql: string) => { run: (...args: unknown[]) => unknown } };
const rawDb = () => core.getDbInstance() as unknown as Db;

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** A connection parked the way chatCore parks it: the epoch NUMBER goes through the writer. */
async function parkedConnection(
  input: Record<string, unknown>,
  untilMs: number,
  extra: Record<string, unknown> = {}
) {
  const conn = (await providersDb.createProviderConnection(input)) as { id: string };
  providersDb.setConnectionRateLimitUntil(conn.id, untilMs);
  if (Object.keys(extra).length > 0) await providersDb.updateProviderConnection(conn.id, extra);
  const row = (await providersDb.getProviderConnectionById(conn.id)) as Row;
  assert.match(
    String(row.rateLimitedUntil),
    /^\d+\.0$/,
    "precondition: the writer stores '<ms>.0'"
  );
  return { id: conn.id, row };
}

test("startup crash-cooldown sweep keeps a live 24 h geo park", async () => {
  const { id } = await parkedConnection(
    { provider: "gemini", authType: "apikey", name: "geo-park", apiKey: "placeholder-geo" },
    Date.now() + DAY,
    { testStatus: "unavailable", lastError: "geo blocked", lastErrorType: "geo_blocked" }
  );
  const { cleared } = providersDb.clearStaleCrashCooldowns();
  const after = (await providersDb.getProviderConnectionById(id)) as Row;
  assert.equal(cleared, 0);
  assert.ok(after.rateLimitedUntil, "the cooldown survives the sweep");
  assert.equal(after.lastError, "geo blocked");
});

test("startup crash-cooldown sweep still clears an expired epoch cooldown", async () => {
  const conn = (await providersDb.createProviderConnection({
    provider: "gemini",
    authType: "apikey",
    name: "expired-park",
    apiKey: "placeholder-old",
  })) as { id: string };
  const id = conn.id;
  // The writer refuses past timestamps, so bind the number the way it does, by hand.
  rawDb()
    .prepare("UPDATE provider_connections SET rate_limited_until = ? WHERE id = ?")
    .run(Date.now() - 60_000, id);
  const stored = (await providersDb.getProviderConnectionById(id)) as Row;
  assert.match(String(stored.rateLimitedUntil), /^\d+\.0$/);
  const { cleared } = providersDb.clearStaleCrashCooldowns();
  const after = (await providersDb.getProviderConnectionById(id)) as Row;
  assert.ok(cleared >= 1);
  assert.equal(after.rateLimitedUntil ?? null, null);
});

test("an inactive 'unavailable' antigravity project park is not handed out for a probe", async () => {
  const { row } = await parkedConnection(
    { provider: "antigravity", authType: "oauth", name: "gcp-park", email: "gcp@example.invalid" },
    Date.now() + DAY,
    { isActive: false, testStatus: "unavailable" }
  );
  assert.equal(isRecoverableInactiveConnection(row), false);
  const elapsed = { ...row, rateLimitedUntil: `${Date.now() - 60_000}.0` };
  assert.equal(isRecoverableInactiveConnection(elapsed), true, "an elapsed cooldown can be probed");
});

test("quota auto-ping skips a geo-parked antigravity connection", async () => {
  const { id, row } = await parkedConnection(
    { provider: "antigravity", authType: "oauth", name: "geo-ping", email: "ping@example.invalid" },
    Date.now() + DAY
  );
  let usageCalls = 0;
  const now = Date.now();
  const deps = {
    getSettings: async () => ({ antigravityAutoPing: { connections: { [id]: true } } }),
    getProviderConnections: async () => [{ ...row, accessToken: "token", authType: "oauth" }],
    updateProviderConnection: async () => null,
    refreshAndUpdateCredentials: async (connection: unknown) => ({ connection }),
    getCodexUsage: async () => ({ quotas: {} }),
    getAntigravityUsage: async () => {
      usageCalls++;
      return { quotas: {} };
    },
    throttleQuotaFetch: async () => {},
    resolveProxyForConnection: async () => null,
    runWithProxyContext: async (_proxy: unknown, run: () => Promise<unknown>) => run(),
    getExecutor: async () => ({ execute: async () => ({ response: new Response("") }) }),
    canExecuteProvider: () => true,
    isConnectionUnavailableToAuxiliaryActivity: async () => false,
    resolvePingModel: quotaAutoPing.resolveQuotaAutoPingModel,
  };
  await quotaAutoPing.runQuotaAutoPingTick(
    deps,
    quotaAutoPing.createQuotaAutoPingState(),
    () => now
  );
  assert.equal(usageCalls, 0, "a parked connection costs no usage read");
});

test("free provider rankings drop a gemini provider whose only key is geo-parked", async () => {
  const model = "cooldown-readers-gemini-model";
  intelligenceDb.upsertModelIntelligence({
    model,
    source: "arena_elo",
    category: "default",
    score: 0.9,
    eloRaw: 1400,
    confidence: "high",
    expiresAt: null,
  });
  await modelsDb.addCustomModel("gemini", model, "Cooldown readers model");
  const listed = async () => {
    const res = await rankingsRoute.GET(
      new Request("http://localhost/api/free-provider-rankings?availableOnly=1&limit=100") as never
    );
    const body = (await res.json()) as { rankings: Array<{ id: string }> };
    return body.rankings.some((r) => r.id === "gemini");
  };
  await providersDb.deleteProviderConnectionsByProvider("gemini"); // earlier tests left healthy keys
  const { id } = await parkedConnection(
    { provider: "gemini", authType: "apikey", name: "rank-park", apiKey: "placeholder-rank" },
    Date.now() + DAY,
    { isActive: true }
  );
  assert.equal(await listed(), false, "a parked key must not count as available");
  // The writer refuses past timestamps, so bind the elapsed number by hand.
  rawDb()
    .prepare("UPDATE provider_connections SET rate_limited_until = ? WHERE id = ?")
    .run(Date.now() - 60_000, id);
  invalidateDbCache("connections", id);
  assert.equal(await listed(), true, "the key counts again once the park has elapsed");
});

test("route explain reports connection_cooldown for a geo-parked gemini connection", async () => {
  const { id } = await parkedConnection(
    { provider: "gemini", authType: "apikey", name: "explain-park", apiKey: "placeholder-expl" },
    Date.now() + DAY,
    { testStatus: "unavailable" }
  );
  await callLogs.saveCallLog({
    id: "cooldown-readers-explain",
    timestamp: "2026-05-20T12:00:00.000Z",
    method: "POST",
    path: "/v1/chat/completions",
    status: 200,
    model: "gemini/gemini-2.5-flash",
    requestedModel: "gemini/gemini-2.5-flash",
    provider: "gemini",
    connectionId: id,
    duration: 100,
  });
  const explanation = await routeExplain.explainRouteByRequestId("cooldown-readers-explain");
  const reasons = (explanation?.resilience?.skipReasons ?? []) as Array<Row>;
  const hit = reasons.find((r) => r.code === "connection_cooldown" && r.connectionId === id);
  assert.ok(hit, `reasons: ${JSON.stringify(reasons.map((r) => r.code))}`);
  assert.ok(Number(hit.retryAfterMs) > DAY - 3_600_000, "retryAfterMs reflects the 24 h park");
});

test("a token refresh keeps the status of a GCP-parked antigravity connection", async () => {
  const { id } = await parkedConnection(
    {
      provider: "antigravity",
      authType: "oauth",
      name: "gcp-refresh",
      email: "refresh@example.invalid",
      accessToken: "at-old",
      refreshToken: "rt-old",
    },
    Date.now() + DAY,
    {
      isActive: false,
      testStatus: "unavailable",
      lastError: "gcp project required",
      lastErrorType: "gcp_project_required",
    }
  );
  assert.deepEqual(await tokenHealth.getRefreshRecoveryUpdate(id), {});
  const after = (await providersDb.getProviderConnectionById(id)) as Row;
  assert.equal(after.testStatus, "unavailable");
  assert.equal(after.lastError, "gcp project required");
});

test("a codex wakeup skips a connection that has an epoch cooldown", async () => {
  const connection = {
    id: "codex-parked",
    provider: "codex",
    authType: "oauth",
    isActive: true,
    accessToken: "token",
    rateLimitedUntil: `${Date.now() + DAY}.0`,
  };
  let usageCalls = 0;
  const deps = {
    getProviderConnectionById: async () => connection,
    canExecuteProvider: () => true,
    isConnectionUnavailableToAuxiliaryActivity: async () => false,
    getCodexUsage: async () => {
      usageCalls++;
      return { quotas: {} };
    },
  };
  const result = await wakeups.pingCodexAccountForWakeup(
    "codex-parked",
    deps as never,
    wakeups.createCodexWakeupState()
  );
  assert.deepEqual(result, { status: "skipped", reason: "unavailable" });
  assert.equal(usageCalls, 0);
});
