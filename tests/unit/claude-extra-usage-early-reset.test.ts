/**
 * A Claude login that answers 400 "You're out of extra usage" with a spent window is paused until
 * that window resets (#19980). When the week renews ahead of that date, for example with a reset
 * credit, the next usage reading must bring the login back, as it does after a weekly 429 (#17043).
 */
import test from "node:test";
import assert from "node:assert/strict";
import { setTimeout as sleep } from "node:timers/promises";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("claude-extra-usage-early-reset");
const { buildClaudeResponse, buildRequest, handleChat } = harness;
const { resetStorage, settingsDb } = harness;
const providersDb = await import("../../src/lib/db/providers.ts");
const quotaCache = await import("../../src/domain/quotaCache.ts");
const { maybeClearRecoveredQuotaState } = await import("../../src/lib/usage/providerLimits.ts");
const { NOAUTH_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const { claudeUsageWindowsComplete, normalizeClaudeUsageQuotas } =
  await import("../../open-sse/services/usage/claudeQuota.ts");
const { isCompleteUsageReading } = await import("../../src/lib/usage/usageReading.ts");

const OUT_OF_EXTRA_USAGE =
  "You're out of extra usage. Add more at claude.ai/settings/usage and keep going.";
const HOUR = 3_600_000;
const DAY = 24 * HOUR;

type Row = Record<string, unknown> & { id: string; provider: string };

let sends: string[] = [];
let firstIsSpent = true;
let turn = 0;

function stubUpstream() {
  sends = [];
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = input instanceof Request ? input.url : String(input);
    if (!url.includes("/v1/messages")) return Response.json({}, { status: 500 });
    const token = new Headers(init?.headers).get("authorization")?.replace(/^Bearer /, "") ?? "";
    sends.push(token);
    return token === "token-first" && firstIsSpent
      ? Response.json(
          { type: "error", error: { type: "invalid_request_error", message: OUT_OF_EXTRA_USAGE } },
          { status: 400 }
        )
      : buildClaudeResponse("ok", "claude-sonnet-4-5-20250929");
  }) as typeof fetch;
}

/** One usage poll: the cache is written first, then the recovery decision reads the same windows. */
function usage(sessionUsed: number, weeklyUsed: number, weeklyResetsInMs = 3 * DAY) {
  const limit = (kind: string, percent: number, resetsInMs: number) => ({
    kind,
    percent,
    resetsAt: new Date(Date.now() + resetsInMs).toISOString(),
    isActive: percent >= 100,
    severity: percent >= 100 ? "critical" : "normal",
  });
  return normalizeClaudeUsageQuotas({
    limits: [
      limit("session", sessionUsed, 2 * HOUR),
      limit("weekly_all", weeklyUsed, weeklyResetsInMs),
    ],
  });
}

/** A renewed week in the endpoint's field shape, with whatever it says about the session. */
function renewedWeek(session: Record<string, unknown>) {
  const payload = {
    ...session,
    seven_day: { utilization: 0, resets_at: new Date(Date.now() + 7 * DAY).toISOString() },
  };
  return {
    ...normalizeClaudeUsageQuotas(payload),
    quotasComplete: claudeUsageWindowsComplete(payload),
  };
}

async function readRow(id: string): Promise<Row> {
  return (await providersDb.getProviderConnectionById(id)) as Row;
}

async function poll(id: string, reading: ReturnType<typeof usage>): Promise<Row> {
  await sleep(5); // the renewal has to be observed after the refusal, not in the same millisecond
  quotaCache.setQuotaCache(id, "claude", reading.quotas, reading.modelQuotas, {
    complete: isCompleteUsageReading(reading),
  });
  await sleep(5);
  await maybeClearRecoveredQuotaState(await readRow(id), { ...reading });
  return readRow(id);
}

async function login(name: string, priority: number, reading: ReturnType<typeof usage>) {
  const later = new Date(Date.now() + HOUR).toISOString();
  const row = (await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name,
    email: `${name}@example.invalid`,
    priority,
    isActive: true,
    testStatus: "active",
    accessToken: `token-${name}`,
    refreshToken: `refresh-${name}`,
    expiresAt: later,
    tokenExpiresAt: later,
    providerSpecificData: { blockExtraUsage: false },
  })) as Row;
  quotaCache.setQuotaCache(row.id, "claude", reading.quotas, reading.modelQuotas);
  return row.id;
}

async function ask(): Promise<string[]> {
  const from = sends.length;
  const response = await handleChat(
    buildRequest({
      body: {
        model: "claude/claude-sonnet-4-5-20250929",
        stream: false,
        messages: [{ role: "user", content: `turn ${++turn}` }],
      },
    })
  );
  assert.equal(response.status, 200, await response.text());
  return sends.slice(from);
}

/** The pause as #19980 writes it, through the chat route. */
async function pausedLogin(reading = usage(10, 100)): Promise<string> {
  const id = await login("first", 1, reading);
  await login("second", 2, usage(10, 20));
  assert.deepEqual(await ask(), ["token-first", "token-second"]);
  const row = await readRow(id);
  assert.equal(Number(row.errorCode), 400);
  assert.ok(row.rateLimitedUntil, "the refusal pauses the login");
  return id;
}

test.beforeEach(async () => {
  await resetStorage();
  clearAllModelLockouts();
  quotaCache.__clearForTests();
  await settingsDb.updateSettings({ blockedProviders: Object.keys(NOAUTH_PROVIDERS) });
  firstIsSpent = true;
  stubUpstream();
});

test.after(() => harness.cleanup());

for (const [name, resetsInMs] of [
  ["with a new reset date", 7 * DAY],
  ["with the same reset date", 3 * DAY],
] as const) {
  test(`a week renewed early ${name} brings the paused login back`, async () => {
    const id = await pausedLogin();
    assert.deepEqual(await ask(), ["token-second"]);

    firstIsSpent = false;
    const row = await poll(id, usage(0, 0, resetsInMs));
    assert.equal(row.rateLimitedUntil ?? null, null);
    assert.equal(row.testStatus, "active");
    assert.deepEqual(await ask(), ["token-first"]);
  });
}

for (const [name, reading] of [
  ["the week is still spent", () => usage(0, 100)],
  ["the week renews but the session is spent", () => usage(100, 0, 7 * DAY)],
] as const) {
  test(`the login stays paused while ${name}`, async () => {
    const id = await pausedLogin();
    const before = (await readRow(id)).rateLimitedUntil;

    const row = await poll(id, reading());
    assert.equal(row.rateLimitedUntil, before);
    assert.equal(row.testStatus, "unavailable");
    assert.deepEqual(await ask(), ["token-second"]);
  });
}

test("a renewed week that leaves the session out keeps the login paused", async () => {
  const id = await pausedLogin(usage(100, 100));
  const before = (await readRow(id)).rateLimitedUntil;

  const row = await poll(id, renewedWeek({}));
  assert.equal(row.rateLimitedUntil, before);
  assert.equal(row.testStatus, "unavailable");
  assert.deepEqual(await ask(), ["token-second"]);
});

test("a complete reading with no open session ends the pause", async () => {
  const id = await pausedLogin(usage(100, 100));

  firstIsSpent = false;
  const row = await poll(id, renewedWeek({ five_hour: null }));
  assert.equal(row.rateLimitedUntil ?? null, null);
  assert.deepEqual(await ask(), ["token-first"]);
});

test("free quota without a renewal seen after the refusal does not end the pause", async () => {
  const id = await pausedLogin();
  const { quotas } = usage(0, 50);
  await maybeClearRecoveredQuotaState(await readRow(id), { quotas });
  assert.ok((await readRow(id)).rateLimitedUntil);
});

for (const [name, stored, released] of [
  ["an ordinary 400", { errorCode: 400, lastError: "prompt is too long" }, false],
  [
    "a 400 that only quotes the text",
    { errorCode: 400, lastError: `Unknown tool: ${OUT_OF_EXTRA_USAGE}` },
    false,
  ],
  ["the same text with another status", { errorCode: 403, lastError: OUT_OF_EXTRA_USAGE }, false],
  [
    "a per-minute 429",
    { errorCode: 429, lastError: "Too many requests per minute", lastErrorType: "rate_limited" },
    false,
  ],
  [
    "a weekly 429",
    { errorCode: 429, lastError: "Weekly quota exhausted", lastErrorType: "quota_exhausted" },
    true,
  ],
] as const) {
  test(`a week renewed early ${released ? "ends" : "does not end"} a pause left by ${name}`, async () => {
    const id = await login("first", 1, usage(10, 100));
    await providersDb.updateProviderConnection(id, {
      testStatus: "unavailable",
      rateLimitedUntil: new Date(Date.now() + 3 * DAY).toISOString(),
      lastErrorAt: new Date().toISOString(),
      lastErrorType: "quota_exhausted",
      ...stored,
    });

    const row = await poll(id, usage(0, 0, 7 * DAY));
    assert.equal(Boolean(row.rateLimitedUntil), !released);
  });
}
