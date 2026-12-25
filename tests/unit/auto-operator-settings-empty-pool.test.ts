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

const { resetDbInstance } = await import("@/lib/db/core");
const { createApiKey } = await import("@/lib/db/apiKeys");
const { setExcluded } = await import("@/lib/db/autoCandidateOverrides");
const { createProviderConnection, getProviderConnections } = await import("@/lib/db/providers");
const { deleteProviderConnections } = await import("@/lib/db/providers/deletion");
const { updateSettings } = await import("@/lib/db/settings");
const { flushProxyLogsSync } = await import("@/lib/proxyLogger");
const { closeCallLogSaves } = await import("@/lib/usage/callLogs");
const { NOAUTH_PROVIDERS } = await import("@/shared/constants/providers");
const { getModelsByProviderId } = await import("@omniroute/open-sse/config/providerModels");
const { lockModel } = await import("@omniroute/open-sse/services/accountFallback");
const { createVirtualAutoCombo } =
  await import("@omniroute/open-sse/services/autoCombo/virtualFactory");
const { __testing: quota } = await import("@omniroute/open-sse/services/autoCombo/freeAccessQuota");
const { POST } = await import("@/app/api/v1/chat/completions/route");

type Settings = Parameters<typeof updateSettings>[0];

const PAID = { provider: "openai", host: "api.openai.com" };
const TOS_AVOID = { provider: "fireworks", host: "api.fireworks.ai" };
const FREE = { provider: "groq", host: "api.groq.com" };
/** Has no paid model, so `hidePaidModels` skips nothing of it. */
const ALL_FREE = { provider: "typhoon", host: "api.opentyphoon.ai" };
const HOSTS = [PAID.host, TOS_AVOID.host, FREE.host, ALL_FREE.host];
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

async function poolSize(apiKeyId?: string): Promise<number> {
  return (await createVirtualAutoCombo(undefined, undefined, apiKeyId, "auto")).models.length;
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
    for (const { id } of getModelsByProviderId(provider)) {
      lockModel(provider, ids.get(provider) ?? "", id, "rate_limit", 1_500);
    }
    assert.equal(await poolSize(), 0, "precondition: every model is locked");
    assertServedBy(await send(t), host);
  });
}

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
