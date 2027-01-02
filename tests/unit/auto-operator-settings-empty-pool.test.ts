import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

// An operator setting that removes candidates from the `auto` pool must stay in force when it
// removes all of them: the request is refused and nothing is sent upstream. Each case goes
// through the chat completions route; `fetch` is mocked, so no provider is ever contacted.

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-auto-operator-settings-"));
process.env.DATA_DIR = dataDir;
process.env.HOME = dataDir;
process.env.API_KEY_SECRET ||= "operator-settings-fixture-secret";

const { getDbInstance, resetDbInstance } = await import("@/lib/db/core");
const { createApiKey } = await import("@/lib/db/apiKeys");
const { setExcluded } = await import("@/lib/db/autoCandidateOverrides");
const { createProviderConnection, getProviderConnections } = await import("@/lib/db/providers");
const { deleteProviderConnections } = await import("@/lib/db/providers/deletion");
const {
  addCustomModel,
  getHiddenModelsByProvider,
  replaceSyncedAvailableModelsForConnection,
  setModelIsHidden,
} = await import("@/lib/db/models");
const { updateSettings } = await import("@/lib/db/settings");
const { flushProxyLogsSync } = await import("@/lib/proxyLogger");
const { closeCallLogSaves } = await import("@/lib/usage/callLogs");
const { NOAUTH_PROVIDERS } = await import("@/shared/constants/providers");
const { getModelsByProviderId } = await import("@omniroute/open-sse/config/providerModels");
const { lockModel } = await import("@omniroute/open-sse/services/accountFallback");
const { __resetNoAuthReadinessForTests, registerNoAuthReadiness } =
  await import("@omniroute/open-sse/services/autoCombo/noAuthReadiness");
const { createVirtualAutoCombo, readActiveCatalog } =
  await import("@omniroute/open-sse/services/autoCombo/virtualFactory");
const { settingsCloseAutoPool } =
  await import("@omniroute/open-sse/services/autoCombo/failClosedPool");
const { expandAutoComboCandidatePool } =
  await import("@omniroute/open-sse/services/combo/autoStrategy");
const { __testing: quota } = await import("@omniroute/open-sse/services/autoCombo/freeAccessQuota");
const { POST } = await import("@/app/api/v1/chat/completions/route");

type Settings = Parameters<typeof updateSettings>[0];

const PAID = { provider: "openai", host: "api.openai.com" };
const TOS_AVOID = { provider: "fireworks", host: "api.fireworks.ai" };
const FREE = { provider: "groq", host: "api.groq.com" };
/** Has no paid model, so `hidePaidModels` skips nothing of it. */
const ALL_FREE = { provider: "typhoon", host: "api.opentyphoon.ai" };
/** Keyless and marked ToS "avoid". It runs in a browser, so `fetch` never sees it. */
const KEYLESS_AVOID = "duckduckgo-web";
/** Keyless, and never in the `auto` pool. */
const KEYLESS_UNLISTED = { provider: "aihorde", host: "oai.aihorde.net" };
const HOSTS = [PAID.host, TOS_AVOID.host, FREE.host, ALL_FREE.host, KEYLESS_UNLISTED.host];
const DEFAULTS: Settings = {
  hidePaidModels: false,
  freeAccessPolicy: "off",
  excludeTosAvoid: true,
  modelVisibilityDenylist: [],
  modelVisibilityAllowlist: [],
  blockedProviders: [],
};
// Keeps the keyless providers out of the pool, for the cases that would otherwise not empty it.
const NO_KEYLESS: Settings = { blockedProviders: Object.keys(NOAUTH_PROVIDERS) };

test.after(async () => {
  await closeCallLogSaves();
  flushProxyLogsSync();
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function connect(provider: string): Promise<string> {
  const connection = await createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider} fixture`,
    apiKey: "fixture-only",
    isActive: true,
    testStatus: "active",
  });
  return String(connection.id);
}

async function arrange(settings: Settings, providers: string[]): Promise<Map<string, string>> {
  const existing = await getProviderConnections();
  await deleteProviderConnections(existing.map((connection) => String(connection.id)));
  await updateSettings({ ...DEFAULTS, ...settings });
  const ids = new Map<string, string>();
  for (const provider of providers) ids.set(provider, await connect(provider));
  return ids;
}

function markFreeAllowanceSafe(connectionId: string): void {
  quota.cache.set(`${FREE.provider}::${connectionId}`, {
    fetchedAtMs: Date.now(),
    state: {
      status: "SAFE",
      remainingFreeAllowance: 80,
      resetAt: null,
      checkedAt: new Date().toISOString(),
    },
  });
}

const buildRoute = (apiKeyId?: string) =>
  createVirtualAutoCombo(undefined, undefined, apiKeyId, "auto");

async function poolSize(apiKeyId?: string): Promise<number> {
  return (await buildRoute(apiKeyId)).models.length;
}

/** Whether an empty `auto` stays empty, instead of being filled with the active accounts. */
async function isClosed(): Promise<boolean> {
  return (await buildRoute()).autoConfig.failClosedWhenEmpty === true;
}

function lockEveryModel(provider: string, connectionId = "", forMs = 3_600_000): void {
  for (const { id } of getModelsByProviderId(provider)) {
    lockModel(provider, connectionId, id, "rate_limit", forMs);
  }
}

const CHAT_REPLY = {
  id: "chatcmpl-operator-settings-fixture",
  choices: [{ message: { role: "assistant", content: "OK" }, finish_reason: "stop" }],
  usage: { prompt_tokens: 5, completion_tokens: 1, total_tokens: 6 },
};
const RESPONSES_REPLY = {
  id: "resp_operator_settings_fixture",
  object: "response",
  status: "completed",
  output: [
    {
      id: "msg_operator_settings_fixture",
      type: "message",
      role: "assistant",
      status: "completed",
      content: [{ type: "output_text", text: "OK", annotations: [] }],
    },
  ],
  usage: { input_tokens: 5, output_tokens: 1, total_tokens: 6 },
};

async function send(t: test.TestContext, apiKey?: string) {
  const upstream: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(input instanceof Request ? input.url : String(input));
    if (!HOSTS.includes(url.host) || init?.method !== "POST") {
      return Response.json({ error: { message: "Not part of this fixture" } }, { status: 503 });
    }
    upstream.push(url.host);
    return Response.json(url.pathname.endsWith("/responses") ? RESPONSES_REPLY : CHAT_REPLY);
  });
  const response = await POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
      },
      body: JSON.stringify({
        model: "auto",
        // One conversation per test: a shared first message would add context-handoff requests.
        messages: [{ role: "user", content: `Please answer with OK. (${t.name})` }],
        max_tokens: 16,
        stream: false,
      }),
      // A route that should be refused and is not would keep trying for minutes.
      signal: AbortSignal.timeout(30_000),
    })
  );
  return { status: response.status, body: await response.text(), upstream };
}

function assertRefused(result: Awaited<ReturnType<typeof send>>): void {
  assert.deepEqual(result.upstream, [], "nothing may be sent upstream");
  assert.ok(result.status >= 400, `expected a refusal, got ${result.status}: ${result.body}`);
}

function assertServedBy(result: Awaited<ReturnType<typeof send>>, host: string): void {
  assert.equal(result.status, 200, result.body);
  assert.ok(result.upstream.length > 0);
  assert.deepEqual([...new Set(result.upstream)], [host]);
}

const CASES = [
  { name: "hidePaidModels", settings: { hidePaidModels: true }, removed: PAID },
  { name: "freeAccessPolicy strict", settings: { freeAccessPolicy: "strict" }, removed: PAID },
  {
    name: "the model exposure denylist",
    settings: { ...NO_KEYLESS, modelVisibilityDenylist: [`${PAID.provider}/*`] },
    removed: PAID,
  },
  { name: "excludeTosAvoid", settings: { ...NO_KEYLESS }, removed: TOS_AVOID },
] satisfies { name: string; settings: Settings; removed: typeof PAID }[];

test("fixture check: with no restriction, auto uses the only connection", async (t) => {
  await arrange(NO_KEYLESS, [PAID.provider]);
  assertServedBy(await send(t), PAID.host);
});

for (const { name, settings, removed } of CASES) {
  test(`${name}: auto refuses when it removes every candidate`, async (t) => {
    await arrange(settings, [removed.provider]);
    assert.equal(await poolSize(), 0, "precondition: the setting empties the pool");
    assertRefused(await send(t));
  });

  test(`${name}: auto still uses a candidate it allows`, async (t) => {
    const ids = await arrange(settings, [removed.provider, FREE.provider]);
    markFreeAllowanceSafe(ids.get(FREE.provider) ?? "");
    assertServedBy(await send(t), FREE.host);
  });
}

for (const { name, settings } of [
  { name: "hidePaidModels", settings: { hidePaidModels: true } },
  { name: "the model exposure denylist", settings: { modelVisibilityDenylist: ["anthropic/*"] } },
] satisfies { name: string; settings: Settings }[]) {
  test(`${name}: auto still waits for a locked model when it removes nobody`, async (t) => {
    const { provider, host } = ALL_FREE;
    const ids = await arrange({ ...NO_KEYLESS, ...settings }, [provider]);
    lockEveryModel(provider, ids.get(provider), 1_500);
    assert.equal(await poolSize(), 0, "precondition: every model is locked");
    assert.equal(await isClosed(), false);
    assertServedBy(await send(t), host);
  });
}

// The pool has no candidate for these accounts, but they are active: the catalog that fills an
// empty open route would bring them back.
const LEFT_OUT_OF_THE_POOL = [
  {
    name: "excludeTosAvoid: an account of a keyless provider",
    settings: {},
    account: { provider: KEYLESS_AVOID, authType: "no-auth" },
  },
  {
    name: "the model exposure denylist: an account of a keyless provider",
    settings: { excludeTosAvoid: false, modelVisibilityDenylist: [`${KEYLESS_AVOID}/*`] },
    account: { provider: KEYLESS_AVOID, authType: "no-auth" },
  },
  {
    name: "the model exposure allowlist: an account of a keyless provider",
    settings: { excludeTosAvoid: false, modelVisibilityAllowlist: [`${PAID.provider}/*`] },
    account: { provider: KEYLESS_AVOID, authType: "no-auth" },
  },
  {
    name: "the model exposure denylist: a keyless provider the pool never takes",
    settings: { modelVisibilityDenylist: [`${KEYLESS_UNLISTED.provider}/*`] },
    account: { provider: KEYLESS_UNLISTED.provider, authType: "no-auth" },
  },
  {
    name: "excludeTosAvoid: an account without a credential",
    settings: {},
    account: { provider: TOS_AVOID.provider, authType: "apikey", apiKey: "" },
  },
] satisfies {
  name: string;
  settings: Settings;
  account: Parameters<typeof createProviderConnection>[0];
}[];

const connectionWithoutKey = {
  provider: TOS_AVOID.provider,
  authType: "apikey",
  name: "without a key",
  apiKey: "",
};

/** The keyless providers other than this one stay blocked. */
const onlyKeyless = (provider: string): Settings => ({
  blockedProviders: Object.keys(NOAUTH_PROVIDERS).filter((id) => id !== provider),
});

for (const { name, settings, account } of LEFT_OUT_OF_THE_POOL) {
  test(`${name} does not come back when the others are locked`, async (t) => {
    registerNoAuthReadiness(KEYLESS_AVOID, () => true);
    t.after(() => __resetNoAuthReadinessForTests());
    const ids = await arrange({ ...onlyKeyless(account.provider), ...settings }, [PAID.provider]);
    lockEveryModel(PAID.provider, ids.get(PAID.provider));
    await createProviderConnection({
      ...account,
      name: `${account.provider} fixture`,
      isActive: true,
      testStatus: "active",
    });
    assert.equal(await poolSize(), 0, "precondition: nobody can serve the route");
    const result = await send(t);
    assertRefused(result);
    assert.match(result.body, /"code":"no_eligible_targets"/);
  });
}

test("excludeTosAvoid: a keyless provider without an account closes nothing", async (t) => {
  registerNoAuthReadiness(KEYLESS_AVOID, () => true);
  t.after(() => __resetNoAuthReadinessForTests());
  const ids = await arrange(onlyKeyless(KEYLESS_AVOID), [PAID.provider]);
  lockEveryModel(PAID.provider, ids.get(PAID.provider));
  assert.equal(await poolSize(), 0, "precondition: nobody can serve the route");
  assert.equal(await isClosed(), false);
});

test("the models that can close an empty route are the ones that would fill it", async () => {
  const sync = async (connection: Record<string, unknown>, ids: string[], endpoints?: string[]) => {
    const { id } = await createProviderConnection({ isActive: true, ...connection });
    const provider = String(connection.provider);
    const rows = ids.map((model) => ({ id: model, name: model, supportedEndpoints: endpoints }));
    await replaceSyncedAvailableModelsForConnection(provider, String(id), rows);
  };
  // Static catalogs, one of them of an account without a credential, and an account turned off.
  await arrange({}, [PAID.provider, FREE.provider]);
  await createProviderConnection({ ...connectionWithoutKey, isActive: true });
  await createProviderConnection({ ...connectionWithoutKey, provider: "typhoon", isActive: false });
  // The user's own models replace the static catalog, unless they are hidden or not for chat.
  await addCustomModel(FREE.provider, "own-chat");
  await addCustomModel(FREE.provider, "own-hidden");
  setModelIsHidden(FREE.provider, "own-hidden", true);
  getDbInstance()
    .prepare(
      "UPDATE key_value SET value = json_insert(value, '$[#]', NULL) WHERE namespace = 'customModels' AND key = ?"
    )
    .run(FREE.provider);
  await sync({ provider: "aihorde", authType: "no-auth", name: "keyless" }, ["live-chat"]);
  // An account of the Kimi group, whose models are kept under more than one provider id.
  await sync({ provider: "moonshot", authType: "apikey", name: "kimi", apiKey: "fixture-only" }, [
    "kimi-own",
  ]);
  await sync(
    { provider: "deepgram", authType: "apikey", name: "speech", apiKey: "fixture-only" },
    ["live-speech"],
    ["audio-speech"]
  );
  await sync(
    {
      provider: "openrouter",
      authType: "apikey",
      name: "free only",
      apiKey: "fixture-only",
      providerSpecificData: { importFreeModelsOnly: true },
    },
    ["vendor/paid"]
  );

  const accounts = await getProviderConnections({ isActive: true });
  const deciding = await readActiveCatalog(accounts, getHiddenModelsByProvider());
  const filling = await expandAutoComboCandidatePool([], null);
  const decidingIds = new Set(deciding.map(({ provider, model }) => `${provider}/${model}`));
  assert.deepEqual([...decidingIds].sort(), filling.map(({ modelStr }) => modelStr).sort());
});

test("an empty route closes when the accounts that would fill it cannot be read", async () => {
  const unreadable = () => Promise.reject(new Error("fixture: unreadable catalog"));
  assert.equal(await settingsCloseAutoPool(DEFAULTS, unreadable), true);
});

async function excludeForNewKey(connectionId: string): Promise<{ id: string; key: string }> {
  const { id, key } = await createApiKey("operator-settings", "machine-operator-settings");
  await setExcluded(id, "auto", connectionId, true);
  return { id, key };
}

test("per-key candidate exclusion: auto refuses when it removes every candidate", async (t) => {
  const ids = await arrange(NO_KEYLESS, [PAID.provider]);
  const { id, key } = await excludeForNewKey(ids.get(PAID.provider) ?? "");
  assert.equal(await poolSize(id), 0, "precondition: the exclusion empties the pool");
  assertRefused(await send(t, key));
});

test("per-key candidate exclusion: auto still uses a candidate it allows", async (t) => {
  const ids = await arrange(NO_KEYLESS, [PAID.provider, FREE.provider]);
  const { key } = await excludeForNewKey(ids.get(PAID.provider) ?? "");
  assertServedBy(await send(t, key), FREE.host);
});
