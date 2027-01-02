import test from "node:test";
import assert from "node:assert/strict";

// xai-oauth was grandfathered without OAUTH_TEST_CONFIG (#8408), so dashboard
// "Test Connection" always returned "Provider test not supported" and stored
// testStatus=error on a working OAuth account. Mirror grok-cli #7610 coverage.
const { testOAuthConnection } = await import("../../src/app/api/providers/[id]/test/route.ts");
const { OAUTH_TEST_CONFIG } =
  await import("../../src/app/api/providers/[id]/test/oauthTestConfig.ts");

const originalFetch = globalThis.fetch;

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test("OAUTH_TEST_CONFIG covers xai-oauth and alias xao", () => {
  assert.ok((OAUTH_TEST_CONFIG as Record<string, unknown>)["xai-oauth"]);
  assert.ok((OAUTH_TEST_CONFIG as Record<string, unknown>).xao);
});

test("xai-oauth Test Connection is no longer unsupported", async () => {
  globalThis.fetch = async () =>
    new Response(JSON.stringify({ choices: [{ message: { content: "ok" } }] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });

  const result = await testOAuthConnection({
    provider: "xai-oauth",
    accessToken: "healthy-access-token",
    refreshToken: "healthy-refresh-token",
    tokenExpiresAt: new Date(Date.now() + 3600_000).toISOString(),
  });

  assert.notEqual(result.diagnosis?.type, "unsupported");
  assert.notEqual(result.error, "Provider test not supported");
  assert.equal(result.valid, true);
});

test("xao alias Test Connection uses the same probe", async () => {
  let calledUrl = "";
  let body: Record<string, unknown> = {};
  globalThis.fetch = async (url, init) => {
    body = JSON.parse(String(init?.body));
    calledUrl = String(url);
    return new Response("{}", { status: 200, headers: { "content-type": "application/json" } });
  };

  const result = await testOAuthConnection({
    provider: "xao",
    accessToken: "healthy-access-token",
    tokenExpiresAt: new Date(Date.now() + 3600_000).toISOString(),
  });

  assert.equal(result.valid, true);
  assert.equal(calledUrl, "https://api.x.ai/v1/responses");
  assert.ok(body.input);
  assert.equal(body.messages, undefined);
  assert.equal(body.store, false);
  assert.equal(body.stream, false);
});

test("xAI API key validation falls back from model discovery to a Responses probe", async () => {
  const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");
  const urls: string[] = [];
  let sent: Record<string, unknown> = {};
  globalThis.fetch = async (url, init) => {
    urls.push(String(url));
    if (urls.length === 1) return new Response("not found", { status: 404 });
    sent = JSON.parse(String(init?.body));
    return Response.json({ id: "resp_probe" });
  };
  const result = await validateProviderApiKey({ provider: "xai", apiKey: "test-key" });
  assert.equal(result.valid, true);
  assert.deepEqual(urls, ["https://api.x.ai/v1/models", "https://api.x.ai/v1/responses"]);
  assert.ok(sent.input);
  assert.equal(sent.messages, undefined);
  assert.equal(sent.store, false);
  assert.equal(sent.max_output_tokens, 1);
});
