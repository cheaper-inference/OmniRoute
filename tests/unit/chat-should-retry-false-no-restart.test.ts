// An upstream that answers `x-should-retry: false` says a second identical request cannot
// succeed. The chat route must not restart the request after the account cooldown.
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("chat-should-retry-false");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const {
  BaseExecutor,
  buildOpenAIResponse,
  buildRequest,
  resetStorage,
  seedConnection,
  settingsDb,
} = harness;

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await resetStorage();
  clearAllModelLockouts();
});

test.afterEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = harness.originalRetryDelayMs;
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

const refusal = (status: number, headers: Record<string, string>) =>
  new Response(JSON.stringify({ error: { message: "Rate limit exceeded" } }), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });

/** Sends one chat request and records which account key each upstream call used. */
async function send(reply: (call: number) => Response, keys = 1, stream = false) {
  for (let i = 1; i <= keys; i++) {
    await seedConnection("openai", { name: `openai-${i}`, apiKey: `sk-test-000${i}` });
  }
  const usedKeys: string[] = [];
  globalThis.fetch = (async (url: unknown, init?: RequestInit) => {
    if (!String(url).includes("/chat/completions")) return Response.json({ data: [] });
    usedKeys.push(new Headers(init?.headers).get("authorization") ?? "");
    return reply(usedKeys.length);
  }) as typeof fetch;
  const response = await POST(
    buildRequest({
      body: {
        model: "openai/gpt-4.1",
        stream,
        messages: [{ role: "user", content: `hi ${crypto.randomUUID()}` }],
      },
    })
  );
  await response.text();
  return { status: response.status, calls: usedKeys.length, accounts: new Set(usedKeys).size };
}

for (const status of [429, 500]) {
  for (const stream of [false, true]) {
    test(`a ${status} with x-should-retry false is sent once (stream: ${stream})`, async () => {
      const out = await send(() => refusal(status, { "x-should-retry": "false" }), 1, stream);
      assert.equal(out.calls, 1);
    });
  }

  test(`a ${status} with x-should-retry false is sent once per account`, async () => {
    const out = await send(() => refusal(status, { "x-should-retry": "false" }), 3);
    assert.equal(out.calls, 3);
    assert.equal(out.accounts, 3);
  });
}

test("the client still gets the upstream status", async () => {
  const out = await send(() => refusal(429, { "x-should-retry": "0" }));
  assert.equal(out.status, 429);
  assert.equal(out.calls, 1);
});

// A 500 is never repeated by the executor, so the second call below is the restart itself.
for (const [label, headers] of [
  ["no x-should-retry header", {}],
  ["x-should-retry true", { "x-should-retry": "true" }],
] as const) {
  test(`with ${label} the request is still restarted after the cooldown`, async () => {
    await settingsDb.updateSettings({ requestRetry: 1 });
    const out = await send((call) =>
      call === 1 ? refusal(500, headers) : buildOpenAIResponse("recovered")
    );
    assert.equal(out.status, 200);
    assert.equal(out.calls, 2);
  });
}

test("accounts cooling down: the wait, then one call per account and no restart", async () => {
  await settingsDb.updateSettings({ requestRetry: 2 });
  const rateLimitedUntil = new Date(Date.now() + 1000).toISOString();
  for (let i = 1; i <= 3; i++) {
    await seedConnection("openai", {
      name: `cooling-${i}`,
      apiKey: `sk-test-100${i}`,
      rateLimitedUntil,
    });
  }
  const out = await send(() => refusal(429, { "x-should-retry": "false" }), 0);
  assert.equal(out.status, 429);
  assert.equal(out.calls, 3);
  assert.equal(out.accounts, 3);
});
