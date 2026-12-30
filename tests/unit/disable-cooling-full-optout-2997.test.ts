/**
 * #2997 follow-up: `providerSpecificData.disableCooling` must keep a connection
 * routable through EVERY transient mechanism (model lockouts, Codex child
 * cooldowns, connection breaker, combo cooldown tracker, persisted
 * rateLimitedUntil from any writer), while terminal states still apply.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-disable-cooling-full-"));
process.env.DATA_DIR = dataDir;

const core = await import("../../src/lib/db/core.ts");
const providers = await import("../../src/lib/db/providers.ts");
const auth = await import("../../src/sse/services/auth.ts");
const fallback = await import("../../open-sse/services/accountFallback.ts");
const cooldownTracker = await import("../../open-sse/services/providerCooldownTracker.ts");
const { findOpenCircuitBreaker } =
  await import("../../open-sse/services/combo/executeTargetGates.ts");
const { getCodexChildCooldown } = await import("../../open-sse/services/codexAccount/index.ts");

test.after(async () => {
  await new Promise((resolve) => setImmediate(resolve));
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test.beforeEach(() => {
  fallback.clearAllModelLockouts();
  providers.invalidateCoolingOptOutCache?.();
});

async function seed(
  provider: string,
  disableCooling: boolean,
  extra: Record<string, unknown> = {}
) {
  const conn = (await providers.createProviderConnection({
    provider,
    authType: provider === "codex" ? "oauth" : "apikey",
    ...(provider === "codex" ? { accessToken: "synthetic" } : { apiKey: `sk-${Math.random()}` }),
    isActive: true,
    testStatus: "active",
    providerSpecificData: { disableCooling, quotaPreflightEnabled: false, ...extra },
  })) as { id: string };
  providers.invalidateCoolingOptOutCache?.();
  return conn;
}

test("model lockout APIs never lock an opted-out connection; others still lock", async () => {
  const off = await seed("openai-compatible-x", true);
  const on = await seed("openai-compatible-x", false);
  for (const conn of [off, on]) {
    fallback.lockModel("openai-compatible-x", conn.id, "m1", "rate_limit", 60_000);
    fallback.lockExactModel("openai-compatible-x", conn.id, "m2", "server_error", 60_000);
    fallback.recordModelLockoutFailure(
      "openai-compatible-x",
      conn.id,
      "m3",
      "rate_limit",
      429,
      60_000
    );
  }
  for (const model of ["m1", "m2", "m3"]) {
    assert.equal(fallback.isModelLocked("openai-compatible-x", off.id, model), false, model);
    assert.equal(fallback.getModelLockoutInfo("openai-compatible-x", off.id, model), null, model);
    assert.equal(fallback.isModelLocked("openai-compatible-x", on.id, model), true, model);
  }
  const result = fallback.recordModelLockoutFailure(
    "openai-compatible-x",
    off.id,
    "m4",
    "rate_limit",
    429,
    60_000
  );
  assert.equal(result.cooldownMs, 0);
});

test("setConnectionRateLimitUntil is a no-op for an opted-out connection", async () => {
  const off = await seed("glm", true);
  const on = await seed("glm", false);
  providers.setConnectionRateLimitUntil(off.id, Date.now() + 60_000);
  providers.setConnectionRateLimitUntil(on.id, Date.now() + 60_000);
  assert.equal(providers.isConnectionRateLimited(off.id), false);
  assert.equal(providers.isConnectionRateLimited(on.id), true);
});

test("any updateProviderConnection writer cannot park an opted-out connection", async () => {
  const off = await seed("glm", true);
  const until = new Date(Date.now() + 3_600_000).toISOString();
  await providers.updateProviderConnection(off.id, {
    testStatus: "unavailable",
    rateLimitedUntil: until,
    backoffLevel: 3,
    lastError: "M365 throttle",
    errorCode: 429,
  });
  const after = (await providers.getProviderConnectionById(off.id)) as Record<string, unknown>;
  assert.ok(!after.rateLimitedUntil);
  assert.equal(after.testStatus, "active");
  assert.ok(!after.backoffLevel);
  assert.equal(after.lastError, "M365 throttle", "the failure stays visible to the operator");

  // Terminal states still apply.
  await providers.updateProviderConnection(off.id, { testStatus: "expired" });
  const expired = (await providers.getProviderConnectionById(off.id)) as Record<string, unknown>;
  assert.equal(expired.testStatus, "expired");
});

test("Claude extra-usage spend guard is policy, not cooling: kept under disableCooling", async () => {
  const off = await seed("claude", true);
  const until = new Date(Date.now() + 3_600_000).toISOString();
  await providers.updateProviderConnection(off.id, {
    testStatus: "unavailable",
    rateLimitedUntil: until,
    lastErrorSource: "extra_usage",
    lastErrorType: "quota_exhausted",
  });
  const after = (await providers.getProviderConnectionById(off.id)) as Record<string, unknown>;
  assert.equal(after.testStatus, "unavailable");
  assert.equal(after.rateLimitedUntil, until);
});

test("enabling the flag clears a cooldown that was already persisted", async () => {
  const conn = await seed("glm", false);
  await providers.updateProviderConnection(conn.id, {
    testStatus: "unavailable",
    rateLimitedUntil: new Date(Date.now() + 3_600_000).toISOString(),
  });
  await providers.updateProviderConnection(conn.id, {
    providerSpecificData: { disableCooling: true },
  });
  const after = (await providers.getProviderConnectionById(conn.id)) as Record<string, unknown>;
  assert.ok(!after.rateLimitedUntil);
  assert.equal(after.testStatus, "active");
});

test("startup sweep clears transient cooling on opted-out rows only", async () => {
  const off = await seed("glm", false);
  const on = await seed("glm", false);
  for (const conn of [off, on]) {
    providers.setConnectionRateLimitUntil(conn.id, Date.now() + 60_000);
  }
  // Flip the flag directly in SQLite, as an older build would have left it.
  core
    .getDbInstance()
    .prepare(
      "UPDATE provider_connections SET provider_specific_data = json_set(provider_specific_data, '$.disableCooling', json('true')), test_status = 'unavailable' WHERE id = ?"
    )
    .run(off.id);
  const { cleared } = providers.clearCoolingForOptedOutConnections();
  assert.ok(cleared >= 1);
  assert.equal(providers.isConnectionRateLimited(off.id), false);
  assert.equal(providers.isConnectionRateLimited(on.id), true);
  const after = (await providers.getProviderConnectionById(off.id)) as Record<string, unknown>;
  assert.equal(after.testStatus, "active");
});

test("Codex 429 on an opted-out account: no child cooldown, no model lock, error recorded", async () => {
  const off = await seed("codex", true);
  const result = await auth.markAccountUnavailable(
    off.id,
    429,
    "You've hit your usage limit. Try again in 2 hours.",
    "codex",
    "gpt-5.4"
  );
  assert.equal(result.shouldFallback, true);
  assert.equal(result.cooldownMs, 0);
  const after = (await providers.getProviderConnectionById(off.id)) as Record<string, unknown>;
  const psd = (after.providerSpecificData ?? {}) as Record<string, unknown>;
  assert.equal(psd.codexScopeRateLimitedUntil, undefined);
  assert.equal(Number(after.errorCode), 429);
  assert.ok(!after.rateLimitedUntil);
  assert.equal(fallback.isModelLocked("codex", off.id, "gpt-5.4"), false);
  const creds = await auth.getProviderCredentials("codex", null, off.id, "gpt-5.4");
  assert.equal(creds?.connectionId, off.id);
  creds?.releaseOAuthSession?.();
});

test("a stale Codex child cooldown is ignored for an opted-out account", () => {
  const until = new Date(Date.now() + 3_600_000).toISOString();
  const connection = (disableCooling: boolean) =>
    ({
      id: "c1",
      provider: "codex",
      providerSpecificData: { disableCooling, codexScopeRateLimitedUntil: { codex: until } },
    }) as unknown as Parameters<typeof getCodexChildCooldown>[0];
  assert.equal(getCodexChildCooldown(connection(true), "gpt-5.4"), null);
  assert.equal(getCodexChildCooldown(connection(false), "gpt-5.4"), until);
});

test("connection breaker and combo cooldown tracker never park an opted-out connection", async () => {
  const off = await seed("glm", true);
  const on = await seed("glm", false);
  for (let i = 0; i < 30; i++) {
    for (const conn of [off, on]) {
      cooldownTracker.recordProviderCooldown("glm", conn.id);
    }
  }
  assert.equal(cooldownTracker.isProviderInCooldown("glm", off.id), false);
  assert.equal(cooldownTracker.isProviderInCooldown("glm", on.id), true);

  // Force the connection-scoped breaker OPEN for both, as a stale persisted state would.
  const { getCircuitBreaker } = await import("../../src/shared/utils/circuitBreaker.ts");
  const { connectionCircuitBreakerName } =
    await import("../../open-sse/services/connectionCircuitBreaker.ts");
  for (const conn of [off, on]) {
    const breaker = getCircuitBreaker(connectionCircuitBreakerName("glm", conn.id), {
      failureThreshold: 1,
      resetTimeout: 60_000,
    });
    breaker._onFailure();
  }
  assert.equal(findOpenCircuitBreaker("glm", off.id), null);
  assert.equal(findOpenCircuitBreaker("glm", on.id)?.scope, "connection");
  assert.equal(fallback.isProviderInCooldown("glm", off.id), false);
  assert.equal(fallback.isProviderInCooldown("glm", on.id), true);
});

test("enabling the opt-out drops an account semaphore block written before it", async () => {
  const semaphore = await import("../../open-sse/services/accountSemaphore.ts");
  const conn = await seed("glm", false);
  const key = semaphore.buildAccountSemaphoreKey({ provider: "glm", accountKey: conn.id });
  semaphore.markBlocked(key, 60_000);
  assert.ok(semaphore.getStats()[key]?.blockedUntil, "precondition: the account is blocked");

  await providers.updateProviderConnection(conn.id, {
    providerSpecificData: { disableCooling: true },
  });
  assert.equal(semaphore.getStats()[key]?.blockedUntil ?? null, null);
});

test("enabling the opt-out notifies engine listeners once, disabling does not", async () => {
  const { onCoolingOptOutEnabled } = await import("../../open-sse/services/coolingOptOut.ts");
  const conn = await seed("glm", false);
  const seen: string[] = [];
  const off = onCoolingOptOutEnabled((id) => seen.push(id));
  try {
    await providers.updateProviderConnection(conn.id, {
      providerSpecificData: { disableCooling: true },
    });
    await providers.updateProviderConnection(conn.id, { lastError: "unrelated edit" });
    await providers.updateProviderConnection(conn.id, {
      providerSpecificData: { disableCooling: false },
    });
  } finally {
    off();
  }
  assert.deepEqual(seen, [conn.id]);
});

test("a stale cached 'not opted out' verdict cannot persist a cooldown after the flag is set", async () => {
  const conn = await seed("glm", false);
  // Prime the 2s cache with `false`.
  assert.equal(providers.isConnectionCoolingDisabled(conn.id), false);
  await providers.updateProviderConnection(conn.id, {
    providerSpecificData: { disableCooling: true },
  });
  providers.setConnectionRateLimitUntil(conn.id, Date.now() + 60_000);
  assert.equal(providers.isConnectionRateLimited(conn.id), false);
});

test("enabling the opt-out evicts the connection's limiter (drained reservoir, remembered pause)", async () => {
  const rl = await import("../../open-sse/services/rateLimitManager.ts");
  const conn = await seed("openai", false);
  rl.enableRateLimitProtection(conn.id);
  // A response reporting an exhausted window drains this connection's limiter reservoir.
  rl.updateFromHeaders(
    "openai",
    conn.id,
    {
      "x-ratelimit-limit-requests": "10",
      "x-ratelimit-remaining-requests": "0",
      "x-ratelimit-reset-requests": "60s",
    },
    200,
    "gpt-4.1"
  );
  const before = await rl.__getLimiterStateForTests("openai", conn.id, "gpt-4.1");
  assert.equal(before?.reservoir, 0, "precondition: the reservoir is drained");

  await providers.updateProviderConnection(conn.id, {
    providerSpecificData: { disableCooling: true },
  });
  assert.equal(
    await rl.__getLimiterStateForTests("openai", conn.id, "gpt-4.1"),
    null,
    "the next request must build a fresh limiter"
  );
  rl.disableRateLimitProtection(conn.id);
});

test("an opted-out connection still learns rate-limit headers from a 2xx response", async () => {
  // Review of #21835: 2xx x-ratelimit-* headers pace requests before a 429, so the
  // opt-out must not stop the limiter from learning them; it only skips upstream pauses.
  const rl = await import("../../open-sse/services/rateLimitManager.ts");
  const conn = await seed("openai", true);
  rl.enableRateLimitProtection(conn.id);
  try {
    rl.updateFromHeaders(
      "openai",
      conn.id,
      {
        "x-ratelimit-limit-requests": "10",
        "x-ratelimit-remaining-requests": "0",
        "x-ratelimit-reset-requests": "60s",
      },
      200,
      "gpt-4.1-mini"
    );
    const state = await rl.__getLimiterStateForTests("openai", conn.id, "gpt-4.1-mini");
    assert.equal(state?.reservoir, 0, "the 2xx headers must still pace the connection");
  } finally {
    rl.disableRateLimitProtection(conn.id);
  }
});

test("lockModelIfPerModelQuota reports false when the opt-out skips the lock", async () => {
  const off = await seed("gemini", true);
  const on = await seed("gemini", false);
  const lock = (id: string) =>
    fallback.lockModelIfPerModelQuota("gemini", id, "gemini-2.5-pro", "quota_exhausted", 60_000);
  assert.equal(lock(off.id), false, "no lock was written, so the caller must not act as if it was");
  assert.equal(fallback.isModelLocked("gemini", off.id, "gemini-2.5-pro"), false);
  assert.equal(lock(on.id), true);
  assert.equal(fallback.isModelLocked("gemini", on.id, "gemini-2.5-pro"), true);
});

test("a model-scoped quota error on an opted-out per-model-quota connection never parks it as terminal", async () => {
  // lockModelIfPerModelQuota now reports false for an opted-out connection. chatCore's
  // QUOTA_EXHAUSTED chain must not read that as "account quota exhausted": a per-model
  // quota provider answers a model-scoped refusal, never an account verdict.
  const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
  const conn = await seed("gemini", true);
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    Response.json({ error: { message: "payment required" } }, { status: 402 })) as typeof fetch;
  const body = {
    model: "gemini-2.5-pro",
    max_tokens: 20,
    messages: [{ role: "user", content: "hi" }],
  };
  try {
    await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: "gemini", model: "gemini-2.5-pro", extendedContext: false },
      credentials: { apiKey: "sk-optout-402", connectionId: conn.id, providerSpecificData: {} },
      connectionId: conn.id,
      log: { debug() {}, info() {}, warn() {}, error() {} },
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json" }),
      },
      userAgent: "test-client/1.0",
    } as never);
  } finally {
    globalThis.fetch = originalFetch;
  }
  const after = (await providers.getProviderConnectionById(conn.id)) as Record<string, unknown>;
  assert.notEqual(after.testStatus, "credits_exhausted");
  assert.equal(after.isActive, true);
  assert.equal(Number(after.errorCode), 402, "the failure stays visible to the operator");
  assert.equal(fallback.isModelLocked("gemini", conn.id, "gemini-2.5-pro"), false);
});

// Review of #21835: the opt-out covers transient cooling only. Terminal account states
// and the account verification gates must still take an opted-out connection out.
async function selectableId(provider: string, connectionId: string) {
  const credentials = await auth.getProviderCredentials(provider, null, [connectionId]);
  return credentials && "connectionId" in credentials ? credentials.connectionId : undefined;
}

for (const [status, errorText, terminal] of [
  [401, "invalid api key", "expired"],
  [403, "Your account has been disabled", "banned"],
] as const) {
  test(`a terminal ${status} still marks an opted-out connection ${terminal}`, async () => {
    const off = await seed("openai", true);
    const result = await auth.markAccountUnavailable(
      off.id,
      status,
      errorText,
      "openai",
      "gpt-4.1"
    );
    assert.equal(result.shouldFallback, true);
    const after = (await providers.getProviderConnectionById(off.id)) as Record<string, unknown>;
    assert.equal(after.testStatus, terminal);
    assert.equal(await selectableId("openai", off.id), undefined, "routing must skip it");
  });
}

test("exhausted credits (402) still park an opted-out connection", async () => {
  const off = await seed("openai", true);
  await auth.markAccountUnavailable(off.id, 402, "payment required", "openai", "gpt-4.1");
  const after = (await providers.getProviderConnectionById(off.id)) as Record<string, unknown>;
  assert.equal(after.testStatus, "credits_exhausted");
  assert.equal(await selectableId("openai", off.id), undefined);
});

test("an Antigravity verification challenge still pauses an opted-out connection", async () => {
  const off = (await providers.createProviderConnection({
    provider: "agy",
    authType: "oauth",
    accessToken: "access-token",
    refreshToken: "refresh-token",
    expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
    email: `agy-optout-${Math.random().toString(36).slice(2)}@example.com`,
    isActive: true,
    testStatus: "active",
    providerSpecificData: { projectId: "proj-1", disableCooling: true },
  })) as { id: string };
  providers.invalidateCoolingOptOutCache?.();
  assert.equal(await selectableId("agy", off.id), off.id, "precondition: selectable");

  await auth.markAccountUnavailable(
    off.id,
    403,
    "Permission denied",
    "agy",
    "gemini-3.5-flash-lite",
    null,
    {
      upstreamErrorBody: { error: { details: [{ reason: "VALIDATION_REQUIRED" }] } },
    }
  );
  const after = (await providers.getProviderConnectionById(off.id)) as Record<string, unknown>;
  const psd = (after.providerSpecificData ?? {}) as Record<string, unknown>;
  assert.ok(psd.verificationCooldownUntil, "the verification pause is recorded");
  assert.equal(await selectableId("agy", off.id), undefined, "routing must skip it until verified");
});

test("disableCooling never bypasses an active cross-key model cooldown (#23010)", async () => {
  // The opt-out covers this connection's own cooling. A cross-key cooldown is a
  // provider+model verdict built from other keys failing, like the provider breaker,
  // so it still applies to an opted-out connection.
  const crossKey = await import("../../open-sse/services/accountFallback/crossKeyModelCooldown.ts");
  const off = await seed("openai", true);
  const previous = process.env.OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED;
  process.env.OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED = "true";
  crossKey.resetCrossKeyModelCooldowns();
  try {
    for (const connectionId of ["sibling-key-a", "sibling-key-b"]) {
      crossKey.recordCrossKeyModelFailure({
        provider: "openai",
        connectionId,
        model: "gpt-4.1",
        status: 503,
      });
    }
    assert.equal(fallback.isModelLocked("openai", off.id, "gpt-4.1"), true);
    const info = fallback.getModelLockoutInfo("openai", off.id, "gpt-4.1");
    assert.equal(info?.reason, crossKey.CROSS_KEY_MODEL_COOLDOWN_REASON);
    assert.ok((info?.remainingMs ?? 0) > 0);

    // The connection's own model lockouts are still skipped.
    fallback.lockModel("openai", off.id, "gpt-4.1-mini", "rate_limit", 60_000);
    assert.equal(fallback.isModelLocked("openai", off.id, "gpt-4.1-mini"), false);
    assert.equal(fallback.getModelLockoutInfo("openai", off.id, "gpt-4.1-mini"), null);
  } finally {
    if (previous === undefined) delete process.env.OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED;
    else process.env.OMNIROUTE_CROSS_KEY_MODEL_COOLDOWN_ENABLED = previous;
    crossKey.resetCrossKeyModelCooldowns();
  }
});
