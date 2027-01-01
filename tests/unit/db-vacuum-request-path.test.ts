/**
 * A VACUUM holds SQLite's write lock until it ends. The small writes around a request (last use,
 * session pin, account state) must not stop it.
 */
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";
import { holdVacuumLock } from "../helpers/vacuumLock.ts";

const h = await createChatPipelineHarness("vacuum-requests");
const auth = await import("../../src/sse/services/auth.ts");
const providers = await import("../../src/lib/db/providers.ts");
const quotaPreflight = await import("../../src/sse/services/quotaPreflightUnavailable.ts");
const autoDisable = await import("../../src/sse/services/autoDisableBannedAccount.ts");
const affinity = await import("../../src/lib/db/sessionAffinity/sqliteStore.ts");
const handoffs = await import("../../src/lib/db/contextHandoffs.ts");
const leases = await import("../../src/lib/db/exclusiveConnectionLeases.ts");
const budget = await import("../../src/lib/budget/enforce.ts");
const budgetRules = await import("../../src/lib/db/budgetRules.ts");
const { skipDuringVacuum } = await import("../../open-sse/utils/activeVacuum.ts");

const OWNER = `vlo_${"A".repeat(43)}`;
const db = () => h.core.getDbInstance();
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Answer 200 for every key except those in `refused`, and list the keys that were tried. */
function upstream(refused: Record<string, number> = {}) {
  const tried: string[] = [];
  globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) => {
    const headers = h.toPlainHeaders(init.headers) as Record<string, string>;
    const key = (headers.authorization ?? headers["x-api-key"] ?? "").replace("Bearer ", "");
    tried.push(key);
    const status = refused[key];
    if (!status) return h.buildOpenAIResponse("good answer");
    const error = { message: "Rate limit reached", code: "rate_limit_exceeded" };
    return Response.json({ error }, { status });
  }) as typeof fetch;
  return tried;
}

async function ask(model = "openai/gpt-4o-mini", headers: Record<string, string> = {}) {
  const body = { model, stream: false, messages: [{ role: "user", content: crypto.randomUUID() }] };
  const response: Response = await h.handleChat(h.buildRequest({ headers, body }));
  return { status: response.status, text: await response.text() };
}

function assertAnswered(reply: { status: number; text: string }) {
  assert.equal(reply.status, 200, reply.text);
  assert.match(reply.text, /good answer/);
}

/** Two OpenAI accounts; the first one is tried first. */
async function seedAccounts() {
  const first = await h.seedConnection("openai", { name: "a", apiKey: "sk-first", priority: 1 });
  const second = await h.seedConnection("openai", { name: "b", apiKey: "sk-second", priority: 2 });
  return { first: String(first.id), second: String(second.id) };
}

/** The saved status and error code (a TEXT column) of an account. */
function accountState(id: string) {
  const row = db()
    .prepare("SELECT test_status, error_code FROM provider_connections WHERE id = ?")
    .get(id) as { test_status: string; error_code: string | null };
  return { status: row.test_status, code: row.error_code === null ? null : Number(row.error_code) };
}

test.beforeEach(async () => {
  await h.resetStorage();
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
});
test.afterEach(async () => {
  globalThis.__omnirouteDbVacuum?.controller.abort();
  await sleep(0);
});
test.after(() => h.cleanup());

test("a request is answered during a VACUUM", async () => {
  await seedAccounts();
  await h.settingsDb.updateSettings({ fallbackStrategy: "fill-first" });
  upstream();
  const endVacuum = holdVacuumLock(db());
  assertAnswered(await ask());
  await endVacuum();
});

test("an expired lease no longer hides its account during a VACUUM, and a live one still does", () => {
  const take = (connectionId: string, owner: string, ttlMs: number) =>
    leases.acquireExclusiveConnectionLease({
      leaseOwnerId: owner,
      apiKeyId: "key",
      provider: "openai",
      connectionId,
      now: "2026-01-01T00:00:00.000Z",
      ttlMs,
    });
  take("expired", OWNER, 1_000);
  take("live", `vlo_${"B".repeat(43)}`, 600_000);
  const endVacuum = holdVacuumLock(db());
  const occupied = leases.getExclusiveLeaseOccupancy(
    ["expired", "live"],
    "2026-01-01T00:01:00.000Z"
  );
  assert.deepEqual([...occupied.keys()], ["live"]);
  return endVacuum();
});

test("an expired lease is still refused during a VACUUM", async () => {
  const input = {
    leaseOwnerId: OWNER,
    apiKeyId: "key",
    provider: "openai",
    connectionId: "account",
  };
  const taken = leases.acquireExclusiveConnectionLease({
    ...input,
    now: "2026-01-01T00:00:00.000Z",
    ttlMs: 1_000,
  });
  assert.equal(taken.kind, "ACQUIRED");
  const later = { ...input, generation: 1, now: "2026-01-01T00:01:00.000Z" };
  const endVacuum = holdVacuumLock(db());
  assert.throws(() => leases.assertExclusiveConnectionLeaseFence(later), /locked/);
  assert.throws(() => leases.getActiveExclusiveConnectionLease(OWNER, later.now), /locked/);
  assert.throws(() => leases.renewExclusiveConnectionLease(later), /locked/);
  assert.throws(() => leases.acquireExclusiveConnectionLease(later), /locked/);
  await endVacuum();
  assert.equal(leases.assertExclusiveConnectionLeaseFence(later).kind, "REQUIRED");
});

test("after a 429 during a VACUUM the next account answers, and the state is saved later", async () => {
  const { first } = await seedAccounts();
  await h.settingsDb.updateSettings({ fallbackStrategy: "fill-first" });
  const tried = upstream({ "sk-first": 429 });
  const endVacuum = holdVacuumLock(db());
  assertAnswered(await ask());
  assert.equal(tried.at(-1), "sk-second");
  assert.equal(accountState(first).code, null);
  await endVacuum();
  assert.equal(await h.waitFor(() => accountState(first).code), 429);
});

// Not through a request: chatCore first holds the token refresh back for up to 30 seconds.
test("after a 401 during a VACUUM the request moves on, and the state is saved later", async () => {
  const { first } = await seedAccounts();
  const endVacuum = holdVacuumLock(db());
  const result = await auth.markAccountUnavailable(
    first,
    401,
    "Incorrect API key provided",
    "openai",
    "gpt-4o-mini"
  );
  assert.equal(result.shouldFallback, true);
  assert.equal(accountState(first).code, null);
  await endVacuum();
  assert.equal(await h.waitFor(() => accountState(first).code), 401);
});

test("an account that recovers during a VACUUM returns its answer, and its old error is cleared later", async () => {
  const { first } = await seedAccounts();
  await h.settingsDb.updateSettings({ fallbackStrategy: "fill-first" });
  await providers.updateProviderConnection(first, {
    testStatus: "unavailable",
    lastError: "Rate limit reached",
    errorCode: 429,
    rateLimitedUntil: new Date(Date.now() - 1_000).toISOString(),
  });
  const tried = upstream();
  const endVacuum = holdVacuumLock(db());
  assertAnswered(await ask());
  assert.deepEqual(tried, ["sk-first"]);
  assert.equal(accountState(first).code, 429);
  await endVacuum();
  assert.ok(await h.waitFor(() => accountState(first).status === "active"));
  assert.equal(accountState(first).code, null);
});

test("a retired model during a VACUUM is still locked, and the refusal is saved later", async () => {
  const { first } = await seedAccounts();
  const endVacuum = holdVacuumLock(db());
  const result = await auth.markAccountUnavailable(first, 410, "Gone", "openai", "gpt-4o-mini");
  assert.equal(result.shouldFallback, true);
  assert.equal(accountState(first).code, null);
  await endVacuum();
  assert.equal(await h.waitFor(() => accountState(first).code), 410);
});

test("an Antigravity verification request during a VACUUM moves on, and is saved later", async () => {
  const account = await h.seedConnection("antigravity", { authType: "oauth", accessToken: "a" });
  const id = String(account.id);
  const endVacuum = holdVacuumLock(db());
  const result = await auth.markAccountUnavailable(
    id,
    403,
    "VALIDATION_REQUIRED: verify your account to continue",
    "antigravity",
    "gemini-3-pro"
  );
  assert.equal(result.shouldFallback, true);
  assert.equal(accountState(id).code, null);
  await endVacuum();
  assert.equal(await h.waitFor(() => accountState(id).code), 403);
});

for (const [provider, model] of [
  ["openai", "gpt-4o-mini"],
  ["codex", "gpt-5.5"],
  ["antigravity", "gemini-3-pro"],
]) {
  test(`a ${provider} account without quota is passed over during a VACUUM, and saved later`, async () => {
    const account = await h.seedConnection(provider, { authType: "oauth", accessToken: "a" });
    const id = String(account.id);
    const saved = () =>
      JSON.stringify(
        db()
          .prepare(
            "SELECT rate_limited_until, provider_specific_data FROM provider_connections WHERE id = ?"
          )
          .get(id)
      );
    const before = saved();
    const resetAt = new Date(Date.now() + 3_600_000).toISOString();
    const endVacuum = holdVacuumLock(db());
    const until = await quotaPreflight.markQuotaPreflightAccountUnavailable(
      provider,
      id,
      { quotaPercent: 1, resetAt },
      model
    );
    assert.equal(until, resetAt);
    assert.equal(saved(), before);
    await endVacuum();
    assert.ok(await h.waitFor(() => saved().includes(resetAt)));
  });
}

test("a banned account is still turned off after a VACUUM", async () => {
  const { first } = await seedAccounts();
  await h.settingsDb.updateSettings({ autoDisableBannedAccounts: true });
  const isActive = () =>
    (
      db().prepare("SELECT is_active FROM provider_connections WHERE id = ?").get(first) as {
        is_active: number;
      }
    ).is_active;
  const endVacuum = holdVacuumLock(db());
  await autoDisable.maybeAutoDisableBannedAccount({
    connectionId: first,
    provider: "openai",
    permanent: true,
  });
  assert.equal(isActive(), 1);
  await endVacuum();
  assert.ok(await h.waitFor(() => isActive() === 0));
});

test("a Codex 429 during a VACUUM still moves on, and its cooldown is saved later", async () => {
  const account = await providers.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    accessToken: "access",
    refreshToken: "refresh",
    isActive: true,
    testStatus: "active",
  });
  const id = String(account.id);
  const cooldown = async () =>
    (await providers.getProviderConnectionById(id))?.providerSpecificData
      ?.codexScopeRateLimitedUntil?.codex;
  const endVacuum = holdVacuumLock(db());
  const result = await auth.markAccountUnavailable(
    id,
    429,
    "The usage limit has been reached",
    "codex",
    "gpt-5.5"
  );
  assert.equal(result.shouldFallback, true);
  assert.equal(await cooldown(), undefined);
  await endVacuum();
  assert.ok(await h.waitFor(cooldown));
});

test("round-robin answers during a VACUUM", async () => {
  await seedAccounts();
  await h.settingsDb.updateSettings({ fallbackStrategy: "round-robin" });
  upstream();
  const endVacuum = holdVacuumLock(db());
  assertAnswered(await ask());
  await endVacuum();
});

test("a session with affinity is answered during a VACUUM", async () => {
  const { first } = await seedAccounts();
  await h.settingsDb.updateSettings({
    fallbackStrategy: "fill-first",
    sessionAffinityTtlMs: 600_000,
  });
  upstream();
  const session = { "x-session-id": "session-1" };
  const endVacuum = holdVacuumLock(db());
  assertAnswered(await ask(undefined, session));
  await endVacuum();
  assertAnswered(await ask(undefined, session));

  affinity.upsertSessionAccountAffinity("pinned", "openai", first, Date.now(), 600_000);
  const endSecond = holdVacuumLock(db());
  assert.equal(affinity.evictSessionAccountAffinityForConnection("pinned", "openai", first), false);
  affinity.deleteSessionAccountAffinity("pinned", "openai");
  await endSecond();
});

test("a valid API key is accepted during a VACUUM", async () => {
  const { key, id } = await h.seedApiKey();
  const lastUsed = () =>
    db().prepare("SELECT last_used_at AS at FROM api_keys WHERE id = ?").get(id);
  const endVacuum = holdVacuumLock(db());
  assert.equal(await h.apiKeysDb.validateApiKey(key), true);
  await endVacuum();
  assert.equal((lastUsed() as { at: string | null }).at, null);
  h.apiKeysDb.clearApiKeyCaches();
  assert.equal(await h.apiKeysDb.validateApiKey(key), true);
  assert.ok((lastUsed() as { at: string | null }).at, "the next check records the use");
});

test("a combo returns the answer it got during a VACUUM", async () => {
  await seedAccounts();
  await h.combosDb.createCombo({
    name: "team",
    strategy: "priority",
    models: ["openai/gpt-4o-mini", "openai/gpt-4o"],
    context_cache_protection: true,
  });
  const tried = upstream();
  const endVacuum = holdVacuumLock(db());
  assertAnswered(await ask("team", { "x-session-id": "session-2" }));
  assert.equal(tried.length, 1);
  await endVacuum();
  assert.equal(handoffs.getLastSessionModel("session-2", "team"), null);
});

test("spend during a VACUUM counts toward the budget once when it ends", async () => {
  const { id } = await h.seedApiKey();
  budgetRules.upsertBudgetRule(
    { scopeType: "key", scopeId: id, kind: "per_member", period: "daily", amountUsd: 5 },
    "admin"
  );
  const endVacuum = holdVacuumLock(db());
  budget.recordBudgetRuleSpend(id, 4);
  budget.recordBudgetRuleSpend(id, 3);
  assert.equal(budget.checkBudgetRules(id).allowed, true);
  await endVacuum();
  await h.waitFor(() => !budget.checkBudgetRules(id).allowed);
  assert.equal(budget.checkBudgetRules(id).spentUsd, 7);
});

test("only a lock held by a VACUUM is tolerated", async () => {
  const locked = () => {
    throw new Error("database is locked");
  };
  assert.throws(() => skipDuringVacuum(locked), /locked/);
  const endVacuum = holdVacuumLock(db());
  assert.equal(skipDuringVacuum(locked), undefined);
  assert.throws(() => skipDuringVacuum(() => assert.fail("disk I/O error")), /disk I\/O/);
  await endVacuum();
});
