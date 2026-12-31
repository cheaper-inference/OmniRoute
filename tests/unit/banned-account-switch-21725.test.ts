import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

process.env.OMNIROUTE_DISABLE_CREDENTIAL_HEALTH_CHECK = "true";

const harness = await createChatPipelineHarness("banned-account-switch");
const { buildClaudeResponse, buildOpenAIResponse, buildRequest, handleChat } = harness;
const { resetStorage, settingsDb } = harness;
const providersDb = await import("../../src/lib/db/providers.ts");
const providerByIdRoute = await import("../../src/app/api/providers/[id]/route.ts");
const scheduler = await import("../../src/lib/credentialHealth/scheduler.ts");
const { isBanDisabled } = await import("../../src/lib/providers/operatorDisable.ts");
const { markAccountUnavailable } = await import("../../src/sse/services/auth.ts");
const { NOAUTH_PROVIDERS } = await import("../../src/shared/constants/providers.ts");

type Provider = "kimi-coding" | "claude" | "openai";

const MODEL: Record<Provider, string> = {
  "kimi-coding": "k3",
  claude: "claude-sonnet-4-5-20250929",
  openai: "gpt-4o",
};
/** An account-level refusal with no ban phrase, and one that names the deactivated account. */
const REFUSED = { status: 403, message: "Access to this resource is refused." };
const DEACTIVATED = { status: 401, message: "Your account has been deactivated." };

let refusal = REFUSED;
let chatTokens: string[] = [];
let credentialProbes: string[] = [];

function stubUpstream() {
  chatTokens = [];
  credentialProbes = [];
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = input instanceof Request ? input.url : String(input);
    const headers = new Headers(init?.headers);
    const token = (
      headers.get("x-api-key") ||
      headers.get("authorization")?.replace(/^Bearer /, "") ||
      ""
    ).trim();
    if (url.includes("/usage")) return Response.json({}, { status: 500 });
    if (url.endsWith("/models")) {
      credentialProbes.push(token);
      return Response.json({ data: [] });
    }
    const body = init?.body ? (JSON.parse(String(init.body)) as { model?: string }) : {};
    chatTokens.push(token);
    if (token === "token-first") {
      return Response.json(
        { error: { message: refusal.message, type: "permission_error" } },
        { status: refusal.status }
      );
    }
    return url.includes("/messages")
      ? buildClaudeResponse("ok", String(body.model))
      : buildOpenAIResponse("ok", String(body.model));
  }) as typeof fetch;
}

async function account(provider: Provider, name: string, priority: number): Promise<string> {
  const later = new Date(Date.now() + 60 * 60 * 1000).toISOString();
  const row = (await providersDb.createProviderConnection({
    provider,
    authType: provider === "openai" ? "apikey" : "oauth",
    name,
    priority,
    isActive: true,
    testStatus: "active",
    ...(provider === "openai"
      ? { apiKey: `token-${name}` }
      : {
          email: `${name}@example.invalid`,
          accessToken: `token-${name}`,
          expiresAt: later,
          tokenExpiresAt: later,
        }),
  })) as { id: string };
  return row.id;
}

/** Two accounts; the first one is refused by the upstream on the first turn. */
async function refuseFirstAccount(provider: Provider): Promise<string> {
  const first = await account(provider, "first", 1);
  await account(provider, "second", 2);
  assert.equal(await ask(provider), 200, "the second account answers the refused turn");
  assert.equal(chatTokens[0], "token-first");
  return first;
}

async function ask(provider: Provider): Promise<number> {
  const response = await handleChat(
    buildRequest({
      body: {
        model: `${provider}/${MODEL[provider]}`,
        stream: false,
        messages: [{ role: "user", content: `turn ${chatTokens.length}` }],
      },
    })
  );
  await response.text();
  return response.status;
}

async function state(id: string) {
  const row = (await providersDb.getProviderConnectionById(id)) as Record<string, unknown>;
  return { testStatus: row.testStatus, isActive: row.isActive };
}

async function hasBanMark(id: string): Promise<boolean> {
  const row = await providersDb.getProviderConnectionById(id);
  return isBanDisabled(row as { providerSpecificData?: unknown });
}

async function autoDisable(enabled: boolean, scope: "all" | "subscription" = "all") {
  await settingsDb.updateSettings({
    autoDisableBannedAccounts: enabled,
    autoDisableBannedScope: scope,
  });
}

test.beforeEach(async () => {
  await resetStorage();
  await settingsDb.updateSettings({ blockedProviders: Object.keys(NOAUTH_PROVIDERS) });
  scheduler.__test_resetCredentialHealthScheduler();
  refusal = REFUSED;
  stubUpstream();
});

test.after(async () => {
  scheduler.stopCredentialHealthCheck();
  await harness.cleanup();
});

for (const [provider, answer] of [
  ["kimi-coding", REFUSED],
  ["claude", REFUSED],
  ["kimi-coding", DEACTIVATED],
  ["claude", DEACTIVATED],
  ["openai", DEACTIVATED],
] as const) {
  test(`${provider} ${answer.status}: the setting is off, so a refused account stays on and out of routing`, async () => {
    await autoDisable(false);
    refusal = answer;
    const first = await refuseFirstAccount(provider);
    assert.deepEqual(await state(first), { testStatus: "banned", isActive: true });

    chatTokens = [];
    assert.equal(await ask(provider), 200);
    assert.ok(!chatTokens.includes("token-first"), "a refused account gets no more traffic");
  });

  test(`${provider} ${answer.status}: the setting is on, so a refused account is switched off`, async () => {
    await autoDisable(true);
    refusal = answer;
    const first = await refuseFirstAccount(provider);
    assert.deepEqual(await state(first), { testStatus: "banned", isActive: false });
  });
}

test("the subscription scope leaves a refused API key on and switches a refused login off", async () => {
  await autoDisable(true, "subscription");
  refusal = DEACTIVATED;
  const apiKey = await refuseFirstAccount("openai");
  assert.deepEqual(await state(apiKey), { testStatus: "banned", isActive: true });

  chatTokens = [];
  const login = await refuseFirstAccount("claude");
  assert.deepEqual(await state(login), { testStatus: "banned", isActive: false });
});

test("a CodeBuddy account restriction follows the setting too", async () => {
  const restriction = JSON.stringify({ code: 11140, msg: "account restricted" });
  for (const enabled of [false, true]) {
    await autoDisable(enabled);
    const row = (await providersDb.createProviderConnection({
      provider: "codebuddy-cn",
      authType: "oauth",
      name: `restricted-${enabled}`,
      accessToken: `token-${enabled}`,
      isActive: true,
      testStatus: "active",
    })) as { id: string };
    const result = await markAccountUnavailable(row.id, 403, restriction, "codebuddy-cn", "glm-5");
    assert.equal(result.shouldFallback, false);
    assert.deepEqual(await state(row.id), { testStatus: "banned", isActive: !enabled });
    assert.equal(await hasBanMark(row.id), !enabled, "left on, it waits for the operator");
  }
});

test("the periodic credential test does not put a refused account back in routing", async () => {
  await autoDisable(false);
  refusal = DEACTIVATED;
  const first = await refuseFirstAccount("openai");

  await scheduler.forceSweep();
  assert.deepEqual(credentialProbes, ["token-second"]);
  assert.deepEqual(await state(first), { testStatus: "banned", isActive: true });
});

test("switching a refused account off and on again lets the periodic test clear it", async () => {
  await autoDisable(false);
  refusal = DEACTIVATED;
  const first = await refuseFirstAccount("openai");
  for (const isActive of [false, true]) {
    const response = await providerByIdRoute.PUT(
      await makeManagementSessionRequest(`http://localhost/api/providers/${first}`, {
        method: "PUT",
        body: { isActive },
      }),
      { params: Promise.resolve({ id: first }) }
    );
    assert.equal(response.status, 200);
  }
  assert.deepEqual(await state(first), { testStatus: "banned", isActive: true });

  await scheduler.forceSweep();
  assert.ok(credentialProbes.includes("token-first"));
  assert.deepEqual(await state(first), { testStatus: "active", isActive: true });
});
