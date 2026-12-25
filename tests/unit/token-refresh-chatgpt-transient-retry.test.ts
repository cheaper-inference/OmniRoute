import test from "node:test";
import assert from "node:assert/strict";

const { refreshWithRetry, getCircuitBreakerStatus } =
  await import("../../open-sse/services/tokenRefresh/circuitBreaker.ts");
const { ChatGptExecutor } = await import("../../open-sse/executors/chatgpt.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => resetDbInstance());

const ORIGINAL_FETCH = globalThis.fetch;
test.afterEach(() => {
  globalThis.fetch = ORIGINAL_FETCH;
});

function dueCredentials() {
  return {
    accessToken: "at1",
    refreshToken: "rt1",
    expiresAt: "2020-01-01T00:00:00Z",
    providerSpecificData: { clientId: "oaiapp_transient", scopes: [] },
  };
}

test("a 503 from the ChatGPT token endpoint is retried inside the request", async () => {
  let calls = 0;
  globalThis.fetch = (async () => {
    calls++;
    if (calls === 1) return Response.json({ error: "temporarily_unavailable" }, { status: 503 });
    return Response.json({ access_token: "at2", refresh_token: "rt2", expires_in: 3600 });
  }) as typeof fetch;
  const executor = new ChatGptExecutor();
  const result = (await refreshWithRetry(
    () => executor.refreshCredentials(dueCredentials() as never, null),
    3,
    null,
    "chatgpt-transient-retry"
  )) as { accessToken?: string } | null;
  assert.equal(calls, 2, `token endpoint hit ${calls}x; the 503 was not retried`);
  assert.equal(result?.accessToken, "at2");
});

test("a token endpoint that keeps failing with 5xx counts as one breaker failure and returns null", async () => {
  const provider = "chatgpt-transient-exhausted";
  let attempts = 0;
  const result = await refreshWithRetry(
    async () => {
      attempts++;
      return { error: "temporary_refresh_error", status: 502 };
    },
    3,
    null,
    provider
  );
  assert.equal(attempts, 3);
  assert.equal(result, null);
  assert.equal(getCircuitBreakerStatus()[provider]?.failures, 1);
});

test("refresh_not_ready is not retried: waiting 1s and 2s cannot make the token due", async () => {
  let attempts = 0;
  const notReady = { error: "temporary_refresh_error", code: "refresh_not_ready", status: 503 };
  const result = await refreshWithRetry(
    async () => {
      attempts++;
      return notReady;
    },
    3,
    null,
    "chatgpt-not-ready"
  );
  assert.equal(attempts, 1);
  assert.deepEqual(result, notReady);
});
