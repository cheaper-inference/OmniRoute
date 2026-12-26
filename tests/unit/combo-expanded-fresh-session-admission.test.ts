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
  const first = await chat(combo, "message-first", {}, message);
  assert.equal(first.status, 200, await first.text());
  const release = await occupy(a, 2);
  try {
    const second = await chat(combo, "message-second", {}, message);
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
    const first = await chat(combo, "weighted-first", {}, message);
    assert.equal(first.status, 200, await first.text());
    assert.deepEqual(dispatched, [a.token]);
    const releaseA = await occupy(a, 2);
    try {
      const second = await chat(combo, "weighted-second", {}, message);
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
    const first = await chat("outer-priority", "weighted-first", {}, message);
    assert.equal(first.status, 200, await first.text());
    assert.deepEqual(dispatched, [a.token]);
    const releaseA = await occupy(a, 2);
    try {
      const second = await chat("outer-priority", "weighted-second", {}, message);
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
  const first = await chat(combo, "jev-first", {}, message);
  assert.equal(first.status, 200, await first.text());
  const release = await occupy(a, 2);
  try {
    const fresh = await chat(combo, "jev-fresh");
    assert.equal(fresh.ok, false);
    assert.deepEqual(dispatched, [a.token]);
    const unchanged = await chat(legacy, "jev-legacy");
    assert.equal(unchanged.status, 200, await unchanged.text());
    const second = await chat(combo, "jev-second", {}, message);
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
