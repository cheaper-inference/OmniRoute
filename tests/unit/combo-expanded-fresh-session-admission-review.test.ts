// Review follow-ups for combo-expanded fresh-session admission (#22553): three continuing-session
// paths that must not be treated as fresh sessions just because the combo expanded the account.
//
// 1. A Muse continuation is pinned to its owner account and cannot move; it carries no
//    affinity key, so admission would always see it as fresh.
// 2. With persisted session affinity off (sessionAffinityTtlMs = 0, the default), the
//    combo's own stickiness still recognizes the conversation and puts its account first.
// 3. An expanded step scoped by allowedConnectionIds: a live affinity pin to a full sibling
//    must not starve the healthy account of the step.

import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("combo-expanded-fresh-admission-review");
const { buildOpenAIResponse, buildRequest, combosDb, handleChat, resetStorage, settingsDb } =
  harness;
const providersDb = await import("../../src/lib/db/providers.ts");
const semaphore = await import("../../open-sse/services/accountSemaphore.ts");
const { registerQuotaFetcher } = await import("../../open-sse/services/quotaPreflight.ts");
const stickiness = await import("../../open-sse/services/combo/sessionStickiness.ts");

registerQuotaFetcher("openai", async () => ({ used: 10, total: 100, percentUsed: 0.1 }));
registerQuotaFetcher("muse-code", async () => ({ used: 10, total: 100, percentUsed: 0.1 }));

const HARD_CAP = 3;

type Account = { id: string; token: string };

async function seedAccount(
  provider: string,
  name: string,
  priority: number,
  newSessionMax: number | null,
  extra: Record<string, unknown> = {}
): Promise<Account> {
  const token = `sk-${name}-${crypto.randomUUID().slice(0, 8)}`;
  const row = await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name,
    apiKey: token,
    isActive: true,
    testStatus: "active",
    priority,
    maxConcurrent: HARD_CAP,
    providerSpecificData: {},
    ...extra,
  });
  const id = String(row.id);
  if (newSessionMax != null) {
    await providersDb.updateProviderConnection(id, {
      rateLimitOverrides: { newSessionMaxConcurrent: newSessionMax },
    });
  }
  return { id, token };
}

async function occupy(provider: string, account: Account, count: number) {
  const key = semaphore.buildAccountSemaphoreKey({ provider, accountKey: account.id });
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

function chat(model: string, session: string | null, firstMessage: string) {
  return handleChat(
    buildRequest({
      headers: session ? { "x-session-id": session } : {},
      body: { model, stream: false, messages: [{ role: "user", content: firstMessage }] },
    })
  );
}

test.beforeEach(async () => {
  semaphore.resetAll();
  stickiness.clearAllStickyBindings();
  await resetStorage();
});

test.after(async () => {
  semaphore.resetAll();
  stickiness.clearAllStickyBindings();
  await harness.cleanup();
});

test("a Muse continuation stays on its owner above the new-session threshold", async () => {
  await settingsDb.updateSettings({ fallbackStrategy: "fill-first", autoDbBackup: false });
  const oauth = {
    authType: "oauth",
    accessToken: "muse-token",
    refreshToken: "dca:owner",
  };
  const a = await seedAccount("muse-code", "muse-a", 1, 1, { ...oauth, apiKey: undefined });
  const b = await seedAccount("muse-code", "muse-b", 2, 1, {
    ...oauth,
    accessToken: "muse-token-b",
    refreshToken: "dca:b",
    apiKey: undefined,
  });
  await combosDb.createCombo({
    name: "muse-expanded",
    strategy: "priority",
    models: ["muse-code/muse-wonder-1.0-contributor"],
    config: {
      maxRetries: 0,
      retryDelayMs: 0,
      fallbackDelayMs: 0,
      connectionAwareExpansion: true,
      // Isolate Muse ownership from the combo's own session stickiness.
      disableSessionStickiness: true,
    },
  });
  let inference = 0;
  globalThis.fetch = (async (url: unknown) => {
    if (String(url).endsWith("/muse-code/key")) return Response.json({ api_key: "muse-key" });
    inference += 1;
    return Response.json({
      id: `resp_${inference}`,
      object: "response",
      status: "completed",
      output: [
        {
          type: "message",
          id: `msg_${inference}`,
          role: "assistant",
          content: [{ type: "output_text", text: "OK" }],
        },
      ],
      usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
    });
  }) as typeof fetch;

  const first = await chat("muse-expanded", "muse-session", "hello muse");
  assert.equal(first.status, 200, await first.text());

  // Whichever account owns the session, it is now above its new-session threshold (1) and
  // below the hard cap (3); the continuation cannot move to the other account.
  const releaseA = await occupy("muse-code", a, 1);
  const releaseB = await occupy("muse-code", b, 1);
  try {
    const second = await chat("muse-expanded", "muse-session", "hello muse");
    const body = await second.text();
    assert.equal(second.status, 200, `continuation must stay on its owner: ${body}`);
    assert.equal(inference, 2);
  } finally {
    releaseA();
    releaseB();
  }
});

for (const strategy of ["fill-first", "priority"]) {
  test(`a combo-sticky conversation keeps its account with persisted affinity off (${strategy})`, async () => {
    await settingsDb.updateSettings({
      fallbackStrategy: "fill-first",
      sessionAffinityTtlMs: 0,
      autoDbBackup: false,
    });
    const a = await seedAccount("openai", `sticky-${strategy}-a`, 1, 1);
    const b = await seedAccount("openai", `sticky-${strategy}-b`, 2, 1);
    const combo = `sticky-ttl0-${strategy}`;
    await combosDb.createCombo({
      name: combo,
      strategy,
      models: ["openai/gpt-4.1"],
      config: {
        maxRetries: 0,
        retryDelayMs: 0,
        fallbackDelayMs: 0,
        connectionAwareExpansion: true,
      },
    });
    const dispatched = stubOpenAI();
    const conversation = `conversation ${crypto.randomUUID()}`;

    // First turn on an idle pool: A serves and the combo records a sticky binding to it.
    const first = await chat(combo, null, conversation);
    assert.equal(first.status, 200, await first.text());
    assert.deepEqual(dispatched, [a.token]);

    // Both accounts are at their new-session threshold, below the hard cap.
    const releaseA = await occupy("openai", a, 1);
    const releaseB = await occupy("openai", b, 1);
    try {
      const second = await chat(combo, null, conversation);
      const body = await second.text();
      assert.equal(second.status, 200, `the sticky conversation is not a fresh session: ${body}`);
      assert.deepEqual(dispatched, [a.token, a.token]);
    } finally {
      releaseA();
      releaseB();
    }
  });
}

test("an affinity pin to a full sibling does not starve the healthy account of the step", async () => {
  await settingsDb.updateSettings({
    fallbackStrategy: "fill-first",
    sessionAffinityTtlMs: 60_000,
    autoDbBackup: false,
  });
  const a = await seedAccount("openai", "allow-a", 1, 1);
  const b = await seedAccount("openai", "allow-b", 2, 1);
  await combosDb.createCombo({
    name: "allow-expanded",
    strategy: "priority",
    models: [{ model: "openai/gpt-4.1", allowedConnectionIds: [a.id, b.id] }],
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0, connectionAwareExpansion: true },
  });
  const dispatched = stubOpenAI();

  // Pin the session to B: make A busy so the first turn lands on B.
  let releaseA = await occupy("openai", a, 1);
  try {
    const first = await chat("allow-expanded", "allow-session", "allow first");
    assert.equal(first.status, 200, await first.text());
    assert.deepEqual(dispatched, [b.token]);
  } finally {
    releaseA();
  }

  // B is at its hard cap (it frees up a second later), A is idle. Before #22553 the request
  // queued on B and was served once B freed; it must not turn into a 503.
  const releaseB = await occupy("openai", b, HARD_CAP);
  const timer = setTimeout(releaseB, 1_000);
  try {
    const second = await chat("allow-expanded", "allow-session", "allow second");
    const body = await second.text();
    assert.equal(second.status, 200, `A has room; the step must not 503: ${body}`);
    assert.equal(dispatched.length, 2);
    assert.ok([a.token, b.token].includes(dispatched[1]), "served inside the step's allowlist");
  } finally {
    clearTimeout(timer);
    releaseB();
  }
});
