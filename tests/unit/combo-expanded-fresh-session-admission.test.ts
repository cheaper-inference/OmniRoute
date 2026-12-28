// A combo strategy that expands a provider-level step into one target per account
// (quota-weighted / pace / reset-aware / connectionAwareExpansion) passes each account to the
// credential layer as `forcedConnectionId`. The fresh-session admission of #19677
// (`rateLimitOverrides.newSessionMaxConcurrent`) skipped every forced id, so all traffic routed
// by such a combo ignored the new-session threshold: an account kept taking new sessions up to
// its hard cap while a sibling had room.
//
// A per-account target the combo derived itself is a routing candidate, not an operator pin.
// It must respect the threshold (the combo moves on to the next account), while an explicit
// pin (request header, a combo step's own connectionId) keeps its existing semantics and a
// session with a live pin still reuses its account up to the hard cap.

import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

process.env.COMBO_JEV_STRATEGY_ENABLED = "true";
const harness = await createChatPipelineHarness("combo-expanded-fresh-admission");
const { buildOpenAIResponse, buildRequest, combosDb, handleChat, resetStorage, settingsDb } =
  harness;
const providersDb = await import("../../src/lib/db/providers.ts");
const semaphore = await import("../../open-sse/services/accountSemaphore.ts");
const { registerQuotaFetcher } = await import("../../open-sse/services/quotaPreflight.ts");

// The quota-aware expander only expands providers with a quota fetcher.
registerQuotaFetcher("openai", async () => ({ used: 10, total: 100, percentUsed: 0.1 }));

const HARD_CAP = 3;

type Account = { id: string; token: string };

async function seedAccount(name: string, priority: number, newSessionMax: number | null) {
  const token = `sk-${name}-${crypto.randomUUID().slice(0, 8)}`;
  const row = await providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name,
    apiKey: token,
    isActive: true,
    testStatus: "active",
    priority,
    maxConcurrent: HARD_CAP,
    providerSpecificData: {},
  });
  const id = String(row.id);
  if (newSessionMax != null) {
    await providersDb.updateProviderConnection(id, {
      rateLimitOverrides: { newSessionMaxConcurrent: newSessionMax },
    });
  }
  return { id, token } as Account;
}

/** Hold `count` running slots on the account, as in-flight requests do. */
async function occupy(account: Account, count: number) {
  const key = semaphore.buildAccountSemaphoreKey({ provider: "openai", accountKey: account.id });
  const releases: Array<() => void> = [];
  for (let i = 0; i < count; i++) {
    releases.push(await semaphore.acquire(key, { maxConcurrency: HARD_CAP }));
  }
  return () => releases.forEach((release) => release());
}

function stubOpenAI(onDispatch?: (token: string) => void): string[] {
  const dispatched: string[] = [];
  globalThis.fetch = async (_input, init) => {
    const token = new Headers(init?.headers).get("authorization")?.replace(/^Bearer /, "") ?? "";
    dispatched.push(token);
    onDispatch?.(token);
    return buildOpenAIResponse(`OK-${token}`, "gpt-4.1");
  };
  return dispatched;
}

async function createExpandingCombo(name: string, step: Record<string, unknown> | string) {
  await combosDb.createCombo({
    name,
    strategy: "priority",
    models: [step],
    config: {
      maxRetries: 0,
      retryDelayMs: 0,
      fallbackDelayMs: 0,
      // Shared per-account expander (expandTargetsByQuotaAwareConnections); quota-weighted,
      // pace and the reset-aware strategies reach the same per-account targets.
      connectionAwareExpansion: true,
    },
  });
  return name;
}

function chat(
  model: string,
  session: string,
  headers: Record<string, string> = {},
  content?: string
) {
  return handleChat(
    buildRequest({
      headers: { "x-session-id": session, ...headers },
      body: {
        model,
        stream: false,
        messages: [
          { role: "user", content: content ?? `synthetic ${session} ${crypto.randomUUID()}` },
        ],
      },
    })
  );
}

test.beforeEach(async () => {
  semaphore.resetAll();
  await resetStorage();
  await settingsDb.updateSettings({
    fallbackStrategy: "fill-first",
    sessionAffinityTtlMs: 60_000,
    autoDbBackup: false,
  });
});

test.after(async () => {
  semaphore.resetAll();
  await harness.cleanup();
});

test("a fresh session skips a combo-expanded account at its new-session threshold", async () => {
  const a = await seedAccount("expanded-a", 1, 1);
  const b = await seedAccount("expanded-b", 2, null);
  const combo = await createExpandingCombo("expanded-fresh", "openai/gpt-4.1");
  const dispatched = stubOpenAI();
  const release = await occupy(a, 1);
  try {
    const response = await chat(combo, "fresh-session");
    const body = await response.text();
    assert.equal(response.status, 200, body);
    assert.deepEqual(
      dispatched,
      [b.token],
      "account A is at its new-session threshold; the combo must move on to account B"
    );
  } finally {
    release();
  }
});

test("quota-weighted pace combos (per-account draw) also respect the threshold", async () => {
  const a = await seedAccount("pace-a", 1, 1);
  const b = await seedAccount("pace-b", 2, null);
  await combosDb.createCombo({
    name: "pace-fresh",
    strategy: "quota-weighted",
    models: ["openai/gpt-4.1"],
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0, quotaWeightedScoring: "pace" },
  });
  const dispatched = stubOpenAI();
  const release = await occupy(a, 1);
  try {
    // The draw is weighted-random, so repeat: no fresh session may ever land on A.
    for (let i = 0; i < 4; i++) {
      const response = await chat("pace-fresh", `pace-session-${i}`);
      assert.equal(response.status, 200, await response.text());
    }
    assert.deepEqual(dispatched, [b.token, b.token, b.token, b.token]);
  } finally {
    release();
  }
});

test("a session pinned to the expanded account keeps it above the threshold, up to the hard cap", async () => {
  const a = await seedAccount("sticky-a", 1, 1);
  const b = await seedAccount("sticky-b", 2, null);
  const combo = await createExpandingCombo("expanded-sticky", "openai/gpt-4.1");
  const dispatched = stubOpenAI();

  // First turn on an idle pool pins the session to A.
  const first = await chat(combo, "sticky-session");
  assert.equal(first.status, 200, await first.text());
  assert.deepEqual(dispatched, [a.token]);

  // Above the new-session threshold, below the hard cap: the pinned session stays on A.
  let release = await occupy(a, 2);
  try {
    const second = await chat(combo, "sticky-session");
    assert.equal(second.status, 200, await second.text());
    assert.deepEqual(dispatched, [a.token, a.token]);
  } finally {
    release();
  }

  // At the hard cap even the pinned session moves on.
  release = await occupy(a, HARD_CAP);
  try {
    const third = await chat(combo, "sticky-session");
    assert.equal(third.status, 200, await third.text());
    assert.deepEqual(dispatched, [a.token, a.token, b.token]);
  } finally {
    release();
  }
});

test("a combo step's own connectionId stays an explicit pin", async () => {
  const a = await seedAccount("step-pin-a", 1, 1);
  await seedAccount("step-pin-b", 2, null);
  const combo = await createExpandingCombo("expanded-step-pin", {
    model: "openai/gpt-4.1",
    connectionId: a.id,
  });
  const dispatched = stubOpenAI();
  const release = await occupy(a, 1);
  try {
    const response = await chat(combo, "step-pin-session");
    assert.equal(response.status, 200, await response.text());
    assert.deepEqual(dispatched, [a.token]);
  } finally {
    release();
  }
});

test("an explicit request pin keeps its existing semantics", async () => {
  const a = await seedAccount("header-pin-a", 1, 1);
  await seedAccount("header-pin-b", 2, null);
  const dispatched = stubOpenAI();
  const release = await occupy(a, 1);
  try {
    const response = await chat("openai/gpt-4.1", "header-pin-session", {
      "x-omniroute-connection": a.id,
    });
    assert.equal(response.status, 200, await response.text());
    assert.deepEqual(dispatched, [a.token]);
  } finally {
    release();
  }
});

test("when every expanded account is at its threshold the combo answers as an unexpanded one does", async () => {
  const a = await seedAccount("full-a", 1, 1);
  const b = await seedAccount("full-b", 2, 1);
  const expanded = await createExpandingCombo("expanded-full", "openai/gpt-4.1");
  // Same pool without per-account expansion: the provider-level target already hits the
  // fresh-session filter, so this is the existing capacity answer for a combo.
  await combosDb.createCombo({
    name: "unexpanded-full",
    strategy: "priority",
    models: ["openai/gpt-4.1"],
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
  });
  const dispatched = stubOpenAI();
  const releaseA = await occupy(a, 1);
  const releaseB = await occupy(b, 1);
  try {
    const answers = [];
    for (const model of [expanded, "unexpanded-full"]) {
      const response = await chat(model, `full-session-${model}`);
      const body = (await response.json()) as { error?: { code?: string } };
      answers.push({ status: response.status, code: body?.error?.code });
    }
    assert.deepEqual(dispatched, [], "no account may take a new session past its threshold");
    assert.equal(answers[0].status, 503);
    assert.deepEqual(answers[0], answers[1]);
  } finally {
    releaseA();
    releaseB();
  }
});

async function createPinnedCombo(
  name: string,
  accounts: Account[],
  enabled = true,
  strategy = "priority"
) {
  await combosDb.createCombo({
    name,
    strategy,
    models: accounts.map((account) => ({ model: "openai/gpt-4.1", connectionId: account.id })),
    config: {
      maxRetries: 0,
      retryDelayMs: 0,
      fallbackDelayMs: 0,
      respectPinnedSessionAdmission: enabled,
    },
  });
  return name;
}

test("opt-in configured pins skip busy A for B and use A when idle", async () => {
  const a = await seedAccount("configured-a", 1, 1);
  const b = await seedAccount("configured-b", 2, null);
  const combo = await createPinnedCombo("configured-fresh", [a, b]);
  const dispatched = stubOpenAI();
  const release = await occupy(a, 1);
  try {
    const response = await chat(combo, "configured-busy");
    assert.equal(response.status, 200, await response.text());
    assert.deepEqual(dispatched, [b.token]);
  } finally {
    release();
  }
  const idle = await chat(combo, "configured-idle");
  assert.equal(idle.status, 200, await idle.text());
  assert.deepEqual(dispatched, [b.token, a.token]);
});

test("opt-in configured pins retain a continuing session until the hard cap", async () => {
  const a = await seedAccount("configured-sticky-a", 1, 1);
  const b = await seedAccount("configured-sticky-b", 2, null);
  const combo = await createPinnedCombo("configured-sticky", [a, b]);
  const dispatched = stubOpenAI();
  const first = await chat(combo, "configured-continuing");
  assert.equal(first.status, 200, await first.text());
  let release = await occupy(a, 2);
  try {
    const second = await chat(combo, "configured-continuing");
    assert.equal(second.status, 200, await second.text());
    assert.deepEqual(dispatched, [a.token, a.token]);
  } finally {
    release();
  }
  release = await occupy(a, HARD_CAP);
  try {
    const third = await chat(combo, "configured-continuing");
    assert.equal(third.status, 200, await third.text());
    assert.deepEqual(dispatched, [a.token, a.token, b.token]);
  } finally {
    release();
  }
});

test("opt-in configured pins fail with normal capacity response without escaping their pool", async () => {
  const a = await seedAccount("configured-full-a", 1, 1);
  const b = await seedAccount("configured-full-b", 2, 1);
  await seedAccount("configured-unlisted", 3, null);
  await settingsDb.updateSettings({ globalFallbackModel: "openai/gpt-4.1" });
  const combo = await createPinnedCombo("configured-full", [a, b]);
  const dispatched = stubOpenAI();
  const releaseA = await occupy(a, 1);
  const releaseB = await occupy(b, 1);
  try {
    const response = await chat(combo, "configured-full-session");
    assert.equal(response.status, 503, await response.text());
    assert.deepEqual(dispatched, []);
  } finally {
    releaseA();
    releaseB();
    await settingsDb.updateSettings({ globalFallbackModel: "" });
  }
});

test("disabled configured pin admission preserves the forced target", async () => {
  const a = await seedAccount("configured-disabled-a", 1, 1);
  const b = await seedAccount("configured-disabled-b", 2, null);
  const combo = await createPinnedCombo("configured-disabled", [a, b], false);
  const dispatched = stubOpenAI();
  const release = await occupy(a, 1);
  try {
    const response = await chat(combo, "configured-disabled-session");
    assert.equal(response.status, 200, await response.text());
    assert.deepEqual(dispatched, [a.token]);
  } finally {
    release();
  }
});

test("configured pin admission uses real combo stickiness even without account affinity", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  const a = await seedAccount("configured-message-a", 1, 1);
  const b = await seedAccount("configured-message-b", 2, null);
  const combo = await createPinnedCombo("configured-message", [a, b]);
  const dispatched = stubOpenAI();
  const message = "synthetic continuing conversation with a stable first user message";
  const first = await chat(combo, "message-session", {}, message);
  assert.equal(first.status, 200, await first.text());
  const release = await occupy(a, 2);
  try {
    const second = await chat(combo, "message-session", {}, message);
    assert.equal(second.status, 200, await second.text());
    assert.deepEqual(dispatched, [a.token, a.token]);
    const fresh = await chat(combo, "message-fresh");
    assert.equal(fresh.status, 200, await fresh.text());
    assert.deepEqual(dispatched, [a.token, a.token, b.token]);
  } finally {
    release();
  }
});

test("weighted eligibility does not discard an existing sticky configured account before dispatch", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  const a = await seedAccount("weighted-configured-a", 1, 1);
  const b = await seedAccount("weighted-configured-b", 2, 1);
  const combo = await createPinnedCombo("weighted-configured", [a, b], true, "weighted");
  const dispatched = stubOpenAI();
  const message = "synthetic weighted conversation with a stable first user message";
  const releaseB = await occupy(b, 1);
  try {
    const first = await chat(combo, "weighted-session", {}, message);
    assert.equal(first.status, 200, await first.text());
    assert.deepEqual(dispatched, [a.token]);
    const releaseA = await occupy(a, 2);
    try {
      const second = await chat(combo, "weighted-session", {}, message);
      assert.equal(second.status, 200, await second.text());
      assert.deepEqual(dispatched, [a.token, a.token]);
    } finally {
      releaseA();
    }
  } finally {
    releaseB();
  }
});

test("authenticated weighted eligibility retains its continuing configured account", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  const a = await seedAccount("weighted-configured-a", 1, 1);
  const b = await seedAccount("weighted-configured-b", 2, 1);
  const combo = await createPinnedCombo("weighted-configured", [a, b], true, "weighted");
  const key = await harness.seedApiKey({ name: "weighted-continuation-key" });
  const dispatched = stubOpenAI();
  const message = "synthetic weighted conversation with a stable first user message";
  const releaseB = await occupy(b, 1);
  try {
    const first = await chat(
      combo,
      "weighted-session",
      { Authorization: `Bearer ${key.key}` },
      message
    );
    assert.equal(first.status, 200, await first.text());
    assert.deepEqual(dispatched, [a.token]);
    const releaseA = await occupy(a, 2);
    try {
      const second = await chat(
        combo,
        "weighted-session",
        { Authorization: `Bearer ${key.key}` },
        message
      );
      assert.equal(second.status, 200, await second.text());
      assert.deepEqual(dispatched, [a.token, a.token]);
    } finally {
      releaseA();
    }
  } finally {
    releaseB();
  }
});

test("dispatch rechecks capacity after a successful cached-credential preflight", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  const a = await seedAccount("configured-race-a", 1, 1);
  const b = await seedAccount("configured-race-b", 2, null);
  await providersDb.updateProviderConnection(a.id, {
    providerSpecificData: { quotaPreflightEnabled: true },
  });
  const combo = await createPinnedCombo("configured-race", [a, b], true, "round-robin");
  const dispatched = stubOpenAI();
  const releases: Array<() => void> = [];
  // Quota preflight is downstream of credential admission. Occupy the last
  // fresh slot there, after A was found eligible but before it is dispatched.
  registerQuotaFetcher("openai", async (connectionId) => {
    if (connectionId === a.id && releases.length === 0) releases.push(await occupy(a, 1));
    return { used: 10, total: 100, percentUsed: 0.1 };
  });
  try {
    const response = await chat(combo, "race-fresh");
    assert.equal(response.status, 200, await response.text());
    assert.equal(releases.length, 1, "the synthetic race must happen during preflight");
    assert.deepEqual(dispatched, [b.token]);
  } finally {
    releases.forEach((release) => release());
    registerQuotaFetcher("openai", async () => ({ used: 10, total: 100, percentUsed: 0.1 }));
  }
});

test("a wider step allowlist cannot retarget an opted-in pin to an affinity sibling", async () => {
  const a = await seedAccount("configured-wide-a", 1, 1);
  const b = await seedAccount("configured-wide-b", 2, null);
  const c = await seedAccount("configured-wide-c", 3, null);
  await combosDb.createCombo({
    name: "configured-wide",
    strategy: "priority",
    models: [
      { model: "openai/gpt-4.1", connectionId: a.id, allowedConnectionIds: [a.id, b.id] },
      { model: "openai/gpt-4.1", connectionId: c.id },
    ],
    config: { respectPinnedSessionAdmission: true, maxRetries: 0, fallbackDelayMs: 0 },
  });
  const dispatched = stubOpenAI();
  const initial = await chat("openai/gpt-4.1", "wide-session", { "x-omniroute-connection": b.id });
  assert.equal(initial.status, 200, await initial.text());
  const release = await occupy(a, 1);
  try {
    const response = await chat("configured-wide", "wide-session");
    assert.equal(response.status, 200, await response.text());
    assert.deepEqual(dispatched, [b.token, c.token]);
  } finally {
    release();
  }
});

test("opted-in preflight leaves the inactive recovery probe for dispatch", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  const a = await seedAccount("recoverable-pin", 1, null);
  await providersDb.updateProviderConnection(a.id, { isActive: false, testStatus: "active" });
  const combo = await createPinnedCombo("recoverable", [a], true, "round-robin");
  const dispatched = stubOpenAI();
  const response = await chat(combo, "recover-once");
  assert.equal(response.status, 200, await response.text());
  assert.deepEqual(dispatched, [a.token]);
});

test("opted-in pins preserve a policy denial when the account is forbidden", async () => {
  const { getProviderCredentials } = await import("../../src/sse/services/auth.ts");
  const a = await seedAccount("forbidden-pin", 1, 1);
  const b = await seedAccount("allowed-sibling", 2, null);
  const result = await getProviderCredentials("openai", null, [b.id], "gpt-4.1", {
    forcedConnectionId: a.id,
    comboPinnedSessionAdmission: true,
  });
  assert.ok(result && "blockedByKeyPolicy" in result && result.blockedByKeyPolicy);
});

test("enabled configured pin without a fresh-session threshold keeps serving below the hard cap", async () => {
  const a = await seedAccount("configured-unlimited-fresh-a", 1, null);
  const b = await seedAccount("configured-unlimited-fresh-b", 2, null);
  const combo = await createPinnedCombo("configured-no-threshold", [a, b]);
  const dispatched = stubOpenAI();
  const release = await occupy(a, 2);
  try {
    const response = await chat(combo, "no-threshold-session");
    assert.equal(response.status, 200, await response.text());
    assert.deepEqual(dispatched, [a.token]);
  } finally {
    release();
  }
});

test("configured pin admission is a validated boolean and persists on combo create and update", async () => {
  const { createComboSchema, updateComboSchema } =
    await import("../../src/shared/validation/schemas/combo.ts");
  const a = await seedAccount("configured-schema-a", 1, 1);
  const parsed = createComboSchema.parse({
    name: "configured-schema",
    models: [{ model: "openai/gpt-4.1", connectionId: a.id }],
    config: { respectPinnedSessionAdmission: true },
  });
  const combo = await combosDb.createCombo(parsed);
  const id = String(combo.id);
  assert.equal(
    ((await combosDb.getComboById(id))?.config as Record<string, unknown>)
      ?.respectPinnedSessionAdmission,
    true
  );
  await combosDb.updateCombo(
    id,
    updateComboSchema.parse({ config: { respectPinnedSessionAdmission: false } })
  );
  assert.equal(
    ((await combosDb.getComboById(id))?.config as Record<string, unknown>)
      ?.respectPinnedSessionAdmission,
    false
  );
  assert.equal(
    updateComboSchema.safeParse({ config: { respectPinnedSessionAdmission: "true" } }).success,
    false
  );
});

test("nested opted-in pins do not consume credentials cached by a different child step", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  const a = await seedAccount("nested-cache-a", 1, 1);
  const b = await seedAccount("nested-cache-b", 2, 1);
  const c = await seedAccount("nested-cache-c", 3, 1);
  const { lockModel } = await import("../../open-sse/services/accountFallback.ts");
  lockModel("openai", c.id, "gpt-4.1", "rate_limit", 60_000);
  await combosDb.createCombo({
    name: "nested-cache-source",
    strategy: "priority",
    models: [
      { model: "openai/gpt-4.1", connectionId: c.id, fallbackOnlyOnQuotaExhaustion: true },
      { id: "shared-step", model: "openai/gpt-4.1", connectionId: a.id },
    ],
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
  });
  await combosDb.createCombo({
    name: "nested-cache-destination",
    strategy: "priority",
    models: [{ id: "shared-step", model: "openai/gpt-4.1", connectionId: b.id }],
    config: { respectPinnedSessionAdmission: true, maxRetries: 0, fallbackDelayMs: 0 },
  });
  await combosDb.createCombo({
    name: "nested-cache-parent",
    strategy: "priority",
    models: [
      { kind: "combo-ref", comboName: "nested-cache-source" },
      { kind: "combo-ref", comboName: "nested-cache-destination" },
    ],
    config: { nestedComboMode: "execute", maxRetries: 0, fallbackDelayMs: 0 },
  });
  const dispatched = stubOpenAI();
  const response = await chat("nested-cache-parent", "nested-cache-session");
  assert.equal(response.status, 200, await response.text());
  assert.ok(!dispatched.includes(a.token), "dispatch must not reuse A's cached credentials");
  assert.deepEqual(dispatched, [b.token]);
});

test("NESTED weighted eligibility does not discard an existing sticky configured account before dispatch", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  const a = await seedAccount("weighted-configured-a", 1, 1);
  const b = await seedAccount("weighted-configured-b", 2, 1);
  const combo = await createPinnedCombo("weighted-configured", [a, b], true, "weighted");
  await combosDb.createCombo({
    name: "outer-priority",
    strategy: "priority",
    models: [{ kind: "combo-ref", comboName: combo }],
    config: { nestedComboMode: "execute", maxRetries: 0, fallbackDelayMs: 0 },
  });
  const dispatched = stubOpenAI();
  const message = "synthetic weighted conversation with a stable first user message";
  const releaseB = await occupy(b, 1);
  try {
    const first = await chat("outer-priority", "outer-priority-session", {}, message);
    assert.equal(first.status, 200, await first.text());
    assert.deepEqual(dispatched, [a.token]);
    const releaseA = await occupy(a, 2);
    try {
      const second = await chat("outer-priority", "outer-priority-session", {}, message);
      assert.equal(second.status, 200, await second.text());
      assert.deepEqual(dispatched, [a.token, a.token]);
    } finally {
      releaseA();
    }
  } finally {
    releaseB();
  }
});

test("review 1: a single Jev configured pin recognizes a continuing conversation", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  await harness.seedConnection("typesafe");
  const a = await seedAccount("jev-single", 1, 1);
  const combo = await createPinnedCombo("jev-single", [a], true, "jev");
  const legacy = await createPinnedCombo("jev-single-legacy", [a], false, "jev");
  const dispatched = stubOpenAI();
  const message = "synthetic Jev conversation";
  const first = await chat(combo, "jev-session", {}, message);
  assert.equal(first.status, 200, await first.text());
  const release = await occupy(a, 2);
  try {
    const fresh = await chat(combo, "jev-fresh");
    assert.equal(fresh.ok, false);
    assert.deepEqual(dispatched, [a.token]);
    const unchanged = await chat(legacy, "jev-legacy");
    assert.equal(unchanged.status, 200, await unchanged.text());
    const second = await chat(combo, "jev-session", {}, message);
    assert.equal(second.status, 200, await second.text());
    assert.deepEqual(dispatched, [a.token, a.token, a.token]);
  } finally {
    release();
  }
});

test("review 2: a threshold refusal does not suppress fallback after another target dispatches", async () => {
  const a = await seedAccount("mixed-blocked", 1, 1);
  const b = await seedAccount("mixed-dispatched", 2, null);
  await harness.seedConnection("claude");
  await settingsDb.updateSettings({ globalFallbackModel: "claude/claude-sonnet-4.6" });
  const child = await createPinnedCombo("mixed-child", [a, b]);
  await combosDb.createCombo({
    name: "mixed-parent",
    strategy: "priority",
    models: [{ kind: "combo-ref", comboName: child }],
    config: { nestedComboMode: "execute", maxRetries: 0, fallbackDelayMs: 0 },
  });
  const dispatched: string[] = [];
  globalThis.fetch = async (_input, init) => {
    const model = JSON.parse(String(init?.body)).model;
    const token = new Headers(init?.headers).get("authorization")?.replace(/^Bearer /, "") ?? "";
    dispatched.push(model === "gpt-4.1" ? token : model);
    return model === "gpt-4.1"
      ? Response.json({ error: { message: "synthetic upstream unavailable" } }, { status: 503 })
      : harness.buildClaudeResponse("fallback answered", model);
  };
  const release = await occupy(a, 1);
  try {
    const response = await chat("mixed-parent", "mixed-session");
    assert.ok(dispatched.includes(b.token), "a real upstream dispatch must precede fallback");
    assert.ok(!dispatched.includes(a.token), "A must not dispatch past admission");
    assert.equal(response.status, 200, await response.text());
    assert.equal(dispatched.at(-1), "claude-sonnet-4.6");
  } finally {
    release();
  }
});

test(
  "review 2: successful preflight and shadow dispatch cannot open the global fallback",
  { timeout: 30000 },
  async () => {
    const a = await seedAccount("preflight-only", 1, 1);
    const b = await seedAccount("shadow-only", 2, null);
    await providersDb.updateProviderConnection(a.id, {
      providerSpecificData: { quotaPreflightEnabled: true },
    });
    await settingsDb.updateSettings({ globalFallbackModel: "openai/gpt-4.1" });
    await combosDb.createCombo({
      name: "preflight-shadow",
      strategy: "round-robin",
      models: [{ model: "openai/gpt-4.1", connectionId: a.id }],
      config: {
        respectPinnedSessionAdmission: true,
        maxRetries: 0,
        fallbackDelayMs: 0,
        shadowRouting: {
          enabled: true,
          sampleRate: 1,
          targets: [{ model: "openai/gpt-4.1-mini", connectionId: b.id }],
        },
      },
    });
    const shadow = Promise.withResolvers<void>();
    const dispatched = stubOpenAI((token) => {
      if (token === b.token) shadow.resolve();
    });
    const releases: Array<() => void> = [];
    registerQuotaFetcher("openai", async (connectionId) => {
      if (connectionId === a.id && releases.length === 0) {
        // Occupy A only after the shadow request reaches the transport.
        await shadow.promise;
        releases.push(await occupy(a, 1));
      }
      return { used: 10, total: 100, percentUsed: 0.1 };
    });
    try {
      const response = await chat("preflight-shadow", "preflight-shadow-session");
      assert.equal(releases.length, 1, "occupy A after successful credential preflight");
      assert.equal(response.status, 503, await response.text());
      assert.deepEqual(dispatched, [b.token], "only shadow dispatches, never global fallback");
    } finally {
      releases.forEach((release) => release());
      registerQuotaFetcher("openai", async () => ({ used: 10, total: 100, percentUsed: 0.1 }));
    }
  }
);

for (const expanded of [false, true]) {
  const label = expanded
    ? "an expanded auto fallback without pinned admission keeps its original account"
    : "review 3: a stored auto fallback respects its configured admission pin";
  test(label, async () => {
    const a = await seedAccount("redirect-blocked", 1, 1);
    const b = await seedAccount("redirect-available", 2, null);
    const primary = await harness.seedConnection("claude");
    await combosDb.createCombo({
      name: "redirect-primary",
      strategy: "priority",
      models: [{ model: "claude/claude-sonnet-4.6", connectionId: primary.id }],
      config: { maxRetries: 0, fallbackDelayMs: 0 },
    });
    const fallback = expanded
      ? await createExpandingCombo("auto/expanded-redirect", "openai/gpt-4.1")
      : await createPinnedCombo("auto/pin-review-legacy", [a, b]);
    await settingsDb.updateSettings({ globalFallbackModel: fallback });
    const dispatched: string[] = [];
    globalThis.fetch = async (_input, init) => {
      const model = JSON.parse(String(init?.body)).model;
      if (model === "claude-sonnet-4.6") {
        dispatched.push(model);
        return Response.json(
          { error: { message: "synthetic upstream unavailable" } },
          { status: 503 }
        );
      }
      const token = new Headers(init?.headers).get("authorization")?.replace(/^Bearer /, "") ?? "";
      dispatched.push(token);
      return buildOpenAIResponse("fallback answered", model);
    };
    const release = await occupy(a, 1);
    try {
      const response = await chat("redirect-primary", "redirect-session");
      assert.equal(response.status, 200, await response.text());
      assert.ok(dispatched.includes("claude-sonnet-4.6"));
      assert.deepEqual(
        dispatched.filter((item) => item !== "claude-sonnet-4.6"),
        [expanded ? a.token : b.token]
      );
    } finally {
      release();
    }
  });
}

test("review follow-up: redirected pin reuses recorded affinity with combo stickiness disabled", async () => {
  const a = await seedAccount("redirect-affinity-a", 1, 1);
  const b = await seedAccount("redirect-affinity-b", 2, null);
  const primary = await harness.seedConnection("claude");
  await combosDb.createCombo({
    name: "affinity-primary",
    strategy: "priority",
    models: [{ model: "claude/claude-sonnet-4.6", connectionId: primary.id }],
    config: { maxRetries: 0, fallbackDelayMs: 0 },
  });
  const fallback = await createPinnedCombo("auto/affinity-redirect", [a, b]);
  await settingsDb.updateSettings({
    globalFallbackModel: fallback,
    disableSessionStickiness: true,
    sessionAffinityTtlMs: 60000,
  });
  const seen: string[] = [];
  globalThis.fetch = async (_input, init) => {
    const model = JSON.parse(String(init?.body)).model;
    const token = new Headers(init?.headers).get("authorization")?.replace(/^Bearer /, "") ?? "";
    if (model === "claude-sonnet-4.6")
      return Response.json({ error: { message: "primary failure" } }, { status: 503 });
    seen.push(token);
    return buildOpenAIResponse("ok", model);
  };
  const initial = await chat("openai/gpt-4.1", "same-redirect-session", {
    "x-omniroute-connection": a.id,
  });
  assert.equal(initial.status, 200, await initial.text());
  assert.deepEqual(seen, [a.token]);
  const release = await occupy(a, 2);
  try {
    const response = await chat("affinity-primary", "same-redirect-session");
    assert.equal(response.status, 200, await response.text());
    assert.deepEqual(seen, [a.token, a.token]);
  } finally {
    release();
  }
});

for (const enabled of [false, true]) {
  test(`Muse OAuth pin with no session id preserves the 400 response (admission: ${enabled})`, async () => {
    const provider = "muse-code";
    const pins = [];
    for (const name of ["first", "second"]) {
      const row = await providersDb.createProviderConnection({
        provider,
        name,
        authType: "oauth",
        accessToken: `synthetic-${name}`,
        refreshToken: `dca:${name}`,
        isActive: true,
        testStatus: "active",
      });
      pins.push(row.id);
    }
    const model = `muse-no-session-${enabled}`;
    await combosDb.createCombo({
      name: model,
      strategy: "priority",
      models: [{ model: "muse-code/muse-wonder-1.0-contributor", connectionId: pins[0] }],
      config: { respectPinnedSessionAdmission: enabled, maxRetries: 0, fallbackDelayMs: 0 },
    });
    let calls = 0;
    globalThis.fetch = async () => {
      calls++;
      return Response.json({ error: { message: "unexpected dispatch" } }, { status: 500 });
    };
    const response = await handleChat(
      buildRequest({
        body: { model, stream: false, messages: [{ role: "user", content: "missing id" }] },
      })
    );
    const text = await response.text();
    assert.equal(calls, 0);
    assert.equal(response.status, 400, text);
    assert.match(text, /explicit session ID or prompt_cache_key/i);
  });
}

test("review 4: a Muse API-key pin needs no OAuth session id but still respects admission", async () => {
  const provider = "muse-code";
  const a = await harness.seedConnection(provider);
  await providersDb.updateProviderConnection(String(a.id), {
    maxConcurrent: HARD_CAP,
    rateLimitOverrides: { newSessionMaxConcurrent: 1 },
  });
  for (const name of ["oauth-one", "oauth-two"]) {
    await providersDb.createProviderConnection({
      provider,
      name,
      authType: "oauth",
      accessToken: `synthetic-${name}`,
      refreshToken: `dca:${name}`,
      isActive: true,
      testStatus: "active",
    });
  }
  await combosDb.createCombo({
    name: "muse-api-pin",
    strategy: "priority",
    models: [{ model: "muse-code/muse-wonder-1.0-contributor", connectionId: a.id }],
    config: { respectPinnedSessionAdmission: true, maxRetries: 0, fallbackDelayMs: 0 },
  });
  let inference = 0;
  globalThis.fetch = async () => {
    inference++;
    return Response.json({
      id: "resp_synthetic",
      object: "response",
      status: "completed",
      output: [
        {
          type: "message",
          id: "msg_synthetic",
          role: "assistant",
          content: [{ type: "output_text", text: "OK" }],
        },
      ],
      usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
    });
  };
  const request = (content: string) =>
    handleChat(
      buildRequest({
        body: { model: "muse-api-pin", stream: false, messages: [{ role: "user", content }] },
      })
    );
  const first = await request("synthetic Muse API key request");
  assert.equal(first.status, 200, await first.text());
  assert.equal(inference, 1);
  const release = await semaphore.acquire(
    semaphore.buildAccountSemaphoreKey({ provider, accountKey: String(a.id) }),
    { maxConcurrency: HARD_CAP }
  );
  try {
    const fresh = await request("synthetic fresh Muse request");
    assert.equal(fresh.status, 503, await fresh.text());
    assert.equal(inference, 1);
  } finally {
    release();
  }
});

test("a shorthand combo keeps a session on the account that served it", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  const a = await seedAccount("shorthand-a", 1, 1);
  const b = await seedAccount("shorthand-b", 2, null);
  await combosDb.createCombo({
    name: "shorthand-sticky",
    models: ["openai/gpt-4.1"],
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
  });
  const dispatched = stubOpenAI();

  // A is at its new-session cap, so the first turn is served by B.
  const release = await occupy(a, 1);
  try {
    const first = await chat("shorthand-sticky", "shorthand-session");
    assert.equal(first.status, 200, await first.text());
    assert.deepEqual(dispatched, [b.token]);
  } finally {
    release();
  }

  // Same conversation, A has room again: the pin keeps it on B.
  const second = await chat("shorthand-sticky", "shorthand-session");
  assert.equal(second.status, 200, await second.text());
  assert.deepEqual(dispatched, [b.token, b.token]);

  // A different session still distributes.
  const fresh = await chat("shorthand-sticky", "shorthand-fresh");
  assert.equal(fresh.status, 200, await fresh.text());
  assert.deepEqual(dispatched, [b.token, b.token, a.token]);
});

async function createSessionPinnedToB(name: string) {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  const a = await seedAccount(`${name}-a`, 1, null);
  const b = await seedAccount(`${name}-b`, 2, null);
  await combosDb.createCombo({
    name,
    models: ["openai/gpt-4.1"],
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
  });
  const releaseA = await occupy(a, HARD_CAP);
  try {
    const dispatched = stubOpenAI();
    const first = await chat(name, `${name}-session`);
    assert.equal(first.status, 200, await first.text());
    assert.deepEqual(dispatched, [b.token], "B serves the first turn while A is full");
  } finally {
    releaseA();
  }
  return { a, b, turn: () => chat(name, `${name}-session`) };
}

test("#23360: a session whose account is full moves to a free sibling and stays there", async () => {
  const { a, b, turn } = await createSessionPinnedToB("full-pin");
  const dispatched = stubOpenAI();

  const pinned = await turn();
  assert.equal(pinned.status, 200, await pinned.text());
  assert.deepEqual(dispatched, [b.token], "with a free slot on both, the session keeps B");

  const releaseB = await occupy(b, HARD_CAP);
  const pending = turn();
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const waited = new Promise<"waited">((resolve) => {
      timer = setTimeout(() => resolve("waited"), 5_000);
    });
    const outcome = await Promise.race([pending, waited]);
    assert.notEqual(outcome, "waited", "the request must not wait for B while A has a free slot");
    assert.deepEqual(dispatched, [b.token, a.token]);
  } finally {
    clearTimeout(timer);
    releaseB();
    await pending;
  }

  const next = await turn();
  assert.equal(next.status, 200, await next.text());
  assert.deepEqual(dispatched, [b.token, a.token, a.token], "the session now belongs to A");
});

test("#23360: a session waits for its own account when every account is full", async () => {
  const { a, b, turn } = await createSessionPinnedToB("all-full-pin");
  const dispatched = stubOpenAI();
  const releaseA = await occupy(a, HARD_CAP);
  const releaseB = await occupy(b, HARD_CAP);
  let pending: Promise<Response> | undefined;
  try {
    pending = turn();
    const waited = await Promise.race([
      pending.then(() => false),
      new Promise<boolean>((resolve) => setTimeout(() => resolve(true), 500)),
    ]);
    assert.equal(waited, true, "nothing can serve the request yet");
    assert.deepEqual(dispatched, []);
  } finally {
    releaseB();
    const response = await pending;
    releaseA();
    assert.equal(response?.status, 200, await response?.text());
  }
  assert.deepEqual(dispatched, [b.token]);
});

test("#23360: round-robin alternates the capped accounts of a combo step", async () => {
  const a = await seedAccount("rr-capped-a", 1, null);
  const b = await seedAccount("rr-capped-b", 2, null);
  // Without session affinity the account is chosen before its slot is reserved, with it after.
  // A `priority` combo without affinity is left out: it checks availability twice, each check
  // records a use, and with two accounts the second one then serves every request.
  for (const [strategy, sessionAffinityTtlMs] of [
    ["random", 0],
    ["priority", 60_000],
  ] as const) {
    const name = `rr-capped-${strategy}`;
    await combosDb.createCombo({
      name,
      strategy,
      models: ["openai/gpt-4.1"],
      config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
    });
    await settingsDb.updateSettings({
      sessionAffinityTtlMs,
      providerStrategies: {
        openai: { fallbackStrategy: "round-robin", stickyRoundRobinLimit: 1 },
      },
    });
    const dispatched = stubOpenAI();
    for (let i = 0; i < 4; i++) {
      const response = await chat(name, `${name}-${i}`);
      assert.equal(response.status, 200, await response.text());
      await new Promise((resolve) => setTimeout(resolve, 5));
    }
    assert.deepEqual(dispatched, [a.token, b.token, a.token, b.token], strategy);
  }
});

function stubOpenAIFailing(failingToken: string): string[] {
  const dispatched: string[] = [];
  globalThis.fetch = async (_input, init) => {
    const token = new Headers(init?.headers).get("authorization")?.replace(/^Bearer /, "") ?? "";
    dispatched.push(token);
    if (token === failingToken) {
      return new Response(JSON.stringify({ error: { message: "upstream unavailable" } }), {
        status: 500,
        headers: { "content-type": "application/json" },
      });
    }
    return buildOpenAIResponse(`OK-${token}`, "gpt-4.1");
  };
  return dispatched;
}

test("a failing pinned account is released and the session rebinds to the one that served", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  const a = await seedAccount("rebind-a", 1, 1);
  const b = await seedAccount("rebind-b", 2, null);
  await combosDb.createCombo({
    name: "rebind-sticky",
    models: ["openai/gpt-4.1"],
    config: { maxRetries: 1, retryDelayMs: 0, fallbackDelayMs: 0 },
  });

  const firstDispatch = stubOpenAI();
  const release = await occupy(a, 1);
  try {
    const first = await chat("rebind-sticky", "rebind-session");
    assert.equal(first.status, 200, await first.text());
    assert.deepEqual(firstDispatch, [b.token], "B serves while A is at its cap");
  } finally {
    release();
  }

  const failingDispatch = stubOpenAIFailing(b.token);
  const second = await chat("rebind-sticky", "rebind-session");
  assert.equal(second.status, 200, await second.text());
  assert.equal(failingDispatch[0], b.token, "the pin is tried first");
  assert.ok(
    failingDispatch.includes(a.token),
    `the failing pin must not block failover, dispatched=${JSON.stringify(failingDispatch)}`
  );

  const afterDispatch = stubOpenAI();
  const third = await chat("rebind-sticky", "rebind-session");
  assert.equal(third.status, 200, await third.text());
  assert.deepEqual(afterDispatch, [a.token], "the released pin rebinds to the account that served");
});

function chatWithCacheKey(model: string, session: string, promptCacheKey: string, content: string) {
  return handleChat(
    buildRequest({
      headers: { "x-session-id": session },
      body: {
        model,
        stream: false,
        prompt_cache_key: promptCacheKey,
        messages: [{ role: "user", content }],
      },
    })
  );
}

test("with a cache key, the affinity stage keeps the session on its pinned account", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0, promptCacheAffinityEnabled: true });
  const a = await seedAccount("affpin-a", 1, null);
  const b = await seedAccount("affpin-b", 2, null);
  await combosDb.createCombo({
    name: "affpin-sticky",
    models: ["openai/gpt-4.1"],
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
  });
  const system = "Stable system prompt for a long-running review session.";
  const key = "affpin-key";

  // Which account does the affinity stage prefer for this key? Measure it instead of assuming.
  const control = stubOpenAI();
  const controlResponse = await chatWithCacheKey(
    "affpin-sticky",
    "affpin-control",
    key,
    `${system}\nControl`
  );
  assert.equal(controlResponse.status, 200, await controlResponse.text());
  const winnerToken = control[0];
  const [winner, loser] = winnerToken === a.token ? [a, b] : [b, a];

  // Pin the session to the account affinity does not prefer.
  await providersDb.updateProviderConnection(winner.id, { isActive: false });
  const first = stubOpenAI();
  const turn1 = await chatWithCacheKey("affpin-sticky", "affpin-session", key, `${system}\nOne`);
  assert.equal(turn1.status, 200, await turn1.text());
  assert.deepEqual(
    first,
    [loser.token],
    "the non-preferred account serves while the winner is off"
  );

  // Both accounts are eligible again: the pin must beat the affinity winner, for every turn.
  await providersDb.updateProviderConnection(winner.id, { isActive: true });
  const later = stubOpenAI();
  for (const turn of ["Two", "Three", "Four"]) {
    const response = await chatWithCacheKey(
      "affpin-sticky",
      "affpin-session",
      key,
      `${system}\n${turn}`
    );
    assert.equal(response.status, 200, await response.text());
  }
  assert.deepEqual(
    later,
    [loser.token, loser.token, loser.token],
    "affinity must not move a continuing session"
  );
});

test("a continuing pinned conversation is not pushed off its account by the new-session threshold", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  const a = await seedAccount("cont-a", 1, 1);
  await seedAccount("cont-b", 2, null);
  await combosDb.createCombo({
    name: "cont-sticky",
    models: ["openai/gpt-4.1"],
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
  });
  const dispatched = stubOpenAI();

  // Turn 1 from a fresh session: A takes it (priority, one new-session slot).
  const first = await chat("cont-sticky", "cont-session");
  assert.equal(first.status, 200, await first.text());
  assert.deepEqual(dispatched, [a.token]);

  // A is now at its new-session cap. The same conversation continues on A regardless.
  const release = await occupy(a, 1);
  try {
    const second = await chat("cont-sticky", "cont-session");
    assert.equal(second.status, 200, await second.text());
    assert.deepEqual(dispatched, [a.token, a.token], "a continuing conversation keeps its account");
  } finally {
    release();
  }
});

test("round-robin starts a continuing session at its pinned account", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  await seedAccount("rrpin-a", 1, null);
  await seedAccount("rrpin-b", 2, null);
  await combosDb.createCombo({
    name: "rrpin-sticky",
    strategy: "round-robin",
    models: ["openai/gpt-4.1"],
    config: {
      maxRetries: 0,
      retryDelayMs: 0,
      fallbackDelayMs: 0,
      connectionAwareExpansion: true,
      // Rotate every request so the third request would land back on the first account.
      stickyRoundRobinLimit: 1,
    },
  });
  const dispatched = stubOpenAI();

  // Two sessions consume the two rotation slots, so each one lands on a different account.
  const first = await chat("rrpin-sticky", "rrpin-session-1");
  assert.equal(first.status, 200, await first.text());
  const second = await chat("rrpin-sticky", "rrpin-session-2");
  assert.equal(second.status, 200, await second.text());
  const [accountOne, accountTwo] = dispatched;
  assert.notEqual(accountOne, accountTwo, "the two sessions start on different accounts");

  // The rotation now points back at the first account; session 2 must keep its own.
  const third = await chat("rrpin-sticky", "rrpin-session-2");
  assert.equal(third.status, 200, await third.text());
  assert.equal(
    dispatched.at(-1),
    accountTwo,
    "round-robin must not rotate a continuing session away"
  );
});

test("a session pin outranks the API key's preferred connections", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  const a = await seedAccount("apipref-a", 1, null);
  const b = await seedAccount("apipref-b", 2, null);
  await combosDb.createCombo({
    name: "apipref-sticky",
    models: ["openai/gpt-4.1"],
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
  });
  // The API key names A as its preferred account.
  const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
  const key = await apiKeysDb.createApiKey("apipref-key", "machine-test", [], {
    preferredConnections: [a.id],
  });
  const call = (session: string) =>
    handleChat(
      buildRequest({
        authKey: key.key,
        headers: { "x-session-id": session },
        body: {
          model: "apipref-sticky",
          stream: false,
          messages: [{ role: "user", content: `synthetic ${session}` }],
        },
      })
    );

  // Turn 1: A is off, so the session is served by B and pinned there.
  await providersDb.updateProviderConnection(a.id, { isActive: false });
  const first = stubOpenAI();
  const turn1 = await call("apipref-session");
  assert.equal(turn1.status, 200, await turn1.text());
  assert.deepEqual(first, [b.token]);

  // Turn 2: A is eligible and is the key's preferred account, but the session stays on B.
  await providersDb.updateProviderConnection(a.id, { isActive: true });
  const second = stubOpenAI();
  const turn2 = await call("apipref-session");
  assert.equal(turn2.status, 200, await turn2.text());
  assert.deepEqual(second, [b.token], "the session's own account outranks the key preference");
});

test("round-robin adopts a provider-level pin instead of rotating the step away", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  const a = await seedAccount("rrcopy-a", 1, null);
  const b = await seedAccount("rrcopy-b", 2, null);
  await combosDb.createCombo({
    name: "rrcopy-sticky",
    strategy: "round-robin",
    models: ["openai/gpt-4.1"],
    config: {
      maxRetries: 0,
      retryDelayMs: 0,
      fallbackDelayMs: 0,
      // No per-account expansion: the target stays provider-level, so the sticky result is a copy
      // of that target carrying the pinned account, which the rotation has to adopt by step.
      stickyRoundRobinLimit: 1,
    },
  });
  const dispatched = stubOpenAI();

  // Turn 1: A is off, so B serves and the session is pinned there.
  await providersDb.updateProviderConnection(a.id, { isActive: false });
  const first = await chat("rrcopy-sticky", "rrcopy-session");
  assert.equal(first.status, 200, await first.text());
  assert.deepEqual(dispatched, [b.token]);

  // Turn 2: A is eligible and the rotation would start there; the pin keeps the session on B.
  await providersDb.updateProviderConnection(a.id, { isActive: true });
  const second = await chat("rrcopy-sticky", "rrcopy-session");
  assert.equal(second.status, 200, await second.text());
  assert.deepEqual(dispatched, [b.token, b.token], "the rotation must keep the pinned account");
});

test("a pinned OAuth session is not spread to a peer account", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  const a = await seedAccount("oauthspread-a", 1, null);
  const b = await seedAccount("oauthspread-b", 2, null);
  await providersDb.updateProviderConnection(a.id, { authType: "oauth" });
  await providersDb.updateProviderConnection(b.id, { authType: "oauth" });
  await combosDb.createCombo({
    name: "oauthspread-sticky",
    models: ["openai/gpt-4.1"],
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
  });

  // Turn 1 from B (A is off), so the conversation is pinned to B.
  await providersDb.updateProviderConnection(a.id, { isActive: false });
  const first = stubOpenAI();
  const turn1 = await chat("oauthspread-sticky", "oauthspread-session");
  assert.equal(turn1.status, 200, await turn1.text());
  assert.deepEqual(first, [b.token]);

  // A is back; book another session on B so the peer-spread (which moves a conversation to the
  // account with fewer foreign sessions) would want to move this one to A.
  await providersDb.updateProviderConnection(a.id, { isActive: true });
  const { reserveOAuthSession } = await import("../../open-sse/services/oauthSessionOccupancy.ts");
  const releaseForeign = reserveOAuthSession(b.id, "another-session");
  const second = stubOpenAI();
  const turn2 = await chat("oauthspread-sticky", "oauthspread-session");
  assert.equal(turn2.status, 200, await turn2.text());
  assert.deepEqual(second, [b.token], "the pinned account is not spread away");
  releaseForeign();
});

test("multi-target Jev tries the healthy sibling of a previously pinned step before another model", async () => {
  await settingsDb.updateSettings({ sessionAffinityTtlMs: 0 });
  const a = await seedAccount("jev-preview-a", 1, null);
  const b = await seedAccount("jev-preview-b", 2, null);
  const combo = "jev-preview-sibling";
  const model = "gpt-4.1-mini";
  await combosDb.createCombo({
    name: combo,
    strategy: "jev",
    models: [`openai/${model}`, "openai/gpt-4.1"],
    config: { connectionAwareExpansion: false, maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
  });
  const attempts: Array<{ token: string; model: string }> = [];
  let failA = false;
  globalThis.fetch = async (_input, init) => {
    const token = new Headers(init?.headers).get("authorization")?.replace(/^Bearer /, "") ?? "";
    const requestedModel = JSON.parse(String(init?.body ?? "{}")).model;
    attempts.push({ token, model: requestedModel });
    if (failA && token === a.token) {
      return Response.json({ error: { message: "upstream unavailable" } }, { status: 500 });
    }
    return buildOpenAIResponse("OK", requestedModel);
  };
  const content = "synthetic Jev continuation";
  const first = await chat(combo, "jev-preview-session", {}, content);
  assert.equal(first.status, 200, await first.text());
  assert.deepEqual(attempts, [{ token: a.token, model }]);
  attempts.length = 0;
  failA = true;
  const next = await chat(combo, "jev-preview-session", {}, content);
  assert.equal(next.status, 200, await next.text());
  assert.deepEqual(attempts, [
    { token: a.token, model },
    { token: b.token, model },
  ]);
});
