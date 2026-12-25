import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("persistent-combo-handler");
const { buildRequest, combosDb, handleChat, resetStorage, seedConnection, seedApiKey } =
  harness as {
    buildRequest: (opts: { url?: string; body: unknown; authKey?: string | null }) => Request;
    combosDb: {
      createCombo: (data: Record<string, unknown>) => Promise<unknown>;
    };
    handleChat: (request: Request) => Promise<Response>;
    resetStorage: () => Promise<void>;
    seedConnection: (
      provider: string,
      overrides?: Record<string, unknown>
    ) => Promise<{ id: string }>;
    seedApiKey: (opts: { allowedConnections?: string[] }) => Promise<{ key: string }>;
  };

const providersDb = await import("../../src/lib/db/providers.ts");

function persistentBackgroundBody(model: string) {
  return {
    model,
    stream: false,
    background: true,
    persistent_mode: true,
    input: "work on the migration",
    tools: [{ type: "clock" }],
    reasoning: { experimental: { persistent: { deadline: "24h" } } },
  };
}

function backgroundSnapshot(id: string) {
  return Response.json(
    {
      id,
      object: "response",
      created_at: Math.floor(Date.now() / 1000),
      status: "in_progress",
      model: "gpt-6.3-astra",
      output: [],
      metadata: { persistent_mode: true, transport: "openai-responses" },
    },
    { status: 200, headers: { "content-type": "application/json" } }
  );
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup?.();
});

test("POST /v1/responses routes a saved Persistent combo to its eligible target and returns the background id", async () => {
  await seedConnection("openai", { apiKey: "sk-openai-persistent-handler" });
  await combosDb.createCombo({
    name: "persistent-handler-mixed",
    strategy: "priority",
    models: ["openai/gpt-5", "openai/gpt-6.3-astra"],
  });
  const upstreamBodies: Array<Record<string, unknown>> = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) => {
    const parsed = init.body ? JSON.parse(String(init.body)) : {};
    upstreamBodies.push(parsed as Record<string, unknown>);
    return backgroundSnapshot("resp_handler_bg_1");
  }) as typeof fetch;
  try {
    const response = await handleChat(
      buildRequest({
        url: "http://localhost/v1/responses",
        body: persistentBackgroundBody("persistent-handler-mixed"),
      })
    );
    const payload = (await response.json()) as Record<string, unknown>;
    assert.equal(response.status, 200, JSON.stringify(payload));
    assert.equal(payload.id, "resp_handler_bg_1");
    assert.equal(payload.status, "in_progress");
    assert.equal(upstreamBodies.length, 1);
    assert.equal(upstreamBodies[0]?.model, "gpt-6.3-astra");
    assert.equal(upstreamBodies[0]?.background, true);
    assert.equal(upstreamBodies[0]?.stream, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("POST /v1/responses: auto-promotion reorders the stored combo without dropping filtered targets", async () => {
  const combosDbRaw = await import("../../src/lib/db/combos.ts");
  const settingsDb = await import("../../src/lib/db/settings.ts");
  await settingsDb.updateSettings({ comboAutoPromoteEnabled: true });
  await seedConnection("openai", { apiKey: "sk-openai-persistent-promote" });
  await combosDb.createCombo({
    name: "persistent-handler-promote",
    strategy: "priority",
    models: ["openai/gpt-5", "openai/gpt-6.3-astra"],
  });
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => backgroundSnapshot("resp_handler_bg_promote")) as typeof fetch;
  try {
    const response = await handleChat(
      buildRequest({
        url: "http://localhost/v1/responses",
        body: persistentBackgroundBody("persistent-handler-promote"),
      })
    );
    const payload = (await response.json()) as Record<string, unknown>;
    assert.equal(response.status, 200, JSON.stringify(payload));
    const stored = await combosDbRaw.getComboByName("persistent-handler-promote");
    const storedModels = ((stored?.models ?? []) as unknown[]).map((step) =>
      typeof step === "string" ? step : String((step as { model?: unknown }).model || "")
    );
    assert.deepEqual(storedModels, ["openai/gpt-6.3-astra", "openai/gpt-5"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("POST /v1/responses: an environment OpenAI key keeps the Persistent combo target eligible", async () => {
  const previousEnabled = process.env.OMNIROUTE_PROVIDER_ENV_KEYS;
  const previousOpenAiKey = process.env.OPENAI_API_KEY;
  process.env.OMNIROUTE_PROVIDER_ENV_KEYS = "true";
  process.env.OPENAI_API_KEY = "sk-env-openai-persistent-handler";
  await combosDb.createCombo({
    name: "persistent-handler-env-key",
    strategy: "priority",
    models: ["openai/gpt-5", "openai/gpt-6.3-astra"],
  });
  const upstreamUrls: string[] = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (url: unknown) => {
    upstreamUrls.push(String(url));
    return backgroundSnapshot("resp_handler_bg_env");
  }) as typeof fetch;
  try {
    const response = await handleChat(
      buildRequest({
        url: "http://localhost/v1/responses",
        body: persistentBackgroundBody("persistent-handler-env-key"),
      })
    );
    const payload = (await response.json()) as Record<string, unknown>;
    assert.equal(response.status, 200, JSON.stringify(payload));
    assert.equal(payload.id, "resp_handler_bg_env");
    assert.equal(upstreamUrls.length, 1);
    assert.match(upstreamUrls[0] || "", /api\.openai\.com/);
  } finally {
    globalThis.fetch = originalFetch;
    if (previousEnabled === undefined) delete process.env.OMNIROUTE_PROVIDER_ENV_KEYS;
    else process.env.OMNIROUTE_PROVIDER_ENV_KEYS = previousEnabled;
    if (previousOpenAiKey === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = previousOpenAiKey;
  }
});

test("POST /v1/responses: a terminal-only dashboard pool suppresses the environment fallback", async () => {
  const previousEnabled = process.env.OMNIROUTE_PROVIDER_ENV_KEYS;
  const previousOpenAiKey = process.env.OPENAI_API_KEY;
  process.env.OMNIROUTE_PROVIDER_ENV_KEYS = "true";
  process.env.OPENAI_API_KEY = "sk-env-blocked-by-expired-connection";
  await seedConnection("openai", {
    apiKey: "sk-expired-dashboard-key",
    testStatus: "expired",
  });
  await combosDb.createCombo({
    name: "persistent-handler-terminal-env",
    strategy: "priority",
    models: ["openai/gpt-6.3-astra"],
  });
  let fetchCalls = 0;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => {
    fetchCalls++;
    return backgroundSnapshot("must_not_happen");
  }) as typeof fetch;
  try {
    const response = await handleChat(
      buildRequest({
        url: "http://localhost/v1/responses",
        body: persistentBackgroundBody("persistent-handler-terminal-env"),
      })
    );
    const payload = (await response.json()) as {
      error?: { code?: string; message?: string };
    };
    assert.equal(response.status, 400, JSON.stringify(payload));
    assert.equal(payload.error?.code, "capability_mismatch");
    assert.equal(fetchCalls, 0);
  } finally {
    globalThis.fetch = originalFetch;
    if (previousEnabled === undefined) delete process.env.OMNIROUTE_PROVIDER_ENV_KEYS;
    else process.env.OMNIROUTE_PROVIDER_ENV_KEYS = previousEnabled;
    if (previousOpenAiKey === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = previousOpenAiKey;
  }
});

test("POST /v1/responses: an environment key without the opt-in flag is ignored", async () => {
  const previousEnabled = process.env.OMNIROUTE_PROVIDER_ENV_KEYS;
  const previousOpenAiKey = process.env.OPENAI_API_KEY;
  delete process.env.OMNIROUTE_PROVIDER_ENV_KEYS;
  process.env.OPENAI_API_KEY = "sk-env-disabled-without-flag";
  await combosDb.createCombo({
    name: "persistent-handler-env-flag-off",
    strategy: "priority",
    models: ["openai/gpt-6.3-astra"],
  });
  let fetchCalls = 0;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => {
    fetchCalls++;
    return backgroundSnapshot("must_not_happen");
  }) as typeof fetch;
  try {
    const response = await handleChat(
      buildRequest({
        url: "http://localhost/v1/responses",
        body: persistentBackgroundBody("persistent-handler-env-flag-off"),
      })
    );
    const payload = (await response.json()) as {
      error?: { code?: string; message?: string };
    };
    assert.equal(response.status, 400, JSON.stringify(payload));
    assert.equal(payload.error?.code, "capability_mismatch");
    assert.equal(fetchCalls, 0);
  } finally {
    globalThis.fetch = originalFetch;
    if (previousEnabled === undefined) delete process.env.OMNIROUTE_PROVIDER_ENV_KEYS;
    else process.env.OMNIROUTE_PROVIDER_ENV_KEYS = previousEnabled;
    if (previousOpenAiKey === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = previousOpenAiKey;
  }
});

test("POST /v1/responses rejects a combo with no Persistent-capable target before calling upstream", async () => {
  await seedConnection("openai", { apiKey: "sk-openai-no-persistent" });
  await combosDb.createCombo({
    name: "persistent-handler-none",
    strategy: "priority",
    models: ["openai/gpt-5", "anthropic/claude-sonnet-4"],
  });
  let fetchCalls = 0;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => {
    fetchCalls++;
    return backgroundSnapshot("must_not_happen");
  }) as typeof fetch;
  try {
    const response = await handleChat(
      buildRequest({
        url: "http://localhost/v1/responses",
        body: persistentBackgroundBody("persistent-handler-none"),
      })
    );
    const payload = (await response.json()) as {
      error?: { code?: string; message?: string };
    };
    assert.equal(response.status, 400, JSON.stringify(payload));
    assert.equal(payload.error?.code, "capability_mismatch");
    assert.match(payload.error?.message || "", /Persistent mode/i);
    assert.equal(fetchCalls, 0);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("POST /v1/responses skips a Codex OAuth target and serves the OpenAI Responses target", async () => {
  await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "persistent-handler-codex-oauth",
    accessToken: "codex-oauth-token-handler",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  await seedConnection("openai", { apiKey: "sk-openai-persistent-eligible" });
  await combosDb.createCombo({
    name: "persistent-handler-codex-mixed",
    strategy: "priority",
    models: ["codex/gpt-6.3-astra", "openai/gpt-6.3-astra"],
  });
  const upstreamUrls: string[] = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (url: unknown) => {
    upstreamUrls.push(String(url));
    return backgroundSnapshot("resp_handler_bg_2");
  }) as typeof fetch;
  try {
    const response = await handleChat(
      buildRequest({
        url: "http://localhost/v1/responses",
        body: persistentBackgroundBody("persistent-handler-codex-mixed"),
      })
    );
    const payload = (await response.json()) as Record<string, unknown>;
    assert.equal(response.status, 200, JSON.stringify(payload));
    assert.equal(payload.id, "resp_handler_bg_2");
    assert.equal(upstreamUrls.length, 1);
    assert.match(upstreamUrls[0] || "", /api\.openai\.com/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("POST /v1/responses: a Codex-only key gets 403 without touching the OpenAI target", async () => {
  const codex = await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    name: "persistent-handler-codex-only",
    accessToken: "codex-oauth-token-only",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
  await seedConnection("openai", { apiKey: "sk-openai-denied-for-key" });
  await combosDb.createCombo({
    name: "persistent-handler-codex-key",
    strategy: "priority",
    models: ["codex/gpt-6.3-astra", "openai/gpt-6.3-astra"],
  });
  const key = await seedApiKey({ allowedConnections: [codex.id] });
  let fetchCalls = 0;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => {
    fetchCalls++;
    return backgroundSnapshot("must_not_happen");
  }) as typeof fetch;
  try {
    const response = await handleChat(
      buildRequest({
        url: "http://localhost/v1/responses",
        body: persistentBackgroundBody("persistent-handler-codex-key"),
        authKey: key.key,
      })
    );
    const payload = (await response.json()) as {
      error?: { code?: string; message?: string };
    };
    assert.equal(response.status, 403, JSON.stringify(payload));
    assert.match(payload.error?.code || "", /permission_denied|model_not_allowed/);
    assert.equal(fetchCalls, 0);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
