import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-dispatch-health-"));
process.env.DATA_DIR = dataDir;
process.env.API_KEY_SECRET ||= "dispatch-health-fixture-secret";

const db = await import("../../src/lib/db/core.ts");
const {
  createProviderConnection,
  getProviderConnectionById,
  updateProviderConnection,
  isCurrentApiKeyFailure,
} = await import("../../src/lib/db/providers.ts");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { handleChat } = await import("../../src/sse/handlers/chat.ts");
const { initTranslators } = await import("../../open-sse/translator/index.ts");
const { getAllKeyHealth, recordKeyTerminal } =
  await import("../../open-sse/services/apiKeyRotator.ts");

const { bindApiKeyFailureFence, runWithApiKeyFailureFence } =
  await import("../../open-sse/handlers/chatCore/apiKeyFailureFence.ts");
const { captureApiKeyDispatch, markApiKeyDispatch } =
  await import("../../open-sse/handlers/chatCore/keyHealth.ts");

const beforeFetch = globalThis.fetch;
test.afterEach(() => {
  globalThis.fetch = beforeFetch;
});
test.after(() => {
  db.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

// A streaming request skips the route: past 1 s the route answers 200 to keep the connection
// open, so on a slow machine the test would read that status instead of the upstream refusal.
async function chat(prompt: string, stream = false): Promise<Response> {
  const request = new Request("http://localhost/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-OmniRoute-No-Cache": "true" },
    body: JSON.stringify({
      model: "openai/gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      stream,
    }),
  });
  if (!stream) return POST(request);
  await initTranslators();
  return handleChat(request);
}

function refused() {
  return Response.json({ error: { message: "Invalid API key" } }, { status: 401 });
}

function completed() {
  return Response.json({
    id: "chatcmpl-dispatch-fixture",
    choices: [{ message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
  });
}

async function createAccount(key: string) {
  const conn = await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    apiKey: key,
    name: key,
    isActive: true,
    testStatus: "active",
  });
  return String(conn.id);
}

async function readKey(id: string) {
  const row = await getProviderConnectionById(id);
  const stored = row?.providerSpecificData?.apiKeyHealth as
    Record<string, { failures?: number }> | undefined;
  return { stored: stored?.primary, volatile: getAllKeyHealth()[`${id}:primary`] };
}

for (const [stream, status] of [
  [false, 401],
  [true, 401],
  [false, 403],
  [true, 403],
] as const) {
  test(`a dispatched ${status} does not mutate replacement key or account health (stream=${stream})`, async () => {
    const id = await createAccount("sk-fixture-before");
    globalThis.fetch = async (_url, init) => {
      assert.equal(new Headers(init?.headers).get("Authorization"), "Bearer sk-fixture-before");
      await updateProviderConnection(id, { apiKey: "sk-fixture-after" });
      return Response.json({ error: { message: "Invalid API key" } }, { status });
    };

    try {
      assert.equal((await chat("dispatch with replaced key", stream)).status, status);
      assert.deepEqual(await readKey(id), { stored: undefined, volatile: undefined });
      const current = await getProviderConnectionById(id);
      assert.equal(current?.apiKey, "sk-fixture-after");
      assert.equal(current?.testStatus, "active");
      assert.equal(current?.isActive, true);
      assert.equal(current?.lastErrorType ?? null, null);
      assert.equal(current?.rateLimitedUntil ?? null, null);
    } finally {
      await updateProviderConnection(id, { isActive: false });
    }
  });
}

test("the current key's rejection still writes its health, despite an unrelated row change", async () => {
  const id = await createAccount("sk-fixture-current");
  globalThis.fetch = async (_url, init) => {
    assert.equal(new Headers(init?.headers).get("Authorization"), "Bearer sk-fixture-current");
    await updateProviderConnection(id, { name: "renamed-fixture" });
    return refused();
  };

  try {
    assert.equal((await chat("dispatch with unchanged key")).status, 401);
    const { stored, volatile } = await readKey(id);
    assert.equal(stored?.failures, 1);
    assert.equal(volatile?.failures, 1);
    const current = await getProviderConnectionById(id);
    assert.equal(current?.name, "renamed-fixture");
    assert.equal(current?.testStatus, "expired");
  } finally {
    await updateProviderConnection(id, { isActive: false });
  }
});

test("a late successful dispatch cannot reset a newer rejection on the same key", async () => {
  const id = await createAccount("sk-fixture-order");
  const entered = Promise.withResolvers<void>();
  const release = Promise.withResolvers<void>();
  globalThis.fetch = async (_url, init) => {
    if (String(init?.body).includes("older response")) {
      entered.resolve();
      await release.promise;
      return completed();
    }
    return refused();
  };

  const older = chat("older response");
  try {
    await entered.promise;
    assert.equal((await chat("newer response")).status, 401);
    assert.equal((await readKey(id)).stored?.failures, 1);
  } finally {
    release.resolve();
  }
  assert.equal((await older).status, 200);
  const { stored, volatile } = await readKey(id);
  assert.equal(stored?.failures, 1);
  assert.equal(volatile?.failures, 1);
  await updateProviderConnection(id, { isActive: false });
});

test("reordering a key pool mid-dispatch cannot update the credential that moved into the slot", async () => {
  const id = await createAccount("sk-fixture-pool");
  const healthy = {
    status: "active",
    failures: 0,
    lastFailure: null,
    lastSuccess: null,
    totalRequests: 0,
    totalFailures: 0,
  };
  const unavailable = { ...healthy, status: "invalid", failures: 2 };
  await updateProviderConnection(id, {
    providerSpecificData: {
      extraApiKeys: ["  ", "sk-fixture-spare", "sk-fixture-sibling"],
      apiKeyHealth: { primary: unavailable, extra_1: unavailable },
    },
  });
  globalThis.fetch = async (_url, init) => {
    assert.equal(new Headers(init?.headers).get("Authorization"), "Bearer sk-fixture-spare");
    await updateProviderConnection(id, {
      providerSpecificData: {
        extraApiKeys: ["sk-fixture-reordered", "sk-fixture-sibling", "sk-fixture-spare"],
        apiKeyHealth: { primary: unavailable, extra_1: unavailable },
      },
    });
    return refused();
  };
  try {
    assert.equal((await chat("selected spare reordered")).status, 401);
    const stored = (await getProviderConnectionById(id))?.providerSpecificData?.apiKeyHealth;
    assert.deepEqual(stored, { primary: unavailable, extra_1: unavailable });
    assert.equal(getAllKeyHealth()[`${id}:extra_0`]?.failures, 0);
  } finally {
    await updateProviderConnection(id, { isActive: false });
  }
});

test("first success with no record keeps both storage and memory unchanged", async () => {
  const id = await createAccount("sk-fixture-first-success");
  globalThis.fetch = async () => completed();
  try {
    assert.deepEqual(await readKey(id), { stored: undefined, volatile: undefined });
    assert.equal((await chat("first success without key history")).status, 200);
    assert.deepEqual(await readKey(id), { stored: undefined, volatile: undefined });
  } finally {
    await updateProviderConnection(id, { isActive: false });
  }
});

test("repeated success against an active record preserves its stored and volatile counters", async () => {
  const id = await createAccount("sk-fixture-active-success");
  const active = {
    status: "active",
    failures: 0,
    lastFailure: null,
    lastSuccess: "2026-01-01T00:00:00.000Z",
    totalRequests: 4,
    totalFailures: 0,
    cooldownUntil: null,
  };
  await updateProviderConnection(id, {
    providerSpecificData: { apiKeyHealth: { primary: active } },
  });
  globalThis.fetch = async () => completed();
  try {
    for (const prompt of ["active key first success", "active key second success"]) {
      assert.equal((await chat(prompt)).status, 200);
      assert.deepEqual(await readKey(id), { stored: active, volatile: active });
    }
  } finally {
    await updateProviderConnection(id, { isActive: false });
  }
});

test("a newer valid no-op blocks a late rejection without creating a health record", async () => {
  const id = await createAccount("sk-fixture-noop-order");
  const entered = Promise.withResolvers<void>();
  const release = Promise.withResolvers<void>();
  globalThis.fetch = async (_url, init) => {
    if (String(init?.body).includes("older rejected result")) {
      entered.resolve();
      await release.promise;
      return refused();
    }
    return completed();
  };
  const older = chat("older rejected result");
  try {
    try {
      await entered.promise;
      assert.equal((await chat("newer no-op success")).status, 200);
      assert.deepEqual(await readKey(id), { stored: undefined, volatile: undefined });
    } finally {
      release.resolve();
    }
    assert.equal((await older).status, 401);
    assert.deepEqual(await readKey(id), { stored: undefined, volatile: undefined });
    const account = await getProviderConnectionById(id);
    assert.equal(account?.testStatus, "active");
    assert.equal(account?.isActive, true);
    assert.equal(account?.lastError ?? null, null);
    assert.equal(account?.lastErrorAt ?? null, null);
    assert.equal(account?.lastErrorType ?? null, null);
    assert.equal(account?.errorCode ?? null, null);
    assert.equal(account?.lastErrorSource ?? null, null);
    assert.equal(account?.rateLimitedUntil ?? null, null);
    assert.equal(account?.backoffLevel ?? 0, 0);
  } finally {
    await older;
    await updateProviderConnection(id, { isActive: false });
  }
});

test("the account write checks the dispatched key again inside the transaction", async () => {
  const id = await createAccount("sk-fixture-before-write");
  const response = refused();
  const dispatch = captureApiKeyDispatch({ authType: "apikey", connectionId: id });
  assert.ok(dispatch);
  markApiKeyDispatch(dispatch);
  bindApiKeyFailureFence(response, {
    connectionId: id,
    provider: "openai",
    keyId: "primary",
    material: "sk-fixture-before-write",
    sequence: dispatch.sequence,
  });
  try {
    await runWithApiKeyFailureFence(response, async () => {
      assert.equal(await isCurrentApiKeyFailure(id), true);
      await runWithApiKeyFailureFence(new Response(null), () =>
        updateProviderConnection(id, { apiKey: "sk-fixture-replaced-before-write" })
      );
      assert.equal(await updateProviderConnection(id, { testStatus: "expired" }), null);
    });
    assert.equal((await getProviderConnectionById(id))?.testStatus, "active");
  } finally {
    await updateProviderConnection(id, { isActive: false });
  }
});

test("the account transaction rejects a rejection superseded after its preliminary check", async () => {
  const material = "sk-fixture-order-before-write";
  const id = await createAccount(material);
  const response = refused();
  const dispatch = captureApiKeyDispatch({
    authType: "apikey",
    connectionId: id,
    apiKey: material,
  });
  assert.ok(dispatch);
  markApiKeyDispatch(dispatch);
  bindApiKeyFailureFence(response, {
    connectionId: id,
    provider: "openai",
    keyId: "primary",
    sequence: dispatch.sequence,
    material,
  });
  globalThis.fetch = async () => completed();
  try {
    await runWithApiKeyFailureFence(response, async () => {
      assert.equal(await isCurrentApiKeyFailure(id), true);
      const success = await runWithApiKeyFailureFence(new Response(null), () =>
        chat("newer success after account preflight")
      );
      assert.equal(success.status, 200);
      assert.deepEqual(await readKey(id), { stored: undefined, volatile: undefined });
      assert.equal(await isCurrentApiKeyFailure(id), false);
      assert.equal(await updateProviderConnection(id, { testStatus: "expired" }), null);
    });
    assert.equal((await getProviderConnectionById(id))?.testStatus, "active");
    assert.equal((await getProviderConnectionById(id))?.apiKey, material);
  } finally {
    await updateProviderConnection(id, { isActive: false });
  }
});

test("forced Responses reports the spare slot that built the upstream headers", async () => {
  const provider = "openai-compatible-fixture";
  const primary = "sk-forced-primary";
  const spare = "sk-forced-spare";
  const initial = await createProviderConnection({
    provider,
    authType: "apikey",
    apiKey: primary,
    testStatus: "active",
    isActive: true,
    providerSpecificData: {
      baseUrl: "https://proxy.example/v1/",
      extraApiKeys: [spare],
      apiKeyHealth: {
        primary: { status: "invalid", failures: 2, totalRequests: 2, totalFailures: 2 },
      },
    },
  });
  const id = String(initial.id);
  const creds = { ...initial, provider, connectionId: id };
  recordKeyTerminal(id, "primary");
  const older = captureApiKeyDispatch(creds);
  const newer = captureApiKeyDispatch(creds);
  assert.ok(older && newer);
  markApiKeyDispatch(older);
  markApiKeyDispatch(newer);
  const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
  const { normalizeExecutorResult } =
    await import("../../open-sse/handlers/chatCore/upstreamTimeouts.ts");
  const { bindDispatchedApiKeyFailure, recordDispatchedKeyHealth } =
    await import("../../open-sse/handlers/chatCore/keyHealth.ts");
  const sent: Array<[string, string | null]> = [];
  globalThis.fetch = async (url, init) => {
    sent.push([String(url), new Headers(init?.headers).get("Authorization")]);
    return completed();
  };
  try {
    const result = normalizeExecutorResult(
      await new DefaultExecutor(provider).execute({
        model: "gpt-4.1",
        body: { model: "gpt-4.1", input: "offline fixture", tools: [{ type: "tool_search" }] },
        stream: false,
        credentials: creds,
      })
    );
    assert.deepEqual(sent, [["https://proxy.example/v1/responses", `Bearer ${spare}`]]);
    assert.equal(
      creds.providerSpecificData?.selectedKeyId,
      undefined,
      "header selection used a clone"
    );
    assert.equal(result.selectedApiKeySlot, "extra_0");
    recordDispatchedKeyHealth(
      newer,
      200,
      creds,
      null,
      undefined,
      "",
      null,
      result.selectedApiKeySlot
    );
    recordDispatchedKeyHealth(older, 401, creds, null, undefined, "Invalid API key");
    assert.equal(
      (await readKey(id)).stored?.failures,
      3,
      "a spare success must not supersede a primary rejection"
    );

    const rejection = refused();
    bindDispatchedApiKeyFailure(rejection, newer, creds, undefined, result.selectedApiKeySlot);
    await updateProviderConnection(id, { apiKey: "sk-new-primary" });
    assert.equal(
      runWithApiKeyFailureFence(rejection, () => isCurrentApiKeyFailure(id)),
      true
    );
    await updateProviderConnection(id, {
      providerSpecificData: { extraApiKeys: ["sk-new-spare"] },
    });
    assert.equal(
      runWithApiKeyFailureFence(rejection, () => isCurrentApiKeyFailure(id)),
      false
    );
  } finally {
    await updateProviderConnection(id, { isActive: false });
  }
});

for (const [provider, errorText, model] of [
  [
    "cloudflare-ai",
    JSON.stringify({ errors: [{ code: 5035, message: "paid plan required" }] }),
    "@cf/fixture/paid",
  ],
  ["openai", "SENTINEL_BLOCKED", "gpt-4o-mini"],
] as const) {
  const locksModel = provider === "cloudflare-ai";
  test(`a superseded ${provider} 403 ${locksModel ? "locks only its model" : "leaves no model lock"} and sends no auth notification`, async () => {
    const { markAccountUnavailable } = await import("../../src/sse/services/auth.ts");
    const { setConnectionAuthFailedSinkForTesting } =
      await import("../../src/lib/webhooks/connectionAuthFailed.ts");
    const { getModelLockoutInfo } = await import("../../open-sse/services/accountFallback.ts");
    const { noteSettledApiKeyDispatch } =
      await import("../../open-sse/handlers/chatCore/apiKeyFailureFence.ts");
    const material = "sk-fenced-fixture";
    const row = await createProviderConnection({
      provider,
      authType: "apikey",
      apiKey: material,
      isActive: true,
      testStatus: "active",
    });
    const connectionId = String(row.id);
    const response = new Response(null, { status: 403 });
    bindApiKeyFailureFence(response, {
      connectionId,
      provider,
      keyId: "primary",
      material,
      sequence: 1,
    });
    const notes: string[] = [];
    setConnectionAuthFailedSinkForTesting((event) => notes.push(event));
    try {
      await runWithApiKeyFailureFence(response, async () => {
        assert.equal(isCurrentApiKeyFailure(connectionId), true);
        const pending = markAccountUnavailable(connectionId, 403, errorText, provider, model);
        // The first continuation runs the current-key check, then awaits provider data.
        await Promise.resolve();
        noteSettledApiKeyDispatch(connectionId, "primary", 2);
        await pending;
      });
      // A paid-plan refusal is about the model: a newer success on the same key does not undo it.
      assert.equal(getModelLockoutInfo(provider, connectionId, model) !== null, locksModel);
      const current = await getProviderConnectionById(connectionId);
      assert.equal(current?.testStatus, "active");
      assert.equal(current?.lastErrorType ?? null, null);
      assert.deepEqual(notes, []);
      if (provider === "openai") {
        await markAccountUnavailable(connectionId, 403, errorText, provider, model);
        assert.deepEqual(notes, ["connection.auth_failed"], "a current verdict still notifies");
      }
    } finally {
      setConnectionAuthFailedSinkForTesting(null);
      await updateProviderConnection(connectionId, { isActive: false });
    }
  });
}

for (const replaced of [false, true]) {
  test(`a late paid-plan 403 ${replaced ? "on a replaced key locks nothing" : "locks only its model after a newer success on another model"}`, async () => {
    const { getModelLockoutInfo } = await import("../../open-sse/services/accountFallback.ts");
    const paid = "@cf/zai-org/glm-5.3";
    const free = "@cf/openai/gpt-oss-120b";
    const row = await createProviderConnection({
      provider: "cloudflare-ai",
      authType: "apikey",
      // One key per case: the same key would return the connection the other case locked.
      apiKey: `sk-fixture-cloudflare-${replaced}`,
      name: `paid-plan-${replaced}`,
      isActive: true,
      testStatus: "active",
      providerSpecificData: { accountId: "acc" },
    });
    const id = String(row.id);
    const ask = (model: string) =>
      POST(
        new Request("http://localhost/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-OmniRoute-No-Cache": "true" },
          body: JSON.stringify({
            model: `cloudflare-ai/${model}`,
            messages: [{ role: "user", content: `late refusal ${replaced} ${model}` }],
            stream: false,
          }),
        })
      );
    const entered = Promise.withResolvers<void>();
    const release = Promise.withResolvers<void>();
    globalThis.fetch = async (_url, init) => {
      if (!String(init?.body).includes(paid)) return completed();
      entered.resolve();
      await release.promise;
      return Response.json(
        {
          errors: [
            {
              code: 5035,
              message: `AiError: Model ${paid} is not available on the Workers Free plan`,
            },
          ],
          success: false,
        },
        { status: 403 }
      );
    };

    const older = ask(paid);
    const answeredEarly = older.then(({ status }) =>
      assert.fail(`the request was answered with ${status} before it was dispatched`)
    );
    try {
      await Promise.race([entered.promise, answeredEarly]);
      assert.equal((await ask(free)).status, 200);
      if (replaced) await updateProviderConnection(id, { apiKey: "sk-fixture-cloudflare-swapped" });
      release.resolve();
      assert.equal((await older).status, 403);
      assert.equal(getModelLockoutInfo("cloudflare-ai", id, paid) !== null, !replaced);
      assert.equal(getModelLockoutInfo("cloudflare-ai", id, free), null);
      const current = await getProviderConnectionById(id);
      assert.equal(current?.testStatus, "active");
      assert.equal(current?.rateLimitedUntil ?? null, null);
    } finally {
      release.resolve();
      await updateProviderConnection(id, { isActive: false });
    }
  });
}

test("request-scoped refusals keep shouldFallback false", async () => {
  const { markAccountUnavailable } = await import("../../src/sse/services/auth.ts");
  const { OPENROUTER_GUARDRAIL_CODE } = await import("../../open-sse/utils/providerSafety.ts");
  const row = await createProviderConnection({
    provider: "openrouter",
    authType: "apikey",
    apiKey: "sk-request-scoped-new",
    isActive: true,
    testStatus: "active",
  });
  const connectionId = String(row.id);
  const response = new Response(null, { status: 403 });
  bindApiKeyFailureFence(response, {
    connectionId,
    provider: "openrouter",
    keyId: "primary",
    material: "sk-request-scoped-old",
    sequence: 1,
  });
  try {
    const verdict = await runWithApiKeyFailureFence(response, () => {
      assert.equal(isCurrentApiKeyFailure(connectionId), false);
      return markAccountUnavailable(
        connectionId,
        403,
        "refused",
        "openrouter",
        "fixture/model",
        null,
        { structuredError: { code: OPENROUTER_GUARDRAIL_CODE } }
      );
    });
    assert.equal(verdict.shouldFallback, false);
  } finally {
    await updateProviderConnection(connectionId, { isActive: false });
  }
});

test("the eviction floor does not supersede a retained slot's own watermark", async () => {
  const { apiKeyDispatchWatermark, noteSettledApiKeyDispatch } =
    await import("../../open-sse/handlers/chatCore/apiKeyFailureFence.ts");
  // The retained slot is touched more recently than an unrelated, higher sequence result.
  noteSettledApiKeyDispatch("evicted", "primary", 20_000);
  noteSettledApiKeyDispatch("retained", "primary", 2_000);
  for (let i = 0; i < 9_999; i++) {
    noteSettledApiKeyDispatch(`other-${i}`, "primary", 20_001 + i);
  }
  assert.ok(apiKeyDispatchWatermark("evicted", "primary") >= 20_000);
  assert.equal(apiKeyDispatchWatermark("retained", "primary"), 2_000);
});

test("a missing-model code in an actual upstream 401 does not fail the dispatched key", async () => {
  const id = await createAccount("sk-fixture-model-not-found");
  let sends = 0;
  globalThis.fetch = async (_url, init) => {
    sends++;
    assert.equal(
      new Headers(init?.headers).get("Authorization"),
      "Bearer sk-fixture-model-not-found"
    );
    return Response.json(
      {
        error: {
          message: "The model `x` does not exist or you do not have access to it.",
          code: "model_not_found",
        },
      },
      { status: 401 }
    );
  };
  try {
    assert.equal((await chat("structured model rejection")).status, 401);
    assert.ok(sends > 0);
    const { stored, volatile } = await readKey(id);
    assert.equal(stored?.failures ?? 0, 0);
    assert.equal(volatile?.failures ?? 0, 0);
  } finally {
    await updateProviderConnection(id, { isActive: false });
  }
});
