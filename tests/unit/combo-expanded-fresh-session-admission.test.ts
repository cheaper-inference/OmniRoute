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

function stubOpenAI(): string[] {
  const dispatched: string[] = [];
  globalThis.fetch = async (_input, init) => {
    const token = new Headers(init?.headers).get("authorization")?.replace(/^Bearer /, "") ?? "";
    dispatched.push(token);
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

function chat(model: string, session: string, headers: Record<string, string> = {}) {
  return handleChat(
    buildRequest({
      headers: { "x-session-id": session, ...headers },
      body: {
        model,
        stream: false,
        messages: [{ role: "user", content: `synthetic ${session} ${crypto.randomUUID()}` }],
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
