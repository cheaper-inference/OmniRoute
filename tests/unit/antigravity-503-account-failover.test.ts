/**
 * Antigravity answers 503 "No capacity available for model" with a RetryInfo delay of
 * up to ~60s. The executor used to wait that out on the same account (up to 3 times),
 * so a request took 60-76s even while a second connected account had capacity. With
 * another account available the executor now hands the 503 straight back, and chat.ts
 * moves the request to that account. With no other account it still waits and retries.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ag-503-failover-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "test-antigravity-503-failover";
process.env.ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED = "true";

const { AntigravityExecutor } = await import("../../open-sse/executors/antigravity.ts");
const { seedAntigravityIdeVersionCache, clearAntigravityVersionCaches } =
  await import("../../open-sse/services/antigravityVersion.ts");
const { hasAlternateAntigravityAccount } =
  await import("../../src/sse/handlers/chat/antigravityAccountFailover.ts");
const { clearAllModelLockouts, recordModelLockoutFailure } =
  await import("../../open-sse/services/accountFallback.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const core = await import("../../src/lib/db/core.ts");
const quotaCache = await import("../../src/domain/quotaCache.ts");
const readCache = await import("../../src/lib/db/readCache.ts");

test.after(() => {
  clearAntigravityVersionCaches();
  clearAllModelLockouts();
  quotaCache.__clearForTests();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// Google's capacity 503 (RetryInfo shortened to keep the no-failover case fast).
function capacity503(retryDelay = "0.01s"): Response {
  return new Response(
    JSON.stringify({
      error: {
        code: 503,
        message: "No capacity available for model gemini-3.1-flash-lite on the server",
        status: "UNAVAILABLE",
        details: [
          {
            "@type": "type.googleapis.com/google.rpc.ErrorInfo",
            reason: "MODEL_CAPACITY_EXHAUSTED",
            domain: "cloudcode-pa.googleapis.com",
          },
          { "@type": "type.googleapis.com/google.rpc.RetryInfo", retryDelay },
        ],
      },
    }),
    { status: 503, headers: { "Content-Type": "application/json" } }
  );
}

function okSSE(): Response {
  return new Response(
    'data: {"response":{"candidates":[{"content":{"parts":[{"text":"OK"}]},"finishReason":"STOP"}]}}\n\n',
    { status: 200, headers: { "Content-Type": "text/event-stream" } }
  );
}

const silentLog = { debug() {}, info() {}, warn() {}, error() {} };
const baseInput = {
  model: "antigravity/gemini-3.1-flash-lite",
  body: { request: { contents: [{ role: "user", parts: [{ text: "hi" }] }] } },
  stream: false,
  credentials: { accessToken: "token", projectId: "project-1", connectionId: "acct-a" },
  log: silentLog,
};

async function runWithUpstream(
  responses: Array<() => Response>,
  accountFailoverAvailable: boolean
) {
  const executor = new AntigravityExecutor();
  executor.config = { ...executor.config, baseUrls: ["https://daily-cloudcode-pa.googleapis.com"] };
  seedAntigravityIdeVersionCache("2.1.1");
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = (async () => {
    const next = responses[Math.min(calls, responses.length - 1)];
    calls += 1;
    return next();
  }) as typeof fetch;
  try {
    const result = await executor.execute({ ...baseInput, accountFailoverAvailable });
    return { status: result.response.status, calls };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("with another account available, a capacity 503 is returned at once without waiting", async () => {
  const started = Date.now();
  // Google asks for a 59s wait; failover must not honour it on this account.
  const { status, calls } = await runWithUpstream([() => capacity503("59s"), okSSE], true);
  assert.equal(status, 503);
  assert.equal(calls, 1, "the 503 must not be retried on the same account");
  assert.ok(Date.now() - started < 5000, "must not wait out Google's retry delay");
});

test("without another account, the 503 is still retried on the same account", async () => {
  const { status, calls } = await runWithUpstream([() => capacity503(), okSSE], false);
  assert.equal(status, 200);
  assert.equal(calls, 2);
});

test("a 429 is handled exactly as before, with or without another account", async () => {
  const rateLimited = () =>
    new Response(
      JSON.stringify({ error: { code: 429, message: "Too many requests, retry in 0.01s" } }),
      { status: 429, headers: { "Content-Type": "application/json" } }
    );
  const withFailover = await runWithUpstream([rateLimited, okSSE], true);
  const without = await runWithUpstream([rateLimited, okSSE], false);
  assert.deepEqual(withFailover, without);
});

test("a capacity 503 whose body is larger than the error-body cap is treated as any other 503", async () => {
  // The reason sits at the start of the body, but the body runs past the 64 KiB cap: the
  // executor reads only up to the cap, so it does not count as a capacity answer.
  const oversized = () => {
    const body = {
      error: {
        code: 503,
        status: "UNAVAILABLE",
        details: [
          {
            "@type": "type.googleapis.com/google.rpc.ErrorInfo",
            reason: "MODEL_CAPACITY_EXHAUSTED",
          },
          { "@type": "type.googleapis.com/google.rpc.RetryInfo", retryDelay: "0.01s" },
        ],
        message: "x".repeat(70 * 1024),
      },
    };
    return new Response(JSON.stringify(body), {
      status: 503,
      headers: { "Content-Type": "application/json" },
    });
  };
  const withFailover = await runWithUpstream([oversized, okSSE], true);
  const without = await runWithUpstream([oversized, okSSE], false);
  assert.deepEqual(withFailover, without);
  assert.deepEqual(withFailover, { status: 200, calls: 2 });
});

test("a 503 whose body cannot be read is treated as any other 503", async () => {
  const unreadable = () =>
    new Response(
      new ReadableStream({
        pull(controller) {
          controller.error(new Error("body read failed"));
        },
      }),
      { status: 503, headers: { "Content-Type": "application/json" } }
    );
  const withFailover = await runWithUpstream([unreadable, okSSE], true);
  const without = await runWithUpstream([unreadable, okSSE], false);
  assert.deepEqual(withFailover, without);
});

test("hasAlternateAntigravityAccount: only an eligible, different account counts", async () => {
  const a = await providersDb.createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    name: "a",
    email: "a@example.com",
    accessToken: "t-a",
    isActive: true,
  });
  const b = await providersDb.createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    name: "b",
    email: "b@example.com",
    accessToken: "t-b",
    isActive: true,
  });
  const base = {
    provider: "antigravity",
    model: "gemini-3.1-flash-lite",
    connectionId: a.id,
    excludedConnectionIds: [] as string[],
    allowedConnections: null,
    pinned: false,
  };

  assert.equal(await hasAlternateAntigravityAccount(base), true);
  // Another provider, a pinned request, or an already-tried sibling: no failover.
  assert.equal(await hasAlternateAntigravityAccount({ ...base, provider: "codex" }), false);
  assert.equal(await hasAlternateAntigravityAccount({ ...base, pinned: true }), false);
  assert.equal(
    await hasAlternateAntigravityAccount({ ...base, excludedConnectionIds: [b.id] }),
    false
  );
  // The API key may not use the sibling.
  assert.equal(
    await hasAlternateAntigravityAccount({ ...base, allowedConnections: [a.id] }),
    false
  );
  // The sibling is locked out for this model.
  recordModelLockoutFailure(
    "antigravity",
    b.id,
    "gemini-3.1-flash-lite",
    "model_capacity",
    503,
    60_000
  );
  assert.equal(await hasAlternateAntigravityAccount(base), false);
  clearAllModelLockouts();
  // The sibling is cooling down.
  await providersDb.updateProviderConnection(b.id, {
    rateLimitedUntil: new Date(Date.now() + 60_000).toISOString(),
  });
  assert.equal(await hasAlternateAntigravityAccount(base), false);
  // A sibling credential selection would never pick (expired, banned, out of credits)
  // does not count either, so the request keeps waiting on its only usable account.
  await providersDb.updateProviderConnection(b.id, { rateLimitedUntil: null });
  assert.equal(await hasAlternateAntigravityAccount(base), true);
  for (const testStatus of ["expired", "banned", "credits_exhausted"]) {
    await providersDb.updateProviderConnection(b.id, { testStatus });
    assert.equal(await hasAlternateAntigravityAccount(base), false, testStatus);
  }
});

test("hasAlternateAntigravityAccount: false while ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED is off", async () => {
  const create = (name: string) =>
    providersDb.createProviderConnection({
      provider: "antigravity",
      authType: "oauth",
      name,
      email: `${name}@example.com`,
      accessToken: `t-${name}`,
      isActive: true,
    });
  const current = await create("flag-current");
  const sibling = await create("flag-sibling");
  const input = {
    provider: "antigravity",
    model: "gemini-3.1-flash-lite",
    connectionId: current.id,
    excludedConnectionIds: [] as string[],
    allowedConnections: [current.id, sibling.id],
    pinned: false,
  };
  try {
    process.env.ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED = "false";
    assert.equal(await hasAlternateAntigravityAccount(input), false, "flag off");
    delete process.env.ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED;
    assert.equal(await hasAlternateAntigravityAccount(input), false, "flag unset");
  } finally {
    process.env.ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED = "true";
  }
  assert.equal(await hasAlternateAntigravityAccount(input), true, "flag on");
});

test("hasAlternateAntigravityAccount: a sibling credential selection would reject does not count", async () => {
  const model = "gemini-3.1-flash-lite";
  const create = (name: string, providerSpecificData: Record<string, unknown> = {}) =>
    providersDb.createProviderConnection({
      provider: "antigravity",
      authType: "oauth",
      name,
      email: `${name}@example.com`,
      accessToken: `t-${name}`,
      isActive: true,
      providerSpecificData,
    });
  const current = await create("eligibility-current");
  // A new sibling per case; the request is scoped to the current account and that sibling,
  // so rows from other cases and tests cannot answer.
  const check = async (
    label: string,
    providerSpecificData: Record<string, unknown>,
    seedQuota?: (id: string) => void
  ) => {
    const sibling = await create(`eligibility-${label}`, providerSpecificData);
    seedQuota?.(sibling.id);
    return hasAlternateAntigravityAccount({
      provider: "antigravity",
      model,
      connectionId: current.id,
      excludedConnectionIds: [],
      allowedConnections: [current.id, sibling.id],
      pinned: false,
    });
  };

  quotaCache.__clearForTests();
  assert.equal(await check("eligible", {}), true, "eligible sibling");
  // The sibling excludes the requested model.
  assert.equal(await check("excluded", { excludedModels: [model] }), false, "model excluded");
  // The sibling's own usage cutoff blocks it.
  assert.equal(
    await check(
      "policy",
      {
        limitPolicy: { enabled: true, thresholdPercent: 90, windows: ["claude-opus-4-6-thinking"] },
      },
      (id) =>
        quotaCache.setQuotaCache(id, "antigravity", {
          "claude-opus-4-6-thinking": { remainingPercentage: 5, resetAt: null },
        })
    ),
    false,
    "quota policy blocked"
  );
  // The sibling has no quota left for the requested model.
  assert.equal(
    await check("exhausted", {}, (id) =>
      quotaCache.setQuotaCache(id, "antigravity", {
        [model]: { remainingPercentage: 0, resetAt: null },
      })
    ),
    false,
    "quota exhausted"
  );
  // The sibling waits on a Google account verification.
  assert.equal(
    await check("verification", {
      verificationCooldownUntil: new Date(Date.now() + 60_000).toISOString(),
    }),
    false,
    "verification cooldown"
  );
});

test("hasAlternateAntigravityAccount: with the flag off, no connection row is read", async () => {
  const create = (name: string) =>
    providersDb.createProviderConnection({
      provider: "antigravity",
      authType: "oauth",
      name,
      email: `${name}@example.com`,
      accessToken: `t-${name}`,
      isActive: true,
    });
  const current = await create("reads-current");
  const sibling = await create("reads-sibling");
  const input = {
    provider: "antigravity",
    model: "gemini-3.1-flash-lite",
    connectionId: current.id,
    excludedConnectionIds: [] as string[],
    allowedConnections: [current.id, sibling.id],
    pinned: false,
  };
  // Count SQLite statements that read provider_connections; drop the read caches first so a
  // lookup cannot be served from memory.
  const db = core.getDbInstance() as unknown as { prepare: (sql: string) => unknown };
  const originalPrepare = db.prepare;
  let connectionReads = 0;
  db.prepare = function (sql: string) {
    if (/FROM provider_connections/i.test(sql)) connectionReads += 1;
    return originalPrepare.call(this, sql);
  };
  try {
    process.env.ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED = "false";
    readCache.invalidateDbCache("connections");
    const flagOff = await hasAlternateAntigravityAccount(input);
    assert.equal(connectionReads, 0, "flag off: no connection read");
    assert.equal(flagOff, false);
    // Control: the same call with the flag on does read, so the counter sees the lookup.
    process.env.ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED = "true";
    readCache.invalidateDbCache("connections");
    assert.equal(await hasAlternateAntigravityAccount(input), true);
    assert.ok(connectionReads > 0, "flag on: the lookup reads connections");
  } finally {
    db.prepare = originalPrepare;
    process.env.ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED = "true";
  }
});

test("chat.ts treats a managed-lease request as pinned for the Antigravity failover lookup", () => {
  // A managed lease holds one account for the request (the lease fence refuses any other), so
  // it must never get accountFailoverAvailable.
  const source = fs.readFileSync(
    path.join(import.meta.dirname, "../../src/sse/handlers/chat.ts"),
    "utf8"
  );
  const call = source.indexOf("hasAlternateAntigravityAccount({");
  assert.ok(call > 0, "chat.ts calls hasAlternateAntigravityAccount");
  const args = source.slice(call, source.indexOf("});", call));
  const pinned = args.slice(args.indexOf("pinned:"));
  assert.match(pinned, /runtimeOptions\.managedLease/);
});

test("with another account available, a 503 without the capacity reason keeps the same-account retry", async () => {
  const unavailable = () =>
    new Response(
      JSON.stringify({
        error: {
          code: 503,
          message: "The service is currently unavailable.",
          status: "UNAVAILABLE",
          details: [{ "@type": "type.googleapis.com/google.rpc.RetryInfo", retryDelay: "0.01s" }],
        },
      }),
      { status: 503, headers: { "Content-Type": "application/json" } }
    );
  const { status, calls } = await runWithUpstream([unavailable, okSSE], true);
  assert.equal(status, 200);
  assert.equal(calls, 2, "only a capacity 503 is handed back for another account");
});

test("same-account stream recovery never hands a 503 back for account failover", () => {
  // runUpstreamStream reopens the stream on the SAME account; it has no account fallback,
  // so a capacity 503 there must keep the executor's wait-and-retry.
  const source = fs.readFileSync(
    path.join(import.meta.dirname, "../../open-sse/handlers/chatCore/executeProviderRequest.ts"),
    "utf8"
  );
  const start = source.indexOf("const runUpstreamStream = async (");
  assert.ok(start > 0, "runUpstreamStream must exist");
  const block = source.slice(start, source.indexOf("executor.execute({", start) + 1200);
  assert.match(block, /accountFailoverAvailable: false,/);
});
