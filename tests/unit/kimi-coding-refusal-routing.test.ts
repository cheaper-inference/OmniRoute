import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("kimi-refusal-routing");
const { buildClaudeResponse, buildOpenAIResponse, buildRequest, handleChat } = harness;
const { combosDb, resetStorage, settingsDb } = harness;
const providersDb = await import("../../src/lib/db/providers.ts");
const { NOAUTH_PROVIDERS } = await import("../../src/shared/constants/providers.ts");
const { clearAllModelLockouts, getModelLockoutInfo } =
  await import("../../open-sse/services/accountFallback.ts");

type Kind = "kimi-coding" | "kimi-coding-apikey";
type Send = { token: string; model: string };

// Sources: https://www.kimi.com/code/docs/en/kimi-code/error-reference.html (model, context and
// membership), https://github.com/openclaw/openclaw/issues/142524 (weekly limit as a 403) and
// https://github.com/MoonshotAI/kimi-code/issues/413 (client).
const REFUSAL = {
  model:
    "Your current subscription does not have access to k3.1-pro. Upgrade to higher-tier Kimi Code plans. Upgrade: https://www.kimi.com/code?from=server_k31-pro_error#pricing",
  context:
    "Your current plan supports only k3 up to 256K context. 1M context is available on higher-tier Kimi Code plans. Upgrade: https://www.kimi.com/code?from=server_k3_error#pricing",
  membership:
    "We're unable to verify your membership benefits at this time. Please ensure your membership is active.",
  weekly:
    "You've reached your weekly (7-day) usage limit. Your quota will reset when the current 7-day window ends. To continue now, purchase extra usage or upgrade your plan: https://www.kimi.com/membership/subscription?tab=quota",
  monthly: "You've reached your monthly usage limit for this billing cycle",
  client:
    "Kimi For Coding is currently only available for Coding Agents such as Kimi CLI, Claude Code, Roo Code, Kilo Code, etc.",
};

let sends: Send[] = [];
let refuse: (send: Send) => string | null = () => null;
let turn = 0;

function stubUpstream() {
  sends = [];
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = input instanceof Request ? input.url : String(input);
    const headers = new Headers(init?.headers);
    const token = (
      headers.get("x-api-key") ||
      headers.get("authorization")?.replace(/^Bearer /, "") ||
      ""
    ).trim();
    if (url.includes("/usages")) return Response.json({}, { status: 500 });
    const body = init?.body ? (JSON.parse(String(init.body)) as { model?: string }) : {};
    const send = { token, model: String(body.model) };
    sends.push(send);
    const message = refuse(send);
    if (message) {
      return Response.json(
        { error: { message, type: "access_terminated_error" } },
        { status: 403 }
      );
    }
    return url.includes("/messages")
      ? buildClaudeResponse("ok", send.model)
      : buildOpenAIResponse("ok", send.model);
  }) as typeof fetch;
}

async function account(provider: Kind, name: string, priority: number): Promise<string> {
  const later = new Date(Date.now() + 60 * 60 * 1000).toISOString();
  const oauth = provider === "kimi-coding";
  const row = (await providersDb.createProviderConnection({
    provider,
    authType: oauth ? "oauth" : "apikey",
    name,
    priority,
    isActive: true,
    testStatus: "active",
    ...(oauth
      ? {
          email: `${name}@example.invalid`,
          accessToken: `token-${name}`,
          refreshToken: `refresh-${name}`,
          expiresAt: later,
          tokenExpiresAt: later,
        }
      : { apiKey: `token-${name}` }),
  })) as { id: string };
  return row.id;
}

async function ask(model: string) {
  const from = sends.length;
  const response = await handleChat(
    buildRequest({
      body: { model, stream: false, messages: [{ role: "user", content: `turn ${++turn}` }] },
    })
  );
  await response.text();
  return {
    status: response.status,
    tokens: sends.slice(from).map((send) => send.token),
    models: sends.slice(from).map((send) => send.model),
  };
}

async function state(id: string) {
  const row = (await providersDb.getProviderConnectionById(id)) as Record<string, unknown>;
  return {
    testStatus: row.testStatus,
    isActive: row.isActive,
    lastErrorType: row.lastErrorType,
    pauseMs: row.rateLimitedUntil
      ? new Date(
          Number.isNaN(Number(row.rateLimitedUntil))
            ? String(row.rateLimitedUntil)
            : Number(row.rateLimitedUntil)
        ).getTime() - Date.now()
      : 0,
  };
}

test.beforeEach(async () => {
  await resetStorage();
  clearAllModelLockouts();
  await settingsDb.updateSettings({
    blockedProviders: Object.keys(NOAUTH_PROVIDERS),
    autoDisableBannedAccounts: true,
    autoDisableBannedScope: "all",
  });
  refuse = ({ token }) => (token === "token-first" ? REFUSAL.model : null);
  stubUpstream();
});

test.after(() => harness.cleanup());

for (const provider of ["kimi-coding", "kimi-coding-apikey"] as const) {
  test(`${provider}: a model outside the plan is locked alone and the account keeps serving`, async () => {
    const first = await account(provider, "first", 1);
    await account(provider, "second", 2);
    refuse = ({ token, model }) =>
      token === "token-first" && model.includes("k3.1-pro") ? REFUSAL.model : null;

    const refused = await ask(`${provider}/k3.1-pro`);
    assert.equal(refused.status, 200);
    assert.equal(refused.tokens.at(0), "token-first");
    assert.equal(refused.tokens.at(-1), "token-second");

    const after = await state(first);
    assert.equal(after.testStatus, "active");
    assert.equal(after.isActive, true);
    assert.equal(after.pauseMs, 0);
    assert.equal(getModelLockoutInfo(provider, first, "k3.1-pro")?.reason, "model_not_found");

    assert.deepEqual((await ask(`${provider}/k3.1-pro`)).tokens, ["token-second"]);
    assert.deepEqual((await ask(`${provider}/k3`)).tokens, ["token-first"]);
  });

  test(`${provider}: a context size above the plan moves on without a lock or a pause`, async () => {
    const first = await account(provider, "first", 1);
    await account(provider, "second", 2);
    refuse = ({ token }) =>
      token === "token-first" && sends.length === 1 ? REFUSAL.context : null;

    const refused = await ask(`${provider}/k3`);
    assert.equal(refused.status, 200);
    assert.deepEqual(refused.tokens, ["token-first", "token-second"]);
    const after = await state(first);
    assert.equal(after.testStatus, "active");
    assert.equal(after.isActive, true);
    assert.equal(after.pauseMs, 0);
    assert.equal(getModelLockoutInfo(provider, first, "k3"), null);

    assert.deepEqual((await ask(`${provider}/k3`)).tokens, ["token-first"]);
  });

  test(`${provider}: a spent weekly quota waits for the date in the refusal, or a day without one`, async () => {
    const day = 24 * 60 * 60 * 1000;
    const first = await account(provider, "first", 1);
    const second = await account(provider, "second", 2);
    await account(provider, "third", 3);
    // The published text has no date. The dated wording is ours.
    const dated = `You've reached your weekly (7-day) usage limit. Your quota will reset at ${new Date(Date.now() + 3 * day).toISOString()}`;
    refuse = ({ token }) =>
      token === "token-third" ? null : token === "token-first" ? dated : REFUSAL.weekly;

    assert.equal((await ask(`${provider}/k3`)).status, 200);
    for (const [id, pause] of [
      [first, 3 * day],
      [second, day],
    ] as const) {
      const after = await state(id);
      assert.equal(after.isActive, true);
      assert.equal(after.testStatus, "unavailable");
      assert.ok(Math.abs(after.pauseMs - pause) < 60_000, String(after.pauseMs));
    }
    assert.deepEqual((await ask(`${provider}/k3`)).tokens, ["token-third"]);
  });
}

test("kimi-coding: a spent billing cycle leaves the login on, as its older text does", async () => {
  const first = await account("kimi-coding", "first", 1);
  await account("kimi-coding", "second", 2);
  refuse = ({ token }) => (token === "token-first" ? REFUSAL.monthly : null);

  assert.equal((await ask("kimi-coding/k3")).status, 200);
  const after = await state(first);
  assert.equal(after.isActive, true);
  assert.equal(after.testStatus, "credits_exhausted");
  assert.deepEqual((await ask("kimi-coding/k3")).tokens, ["token-second"]);
});

for (const kind of ["membership", "client"] as const) {
  test(`kimi-coding: a ${kind} refusal pauses the login for two minutes and never bans it`, async () => {
    const first = await account("kimi-coding", "first", 1);
    await account("kimi-coding", "second", 2);
    refuse = ({ token }) => (token === "token-first" ? REFUSAL[kind] : null);

    assert.equal((await ask("kimi-coding/k3")).status, 200);
    const after = await state(first);
    assert.notEqual(after.testStatus, "banned");
    assert.equal(after.isActive, true);
    assert.equal(after.lastErrorType, "project_route_error");
    assert.ok(after.pauseMs > 100_000 && after.pauseMs <= 120_000, String(after.pauseMs));
    assert.deepEqual((await ask("kimi-coding/k3")).tokens, ["token-second"]);

    await providersDb.updateProviderConnection(first, {
      rateLimitedUntil: new Date(Date.now() - 1000).toISOString(),
    });
    refuse = () => null;
    assert.deepEqual((await ask("kimi-coding/k3")).tokens, ["token-first"]);
  });
}

test("a combo keeps the account for its next model after a plan refusal", async () => {
  const only = await account("kimi-coding", "first", 1);
  refuse = ({ model }) => (model.includes("k3.1-pro") ? REFUSAL.model : null);
  await combosDb.createCombo({
    name: "kimi-plan-combo",
    strategy: "priority",
    models: ["kimi-coding/k3.1-pro", "kimi-coding/k3"],
  });

  const answer = await ask("kimi-plan-combo");
  assert.equal(answer.status, 200);
  assert.match(String(answer.models.at(-1)), /^k3$/);
  const after = await state(only);
  assert.equal(after.testStatus, "active");
  assert.equal(after.isActive, true);
});

test("control: an unknown 403 still bans and disables the login", async () => {
  const first = await account("kimi-coding", "first", 1);
  await account("kimi-coding", "second", 2);
  refuse = ({ token }) => (token === "token-first" ? "Access denied for this account." : null);

  assert.equal((await ask("kimi-coding/k3")).status, 200);
  const after = await state(first);
  assert.equal(after.testStatus, "banned");
  assert.equal(after.isActive, false);
});
