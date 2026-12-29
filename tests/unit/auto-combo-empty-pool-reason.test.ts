/** #23976: why an `auto/*` route has nobody to serve it, and when it is worth trying again. */
import test from "node:test";
import assert from "node:assert/strict";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { lockModel } from "../../open-sse/services/accountFallback.ts";
import { __testing as quota } from "../../open-sse/services/autoCombo/freeAccessQuota.ts";
import { explainEmptyPool } from "../../open-sse/services/autoCombo/emptyPoolReason.ts";
import type { FreeAccessState } from "../../open-sse/services/autoCombo/strictZeroCostFilter.ts";
import {
  filterSubscriptionOnlyCandidates,
  orderPoolByRung,
} from "../../open-sse/services/autoCombo/subscriptionLadder.ts";

type Facts = Parameters<typeof explainEmptyPool>[0];

const SECOND = 1_000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const GROQ_MODEL = "openai/gpt-oss-120b";
const STRICT = { freeAccessPolicy: "strict" };

const at = (ms: number) => new Date(Date.now() + ms).toISOString();
const account = (provider: string, model: string, ...ids: string[]) => ({
  provider,
  model,
  connectionId: null,
  allowedConnectionIds: ids,
});
const groq = (id: string) => account("groq", GROQ_MODEL, id);
const paid = (id: string) => account("openai", "gpt-4o-mini", id);
const paused = (id: string, ms: number): Facts["connectionsById"] =>
  new Map([[id, { id, rateLimitedUntil: at(ms) }]]);

const byPlan =
  (narrow: typeof filterSubscriptionOnlyCandidates, authType = "oauth"): Facts["byPlan"] =>
  (pool, readQuota) =>
    narrow(pool, {
      enabled: true,
      resolveFreeAccessState: readQuota,
      resolveAuthType: () => authType,
      resolveEconomicTier: () => "cheap",
      maxStateAgeMs: 3 * MINUTE,
      admitUnknownQuota: narrow === orderPoolByRung,
    });
const subscription = byPlan(filterSubscriptionOnlyCandidates);
const thrifty = byPlan(orderPoolByRung);

function storeReading(provider: string, id: string, reading: Partial<FreeAccessState>, age = 0) {
  const state: FreeAccessState = {
    status: "SAFE",
    remainingFreeAllowance: 80,
    resetAt: null,
    checkedAt: at(-age),
    ...reading,
  };
  quota.cache.set(`${provider}::${id}`, { state, fetchedAtMs: Date.now() - age });
}

function explain(facts: Partial<Facts>) {
  return explainEmptyPool({
    candidates: [],
    matchesRoute: null,
    connectionsById: new Map(),
    settings: {},
    excludedConnectionIds: new Set(),
    keyAccounts: null,
    byPlan: null,
    ...facts,
  });
}

function assertWait(actual: number | null, expected: number | null) {
  if (expected === null || actual === null) assert.equal(actual, expected);
  else assert.ok(Math.abs(actual - expected) < 10 * SECOND, `${actual} is not near ${expected}`);
}

test.beforeEach(() => quota.cache.clear());
test.after(() => resetDbInstance());

const EXHAUSTED = { status: "EXHAUSTED", remainingFreeAllowance: 0 } as const;

const OBSTACLES: Array<[string, () => Partial<Facts>, string, number | null, string[]?]> = [
  [
    "quota never read",
    () => ({ candidates: [groq("a")], settings: STRICT }),
    "quota_unread",
    5 * SECOND,
    ["a"],
  ],
  [
    "quota read a minute ago without a number",
    () => {
      storeReading("groq", "a", { status: "UNKNOWN", remainingFreeAllowance: null }, MINUTE);
      return { candidates: [groq("a")], settings: STRICT };
    },
    "quota_unread",
    2 * MINUTE,
  ],
  [
    "account paused",
    () => ({ candidates: [groq("a")], connectionsById: paused("a", 30 * SECOND) }),
    "paused",
    30 * SECOND,
  ],
  [
    "model locked for longer than its account is paused",
    () => {
      lockModel("groq", "locked", GROQ_MODEL, "rate_limit_exceeded", 10 * MINUTE);
      return { candidates: [groq("locked")], connectionsById: paused("locked", 30 * SECOND) };
    },
    "paused",
    10 * MINUTE,
  ],
  [
    "account marked unavailable, with no return time",
    () => ({
      candidates: [groq("a")],
      connectionsById: new Map([["a", { id: "a", testStatus: "unavailable" }]]),
    }),
    "paused",
    null,
  ],
  [
    "quota spent",
    () => {
      storeReading("groq", "a", { ...EXHAUSTED, resetAt: at(2 * HOUR) });
      return { candidates: [groq("a")], settings: STRICT };
    },
    "quota_spent",
    2 * HOUR,
  ],
  [
    "quota spent, with another window that only the plan rule would refuse",
    () => {
      const windows = [
        { percentLeft: 0, resetAt: at(2 * HOUR) },
        { percentLeft: 8, resetAt: at(48 * HOUR) },
      ];
      storeReading("groq", "a", { ...EXHAUSTED, windows });
      return { candidates: [groq("a")], settings: STRICT, planCutoffPercent: 10 };
    },
    "quota_spent",
    2 * HOUR,
  ],
  [
    "quota under the minimum",
    () => {
      storeReading("groq", "a", { remainingFreeAllowance: 1 });
      return { candidates: [groq("a")], settings: STRICT };
    },
    "quota_spent",
    null,
  ],
  [
    "provider that auto routes skip by default",
    () => ({
      candidates: [account("kiro", "claude-sonnet-4.5", "a")],
      settings: { excludeTosAvoid: true },
    }),
    "tos",
    null,
  ],
  [
    "paid models hidden",
    () => ({ candidates: [paid("a")], settings: { hidePaidModels: true } }),
    "settings",
    null,
  ],
  [
    "model on the exposure denylist",
    () => ({
      candidates: [paid("a")],
      settings: { modelVisibilityDenylist: ["openai/gpt-4o-mini"] },
    }),
    "settings",
    null,
  ],
  [
    "account excluded for the key",
    () => ({ candidates: [paid("a")], excludedConnectionIds: new Set(["a"]) }),
    "settings",
    null,
  ],
  [
    "model outside the free catalog under the strict policy",
    () => ({ candidates: [paid("a")], settings: STRICT }),
    "settings",
    null,
  ],
  ["nothing connected", () => ({}), "no_match", null],
  [
    "paused account the key cannot use",
    () => ({
      candidates: [groq("a")],
      connectionsById: paused("a", 30 * SECOND),
      keyAccounts: ["b"],
    }),
    "no_match",
    null,
  ],
  [
    "locked keyless model for a key limited to an account",
    () => {
      lockModel("opencode", "noauth", "big-pickle", "rate_limit_exceeded", 10 * MINUTE);
      const keyless = { provider: "opencode", model: "big-pickle", connectionId: "noauth" };
      return { candidates: [keyless], keyAccounts: ["b"] };
    },
    "no_match",
    null,
  ],
  [
    "quota never read, of which the key can use one account",
    () => ({ candidates: [groq("a"), groq("b")], settings: STRICT, keyAccounts: ["b"] }),
    "quota_unread",
    5 * SECOND,
    ["b"],
  ],
  [
    "nothing connected in the family",
    () => ({ candidates: [paid("a")], matchesRoute: () => false }),
    "no_match",
    null,
  ],
  [
    "account that needs a new login",
    () => ({
      candidates: [paid("a")],
      connectionsById: new Map([["a", { id: "a", testStatus: "expired" }]]),
    }),
    "no_match",
    null,
  ],
  [
    "account without a plan on a subscription route",
    () => ({
      candidates: [paid("a")],
      byPlan: byPlan(filterSubscriptionOnlyCandidates, "apikey"),
    }),
    "no_match",
    null,
  ],
  [
    "plan quota never read",
    () => ({ candidates: [account("claude", "claude-opus-4-6", "a")], byPlan: subscription }),
    "quota_unread",
    5 * SECOND,
    ["a"],
  ],
  [
    "plan quota spent",
    () => {
      storeReading("claude", "a", { ...EXHAUSTED, resetAt: at(2 * HOUR) });
      return { candidates: [account("claude", "claude-opus-4-6", "a")], byPlan: subscription };
    },
    "quota_spent",
    2 * HOUR,
  ],
  [
    "plan quota spent on a route that also takes other accounts",
    () => {
      storeReading("claude", "a", { ...EXHAUSTED, resetAt: at(2 * HOUR) });
      return { candidates: [account("claude", "claude-opus-4-6", "a")], byPlan: thrifty };
    },
    "quota_spent",
    2 * HOUR,
  ],
  [
    "plan that keeps charging past its quota",
    () => {
      storeReading("grok-cli", "a", { overage: "meters-to-paid" });
      return { candidates: [account("grok-cli", "grok-build", "a")], byPlan: subscription };
    },
    "no_match",
    null,
  ],
];

for (const [name, facts, kind, wait, unread = []] of OBSTACLES) {
  test(`each obstacle has its own reason: ${name}`, () => {
    const reason = explain(facts());
    assert.equal(reason.kind, kind);
    assertWait(reason.retryAfterMs, wait);
    assert.deepEqual(
      reason.unreadQuota.map((key) => key.connectionId),
      unread
    );
  });
}

test("the most lasting obstacle decides for an account", () => {
  const reason = explain({
    candidates: [paid("a")],
    connectionsById: paused("a", 30 * SECOND),
    settings: { hidePaidModels: true },
  });
  assert.deepEqual([reason.kind, reason.retryAfterMs], ["settings", null]);
});

test("the most temporary obstacle decides for the route", () => {
  const reason = explain({
    candidates: [account("kiro", "claude-sonnet-4.5", "b"), groq("a")],
    connectionsById: paused("a", 30 * SECOND),
    settings: { excludeTosAvoid: true },
  });
  assert.equal(reason.kind, "paused");
  assertWait(reason.retryAfterMs, 30 * SECOND);
});

test("a reading that arrived after the pool was built is enough to try again", () => {
  storeReading("groq", "a", {});
  const facts = { candidates: [groq("a"), groq("b")], settings: STRICT };
  assert.equal(explain(facts).hasQuota(), true);

  storeReading("groq", "a", EXHAUSTED);
  assert.equal(explain(facts).hasQuota(), false);
});

for (const [name, connectionsById, wait] of [
  ["its account is awake", new Map(), 20 * SECOND],
  ["its account is paused too", paused("short", 30 * SECOND), null],
  [
    "its account is unavailable too",
    new Map([["short", { id: "short", testStatus: "unavailable" }]]),
    null,
  ],
] as Array<[string, Facts["connectionsById"], number | null]>) {
  test(`the first lock to end is reported when it alone keeps the model out: ${name}`, () => {
    lockModel("groq", "short", GROQ_MODEL, "rate_limit", 20 * SECOND);
    lockModel("groq", "long", GROQ_MODEL, "server_error", 10 * MINUTE);
    const accounts = wait === null ? ["short"] : ["long", "short"];
    const candidates = [account("groq", GROQ_MODEL, ...accounts)];
    const { modelLock } = explain({ candidates, connectionsById });
    assertWait(modelLock && modelLock.remainingMs, wait);
    assert.equal(modelLock?.reason, wait === null ? undefined : "rate_limit");
  });
}

test("the first account the key can use sets the wait", () => {
  const facts = {
    candidates: [account("groq", GROQ_MODEL, "a", "b")],
    connectionsById: new Map([...paused("a", 10 * MINUTE), ...paused("b", 30 * SECOND)]),
  };
  assertWait(explain(facts).retryAfterMs, 30 * SECOND);
  assertWait(explain({ ...facts, keyAccounts: ["a"] }).retryAfterMs, 10 * MINUTE);
});
