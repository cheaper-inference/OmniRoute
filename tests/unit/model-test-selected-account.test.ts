import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import Bottleneck from "bottleneck";
import * as rateLimitManager from "@omniroute/open-sse/services/rateLimitManager.ts";
import { makeManagementSessionRequest } from "../helpers/managementSession.ts";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-selected-model-probe-"));
process.env.DATA_DIR = dataDir;

const { flushProxyLogsSync } = await import("@/lib/proxyLogger");
const { stopSemanticCachePruneJob } = await import("@/lib/jobs/semanticCachePruneJob");
const { waitForCallLogSaves } = await import("@/lib/usage/callLogs");
const { resetDbInstance } = await import("@/lib/db/core");
const { createProviderConnection, createProviderNode } = await import("@/lib/db/providers");
const { updateSettings } = await import("@/lib/db/settings");
const { runSingleModelTest } = await import("@/lib/api/modelTestRunner");
const { POST: postSingle } = await import("@/app/api/models/test/route");
const { POST: postBatch } = await import("@/app/api/models/test-all/route");
const { extractSessionAffinityKey, getProviderCredentials } = await import("@/sse/services/auth");
const { getSessionAccountAffinity } = await import("@/lib/db/sessionAccountAffinity");

test.after(async () => {
  stopSemanticCachePruneJob();
  await waitForCallLogSaves(10_000);
  flushProxyLogsSync();
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

async function addAccount(
  provider: string,
  name: string,
  overrides: {
    isActive?: boolean;
    rateLimitedUntil?: string;
    baseUrl?: string;
    keyless?: boolean;
  } = {}
) {
  return createProviderConnection({
    provider,
    authType: "apikey",
    name,
    apiKey: overrides.keyless ? null : `fixture-${name}`,
    isActive: overrides.isActive ?? true,
    testStatus: "active",
    rateLimitedUntil: overrides.rateLimitedUntil,
    providerSpecificData: { baseUrl: overrides.baseUrl },
  });
}

function mockFetch(t: TestContext, answer: (...args: Parameters<typeof fetch>) => Response) {
  return t.mock.method(globalThis, "fetch", async (...args: Parameters<typeof fetch>) =>
    answer(...args)
  );
}

const chatAnswer = () =>
  Response.json({
    id: "chatcmpl-test",
    object: "chat.completion",
    model: "gpt-4o",
    choices: [{ index: 0, message: { role: "assistant", content: "OK" }, finish_reason: "stop" }],
    usage: { prompt_tokens: 4, completion_tokens: 1, total_tokens: 5 },
  });

test("a selected Chat account takes precedence over existing session affinity without changing it", async (t) => {
  await updateSettings({ sessionAffinityTtlMs: 60_000 });
  const sibling = await addAccount("openai", "chat-sibling");
  const selected = await addAccount("openai", "chat-selected");
  const prompt = "Affinity regression probe";
  const sessionKey = extractSessionAffinityKey({ messages: [{ role: "user", content: prompt }] });
  assert.ok(sessionKey);
  await getProviderCredentials("openai", null, null, "gpt-4o", {
    sessionKey,
    forcedConnectionId: sibling.id,
  });
  assert.equal(getSessionAccountAffinity(sessionKey, "openai", 60_000)?.connectionId, sibling.id);
  const fetch = mockFetch(t, chatAnswer);

  const result = await runSingleModelTest({
    providerId: "openai",
    modelId: "gpt-4o",
    connectionId: selected.id,
    selectedAccountOnly: true,
    prompt,
    timeoutMs: 5000,
  });

  assert.equal(result.status, "ok", JSON.stringify(result));
  assert.deepEqual(
    fetch.mock.calls.map(({ arguments: [, init] }) =>
      new Headers(init?.headers).get("authorization")
    ),
    ["Bearer fixture-chat-selected"]
  );
  assert.equal(getSessionAccountAffinity(sessionKey, "openai", 60_000)?.connectionId, sibling.id);
});

test("a selected Chat account returning 429 does not send the probe through a healthy sibling", async (t) => {
  await addAccount("openai", "chat-healthy-alternate");
  const selected = await addAccount("openai", "chat-cooling", {
    rateLimitedUntil: new Date(Date.now() + 60_000).toISOString(),
  });
  const fetch = mockFetch(t, (_input, init) =>
    new Headers(init?.headers).get("authorization") === "Bearer fixture-chat-cooling"
      ? Response.json(
          { error: { code: "rate_limit_exceeded", message: "Rate limit exceeded" } },
          { status: 429, headers: { "Retry-After": "60" } }
        )
      : chatAnswer()
  );
  const result = await runSingleModelTest({
    providerId: "openai",
    modelId: "gpt-4o",
    connectionId: selected.id,
    selectedAccountOnly: true,
    prompt: "Cooldown regression probe",
    timeoutMs: 5000,
  });

  assert.ok(fetch.mock.callCount() > 0);
  assert.ok(
    fetch.mock.calls.every(
      ({ arguments: [, init] }) =>
        new Headers(init?.headers).get("authorization") === "Bearer fixture-chat-cooling"
    )
  );
  assert.notEqual(result.status, "ok");
});

const modalityFixtures = [
  {
    apiType: "responses",
    provider: "openai-compatible-responses-probe",
    model: "probe-responses/assistant",
    route: "/responses",
    answer: () =>
      Response.json({
        id: "resp_test",
        object: "response",
        status: "completed",
        output_text: "OK",
        output: [],
      }),
  },
  {
    provider: "openai",
    model: "text-embedding-3-small",
    route: "/embeddings",
    answer: () => Response.json({ data: [{ index: 0, embedding: [0.1] }] }),
  },
  {
    provider: "cohere",
    model: "rerank-v3.5",
    route: "/rerank",
    answer: () => Response.json({ results: [{ index: 0, relevance_score: 0.9 }] }),
  },
  {
    apiType: "audio-speech",
    provider: "openai-compatible-probe-speech",
    model: "probe-speech/voice",
    route: "/audio/speech",
    answer: () =>
      new Response(new Uint8Array([1, 2, 3]), { headers: { "Content-Type": "audio/mpeg" } }),
  },
  {
    apiType: "audio-transcriptions",
    provider: "openai-compatible-probe-transcriptions",
    model: "probe-transcriptions/audio",
    route: "/audio/transcriptions",
    answer: () => Response.json({ text: "OK" }),
  },
];

for (const fixture of modalityFixtures) {
  test(`${fixture.route} sends model tests using the selected account's credential`, async (t) => {
    if (fixture.apiType) {
      await createProviderNode({
        id: fixture.provider,
        type: "openai-compatible",
        name: fixture.provider,
        prefix: fixture.model.split("/")[0],
        apiType: fixture.apiType,
        baseUrl: "http://127.0.0.1:19876/v1",
      });
    }
    await addAccount(fixture.provider, `${fixture.route}-sibling`);
    const selected = await addAccount(fixture.provider, `${fixture.route}-selected`, {
      baseUrl:
        fixture.apiType === "audio-transcriptions"
          ? "http://127.0.0.1:19876/v1/audio/transcriptions/"
          : fixture.apiType
            ? "http://127.0.0.1:19876/v1/"
            : undefined,
    });
    const fetch = mockFetch(t, fixture.answer);

    const result = await runSingleModelTest({
      providerId: fixture.provider,
      modelId: fixture.model,
      connectionId: selected.id,
      selectedAccountOnly: true,
      timeoutMs: 5000,
    });

    // Transcription's existing response classifier reports the upstream success via statusCode.
    assert.equal(result.statusCode ?? result.httpStatus, 200, JSON.stringify(result));
    assert.deepEqual(
      fetch.mock.calls.map(({ arguments: [input, init] }) => [
        new URL(String(input)).pathname.endsWith(fixture.route),
        new Headers(init?.headers).get("authorization"),
      ]),
      [[true, `Bearer fixture-${fixture.route}-selected`]]
    );
    if (fixture.apiType?.startsWith("audio-")) {
      assert.equal(
        String(fetch.mock.calls[0].arguments[0]),
        `http://127.0.0.1:19876/v1${fixture.route}`
      );
    }
  });
}

test("an absent selected account cannot fall back to a keyless audio node", async (t) => {
  const provider = "openai-compatible-probe-keyless-audio";
  await createProviderNode({
    id: provider,
    type: "openai-compatible",
    name: provider,
    prefix: "probe-keyless-audio",
    apiType: "audio-speech",
    baseUrl: "http://127.0.0.1:19876/v1",
  });
  const fetch = mockFetch(
    t,
    () =>
      new Response(new Uint8Array([1, 2, 3]), {
        headers: { "Content-Type": "audio/mpeg" },
      })
  );
  const probe = { providerId: provider, modelId: "probe-keyless-audio/voice", timeoutMs: 5000 };

  const selectedResult = await runSingleModelTest({
    ...probe,
    connectionId: "missing-account",
    selectedAccountOnly: true,
  });
  assert.equal(selectedResult.status, "error");
  assert.equal(fetch.mock.callCount(), 0);

  const automaticResult = await runSingleModelTest(probe);
  assert.equal(automaticResult.status, "ok", JSON.stringify(automaticResult));
  assert.equal(fetch.mock.callCount(), 1);
});

test("single and batch management routes use the selected account for each outbound request", async (t) => {
  await addAccount("openai", "routes-sibling");
  const selected = await addAccount("openai", "routes-selected");
  const fetch = mockFetch(t, chatAnswer);
  const providerId = "openai";
  const connectionId = selected.id;

  const single = await postSingle(
    await makeManagementSessionRequest("http://localhost/api/models/test", {
      method: "POST",
      body: { providerId, connectionId, modelId: "gpt-4o" },
    })
  );
  assert.equal(single.status, 200);
  assert.equal((await single.json()).status, "ok");

  const batch = await postBatch(
    await makeManagementSessionRequest("http://localhost/api/models/test-all", {
      method: "POST",
      body: {
        providerId,
        connectionId,
        modelIds: ["gpt-4o", "gpt-4o-mini"],
        respectRateLimit: true,
      },
    })
  );
  assert.equal(batch.status, 200);
  const { results } = await batch.json();
  assert.equal(results["gpt-4o"].status, "ok");
  assert.equal(results["gpt-4o-mini"].status, "ok");
  assert.deepEqual(
    fetch.mock.calls.map(({ arguments: [, init] }) =>
      new Headers(init?.headers).get("authorization")
    ),
    Array(3).fill("Bearer fixture-routes-selected")
  );
});

test("a disabled or other-provider account is rejected before an upstream call", async (t) => {
  await addAccount("openai", "inactive-sibling");
  const disabled = await addAccount("openai", "inactive-selected", { isActive: false });
  const wrongProvider = await addAccount("cohere", "outside-selected");
  const fetch = mockFetch(t, chatAnswer);

  for (const account of [disabled, wrongProvider]) {
    const result = await runSingleModelTest({
      providerId: "openai",
      modelId: "gpt-4o",
      connectionId: account.id,
      selectedAccountOnly: true,
    });
    assert.equal(result.httpStatus, 409);
    assert.equal(result.skipped, true);
  }
  assert.equal(fetch.mock.callCount(), 0);
});

for (const fixture of modalityFixtures.filter(({ apiType }) => apiType?.startsWith("audio-"))) {
  test(`${fixture.route} refuses a selected key whose endpoint cannot be bound to the node`, async (t) => {
    const providerId = `${fixture.provider}-binding`;
    await createProviderNode({
      id: providerId,
      type: "openai-compatible",
      name: providerId,
      prefix: `${fixture.model.split("/")[0]}-binding`,
      apiType: fixture.apiType,
      baseUrl: "http://127.0.0.1:19876/v1",
    });
    const fetch = mockFetch(t, fixture.answer);
    for (const [label, baseUrl] of [
      ["other-port", "http://127.0.0.1:19877/v1"],
      ["other-path", "http://127.0.0.1:19876/another-api"],
      ["other-query", "http://127.0.0.1:19876/v1?tenant=other"],
      ["other-protocol", "https://127.0.0.1:19876/v1"],
      ["unbound", undefined],
    ] as const) {
      const selected = await addAccount(providerId, `${fixture.route}-${label}`, { baseUrl });
      const result = await runSingleModelTest({
        providerId,
        modelId: `${providerId}/model`,
        connectionId: selected.id,
        selectedAccountOnly: true,
        timeoutMs: 5000,
      });
      assert.equal(fetch.mock.callCount(), 0, `Unexpected request for ${label}`);
      assert.equal(result.httpStatus, 400, JSON.stringify(result));
    }
  });
}

test("a selected keyless embeddings account reaches its node anonymously", async (t) => {
  const providerId = "openai-compatible-probe-keyless-embeddings";
  const modelId = "probe-keyless-embeddings/vector";
  const baseUrl = "http://127.0.0.1:19878/v1";
  await createProviderNode({
    id: providerId,
    type: "openai-compatible",
    name: providerId,
    prefix: "probe-keyless-embeddings",
    apiType: "embeddings",
    baseUrl,
  });
  await addAccount(providerId, "embeddings-keyed-sibling", { baseUrl });
  const keyless = await addAccount(providerId, "embeddings-keyless-selected", {
    keyless: true,
    baseUrl,
  });
  const fetch = mockFetch(t, () => Response.json({ data: [{ index: 0, embedding: [0.1] }] }));
  const probe = { providerId, modelId, selectedAccountOnly: true, timeoutMs: 5000 };

  const missing = await runSingleModelTest({ ...probe, connectionId: "missing-embedding-account" });
  assert.equal(missing.skipped, true);
  assert.equal(fetch.mock.callCount(), 0);

  const mismatched = await addAccount(providerId, "embeddings-keyless-mismatched", {
    keyless: true,
    baseUrl: "http://127.0.0.1:19877/v1",
  });
  const rejected = await runSingleModelTest({ ...probe, connectionId: mismatched.id });
  assert.equal(rejected.httpStatus, 400);
  assert.equal(fetch.mock.callCount(), 0);

  const result = await runSingleModelTest({ ...probe, connectionId: keyless.id });
  assert.equal(result.status, "ok", JSON.stringify(result));
  assert.deepEqual(
    fetch.mock.calls.map(({ arguments: [input, init] }) => [
      String(input),
      new Headers(init?.headers).get("authorization"),
    ]),
    [[`${baseUrl}/embeddings`, null]]
  );
});

test("disabling batch scheduling preserves the selected account's outbound credential", async (t) => {
  const providerId = "openai";
  await addAccount(providerId, "unscheduled-sibling");
  const selected = await addAccount(providerId, "unscheduled-selected");
  const modelId = "text-embedding-3-small";
  const fetch = mockFetch(t, () => Response.json({ data: [{ index: 0, embedding: [0.1] }] }));
  let scheduled = 0;
  rateLimitManager.enableRateLimitProtection(selected.id);
  rateLimitManager.__setLimiterFactoryForTests((options) => {
    const limiter = new Bottleneck(options);
    t.mock.method(limiter, "schedule", async () => {
      scheduled++;
      throw new Error("Synthetic scheduling rejection");
    });
    return limiter;
  });
  const runBatch = async (respectRateLimit: boolean) =>
    postBatch(
      await makeManagementSessionRequest("http://localhost/api/models/test-all", {
        method: "POST",
        body: { providerId, connectionId: selected.id, modelIds: [modelId], respectRateLimit },
      })
    );

  try {
    const bypassed = await runBatch(false);
    assert.equal(bypassed.status, 200);
    assert.equal((await bypassed.json()).results[modelId].status, "ok");
    assert.equal(scheduled, 0);
    assert.deepEqual(
      fetch.mock.calls.map(({ arguments: [, init] }) =>
        new Headers(init?.headers).get("authorization")
      ),
      ["Bearer fixture-unscheduled-selected"]
    );

    const throttled = await runBatch(true);
    assert.equal(throttled.status, 200);
    assert.equal((await throttled.json()).results[modelId].status, "error");
    assert.equal(scheduled, 1);
    assert.equal(fetch.mock.callCount(), 1);
  } finally {
    await rateLimitManager.__resetRateLimitManagerForTests();
  }
});
