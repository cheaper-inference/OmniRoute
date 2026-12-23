import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const tempDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-persistent-lifecycle-"));
process.env.DATA_DIR = tempDataDir;
process.env.API_KEY_SECRET ??= "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const {
  getPersistentResponseByIdForOwner,
  pruneExpiredPersistentResponses,
  recordPersistentResponse,
} = await import("../../src/lib/db/persistentResponses.ts");
const {
  cancelPersistentResponse,
  parseResponsesLifecycleSubpath,
  recordCreatedPersistentResponse,
  resolveVerifiedResponseOwner,
  retrievePersistentResponse,
  steerPersistentResponse,
} = await import("../../src/lib/responses/persistentLifecycle.ts");
const { persistentTurnRegistry } =
  await import("../../open-sse/executors/codex/appServerPersistent.ts");

test.after(() => {
  persistentTurnRegistry.clear();
  resetDbInstance();
  fs.rmSync(tempDataDir, { recursive: true, force: true });
});

test("parseResponsesLifecycleSubpath distinguishes retrieve, cancel, steer, passthrough, and unsafe paths", () => {
  assert.deepEqual(parseResponsesLifecycleSubpath("https://x.local/api/v1/responses/resp_abc_1"), {
    kind: "retrieve",
    responseId: "resp_abc_1",
  });
  assert.deepEqual(
    parseResponsesLifecycleSubpath("https://x.local/v1/responses/resp_abc_1/cancel"),
    {
      kind: "cancel",
      responseId: "resp_abc_1",
    }
  );
  assert.deepEqual(
    parseResponsesLifecycleSubpath("https://x.local/v1/responses/resp_abc_1/steer"),
    {
      kind: "steer",
      responseId: "resp_abc_1",
    }
  );
  assert.deepEqual(parseResponsesLifecycleSubpath("https://x.local/v1/responses/compact"), {
    kind: "passthrough",
  });
  assert.deepEqual(parseResponsesLifecycleSubpath("https://x.local/v1/responses/../secret"), {
    kind: "invalid",
  });
});

test("owner-scoped retrieval, exact connection binding (no failover), cancel, no-log, and steering work cleanly", async () => {
  const connPrimary = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "OpenAI Bound Primary",
    apiKey: "sk-bound-primary",
    providerSpecificData: { baseUrl: "https://bound-openai.test/v1" },
  });
  const connSecondary = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "OpenAI Secondary",
    apiKey: "sk-other-account",
    providerSpecificData: { baseUrl: "https://other-openai.test/v1" },
  });

  const saved = await recordCreatedPersistentResponse({
    response: Response.json({
      id: "resp_openai_bound_1",
      status: "queued",
      model: "gpt-6.3-astra",
    }),
    ownerKeyId: "key-owner-a",
    noLog: false,
    provider: "openai",
    connectionId: connPrimary.id,
    model: "gpt-6.3-astra",
    transport: "openai-responses",
    persistentMode: true,
    deadline: "24h",
    background: true,
  });
  assert.ok(saved);
  assert.equal(
    getPersistentResponseByIdForOwner("resp_openai_bound_1", "key-owner-a")?.connectionId,
    connPrimary.id
  );
  assert.equal(getPersistentResponseByIdForOwner("resp_openai_bound_1", "key-owner-b"), null);

  // Another owner cannot read or cancel
  const unauthorizedGet = await retrievePersistentResponse("resp_openai_bound_1", "key-owner-b");
  assert.equal(unauthorizedGet.status, 404);
  const unauthorizedCancel = await cancelPersistentResponse("resp_openai_bound_1", "key-owner-b");
  assert.equal(unauthorizedCancel.status, 404);

  // HTTP /steer on public OpenAI Responses explicitly reports unsupported
  const httpSteer = await steerPersistentResponse("resp_openai_bound_1", "key-owner-a", {
    input: "steer update",
  });
  assert.equal(httpSteer.status, 400);
  const steerJson = (await httpSteer.json()) as { error?: { code?: string } };
  assert.equal(steerJson.error?.code, "persistent_steering_unsupported");

  // Authorized retrieve targets the exact bound connection and updates SQLite status
  const calls: Array<{ url: string; method: string; auth: string | null }> = [];
  const mockFetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const hdrs = new Headers(init?.headers);
    calls.push({ url, method: init?.method || "GET", auth: hdrs.get("authorization") });
    if (url.endsWith("/cancel")) {
      return Response.json({ id: "resp_openai_bound_1", status: "cancelled" });
    }
    return Response.json({
      id: "resp_openai_bound_1",
      status: "completed",
      output: [{ type: "message", content: [{ type: "output_text", text: "finished" }] }],
    });
  }) as typeof fetch;

  const getOk = await retrievePersistentResponse("resp_openai_bound_1", "key-owner-a", {
    fetchFn: mockFetch,
  });
  assert.equal(getOk.status, 200);
  assert.equal(calls[0].url, "https://bound-openai.test/v1/responses/resp_openai_bound_1");
  assert.equal(calls[0].auth, "Bearer sk-bound-primary");
  assert.equal(
    getPersistentResponseByIdForOwner("resp_openai_bound_1", "key-owner-a")?.status,
    "completed"
  );

  const cancelOk = await cancelPersistentResponse("resp_openai_bound_1", "key-owner-a", {
    fetchFn: mockFetch,
  });
  assert.equal(cancelOk.status, 200);
  assert.equal(calls[1].url, "https://bound-openai.test/v1/responses/resp_openai_bound_1/cancel");
  assert.equal(
    getPersistentResponseByIdForOwner("resp_openai_bound_1", "key-owner-a")?.status,
    "cancelled"
  );

  // Missing bound connection never fails over onto connSecondary
  recordPersistentResponse({
    responseId: "resp_missing_conn",
    ownerKeyId: "key-owner-a",
    provider: "openai",
    connectionId: "deleted-conn-id",
    model: "gpt-6.3-astra",
    transport: "openai-responses",
    persistentMode: true,
    deadline: "24h",
    status: "in_progress",
  });
  let failoverCalls = 0;
  const missingConnRes = await retrievePersistentResponse("resp_missing_conn", "key-owner-a", {
    fetchFn: (async () => {
      failoverCalls++;
      return Response.json({});
    }) as typeof fetch,
  });
  assert.equal(missingConnRes.status, 503);
  assert.equal(failoverCalls, 0);
  assert.ok(connSecondary.id);

  // Environment-key bound lifecycle resolves the exact env connection without DB failover.
  const previousEnvEnabled = process.env.OMNIROUTE_PROVIDER_ENV_KEYS;
  const previousOpenAiKey = process.env.OPENAI_API_KEY;
  process.env.OMNIROUTE_PROVIDER_ENV_KEYS = "true";
  process.env.OPENAI_API_KEY = "sk-env-bound";
  try {
    recordPersistentResponse({
      responseId: "resp_env_bound_1",
      ownerKeyId: "key-owner-a",
      provider: "openai",
      connectionId: "env:OPENAI_API_KEY",
      model: "gpt-6.3-astra",
      transport: "openai-responses",
      persistentMode: true,
      deadline: "24h",
      status: "in_progress",
    });
    const envCalls: Array<{ url: string; auth: string | null }> = [];
    const envFetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === "string" ? input : input.toString();
      const hdrs = new Headers(init?.headers);
      envCalls.push({ url, auth: hdrs.get("authorization") });
      return Response.json({
        id: "resp_env_bound_1",
        status: url.endsWith("/cancel") ? "cancelled" : "completed",
        output: [],
      });
    }) as typeof fetch;
    const envGet = await retrievePersistentResponse("resp_env_bound_1", "key-owner-a", {
      fetchFn: envFetch,
    });
    assert.equal(envGet.status, 200);
    const envCancel = await cancelPersistentResponse("resp_env_bound_1", "key-owner-a", {
      fetchFn: envFetch,
    });
    assert.equal(envCancel.status, 200);
    assert.equal(envCalls.length, 2);
    assert.match(envCalls[0].url, /api\.openai\.com\/v1\/responses\/resp_env_bound_1$/);
    assert.match(envCalls[1].url, /api\.openai\.com\/v1\/responses\/resp_env_bound_1\/cancel$/);
    assert.equal(envCalls[0].auth, "Bearer sk-env-bound");
    assert.equal(envCalls[1].auth, "Bearer sk-env-bound");
  } finally {
    if (previousEnvEnabled === undefined) delete process.env.OMNIROUTE_PROVIDER_ENV_KEYS;
    else process.env.OMNIROUTE_PROVIDER_ENV_KEYS = previousEnvEnabled;
    if (previousOpenAiKey === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = previousOpenAiKey;
  }

  // noLog response omits output on retrieval
  recordPersistentResponse({
    responseId: "resp_nolog_1",
    ownerKeyId: "key-owner-a",
    provider: "openai",
    connectionId: connPrimary.id,
    model: "gpt-6.3-astra",
    transport: "openai-responses",
    persistentMode: true,
    deadline: "24h",
    status: "in_progress",
    noLog: true,
  });
  const noLogGet = await retrievePersistentResponse("resp_nolog_1", "key-owner-a", {
    fetchFn: mockFetch,
  });
  const noLogJson = (await noLogGet.json()) as { output: unknown[] };
  assert.deepEqual(noLogJson.output, []);

  // Expired cleanup works
  const expired = recordPersistentResponse({
    responseId: "resp_expired_1",
    ownerKeyId: "key-owner-a",
    provider: "openai",
    connectionId: connPrimary.id,
    model: "gpt-6.3-astra",
    transport: "openai-responses",
    persistentMode: true,
    status: "completed",
    nowMs: 1000,
    retentionMs: 100,
  });
  assert.ok(expired);
  assert.equal(pruneExpiredPersistentResponses(2000), 1);
  assert.equal(getPersistentResponseByIdForOwner("resp_expired_1", "key-owner-a"), null);
});

test("resolveVerifiedResponseOwner binds authenticated API key callers to their exact key id", async () => {
  const createdKey = await createApiKey("persistent-owner-test", "machine-1");
  const owner = await resolveVerifiedResponseOwner(
    new Request("https://x.local/v1/responses", {
      headers: { Authorization: `Bearer ${createdKey.key}` },
    })
  );
  assert.equal(owner.ownerKeyId, createdKey.id);
  assert.equal(owner.noLog, false);
});
