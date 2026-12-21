// End-to-end through handleChat: a capacity 503 (MODEL_CAPACITY_EXHAUSTED) on the first
// Antigravity account is not waited out on that account; the next model call goes out with
// the second account's credential and the request succeeds there.
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("antigravity-503-failover-handler");
const { BaseExecutor, buildRequest, handleChat, resetStorage, settingsDb } = harness;
const providersDb = await import("../../src/lib/db/providers.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const { clearAntigravityProjectCache } =
  await import("../../open-sse/services/antigravityProjectBootstrap.ts");
const { seedAntigravityIdeVersionCache, seedAntigravityCliVersionCache } =
  await import("../../open-sse/services/antigravityVersion.ts");

const { ANTIGRAVITY_RUNTIME_BASE_URLS } =
  await import("../../open-sse/config/antigravityUpstream.ts");

// Exact host names of the Antigravity runtime endpoints the fake fetch answers for.
const ANTIGRAVITY_HOSTS = new Set(
  ANTIGRAVITY_RUNTIME_BASE_URLS.map((baseUrl) => new URL(baseUrl).hostname)
);

const TOKEN_A = "fake-capacity-account-a-token";
const TOKEN_B = "fake-capacity-account-b-token";

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  process.env.ANTIGRAVITY_CREDITS = "off";
  process.env.ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED = "true";
  await resetStorage();
  clearAllModelLockouts();
  await settingsDb.updateSettings({ requestRetry: 0, maxRetryIntervalSec: 0 });
  clearAntigravityProjectCache();
  seedAntigravityIdeVersionCache("2026.12.21-capacity-failover-test");
  seedAntigravityCliVersionCache("2026.12.21-capacity-failover-test");
});

test.afterEach(() => {
  clearAntigravityProjectCache();
  clearAllModelLockouts();
  delete process.env.ANTIGRAVITY_CREDITS;
  delete process.env.ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED;
});

test.after(async () => {
  await harness.cleanup();
});

async function createAccount(name: string, accessToken: string, priority: number) {
  const connection = await providersDb.createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    name,
    email: `${name}@example.test`,
    accessToken,
    refreshToken: `${accessToken}-refresh`,
    expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
    providerSpecificData: { projectId: `${name}-project` },
    isActive: true,
    testStatus: "active",
    priority,
  });
  assert(connection && typeof connection.id === "string");
  return connection;
}

function bearer(request: Request): string {
  return (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
}

test("a capacity 503 on account A sends the next model call with account B's credential", async () => {
  await createAccount("capacity-a", TOKEN_A, 1); // selected first
  await createAccount("capacity-b", TOKEN_B, 2);

  const modelCalls: string[] = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input, init) => {
    const request = input instanceof Request ? input : new Request(input, init);
    const url = new URL(request.url);
    if (url.hostname === "oauth2.googleapis.com") {
      const form = await request.text().catch(() => "");
      const accessToken = form.includes(encodeURIComponent(`${TOKEN_A}-refresh`))
        ? TOKEN_A
        : TOKEN_B;
      return new Response(JSON.stringify({ access_token: accessToken, expires_in: 3600 }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (ANTIGRAVITY_HOSTS.has(url.hostname)) {
      if (!/:(stream)?generateContent$/i.test(url.pathname)) {
        return new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } });
      }
      const token = bearer(request);
      modelCalls.push(token);
      if (token === TOKEN_A) {
        return new Response(
          JSON.stringify({
            error: {
              code: 503,
              message: "No capacity available for model gemini-3.1-flash-lite on the server",
              status: "UNAVAILABLE",
              details: [
                {
                  "@type": "type.googleapis.com/google.rpc.ErrorInfo",
                  reason: "MODEL_CAPACITY_EXHAUSTED",
                  domain: "cloudcode-pa.googleapis.com",
                },
                // A long wait: honouring it on account A would time the test out.
                { "@type": "type.googleapis.com/google.rpc.RetryInfo", retryDelay: "59s" },
              ],
            },
          }),
          { status: 503, headers: { "Content-Type": "application/json" } }
        );
      }
      return new Response(
        'data: {"response":{"candidates":[{"content":{"parts":[{"text":"ok from account B"}]},"finishReason":"STOP"}]}}\n\n',
        { status: 200, headers: { "Content-Type": "text/event-stream" } }
      );
    }
    return new Response("{}", { status: 404, headers: { "Content-Type": "application/json" } });
  };

  try {
    const startedAt = Date.now();
    const response = await handleChat(
      buildRequest({
        body: {
          model: "antigravity/gemini-3.1-flash-lite",
          stream: false,
          messages: [{ role: "user", content: "hello" }],
        },
      })
    );
    const elapsedMs = Date.now() - startedAt;

    assert.equal(response.status, 200);
    assert.match(await response.text(), /ok from account B/);
    assert.deepEqual(modelCalls, [TOKEN_A, TOKEN_B], "one call on A, then the call on B");
    // Google asked for 59s; staying under that (cold start included) shows A was not waited on.
    assert.ok(elapsedMs < 50_000, `must not wait out Google's retry delay, took ${elapsedMs}ms`);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("a 503 without the capacity reason keeps the same-account transport retry when another account exists", async () => {
  // Account A always answers a plain 503. Alone, A gets the executor's retries plus the chat
  // handler's one same-account transport retry. With account B present, A must get the same
  // number of calls before the request moves to B.
  const plain503 = () =>
    new Response(
      JSON.stringify({
        error: {
          code: 503,
          message: "The service is currently unavailable.",
          status: "UNAVAILABLE",
          details: [{ "@type": "type.googleapis.com/google.rpc.RetryInfo", retryDelay: "0.01s" }],
        },
      }),
      { status: 503, headers: { "Content-Type": "application/json" } }
    );
  const originalFetch = globalThis.fetch;
  const run = async (withSibling: boolean) => {
    await resetStorage();
    clearAllModelLockouts();
    await settingsDb.updateSettings({ requestRetry: 0, maxRetryIntervalSec: 0 });
    await createAccount("plain-a", TOKEN_A, 1);
    if (withSibling) await createAccount("plain-b", TOKEN_B, 2);
    const modelCalls: string[] = [];
    globalThis.fetch = async (input, init) => {
      const request = input instanceof Request ? input : new Request(input, init);
      const url = new URL(request.url);
      if (!ANTIGRAVITY_HOSTS.has(url.hostname)) {
        return new Response("{}", { status: 404, headers: { "Content-Type": "application/json" } });
      }
      if (!/:(stream)?generateContent$/i.test(url.pathname)) {
        return new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } });
      }
      const token = bearer(request);
      modelCalls.push(token);
      if (token === TOKEN_A) return plain503();
      return new Response(
        'data: {"response":{"candidates":[{"content":{"parts":[{"text":"ok from account B"}]},"finishReason":"STOP"}]}}\n\n',
        { status: 200, headers: { "Content-Type": "text/event-stream" } }
      );
    };
    try {
      const response = await handleChat(
        buildRequest({
          body: {
            model: "antigravity/gemini-3.1-flash-lite",
            stream: false,
            messages: [{ role: "user", content: "hello" }],
          },
        })
      );
      await response.text();
      const firstB = modelCalls.indexOf(TOKEN_B);
      const callsOnA = (firstB < 0 ? modelCalls : modelCalls.slice(0, firstB)).length;
      return { status: response.status, callsOnA, reachedB: firstB >= 0 };
    } finally {
      globalThis.fetch = originalFetch;
    }
  };

  const alone = await run(false);
  const withSibling = await run(true);
  assert.equal(alone.status, 503);
  assert.ok(alone.callsOnA >= 2, `A alone should be retried, got ${alone.callsOnA} call(s)`);
  assert.equal(withSibling.reachedB, true, "the request still moves to account B");
  assert.equal(withSibling.callsOnA, alone.callsOnA, "A gets the same retries before B");
});

test("with ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED off, a capacity 503 stays on account A", async () => {
  process.env.ANTIGRAVITY_CAPACITY_ACCOUNT_FAILOVER_ENABLED = "false";
  await createAccount("flag-off-a", TOKEN_A, 1);
  await createAccount("flag-off-b", TOKEN_B, 2);

  const modelCalls: string[] = [];
  let callsOnA = 0;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input, init) => {
    const request = input instanceof Request ? input : new Request(input, init);
    const url = new URL(request.url);
    if (!ANTIGRAVITY_HOSTS.has(url.hostname)) {
      return new Response("{}", { status: 404, headers: { "Content-Type": "application/json" } });
    }
    if (!/:(stream)?generateContent$/i.test(url.pathname)) {
      return new Response("{}", { status: 200, headers: { "Content-Type": "application/json" } });
    }
    const token = bearer(request);
    modelCalls.push(token);
    if (token === TOKEN_A && ++callsOnA === 1) {
      return new Response(
        JSON.stringify({
          error: {
            code: 503,
            message: "No capacity available for model gemini-3.1-flash-lite on the server",
            status: "UNAVAILABLE",
            details: [
              {
                "@type": "type.googleapis.com/google.rpc.ErrorInfo",
                reason: "MODEL_CAPACITY_EXHAUSTED",
                domain: "cloudcode-pa.googleapis.com",
              },
              { "@type": "type.googleapis.com/google.rpc.RetryInfo", retryDelay: "0.01s" },
            ],
          },
        }),
        { status: 503, headers: { "Content-Type": "application/json" } }
      );
    }
    const who = token === TOKEN_A ? "A" : "B";
    return new Response(
      `data: {"response":{"candidates":[{"content":{"parts":[{"text":"ok from account ${who}"}]},"finishReason":"STOP"}]}}\n\n`,
      { status: 200, headers: { "Content-Type": "text/event-stream" } }
    );
  };
  try {
    const response = await handleChat(
      buildRequest({
        body: {
          model: "antigravity/gemini-3.1-flash-lite",
          stream: false,
          messages: [{ role: "user", content: "hello" }],
        },
      })
    );
    const text = await response.text();
    assert.equal(response.status, 200, text);
    assert.match(text, /ok from account A/);
    assert.deepEqual(modelCalls, [TOKEN_A, TOKEN_A]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
