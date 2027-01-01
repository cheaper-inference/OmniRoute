import test from "node:test";
import assert from "node:assert/strict";
import { setTimeout as sleep } from "node:timers/promises";

import { createChatPipelineHarness } from "../../integration/_chatPipelineHarness.ts";

/**
 * A combo asks whether a target can run before it sends the request. That question picks an
 * account the same way the dispatch does, and it used to count as a use of that account. With
 * session affinity off, one request then advanced the account rotation two or three times, so
 * round-robin over two accounts could send everything to the second one.
 */
const harness = await createChatPipelineHarness("combo-counts-account-once");
const { buildOpenAIResponse, buildRequest, combosDb, handleChat, resetStorage, settingsDb } =
  harness;
const { createProviderConnection, getProviderConnectionById } =
  await import("../../../src/lib/db/providers.ts");
const { readMuseOwnershipValue } = await import("../../../src/lib/db/museSessionOwnership.ts");
const { museSessionScope } = await import("../../../src/sse/services/museSessionOwnership.ts");
const { getProviderCredentials } = await import("../../../src/sse/services/auth.ts");
const { createComboCredentialPreflight } =
  await import("../../../src/sse/handlers/chat/comboCredentialPreflight.ts");
const { canReusePreselectedChatCredentials } =
  await import("../../../src/sse/handlers/chatCredentialSelection.ts");
const { resetExplicitProbeMapForTests } =
  await import("../../../src/sse/services/explicitInactiveProbe.ts");
const { _resetAllDecks } = await import("../../../src/shared/utils/shuffleDeck.ts");

const PROVIDER = "openai";
const MODEL = "openai/gpt-4.1-mini";
const OTHER_MODEL = "openai/gpt-4o-mini";
type AuthType = "apikey" | "oauth";
type ComboModel = string | { model: string; connectionId: string };

test.beforeEach(async () => {
  await resetStorage();
  _resetAllDecks();
  resetExplicitProbeMapForTests();
});

test.after(async () => {
  _resetAllDecks();
  await harness.cleanup();
});

/** Accounts in priority order. The returned names are what `send` reports. */
async function seedAccounts(names: string[], authType: AuthType = "apikey"): Promise<string[]> {
  for (const [index, name] of names.entries()) {
    await createProviderConnection({
      provider: PROVIDER,
      authType,
      name,
      email: `${name}@example.test`,
      ...(authType === "oauth" ? { accessToken: `cred-${name}` } : { apiKey: `cred-${name}` }),
      isActive: true,
      testStatus: "active",
      priority: index + 1,
      providerSpecificData: {},
    });
  }
  return names;
}

async function setUp(
  accountStrategy: Record<string, unknown>,
  {
    strategy = "priority",
    models = [MODEL],
    provider = PROVIDER,
  }: { strategy?: string; models?: ComboModel[]; provider?: string } = {}
) {
  await settingsDb.updateSettings({
    sessionAffinityTtlMs: 0,
    requestRetry: 0,
    maxRetryIntervalSec: 0,
    providerStrategies: { [provider]: accountStrategy },
  });
  await combosDb.createCombo({
    name: "rotation",
    strategy,
    config: { maxRetries: 0, retryDelayMs: 0 },
    models,
  });
}

let turn = 0;
/** Send one new conversation through the chat route and report the account that served it. */
async function send(): Promise<string> {
  const text = `question ${++turn}`;
  const response = await handleChat(
    buildRequest({
      body: { model: "rotation", stream: false, messages: [{ role: "user", content: text }] },
    })
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as { choices: { message: { content: string } }[] };
  return body.choices[0].message.content;
}

/** The upstream answers with the name of the account whose credential it received. */
function answerWithAccountName() {
  globalThis.fetch = async (_input, init) => {
    const credential = new Headers(init?.headers).get("authorization") ?? "";
    return buildOpenAIResponse(credential.replace("Bearer cred-", ""), "gpt-4.1-mini");
  };
}

async function sendInOrder(count: number): Promise<string[]> {
  answerWithAccountName();
  const served: string[] = [];
  for (let i = 0; i < count; i++) {
    served.push(await send());
    await sleep(5); // the next request must see a later lastUsedAt
  }
  return served;
}

const roundRobin = (limit: number) => ({
  fallbackStrategy: "round-robin",
  stickyRoundRobinLimit: limit,
});

for (const authType of ["apikey", "oauth"] as const) {
  for (const strategy of ["priority", "weighted", "round-robin", "random"]) {
    test(`${strategy} combo: round-robin alternates two ${authType} accounts`, async () => {
      const [a, b] = await seedAccounts(["a", "b"], authType);
      await setUp(roundRobin(1), { strategy });

      assert.deepEqual(await sendInOrder(4), [a, b, a, b]);
    });
  }

  test(`round-robin shares requests equally among three ${authType} accounts`, async () => {
    const [a, b, c] = await seedAccounts(["a", "b", "c"], authType);
    await setUp(roundRobin(1));

    assert.deepEqual(await sendInOrder(6), [a, b, c, a, b, c]);
  });

  test(`round-robin keeps an ${authType} account for its whole limit`, async () => {
    const [a, b] = await seedAccounts(["a", "b"], authType);
    await setUp(roundRobin(3));

    assert.deepEqual(await sendInOrder(6), [a, a, a, b, b, b]);
  });
}

for (const fallbackStrategy of ["least-used", "strict-random"]) {
  test(`${fallbackStrategy} uses every account once before it repeats one`, async () => {
    const accounts = await seedAccounts(["a", "b"]);
    await setUp({ fallbackStrategy });

    const served = await sendInOrder(4);
    assert.deepEqual(served.slice(0, 2).sort(), accounts);
    assert.deepEqual(served.slice(2).sort(), accounts);
  });
}

test("a second step on the same provider does not take a turn it never used", async () => {
  const [a, b, c] = await seedAccounts(["a", "b", "c"]);
  await setUp(roundRobin(1), { models: [MODEL, OTHER_MODEL] });

  assert.deepEqual(await sendInOrder(6), [a, b, c, a, b, c]);
});

test("a request that fails over counts once on each account it was sent to", async () => {
  const [a, b, c] = await seedAccounts(["a", "b", "c"]);
  await setUp(roundRobin(3));
  const received: string[] = [];
  globalThis.fetch = async (_input, init) => {
    const account = (new Headers(init?.headers).get("authorization") ?? "").replace(
      "Bearer cred-",
      ""
    );
    received.push(account);
    if (account !== a) return buildOpenAIResponse(account, "gpt-4.1-mini");
    return Response.json(
      { error: { message: "Rate limit reached", type: "rate_limit_error" } },
      { status: 429, headers: { "retry-after": "60" } }
    );
  };

  const served: string[] = [];
  for (let i = 0; i < 4; i++) {
    served.push(await send());
    await sleep(5);
  }

  // The request a refused is the first of b's three, so c takes over on the fourth.
  assert.deepEqual(received, [a, b, b, b, c]);
  assert.deepEqual(served, [b, b, b, c]);
});

test("requests sent at the same time go to different accounts", async () => {
  const accounts = await seedAccounts(["a", "b", "c", "d"]);
  await setUp(roundRobin(1));
  answerWithAccountName();

  const served = await Promise.all(accounts.map(() => send()));
  assert.deepEqual(served.sort(), accounts);
});

for (const accountStrategy of [
  roundRobin(1),
  { fallbackStrategy: "least-used" },
  { fallbackStrategy: "strict-random" },
]) {
  test(`${accountStrategy.fallbackStrategy}: an availability check does not take the turn`, async () => {
    await seedAccounts(["a", "b"]);
    await setUp(accountStrategy);
    const choose = async (affinityReadOnly: boolean) => {
      const chosen = await getProviderCredentials(PROVIDER, null, null, null, { affinityReadOnly });
      await sleep(5);
      assert.ok(chosen?.connectionId);
      return chosen;
    };

    const first = await choose(false);
    const checked = await choose(true);
    assert.notEqual(checked.connectionId, first.connectionId);

    // The dispatch must choose for itself: reusing the check's account would skip the record.
    const { evaluateComboCredentials, takeComboPreselectedCredentials } =
      createComboCredentialPreflight(new Map(), false, () => {});
    assert.equal(evaluateComboCredentials(checked, MODEL, undefined, true), true);
    const kept = takeComboPreselectedCredentials(MODEL) as typeof checked;
    assert.equal(await canReusePreselectedChatCredentials(kept, MODEL, {}), false);

    assert.equal((await choose(false)).connectionId, checked.connectionId);
    assert.equal((await choose(false)).connectionId, first.connectionId);
  });
}

test("expiry-first: an availability check does not record a use", async () => {
  await seedAccounts(["a", "b"]);
  await setUp({ fallbackStrategy: "expiry-first" });
  const lastUsedAt = async (id: string) => (await getProviderConnectionById(id))?.lastUsedAt;

  const checked = await getProviderCredentials(PROVIDER, null, null, null, {
    affinityReadOnly: true,
  });
  assert.ok(checked?.connectionId);
  assert.ok(!(await lastUsedAt(checked.connectionId)));
  assert.equal(await canReusePreselectedChatCredentials(checked, MODEL, {}), false);

  const sent = await getProviderCredentials(PROVIDER);
  assert.equal(sent?.connectionId, checked.connectionId);
  assert.ok(await lastUsedAt(checked.connectionId));
});

test("a strategy that records nothing still reuses the account that was checked", async () => {
  await seedAccounts(["a", "b"]);
  await settingsDb.updateSettings({
    sessionAffinityTtlMs: 0,
    providerStrategies: { [PROVIDER]: { fallbackStrategy: "random" } },
  });

  const checked = await getProviderCredentials(PROVIDER, null, null, null, {
    affinityReadOnly: true,
  });
  assert.equal(await canReusePreselectedChatCredentials(checked, MODEL, {}), true);
});

/**
 * A pinned account the gateway switched off gets one trial request a minute, and a success turns
 * it back on. The check takes that trial, so the dispatch has to use the credentials it returned.
 */
test("a pinned account the gateway switched off is still tried and turned back on", async () => {
  const connection = await createProviderConnection({
    provider: PROVIDER,
    authType: "apikey",
    name: "off",
    apiKey: "cred-off",
    isActive: false,
    testStatus: "active",
    providerSpecificData: {},
  });
  const connectionId = String(connection.id);
  await setUp(roundRobin(1), { strategy: "random", models: [{ model: MODEL, connectionId }] });

  assert.deepEqual(await sendInOrder(1), ["off"]);
  const isActive = async () => (await getProviderConnectionById(connectionId))?.isActive === true;
  assert.ok(await harness.waitFor(isActive), "the success must turn the account back on");
});

/**
 * Muse keeps a session on the OAuth account that owns it, and reads the account the check chose
 * to know whether the request goes to an OAuth account at all. With API-key and OAuth accounts
 * in one pool, a dispatch that chose again could land on an OAuth account nobody claimed.
 */
test("a mixed Muse pool never sends a session to an OAuth account that does not own it", async () => {
  const model = "muse-code/muse-spark-1.3";
  const accounts = new Map<string, string>();
  for (const [index, name] of ["key", "oauth-1", "oauth-2"].entries()) {
    const isKey = name === "key";
    const connection = await createProviderConnection({
      provider: "muse-code",
      authType: isKey ? "apikey" : "oauth",
      name,
      email: `${name}@example.test`,
      ...(isKey
        ? { apiKey: `cred-${name}` }
        : { accessToken: `cred-${name}`, refreshToken: `dca:${name}` }),
      isActive: true,
      testStatus: "active",
      priority: index + 1,
      providerSpecificData: {},
    });
    accounts.set(`Bearer cred-${name}`, String(connection.id));
  }
  await setUp(roundRobin(1), { models: [model], provider: "muse-code" });

  const sessions = Array.from({ length: 6 }, (_, index) => `muse-session-${index}`);
  const servedBy = new Map<string, string>();
  globalThis.fetch = async (_input, init) => {
    const session = sessions.find((id) => String(init?.body).includes(`from ${id}.`));
    assert.ok(session, "only the inference request should reach the upstream");
    servedBy.set(session, new Headers(init?.headers).get("authorization") ?? "");
    return Response.json({
      id: `resp-${session}`,
      object: "response",
      status: "completed",
      output: [
        { type: "message", role: "assistant", content: [{ type: "output_text", text: "OK" }] },
      ],
      usage: { input_tokens: 1, output_tokens: 1, total_tokens: 2 },
    });
  };

  await Promise.all(
    sessions.map(async (session) => {
      const headers = { "x-session-id": session };
      const response = await handleChat(
        buildRequest({
          headers,
          body: {
            model: "rotation",
            stream: false,
            messages: [{ role: "user", content: `hello from ${session}.` }],
          },
        })
      );
      assert.equal(response.status, 200, await response.text());
    })
  );

  assert.equal(servedBy.size, sessions.length);
  for (const [session, credential] of servedBy) {
    if (credential === "Bearer cred-key") continue;
    const scope = museSessionScope({}, { "x-session-id": session }, null);
    const owner = JSON.parse(readMuseOwnershipValue(`session:${scope}`) ?? "null");
    assert.equal(owner?.connectionId, accounts.get(credential), `${session} has no owner`);
  }
});
