import test from "node:test";
import assert from "node:assert/strict";

const { createChatPipelineHarness } = await import("../integration/_chatPipelineHarness.ts");
const harness = await createChatPipelineHarness("chatgpt-refresh-outage");
const { createProviderConnection, getProviderConnectionById } =
  await import("../../src/lib/db/providers.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");
const { ChatGptExecutor } = await import("../../open-sse/executors/chatgpt.ts");
const { setRefreshMutexMaxMsForTest } = await import("../../open-sse/services/tokenRefresh.ts");

const ORIGINAL_FETCH = globalThis.fetch;
const EXPIRED = "2020-01-01T00:00:00Z";
const providerSpecificData = {
  issuer: "https://auth.openai.com",
  subject: "sub-outage",
  clientId: "oaiapp_outage",
  scopes: ["chatgpt.tokens.use.direct", "resource.invoke"],
};

test.afterEach(() => {
  globalThis.fetch = ORIGINAL_FETCH;
});
test.after(() => harness.cleanup());

/**
 * Sends one request with an expired token; the token endpoint gives `answer`. Each call uses its
 * own refresh token, because a refused one is remembered by the refresh layer.
 */
async function executeWithTokenEndpoint(
  refreshToken: string,
  answer: () => Response | Promise<Response>,
  earliestRefreshAt?: string | number
) {
  let upstreamCalls = 0;
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    if (new URL(String(input)).hostname === "auth.openai.com") return answer();
    upstreamCalls++;
    return Response.json({});
  }) as typeof fetch;
  const result = await new ChatGptExecutor().execute({
    model: "gpt-5.5",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: {
      connectionId: `connection-${refreshToken}`,
      accessToken: "at1",
      refreshToken,
      expiresAt: EXPIRED,
      providerSpecificData: { ...providerSpecificData, earliestRefreshAt },
    },
  } as never);
  assert.ok(result instanceof Response);
  return { status: result.status, upstreamCalls };
}

test("an outage of the ChatGPT token endpoint answers 503, not 401", async () => {
  for (const status of [502, 503]) {
    assert.deepEqual(
      await executeWithTokenEndpoint(`rt-${status}`, () =>
        Response.json({ error: "bad_gateway" }, { status })
      ),
      { status: 503, upstreamCalls: 0 }
    );
  }
});

test("a refused refresh token still answers 401", async () => {
  // "unknown_refusal" is not in the list of final codes, but a 4xx is not an outage either.
  for (const error of ["refresh_token_reused", "invalid_grant", "unknown_refusal"]) {
    assert.deepEqual(
      await executeWithTokenEndpoint(`rt-${error}`, () =>
        Response.json({ error }, { status: 400 })
      ),
      { status: 401, upstreamCalls: 0 }
    );
  }
});

test("a refresh that runs out of time answers 503, and a missing refresh token 401", async (t) => {
  setRefreshMutexMaxMsForTest(50);
  t.after(() => setRefreshMutexMaxMsForTest(null));
  const never = () => new Promise<Response>(() => {});
  assert.deepEqual(await executeWithTokenEndpoint("rt-never", never), {
    status: 503,
    upstreamCalls: 0,
  });
  assert.deepEqual(await executeWithTokenEndpoint("", never), { status: 401, upstreamCalls: 0 });
});

test("an expired account that may not refresh yet answers 503 for a short wait only", async () => {
  let tokenCalls = 0;
  const answer = () => {
    tokenCalls++;
    return Response.json({}, { status: 500 });
  };
  for (const [waitMinutes, status] of [
    [5, 503],
    [59, 503],
    [61, 401],
    [60 * 24 * 365, 401],
  ]) {
    const at = Date.now() + waitMinutes * 60_000;
    for (const earliest of [Math.floor(at / 1000), new Date(at).toISOString()]) {
      assert.deepEqual(
        await executeWithTokenEndpoint(`rt-wait-${waitMinutes}`, answer, earliest),
        { status, upstreamCalls: 0 },
        `${waitMinutes} minutes`
      );
    }
  }
  assert.equal(tokenCalls, 0, "never refresh before earliest_refresh_at");
});

test("the ChatGPT account stays active when its token endpoint is down", async () => {
  await harness.resetStorage();
  const account = await createProviderConnection({
    provider: "chatgpt",
    authType: "oauth",
    name: "outage",
    accessToken: "at1",
    refreshToken: "rt-account",
    expiresAt: EXPIRED,
    isActive: true,
    testStatus: "active",
    providerSpecificData,
  });
  await replaceSyncedAvailableModelsForConnection("chatgpt", account.id, [
    { id: "gpt-5.5", name: "gpt-5.5", source: "imported" },
  ]);
  await harness.seedConnection("openai", { name: "second", apiKey: "sk-second" });
  await harness.combosDb.createCombo({
    name: "outage-combo",
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0 },
    models: ["chatgpt/gpt-5.5", "openai/gpt-4o-mini"],
  });
  const apiKey = await harness.seedApiKey();
  globalThis.fetch = (async (input: RequestInfo | URL) =>
    new URL(String(input)).hostname === "auth.openai.com"
      ? Response.json({ error: "bad_gateway" }, { status: 502 })
      : harness.buildOpenAIResponse("from the second provider")) as typeof fetch;

  const response = await harness.handleChat(
    harness.buildRequest({
      authKey: apiKey.key,
      body: { model: "outage-combo", stream: false, messages: [{ role: "user", content: "hi" }] },
    })
  );
  assert.equal(response.status, 200);
  assert.match(await response.text(), /from the second provider/);

  const saved = await getProviderConnectionById(account.id);
  assert.notEqual(saved.testStatus, "expired");
  assert.equal(saved.isActive, true);
  assert.equal(saved.refreshToken, "rt-account");
});
