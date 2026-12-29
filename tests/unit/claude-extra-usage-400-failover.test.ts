/**
 * Claude OAuth answers HTTP 400 `invalid_request_error` "You're out of extra usage" in two cases:
 * the account has no quota left, or Claude refused the shape of the request (#1530, #9486). The
 * text is the same. Only a recent usage reading with a spent account window makes it an account
 * failure that moves to the next login. In any other case the client gets the 400 and no login
 * is paused.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("claude-extra-usage-failover");
const { buildClaudeResponse, buildRequest, handleChat } = harness;
const { combosDb, resetStorage, settingsDb } = harness;
const providersDb = await import("../../src/lib/db/providers.ts");
const quotaCache = await import("../../src/domain/quotaCache.ts");
const { NOAUTH_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const { normalizeClaudeUsageQuotas } = await import("../../open-sse/services/usage/claudeQuota.ts");

const MODEL = "claude/claude-sonnet-4-5-20250929";
const OUT_OF_EXTRA_USAGE =
  "You're out of extra usage. Add more at claude.ai/settings/usage and keep going.";
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

type Window = { used: number; resetsInMs: number };
type Reading = { session: Window; weekly: Window; ageMs?: number };

const free = { used: 20, resetsInMs: 3 * 24 * HOUR };
const SESSION_SPENT: Reading = { session: { used: 100, resetsInMs: 2 * HOUR }, weekly: free };
const WEEKLY_SPENT: Reading = {
  session: { used: 10, resetsInMs: 2 * HOUR },
  weekly: { used: 100, resetsInMs: 3 * 24 * HOUR },
};
const HEADROOM: Reading = { session: { used: 10, resetsInMs: 2 * HOUR }, weekly: free };

let sends: string[] = [];
let refuse: (token: string) => string | null = () => null;
let turn = 0;

function stubUpstream() {
  sends = [];
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = input instanceof Request ? input.url : String(input);
    if (!url.includes("/v1/messages")) return Response.json({}, { status: 500 });
    const token = new Headers(init?.headers).get("authorization")?.replace(/^Bearer /, "") ?? "";
    sends.push(token);
    const message = refuse(token);
    return message
      ? Response.json(
          { type: "error", error: { type: "invalid_request_error", message } },
          { status: 400 }
        )
      : buildClaudeResponse("ok", "claude-sonnet-4-5-20250929");
  }) as typeof fetch;
}

/** A Claude login that may use extra usage, so a spent plan window does not keep it out. */
async function login(
  name: string,
  priority: number,
  reading: Reading | null,
  settings: Record<string, unknown> = {}
): Promise<string> {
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
    providerSpecificData: { blockExtraUsage: false, ...settings },
  })) as { id: string };
  if (reading) {
    const limit = (kind: string, window: Window) => ({
      kind,
      percent: window.used,
      resetsAt: new Date(Date.now() + window.resetsInMs).toISOString(),
      isActive: window.used >= 100,
      severity: window.used >= 100 ? "critical" : "normal",
    });
    const { quotas, modelQuotas } = normalizeClaudeUsageQuotas({
      limits: [limit("session", reading.session), limit("weekly_all", reading.weekly)],
    });
    quotaCache.setQuotaCache(row.id, "claude", quotas, modelQuotas, {
      observedAt: Date.now() - (reading.ageMs ?? 0),
    });
  }
  return row.id;
}

async function ask({
  headers = {},
  ...body
}: { headers?: Record<string, string>; model?: string } = {}) {
  const from = sends.length;
  const response = await handleChat(
    buildRequest({
      headers,
      body: {
        model: MODEL,
        stream: false,
        messages: [{ role: "user", content: `turn ${++turn}` }],
        ...body,
      },
    })
  );
  return { status: response.status, text: await response.text(), tokens: sends.slice(from) };
}

async function pauseMs(id: string): Promise<number> {
  const row = (await providersDb.getProviderConnectionById(id)) as Record<string, unknown>;
  assert.equal(row.isActive, true, "the login is never switched off");
  if (!row.rateLimitedUntil) {
    assert.equal(row.testStatus, "active");
    return 0;
  }
  return new Date(String(row.rateLimitedUntil)).getTime() - Date.now();
}

test.beforeEach(async () => {
  await resetStorage();
  clearAllModelLockouts();
  quotaCache.__clearForTests();
  await settingsDb.updateSettings({ blockedProviders: Object.keys(NOAUTH_PROVIDERS) });
  refuse = (token) => (token === "token-first" ? OUT_OF_EXTRA_USAGE : null);
  stubUpstream();
});

test.after(() => harness.cleanup());

for (const [name, reading, resetsInMs] of [
  ["session", SESSION_SPENT, 2 * HOUR],
  ["weekly", WEEKLY_SPENT, 3 * 24 * HOUR],
] as const) {
  test(`a login with a spent ${name} window waits for its reset and the next one answers`, async () => {
    const first = await login("first", 1, reading);
    const second = await login("second", 2, HEADROOM);

    const answer = await ask();
    assert.equal(answer.status, 200, answer.text);
    assert.deepEqual(answer.tokens, ["token-first", "token-second"]);
    const pause = await pauseMs(first);
    assert.ok(Math.abs(pause - resetsInMs) < MINUTE, `paused for ${pause} ms`);
    assert.equal(await pauseMs(second), 0);

    assert.deepEqual((await ask()).tokens, ["token-second"]);
  });
}

for (const [name, reading] of [
  ["with quota left", HEADROOM],
  ["without a usage reading", null],
  ["with a spent window read more than five minutes ago", { ...SESSION_SPENT, ageMs: 6 * MINUTE }],
  [
    "with a spent window that has already reset",
    { session: { used: 100, resetsInMs: -MINUTE }, weekly: free },
  ],
] as const) {
  test(`a login ${name} returns the 400 and no login is paused`, async () => {
    const first = await login("first", 1, reading);
    const second = await login("second", 2, HEADROOM);

    const answer = await ask();
    assert.equal(answer.status, 400);
    assert.match(answer.text, /out of extra usage/);
    assert.deepEqual(answer.tokens, ["token-first"]);
    assert.equal(await pauseMs(first), 0);
    assert.equal(await pauseMs(second), 0);
  });
}

test("a request that every login refuses stops at the first one with quota left", async () => {
  const first = await login("first", 1, SESSION_SPENT);
  const second = await login("second", 2, HEADROOM);
  await login("third", 3, HEADROOM);
  refuse = () => OUT_OF_EXTRA_USAGE;

  const answer = await ask();
  assert.equal(answer.status, 400);
  assert.match(answer.text, /out of extra usage/);
  assert.deepEqual(answer.tokens, ["token-first", "token-second"]);
  assert.ok((await pauseMs(first)) > HOUR);
  assert.equal(await pauseMs(second), 0);
});

test("the client gets the original 400 when every login is spent", async () => {
  await login("first", 1, SESSION_SPENT);
  await login("second", 2, WEEKLY_SPENT);
  refuse = () => OUT_OF_EXTRA_USAGE;

  const answer = await ask();
  assert.equal(answer.status, 400);
  assert.match(answer.text, /out of extra usage/);
  assert.deepEqual(answer.tokens, ["token-first", "token-second"]);
});

for (const message of [
  "messages.0.content: Input should be a valid string [input_value='quota exceeded']",
  "Unknown tool: You're out of extra usage",
  "prompt is too long: 250000 tokens > 200000 maximum",
]) {
  test(`a spent login keeps an ordinary 400 as the answer: ${message.slice(0, 40)}`, async () => {
    const first = await login("first", 1, SESSION_SPENT);
    await login("second", 2, HEADROOM);
    refuse = (token) => (token === "token-first" ? message : null);

    const answer = await ask();
    assert.equal(answer.status, 400);
    assert.deepEqual(answer.tokens, ["token-first"]);
    assert.equal(await pauseMs(first), 0);
  });
}

test("a spent session is no proof for a login that keeps serving past it", async () => {
  const first = await login("first", 1, SESSION_SPENT, { lowPriorityMode: true });
  await login("second", 2, HEADROOM);

  const answer = await ask();
  assert.equal(answer.status, 400);
  assert.ok(!answer.tokens.includes("token-second"));
  assert.equal(await pauseMs(first), 0);
});

test("a combo step moves to the next login and leaves the spent one paused", async () => {
  const first = await login("first", 1, SESSION_SPENT);
  await login("second", 2, HEADROOM);
  await combosDb.createCombo({ name: "claude-spent", strategy: "priority", models: [MODEL] });

  const answer = await ask({ model: "claude-spent" });
  assert.equal(answer.status, 200, answer.text);
  assert.deepEqual(answer.tokens, ["token-first", "token-second"]);
  assert.ok((await pauseMs(first)) > HOUR);
});

test("a request pinned to a spent login does not move to another one", async () => {
  const first = await login("first", 1, SESSION_SPENT);
  await login("second", 2, HEADROOM);

  const answer = await ask({ headers: { "x-omniroute-connection": first } });
  assert.equal(answer.status, 400);
  assert.deepEqual(answer.tokens, ["token-first"]);
  assert.ok((await pauseMs(first)) > HOUR);
});
