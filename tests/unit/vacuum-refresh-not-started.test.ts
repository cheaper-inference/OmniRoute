/**
 * A VACUUM keeps an expired token from being renewed: its replacement could not be saved. The
 * account was not refused, so the request moves on and the account stays active.
 */
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("vacuum-refresh");
const providers = await import("../../src/lib/db/providers.ts");
const models = await import("../../src/lib/db/models.ts");
const { getCircuitBreaker } = await import("../../src/shared/utils/circuitBreaker.ts");
const { isModelLocked } = await import("../../open-sse/services/accountFallback.ts");
const { createVacuumHolds } = await import("../../src/sse/handlers/chat/vacuumHolds.ts");
const { markTrustedLocalRateLimitResponse } =
  await import("../../open-sse/services/rateLimitManager/errors.ts");
const { refreshNotStartedError } =
  await import("../../open-sse/services/tokenRefresh/refreshNotStarted.ts");

const PROVIDERS: [provider: string, model: string, data?: Record<string, unknown>][] = [
  ["claude", "claude-sonnet-5"],
  ["codex", "gpt-5.5"],
  ["antigravity", "gemini-3-flash", { projectId: "project" }],
  ["github", "gpt-5-mini"],
  ["kimi-coding", "kimi-k2.5"],
  [
    "chatgpt",
    "gpt-5.5",
    {
      issuer: "https://auth.openai.com",
      subject: "subject",
      clientId: "oaiapp_test",
      scopes: ["chatgpt.tokens.use.direct", "resource.invoke"],
    },
  ],
];

/** A VACUUM that every wait gives up on at once, instead of after 30 seconds. */
function startEndlessVacuum() {
  const controller = new AbortController();
  controller.abort();
  globalThis.__omnirouteDbVacuum = { controller, done: Promise.resolve() };
}

/** 401 for the tokens and keys in `refused`, a good answer for the others. */
function upstream(refused: string[]) {
  const sent: string[] = [];
  globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) => {
    const request = JSON.stringify([h.toPlainHeaders(init.headers), String(init.body ?? "")]);
    sent.push(request);
    if (!refused.some((secret) => request.includes(secret))) {
      return h.buildOpenAIResponse("good answer");
    }
    const error = { type: "authentication_error", message: "token expired", code: "token_expired" };
    return Response.json({ error }, { status: 401 });
  }) as typeof fetch;
  return sent;
}

async function seedExpired(
  provider: string,
  model: string,
  data: Record<string, unknown> = {},
  refreshToken = `refresh-${provider}`
) {
  const account = await providers.createProviderConnection({
    provider,
    authType: "oauth",
    name: provider,
    email: `${provider}@example.test`,
    accessToken: `expired-${provider}`,
    refreshToken,
    expiresAt: new Date(Date.now() - 60_000).toISOString(),
    isActive: true,
    testStatus: "active",
    priority: 1,
    providerSpecificData: data,
  });
  const id = String(account.id);
  await models.replaceSyncedAvailableModelsForConnection(provider, id, [
    { id: model, name: model, source: "imported" },
  ]);
  return id;
}

async function ask(model: string, stream = false) {
  const { key } = await h.seedApiKey();
  const messages = [{ role: "user", content: crypto.randomUUID() }];
  const response: Response = await h.handleChat(
    h.buildRequest({ authKey: key, body: { model, stream, messages } })
  );
  return { status: response.status, text: await response.text() };
}

async function assertUntouched(id: string, provider: string, model: string) {
  const account = await providers.getProviderConnectionById(id);
  assert.equal(account?.testStatus, "active");
  assert.equal(account?.isActive, true);
  assert.equal(account?.rateLimitedUntil ?? null, null);
  assert.equal(account?.errorCode ?? null, null);
  assert.equal(isModelLocked(provider, id, model), false);
  assert.equal(getCircuitBreaker(provider).getStatus().failureCount, 0);
}

test.beforeEach(async () => {
  await h.resetStorage();
  h.BaseExecutor.RETRY_CONFIG.delayMs = 0;
});
test.afterEach(() => {
  globalThis.__omnirouteDbVacuum = undefined;
});
test.after(() => h.cleanup());

for (const [provider, model, data] of PROVIDERS) {
  for (const stream of [false, true]) {
    test(`${provider}, stream ${stream}: 503, and the account stays active`, async () => {
      const id = await seedExpired(provider, model, data);
      upstream([`expired-${provider}`]);
      startEndlessVacuum();
      const reply = await ask(`${provider}/${model}`, stream);
      assert.equal(reply.status, 503, reply.text);
      assert.match(reply.text, /compacting its database/);
      await assertUntouched(id, provider, model);
    });
  }
}

/** When streaming, a second refresh can follow the first one. Here the VACUUM starts in between. */
const SECOND_REFRESH: [provider: string, model: string, startsAt: string, call: number][] = [
  // The token endpoint is down. Calls 1 and 2 come before the request, 3 to 5 are the first refresh.
  ["claude", "claude-sonnet-5", "/oauth/token", 5],
  // The renewed token is refused too.
  ["github", "gpt-5-mini", "/chat/completions", 2],
];

for (const [provider, model, startsAt, call] of SECOND_REFRESH) {
  test(`${provider}: the VACUUM starts before the second refresh`, async () => {
    const id = await seedExpired(provider, model);
    let calls = 0;
    globalThis.fetch = (async (input: string | URL | Request) => {
      const url = input instanceof Request ? input.url : String(input);
      if (url.includes(startsAt) && ++calls === call) startEndlessVacuum();
      if (/\/messages|\/chat\/completions/.test(url)) {
        return Response.json({ error: { message: "token expired" } }, { status: 401 });
      }
      if (provider === "claude") return new Response("down", { status: 500 });
      const expires_at = Math.floor(Date.now() / 1000) + 1500;
      return Response.json({ access_token: "new", token: "new", expires_in: 1500, expires_at });
    }) as typeof fetch;
    const reply = await ask(`${provider}/${model}`, true);
    assert.equal(calls, call);
    assert.equal(reply.status, 503, reply.text);
    assert.match(reply.text, /compacting its database/);
    await assertUntouched(id, provider, model);
  });
}

test("chatgpt: a refresh that the provider rejected is a 401 even if the VACUUM starts meanwhile", async () => {
  const id = await seedExpired(...PROVIDERS[5], "refresh-revoked");
  globalThis.fetch = (async () => {
    startEndlessVacuum();
    return Response.json({ error: "invalid_grant" }, { status: 400 });
  }) as typeof fetch;
  const reply = await ask("chatgpt/gpt-5.5");
  assert.equal(reply.status, 401, reply.text);
  assert.match(reply.text, /Sign in again/);
  assert.equal((await providers.getProviderConnectionById(id))?.testStatus, "expired");
});

test("another account answers", async () => {
  const id = await seedExpired("claude", "claude-sonnet-5");
  await h.seedConnection("claude", { name: "key", apiKey: "sk-good", priority: 2 });
  await h.settingsDb.updateSettings({ fallbackStrategy: "fill-first" });
  upstream(["expired-claude"]);
  startEndlessVacuum();
  const reply = await ask("claude/claude-sonnet-5");
  assert.equal(reply.status, 200, reply.text);
  await assertUntouched(id, "claude", "claude-sonnet-5");
});

test("the only other account fails: the answer is still to try again", async () => {
  const id = await seedExpired("claude", "claude-sonnet-5");
  await h.seedConnection("claude", { name: "key", apiKey: "sk-wrong", priority: 2 });
  await h.settingsDb.updateSettings({ fallbackStrategy: "fill-first" });
  upstream(["expired-claude", "sk-wrong"]);
  startEndlessVacuum();
  const reply = await ask("claude/claude-sonnet-5");
  assert.equal(reply.status, 503, reply.text);
  assert.match(reply.text, /compacting its database/);
  await assertUntouched(id, "claude", "claude-sonnet-5");
});

test("after the cooldown of the other account, the held one is not tried again", async () => {
  const id = await seedExpired("claude", "claude-sonnet-5");
  await h.seedConnection("claude", {
    name: "key",
    apiKey: "sk-good",
    priority: 2,
    rateLimitedUntil: new Date(Date.now() + 1500).toISOString(),
  });
  await h.settingsDb.updateSettings({ fallbackStrategy: "fill-first" });
  const sent = upstream(["expired-claude"]);
  startEndlessVacuum();
  const reply = await ask("claude/claude-sonnet-5");
  assert.equal(reply.status, 200, reply.text);
  assert.deepEqual(
    sent.map((request) => request.includes("expired-claude")),
    [true, false]
  );
  await assertUntouched(id, "claude", "claude-sonnet-5");
});

test("an account is held only while the VACUUM runs", () => {
  const holds = createVacuumHolds();
  const response = markTrustedLocalRateLimitResponse(
    new Response(null, { status: 503 }),
    refreshNotStartedError()
  );
  startEndlessVacuum();
  holds.note("refused", { response: new Response(null, { status: 503 }) });
  holds.note("held", { response });
  assert.deepEqual([...holds.exclusions(["other"])], ["other", "held"]);
  assert.equal(holds.response, response);
  globalThis.__omnirouteDbVacuum = undefined;
  assert.deepEqual([...holds.exclusions(["other"])], ["other"]);
  assert.equal(holds.response, null);
});

test("a combo moves to its next model", async () => {
  const id = await seedExpired("claude", "claude-sonnet-5");
  await h.seedConnection("openai", { name: "key", apiKey: "sk-good" });
  await h.combosDb.createCombo({
    name: "team",
    strategy: "priority",
    models: ["claude/claude-sonnet-5", "openai/gpt-4o-mini"],
  });
  const sent = upstream(["expired-claude"]);
  startEndlessVacuum();
  const reply = await ask("team");
  assert.equal(reply.status, 200, reply.text);
  assert.match(reply.text, /good answer/);
  assert.equal(sent.length, 2);
  await assertUntouched(id, "claude", "claude-sonnet-5");
});

test("a wrong API key is still a 401: there is nothing to renew", async () => {
  const account = await h.seedConnection("openai", { name: "key", apiKey: "sk-wrong" });
  upstream(["sk-wrong"]);
  startEndlessVacuum();
  const reply = await ask("openai/gpt-4o-mini");
  assert.equal(reply.status, 401, reply.text);
  const stored = await providers.getProviderConnectionById(String(account.id));
  assert.equal(Number(stored?.errorCode), 401);
});
