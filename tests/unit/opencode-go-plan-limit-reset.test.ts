import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-go-plan-limit-"));
process.env.DATA_DIR = TEST_DATA_DIR;
// Pinned before the imports: the allowlist is read at module load, and an inherited
// "none" would let this test pass without the fix.
process.env.OMNIROUTE_EGRESS_IP_LOCK_PROVIDERS = "opencode-go,opencode-cli";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const proxyLogger = await import("../../src/lib/proxyLogger.ts");
const auth = await import("../../src/sse/services/auth.ts");
const { checkFallbackError } = await import("../../open-sse/services/accountFallback.ts");
const { parseUpstreamError, createErrorResult } = await import("../../open-sse/utils/error.ts");

const SHARED_EGRESS_IP = "198.51.100.42";
const MINUTE_MS = 60_000;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

const planLimitText = (window: string) =>
  `OpenCode Go usage limit reached (${window}). To keep going now, an owner or admin can ` +
  "turn on Use balance at https://opencode.ai/console/example/go " +
  "(it switches back to your Go allowance when the limit resets).";

async function seedConnection(): Promise<string> {
  const conn = await providersDb.createProviderConnection({
    provider: "opencode-go",
    authType: "apikey",
    apiKey: `key-${Math.random().toString(36).slice(2)}`,
    isActive: true,
    testStatus: "active",
  });
  const id = String(conn.id);
  proxyLogger.logProxyEvent({
    targetUrl: "https://api.example.test/v1/chat",
    egressIp: SHARED_EGRESS_IP,
    connectionId: id,
    provider: "opencode-go",
    status: "success",
  });
  proxyLogger.flushProxyLogsSync();
  return id;
}

/** Same steps as a live request: parse the upstream 429, rebuild it, then cool the account. */
async function failWith(connectionId: string, window: string, retryAfterSeconds?: number) {
  const parsed = await parseUpstreamError(
    new Response(JSON.stringify({ error: { message: planLimitText(window) } }), {
      status: 429,
      headers: retryAfterSeconds ? { "retry-after": String(retryAfterSeconds) } : {},
    }),
    "opencode-go"
  );
  const result = createErrorResult(429, parsed.message, parsed.retryAfterMs);
  return auth.markAccountUnavailable(
    connectionId,
    429,
    result.rawMessage,
    "opencode-go",
    "model-x",
    null,
    { headers: result.response.headers }
  );
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const CASES = [
  {
    name: "monthly limit with a Retry-After header",
    window: "monthly, resets in 9d 7h",
    retryAfterSeconds: (9 * DAY_MS + 7 * HOUR_MS) / 1000,
    expectedMs: 9 * DAY_MS + 7 * HOUR_MS,
  },
  {
    name: "monthly limit without a header",
    window: "monthly, resets in 9d 7h",
    expectedMs: 9 * DAY_MS + 7 * HOUR_MS,
  },
  {
    name: "5-hour limit without a header",
    window: "5-hour, resets in 3h 34m",
    expectedMs: 3 * HOUR_MS + 34 * MINUTE_MS,
  },
];

for (const { name, window, retryAfterSeconds, expectedMs } of CASES) {
  test(`OpenCode Go ${name} cools only that account, until the stated reset`, async () => {
    const db = core.getDbInstance();
    db.exec("DELETE FROM provider_connections");
    db.exec("DELETE FROM proxy_logs");
    const failing = await seedConnection();
    const sibling = await seedConnection();

    const before = Date.now();
    const result = await failWith(failing, window, retryAfterSeconds);
    assert.equal(result.shouldFallback, true);

    const a = await providersDb.getProviderConnectionById(failing);
    const b = await providersDb.getProviderConnectionById(sibling);
    const cooledForMs = new Date(String(a!.rateLimitedUntil)).getTime() - before;
    assert.ok(
      Math.abs(cooledForMs - expectedMs) < MINUTE_MS,
      `cooled for ${cooledForMs} ms, upstream said ${expectedMs} ms`
    );
    assert.equal(a!.lastError, "Account quota exhausted (opencode-go)");

    assert.equal(b!.testStatus, "active", "the other account has its own plan limit");
    assert.ok(!b!.rateLimitedUntil, "the other account must not be cooled down");
  });
}

// The live 429 body carries `type: "GoUsageLimitError"`, which is also a typed account cap.
// The plan-limit check must answer first, or the stated reset and the account scope are lost.
test("OpenCode Go typed plan-limit 429 (GoUsageLimitError) still cools only that account, until the stated reset", async () => {
  const db = core.getDbInstance();
  db.exec("DELETE FROM provider_connections");
  db.exec("DELETE FROM proxy_logs");
  const failing = await seedConnection();
  const sibling = await seedConnection();

  const before = Date.now();
  const parsed = await parseUpstreamError(
    new Response(
      JSON.stringify({
        error: {
          type: "GoUsageLimitError",
          message: planLimitText("monthly, resets in 9d 7h"),
        },
      }),
      { status: 429 }
    ),
    "opencode-go"
  );
  const errorResult = createErrorResult(429, parsed.message, parsed.retryAfterMs);
  const result = await auth.markAccountUnavailable(
    failing,
    429,
    errorResult.rawMessage,
    "opencode-go",
    "model-x",
    null,
    {
      headers: errorResult.response.headers,
      structuredError: { type: "GoUsageLimitError" },
    }
  );
  assert.equal(result.shouldFallback, true);

  const a = await providersDb.getProviderConnectionById(failing);
  const b = await providersDb.getProviderConnectionById(sibling);
  const expectedMs = 9 * DAY_MS + 7 * HOUR_MS;
  const cooledForMs = new Date(String(a!.rateLimitedUntil)).getTime() - before;
  assert.ok(
    Math.abs(cooledForMs - expectedMs) < MINUTE_MS,
    `cooled for ${cooledForMs} ms, upstream said ${expectedMs} ms`
  );
  assert.equal(a!.lastError, "Account quota exhausted (opencode-go)");

  assert.equal(b!.testStatus, "active", "the other account has its own plan limit");
  assert.ok(!b!.rateLimitedUntil, "the other account must not be cooled down");
});

test("an OpenCode Go plan-limit reset beyond 30 days is capped at 30 days", async () => {
  const db = core.getDbInstance();
  db.exec("DELETE FROM provider_connections");
  db.exec("DELETE FROM proxy_logs");
  const failing = await seedConnection();

  const before = Date.now();
  const result = await failWith(failing, "monthly, resets in 99d 23h");
  assert.equal(result.shouldFallback, true);

  const a = await providersDb.getProviderConnectionById(failing);
  const expectedMs = 30 * DAY_MS;
  const cooledForMs = new Date(String(a!.rateLimitedUntil)).getTime() - before;
  assert.ok(
    Math.abs(cooledForMs - expectedMs) < MINUTE_MS,
    `cooled for ${cooledForMs} ms, cap is ${expectedMs} ms`
  );
});

test("the plan-limit text gets no connection scope on another provider", () => {
  const other = checkFallbackError(
    429,
    planLimitText("monthly, resets in 9d 7h"),
    0,
    "model-x",
    "openai"
  );
  assert.equal(other.ruleScope, undefined);
});
