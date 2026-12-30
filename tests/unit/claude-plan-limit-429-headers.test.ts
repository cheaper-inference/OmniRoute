// A Claude client at its plan limit needs the `anthropic-ratelimit-unified-*` headers on the
// 429, under the same per-key header policy as on a successful answer.
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("claude-limit-headers");
const { POST } = await import("../../src/app/api/v1/messages/route.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { updateApiKeySelfServiceSettings } =
  await import("../../src/lib/db/apiKeySelfServiceSettings.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const originalFetch = globalThis.fetch;
const FLAG = "ANTHROPIC_NONSTREAMING_ACCOUNT_HEADERS_ENABLED";
const MODEL = "claude-sonnet-4-6";

// Anthropic's own words for a spent plan: the account then rests for long, not for seconds.
const PLAN_LIMIT = "This request would exceed your account's rate limit. Please try again later.";

const LIMIT_HEADERS = {
  "Content-Type": "application/json",
  "retry-after": "3600",
  "anthropic-ratelimit-unified-status": "rejected",
  "anthropic-ratelimit-unified-reset": String(Math.floor(Date.now() / 1000) + 3600),
  "anthropic-ratelimit-unified-representative-claim": "five_hour",
  "anthropic-ratelimit-requests-remaining": "0",
  "anthropic-organization-id": "org-sample",
};

test.afterEach(() => {
  delete process.env[FLAG];
  globalThis.fetch = originalFetch;
});

test.after(async () => {
  clearAllModelLockouts();
  await h.cleanup();
});

async function reset() {
  await h.resetStorage();
  clearAllModelLockouts();
  // No restart after the rest period: the refusal is answered at once.
  await h.settingsDb.updateSettings({ requestRetry: 0 });
}

function claudeAccount(name = "claude-oauth") {
  return createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name,
    email: `${name}@example.com`,
    accessToken: `token-${name}`,
    expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
    isActive: true,
    testStatus: "active",
    providerSpecificData: { quotaPreflightEnabled: false },
  });
}

function limitAnswer(message = PLAN_LIMIT) {
  return new Response(
    JSON.stringify({ type: "error", error: { type: "rate_limit_error", message } }),
    { status: 429, headers: LIMIT_HEADERS }
  );
}

async function ask({ stream = true, model = `claude/${MODEL}`, apiKey = "" } = {}) {
  const response = await POST(
    h.buildRequest({
      url: "http://localhost/v1/messages",
      authKey: apiKey || null,
      // Claude Code: its stream is held long enough for a refusal to stay a real 429.
      headers: { "anthropic-version": "2023-06-01", "user-agent": "claude-cli/2.0.0" },
      body: { model, stream, max_tokens: 64, messages: [{ role: "user", content: "hello" }] },
    }),
    {}
  );
  const text = await response.text();
  return { status: response.status, headers: response.headers, text };
}

function unifiedOf(headers: Headers) {
  return [...headers.keys()].filter((k) => k.startsWith("anthropic-ratelimit-unified-")).sort();
}

const EXPECTED = Object.keys(LIMIT_HEADERS)
  .filter((k) => k.startsWith("anthropic-ratelimit-unified-"))
  .sort();

for (const stream of [true, false]) {
  test(`the plan-limit 429 carries the unified headers (stream: ${stream})`, async () => {
    await reset();
    await claudeAccount();
    if (!stream) process.env[FLAG] = "true";
    globalThis.fetch = (async () => limitAnswer()) as typeof fetch;

    const r = await ask({ stream });
    assert.equal(r.status, 429, r.text);
    assert.deepEqual(unifiedOf(r.headers), EXPECTED);
    assert.equal(r.headers.get("anthropic-ratelimit-unified-status"), "rejected");
    assert.ok(Number(r.headers.get("retry-after")) > 0, "the wait is still there");
    assert.equal(r.headers.get("anthropic-organization-id"), null);
    assert.equal(r.headers.get("anthropic-ratelimit-requests-remaining"), null);
  });
}

test("a non-stream 429 has none while non-stream account headers are off", async () => {
  await reset();
  await claudeAccount();
  globalThis.fetch = (async () => limitAnswer()) as typeof fetch;

  const r = await ask({ stream: false });
  assert.equal(r.status, 429, r.text);
  assert.deepEqual(unifiedOf(r.headers), []);
});

for (const mode of ["strip", "auto"] as const) {
  test(`a key with the '${mode}' header policy gets none`, async () => {
    await reset();
    await claudeAccount();
    const key = await h.seedApiKey();
    updateApiKeySelfServiceSettings(key.id, { anthropicRateLimitHeaders: mode });
    globalThis.fetch = (async () => limitAnswer()) as typeof fetch;

    const r = await ask({ apiKey: key.key });
    assert.equal(r.status, 429, r.text);
    assert.deepEqual(unifiedOf(r.headers), []);
  });
}

test("a key with the default header policy gets them", async () => {
  await reset();
  await claudeAccount();
  const key = await h.seedApiKey();
  globalThis.fetch = (async () => limitAnswer()) as typeof fetch;

  const r = await ask({ apiKey: key.key });
  assert.equal(r.status, 429, r.text);
  assert.deepEqual(unifiedOf(r.headers), EXPECTED);
});

test("another provider's 429 gets none", async () => {
  await reset();
  await h.seedConnection("anthropic");
  globalThis.fetch = (async () => limitAnswer()) as typeof fetch;

  const r = await ask({ model: `anthropic/${MODEL}` });
  assert.equal(r.status, 429, r.text);
  assert.deepEqual(unifiedOf(r.headers), []);
});

test("headers of a Claude account do not reach the 429 of the next combo target", async () => {
  await reset();
  await claudeAccount();
  await h.seedConnection("anthropic");
  await createCombo({
    name: "claude-then-api",
    strategy: "priority",
    models: [`claude/${MODEL}`, `anthropic/${MODEL}`],
  });
  let calls = 0;
  globalThis.fetch = (async () => {
    calls++;
    if (calls === 1) return limitAnswer();
    return new Response(JSON.stringify({ error: { message: "slow down" } }), {
      status: 429,
      headers: { "Content-Type": "application/json", "retry-after": "3600" },
    });
  }) as typeof fetch;

  const r = await ask({ model: "claude-then-api" });
  assert.equal(r.status, 429, r.text);
  assert.deepEqual(unifiedOf(r.headers), []);
});

test("an answer from the next account keeps only its own headers", async () => {
  await reset();
  await claudeAccount("first");
  await claudeAccount("second");
  let calls = 0;
  globalThis.fetch = (async () => {
    calls++;
    if (calls === 1) return limitAnswer();
    return h.buildClaudeResponse("answer");
  }) as typeof fetch;

  const r = await ask({ stream: false });
  assert.equal(r.status, 200, r.text);
  assert.deepEqual(unifiedOf(r.headers), []);
});

test("after a restart the 429 carries the headers of the last answer", async () => {
  await reset();
  await h.settingsDb.updateSettings({ requestRetry: 1, maxRetryIntervalSec: 5 });
  await claudeAccount();
  let calls = 0;
  globalThis.fetch = (async () => {
    calls++;
    // A burst limit first: its short rest is over within the request. Then the plan limit.
    return limitAnswer(calls === 1 ? "slow down" : PLAN_LIMIT);
  }) as typeof fetch;

  const r = await ask();
  assert.equal(r.status, 429, r.text);
  assert.equal(calls, 2);
  assert.deepEqual(unifiedOf(r.headers), EXPECTED);
});
