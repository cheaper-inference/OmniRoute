/**
 * The lasting "banned" state needs the provider's own verdict. An HTML page (a proxy or a CDN in
 * front of the provider) is not one, and neither is a phrase that an error repeats from the request.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("error-page-keeps-account");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { isAccountDeactivated } = await import("../../open-sse/services/accountFallback.ts");
const originalFetch = globalThis.fetch;

test.beforeEach(async () => await harness.resetStorage());
test.after(async () => {
  globalThis.fetch = originalFetch;
  await harness.cleanup();
});

const HTML_PAGE =
  "<!DOCTYPE html><html><head><title>Access denied</title></head><body>blocked</body></html>";

async function send(provider: string, model: string, reply: () => Response) {
  const oauth = provider !== "openai";
  const conn = await providersDb.createProviderConnection({
    provider,
    authType: oauth ? "oauth" : "apikey",
    name: `${provider}-account`,
    ...(oauth
      ? {
          email: "someone@example.invalid",
          accessToken: "test-token-0000",
          refreshToken: "test-refresh-0000",
          expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
        }
      : { apiKey: "sk-test-" + "0000" }),
    isActive: true,
    testStatus: "active",
  });
  globalThis.fetch = (async (url: unknown) =>
    /\/oauth\/|\/token\b/.test(String(url))
      ? Response.json({ access_token: "test-token-0001", expires_in: 3600 })
      : reply()) as typeof fetch;
  const res = await ask(provider, model);
  await res.text();
  assert.notEqual(res.status, 200);
  const row = await providersDb.getProviderConnectionById(String(conn.id));
  const until = row?.rateLimitedUntil ? Date.parse(String(row.rateLimitedUntil)) : 0;
  return { status: row?.testStatus, active: row?.isActive, waitMs: until - Date.now() };
}

const html403 = () =>
  new Response(HTML_PAGE, { status: 403, headers: { "content-type": "text/html" } });
const errorReply = (status: number, message: string) => () =>
  Response.json({ error: { message } }, { status });
const ask = (provider: string, model: string) =>
  POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model: `${provider}/${model}`,
        stream: false,
        messages: [{ role: "user", content: "hi" }],
      }),
    })
  );

for (const [provider, model] of [
  ["claude", "claude-sonnet-4-5"],
  ["codex", "gpt-5.5"],
]) {
  test(`${provider}: an HTML 403 page does not ban the account`, async () => {
    const row = await send(provider, model, html403);
    assert.equal(row.active, true);
    assert.notEqual(row.status, "banned");
    assert.ok(row.waitMs < 10 * 60_000, `short wait, got ${row.waitMs} ms`);
  });
}

test("a 400 that quotes a ban phrase from the request does not ban the account", async () => {
  const row = await send(
    "openai",
    "gpt-4o",
    errorReply(400, "Unknown value: 'account has been disabled'")
  );
  assert.equal(row.active, true);
  assert.notEqual(row.status, "banned");
});

// The status keeps a banned account out of routing; the switch only moves when the operator's
// "auto-disable banned accounts" setting is on.
for (const autoDisable of [false, true]) {
  test(`control: the provider's own ban text still bans, auto-disable ${autoDisable ? "on" : "off"}`, async () => {
    await harness.settingsDb.updateSettings({
      autoDisableBannedAccounts: autoDisable,
      autoDisableBannedScope: "all",
    });
    const row = await send("claude", "claude-sonnet-4-5", errorReply(403, "account_deactivated"));
    assert.equal(row.status, "banned");
    assert.equal(row.active, !autoDisable);

    let chats = 0;
    globalThis.fetch = (async (url: unknown) => {
      if (String(url).includes("/messages")) chats += 1;
      return Response.json({ error: { message: "unused" } }, { status: 500 });
    }) as typeof fetch;
    const next = await ask("claude", "claude-sonnet-4-5");
    await next.text();
    assert.notEqual(next.status, 200);
    assert.equal(chats, 0, "a banned account gets no traffic");
  });
}

test("quoted text is not a ban phrase; the provider's own text and codes are", () => {
  for (const text of [
    "Unknown value: 'account has been disabled'",
    "Unknown value: `account has been disabled`",
    'Unknown value: "account has been disabled"',
    '{"error":{"message":"Unknown value: \\"account has been disabled\\""}}',
    "<html><body>account has been disabled</body></html>",
    "Unsupported values: 'a', 'account has been disabled'",
  ]) {
    assert.equal(isAccountDeactivated(text), false, text);
  }
  for (const text of [
    "Your account has been disabled.",
    "You've been told: your account has been disabled and you can't use it",
    '{"error":{"code":"account_deactivated","message":"see \'billing\'"}}',
    '{ "error": { "message": "Your account has been suspended" } }',
    "Error code: 401 - {'error': {'code': 'account_deactivated'}}",
    '{"a":1,"code":"user_inactive"}',
  ]) {
    assert.equal(isAccountDeactivated(text), true, text);
  }
});
