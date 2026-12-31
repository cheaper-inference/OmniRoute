import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-provider-models-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const serviceModelsDb = await import("../../src/lib/db/serviceModels.ts");
const providerModelsRoute =
  await import("../../src/app/api/v1/providers/[provider]/models/route.ts");

interface SeedConnectionOverrides {
  authType?: string;
  name?: string;
  apiKey?: string | null;
  accessToken?: string | null;
  isActive?: boolean;
  testStatus?: string;
  providerSpecificData?: Record<string, unknown>;
}

type ProviderModelsResponse = {
  data: Array<Record<string, unknown>>;
  object?: string;
  error?: {
    message?: string;
    code?: string;
    type?: string;
  };
};

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

async function seedConnection(provider: string, overrides: SeedConnectionOverrides = {}) {
  return providersDb.createProviderConnection({
    provider,
    authType: overrides.authType || "apikey",
    name: overrides.name || `${provider}-${Math.random().toString(16).slice(2, 8)}`,
    apiKey: overrides.apiKey || "sk-test",
    accessToken: overrides.accessToken,
    isActive: overrides.isActive ?? true,
    testStatus: overrides.testStatus || "active",
    providerSpecificData: overrides.providerSpecificData || {},
  });
}

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function scoped(provider: string, services = true, key?: string) {
  const url = `http://localhost/api/v1/providers/${provider}/models${services ? "?view=services" : ""}`;
  const response = await providerModelsRoute.GET(
    new Request(url, { headers: key ? { Authorization: `Bearer ${key}` } : {} }),
    { params: Promise.resolve({ provider }) }
  );
  assert.equal(response.status, 200);
  return ((await response.json()) as ProviderModelsResponse).data;
}

test("the grouped view alone publishes registered OCR models and honors exclusions and key scope", async (t) => {
  const previous = process.env.API_KEY_SECRET;
  process.env.API_KEY_SECRET = crypto.randomUUID();
  t.after(() => {
    if (previous === undefined) delete process.env.API_KEY_SECRET;
    else process.env.API_KEY_SECRET = previous;
  });
  await seedConnection("mistral", {
    providerSpecificData: { excludedModels: ["mistral-ocr-2512"] },
  });
  const original = await scoped("mistral", false);
  const ocr = (await scoped("mistral")).filter((m) => m.type === "ocr");
  assert.deepEqual(
    ocr.map((m) => m.qualifiedId),
    ["mistral/mistral-ocr-latest"]
  );
  assert.deepEqual(await scoped("mistral", false), original);
  const keys = await import("../../src/lib/db/apiKeys.ts");
  const key = await keys.createApiKey("Scoped service catalog", "catalog-test");
  await keys.updateApiKeyPermissions(key.id, { allowedModels: ["mistral/other"] });
  assert.deepEqual(await scoped("mistral", true, key.key), []);
});

for (const source of ["registry", "synced", "both"]) {
  test(`the management service catalog can hide and restore OCR (${source}) without changing the default catalog`, async (t) => {
    const previous = process.env.INITIAL_PASSWORD;
    delete process.env.INITIAL_PASSWORD;
    t.after(() => {
      if (previous === undefined) delete process.env.INITIAL_PASSWORD;
      else process.env.INITIAL_PASSWORD = previous;
    });
    const { GET } = await import("../../src/app/api/models/catalog/route.ts");
    const { PATCH } = await import("../../src/app/api/provider-models/route.ts");
    const { flattenCatalog } =
      await import("../../src/app/(dashboard)/dashboard/models/modelCatalogUtils.ts");
    const { groupVisibilityPatches } =
      await import("../../src/app/(dashboard)/dashboard/models/catalogVisibility.ts");
    const connection = await seedConnection("mistral");
    const modelId = source === "synced" ? "fixture-ocr" : "mistral-ocr-latest";
    const id = `mistral/${modelId}`;
    const { replaceSyncedAvailableModelsForConnection, mergeModelCompatOverride } =
      await import("../../src/lib/db/models.ts");
    if (source !== "registry") {
      await replaceSyncedAvailableModelsForConnection("mistral", connection.id, [
        {
          id: modelId,
          name: modelId,
          source: "imported",
          supportedEndpoints: ["ocr"],
          endpointCapabilitySource: "declared",
        },
      ]);
    }
    const url = "http://localhost/api/models/catalog?includeHidden=1&view=services";
    const lookup = async (target = url) => {
      const response = await GET(new Request(target));
      assert.equal(response.status, 200);
      return flattenCatalog((await response.json()).catalog).find(
        (row) => row.type === "ocr" && row.id === id
      );
    };
    const published = async () =>
      (await scoped("mistral")).some((row) => row.id === modelId && row.type === "ocr");
    const original = await lookup(url.split("&")[0]);
    if (source === "registry") assert.equal(original, undefined);
    else assert.ok(original);
    assert.equal(await published(), true);
    const toggle = async (hidden: boolean, modality: string) => {
      const row = await lookup();
      assert.ok(row);
      assert.equal(Boolean(row.hidden), !hidden);
      const patches = groupVisibilityPatches([row], hidden);
      assert.deepEqual(patches, [{ provider: "mistral", modality, modelIds: [modelId] }]);
      const { provider, ...patch } = patches[0];
      const response = await PATCH(
        new Request(`http://localhost/api/provider-models?provider=${provider}`, {
          method: "PATCH",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ ...patch, isHidden: hidden }),
        })
      );
      assert.equal(response.status, 200);
      assert.equal(await published(), !hidden);
    };
    await toggle(true, "ocr");
    await toggle(false, "ocr");
    if (source === "synced") {
      mergeModelCompatOverride("mistral", modelId, { isHidden: true, modality: "chat" });
      assert.equal(await published(), false);
      await toggle(false, "chat");
    }
    assert.equal((await lookup())?.hidden, undefined);
    assert.deepEqual(await lookup(url.split("&")[0]), original);
    process.env.INITIAL_PASSWORD = "visibility-test-password";
    assert.equal((await GET(new Request(url))).status, 401);
  });
}

test("combos-only keeps provider services and speech available only to a dashboard session", async (t) => {
  for (const name of ["JWT_SECRET", "API_KEY_SECRET"]) {
    const previous = process.env[name];
    process.env[name] = crypto.randomUUID();
    t.after(() => {
      if (previous === undefined) delete process.env[name];
      else process.env[name] = previous;
    });
  }
  const { updateSettings } = await import("../../src/lib/db/settings.ts");
  const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
  const { DASHBOARD_SESSION_COOKIE, mintDashboardSessionToken, verifyDashboardSessionToken } =
    await import("../../src/shared/utils/dashboardSessionToken.ts");
  const provider = "minimax-cn";
  const connection = await seedConnection(provider, {
    providerSpecificData: { disabledKinds: ["video"] },
  });
  await updateSettings({ exposeCombosOnly: true, requireAuthForModels: false });
  const key = await createApiKey("Public catalog", "catalog-test");
  const token = await mintDashboardSessionToken(new TextEncoder().encode(process.env.JWT_SECRET));
  const cookie = `${DASHBOARD_SESSION_COOKIE}=${token}`;
  const authorization = `Bearer ${key.key}`;
  const list = async (query: string, headers: Record<string, string> = {}) => {
    const url = `http://localhost/api/v1/providers/${provider}/models${query}`;
    const res = await providerModelsRoute.GET(new Request(url, { headers }), {
      params: Promise.resolve({ provider }),
    });
    assert.equal(res.status, 200);
    return { rows: ((await res.json()) as ProviderModelsResponse).data, headers: res.headers };
  };

  for (const query of ["?view=services", "?subtype=speech"]) {
    assert.deepEqual((await list(query)).rows, []);
    const result = await list(query, { cookie });
    assert.ok(
      result.rows.some((row) => row.qualifiedId === "minimax-cn/speech-2.8-turbo"),
      query
    );
    if (query === "?subtype=speech")
      assert.ok(result.rows.every((row) => row.subtype === "speech"));
    else assert.ok(!result.rows.some((row) => row.type === "video"));
    assert.match(result.headers.get("cache-control") ?? "", /no-store/);
    assert.match(result.headers.get("vary") ?? "", /Cookie/i);

    // A warm dashboard result must not change the public listing, even with mixed credentials.
    assert.deepEqual((await list(query)).rows, []);
    assert.deepEqual(
      (await list(query, { cookie: `${DASHBOARD_SESSION_COOKIE}=invalid` })).rows,
      []
    );
    assert.deepEqual((await list(query, { authorization })).rows, []);
    assert.deepEqual((await list(query, { cookie, authorization })).rows, []);
    assert.deepEqual((await list(query, { cookie, "x-api-key": key.key })).rows, []);
    assert.deepEqual((await list(query, { cookie, "x-goog-api-key": key.key })).rows, []);
    assert.deepEqual(
      (await list(query, { "x-omniroute-auth-kind": "dashboard_session" })).rows,
      []
    );
  }
  assert.deepEqual((await list("", { cookie })).rows, []);
  const setSpeech = (enabled: boolean) =>
    providersDb.updateProviderConnection(
      connection.id,
      {},
      { mediaServiceChange: { kind: "tts", enabled } }
    );
  await setSpeech(false);
  const grouped = await list("?view=services", { cookie });
  assert.ok(grouped.rows.some((row) => row.subtype === "transcription"));
  assert.ok(!grouped.rows.some((row) => row.subtype === "speech"));
  for (const query of ["?subtype=speech", "?view=services&subtype=speech"]) {
    assert.deepEqual((await list(query, { cookie })).rows, [], query);
  }
  await setSpeech(true);
  const restored = await list("?subtype=speech", { cookie });
  assert.ok(restored.rows.some((row) => row.qualifiedId === "minimax-cn/speech-2.8-turbo"));
  const { revokeDashboardSession } = await import("../../src/lib/db/dashboardSessions.ts");
  const session = await verifyDashboardSessionToken(token);
  assert.ok(session);
  revokeDashboardSession(session, token);
  assert.deepEqual((await list("?view=services", { cookie })).rows, []);
});

test("service listings use executable search and fetch IDs including shared credentials", async () => {
  await seedConnection("tavily-search");
  await seedConnection("deepseek");
  await seedConnection("brave-search", { isActive: false });
  const web = async (id: string) =>
    (await scoped(id))
      .filter((row) => row.type === "webSearch" || row.type === "webFetch")
      .map((row) => [row.type, row.id]);
  assert.deepEqual(await web("tavily-search"), [
    ["webSearch", "tavily-search"],
    ["webFetch", "tavily-search"],
  ]);
  assert.deepEqual(await web("deepseek"), [
    ["webSearch", "deepseek-search"],
    ["webFetch", "deepseek-search"],
  ]);
  assert.deepEqual(await web("brave-search"), []);
  assert.deepEqual(await scoped("tavily-search", false), []);
});

test("service opt-outs and exclusions must both pass on the same allowed account", async (t) => {
  const previous = process.env.API_KEY_SECRET;
  process.env.API_KEY_SECRET = crypto.randomUUID();
  t.after(() => {
    if (previous === undefined) delete process.env.API_KEY_SECRET;
    else process.env.API_KEY_SECRET = previous;
  });
  const first = await seedConnection("minimax-cn", {
    apiKey: crypto.randomUUID(),
    providerSpecificData: { disabledKinds: ["image", "video", "stt"] },
  });
  const second = await seedConnection("minimax-cn", {
    apiKey: crypto.randomUUID(),
    providerSpecificData: {
      excludedModels: ["MiniMax-Hailuo-02"],
      disabledKinds: ["stt"],
    },
  });
  assert.notEqual(first.id, second.id);
  const all = await scoped("minimax-cn");
  assert.deepEqual(
    all
      .filter((m) => m.type === "video")
      .map((m) => m.id)
      .sort(),
    ["MiniMax-Hailuo-2.3", "T2V-01", "T2V-01-Director"]
  );
  assert.ok(!all.some((m) => m.subtype === "transcription"));
  const keys = await import("../../src/lib/db/apiKeys.ts");
  const key = await keys.createApiKey("Account-scoped services", "catalog-test");
  await keys.updateApiKeyPermissions(key.id, {
    allowedConnections: [first.id],
    allowedModels: ["minimax-cn/MiniMax-Hailuo-2.3", "minimax-cn/speech-2.8-turbo"],
  });
  assert.deepEqual((await keys.getApiKeyMetadata(key.key))?.allowedConnections, [first.id]);
  const restricted = await scoped("minimax-cn", true, key.key);
  assert.deepEqual(
    restricted.map((m) => m.qualifiedId),
    ["minimax-cn/speech-2.8-turbo"]
  );
  assert.ok((await scoped("minimax-cn", false)).some((m) => m.subtype === "transcription"));
});

test("a Qoder login cannot supply the image switch for a different account's PAT", async () => {
  await seedConnection("qoder", {
    apiKey: "pt-catalog-fixture",
    providerSpecificData: { disabledKinds: ["image"] },
  });
  await seedConnection("qoder", { apiKey: "dt-login-fixture" });
  assert.ok((await scoped("qoder", false)).some((row) => row.type === "image"));
  assert.ok(!(await scoped("qoder")).some((row) => row.type === "image"));
});

function seedOpenRouterCatalog(id?: string) {
  // Keep both registry-only and overlapping discovery cases independent of the live listing.
  const cache = path.join(TEST_DATA_DIR, "cache");
  fs.mkdirSync(cache, { recursive: true });
  const data = id
    ? [{ id, context_length: 12345, architecture: { output_modalities: ["text", "image"] } }]
    : [];
  fs.writeFileSync(
    path.join(cache, "openrouter-catalog.json"),
    JSON.stringify({ fetchedAt: new Date().toISOString(), data })
  );
}

test("a discovered OpenRouter image keeps its registered chat endpoint in the service view", async () => {
  const id = "google/gemini-3-pro-image";
  seedOpenRouterCatalog(id);
  await seedConnection("openrouter");
  const original = (await scoped("openrouter", false)).find((row) => row.id === id);
  assert.equal(original?.context_length, 12345);
  const matches = (await scoped("openrouter")).filter((row) => row.id === id);
  assert.equal(matches.length, 1);
  assert.equal(matches[0].type, "image");
  assert.equal(matches[0].context_length, 12345);
  assert.deepEqual(matches[0].supported_endpoints, ["chat", "images"]);
  // Discovery can refresh timestamps and capability hints between requests.
  const after = (await scoped("openrouter", false)).find((row) => row.id === id);
  assert.equal(after?.type, "image");
  assert.equal(after.context_length, original.context_length);
  assert.deepEqual(after.supported_endpoints, original.supported_endpoints);
});

test("disabling images keeps only chat on a dual-purpose OpenRouter row", async () => {
  seedOpenRouterCatalog();
  await seedConnection("openrouter", { providerSpecificData: { disabledKinds: ["image"] } });
  const id = "google/gemini-3-pro-image";
  const rows = await scoped("openrouter");
  assert.ok(!rows.some((row) => row.type === "image"));
  const chat = rows.find((row) => row.id === id);
  assert.equal(chat?.type, "chat");
  assert.deepEqual(chat.supported_endpoints, ["chat"]);
  assert.deepEqual(chat.output_modalities, ["text"]);
  assert.ok(!("supported_sizes" in chat) && !("media_capabilities" in chat));
  const original = (await scoped("openrouter", false)).find((row) => row.id === id);
  assert.equal(original?.type, "image");
  assert.deepEqual(original.supported_endpoints, ["chat", "images"]);
});

test("chat projection honors the key's connection scope and model exclusions", async (t) => {
  const previous = process.env.API_KEY_SECRET;
  process.env.API_KEY_SECRET = crypto.randomUUID();
  t.after(() => {
    if (previous === undefined) delete process.env.API_KEY_SECRET;
    else process.env.API_KEY_SECRET = previous;
  });
  const id = "google/gemini-3-pro-image";
  seedOpenRouterCatalog(id);
  const chatOnly = await seedConnection("openrouter", {
    apiKey: crypto.randomUUID(),
    providerSpecificData: { disabledKinds: ["image"] },
  });
  const excluded = await seedConnection("openrouter", {
    apiKey: crypto.randomUUID(),
    providerSpecificData: { excludedModels: [id] },
  });
  const keys = await import("../../src/lib/db/apiKeys.ts");
  const key = await keys.createApiKey("Scoped dual-purpose model", "catalog-test");
  const visible = async (connection: string) => {
    await keys.updateApiKeyPermissions(key.id, {
      allowedConnections: [connection],
      allowedModels: [`openrouter/${id}`],
    });
    return (await scoped("openrouter", true, key.key)).map((row) => [row.id, row.type]);
  };
  assert.deepEqual(await visible(chatOnly.id), [[id, "chat"]]);
  assert.deepEqual(await visible(excluded.id), []);
});

test("a Codex catalog alias must be eligible on the same account as its dispatch ID", async () => {
  await seedConnection("codex", {
    apiKey: crypto.randomUUID(),
    providerSpecificData: { disabledKinds: ["image"] },
  });
  await seedConnection("codex", {
    apiKey: crypto.randomUUID(),
    providerSpecificData: { excludedModels: ["gpt-6.1-sol", "codex/gpt-5.6-terra"] },
  });
  const ids = (await scoped("codex")).filter((row) => row.type === "image").map((row) => row.id);
  assert.ok(ids.includes("gpt-5.6-sol-image"));
  assert.ok(!ids.includes("gpt-6.1-sol-image"));
  assert.ok(!ids.includes("gpt-5.6-terra-image"));
});

test("provider models route returns only selected provider models with unprefixed ids", async () => {
  await seedConnection("openai", { name: "openai-main" });
  await seedConnection("claude", {
    authType: "oauth",
    name: "claude-main",
    apiKey: null,
    accessToken: "claude-access",
  });
  await combosDb.createCombo({
    name: "team-router",
    strategy: "priority",
    models: ["openai/gpt-4o"],
  });

  const response = await providerModelsRoute.GET(
    new Request("http://localhost/api/v1/providers/openai/models"),
    {
      params: Promise.resolve({ provider: "openai" }),
    }
  );

  const body = (await response.json()) as ProviderModelsResponse;
  const ids = body.data.map((model) => String(model.id));

  assert.equal(response.status, 200);
  assert.ok(ids.length > 0);
  assert.equal(
    ids.some((id: string) => id.includes("/")),
    false
  );
  assert.equal(
    body.data.some((model) => String(model.owned_by) !== "openai"),
    false
  );
  assert.equal(ids.includes("team-router"), false);
});

test("provider models route accepts provider alias in path", async () => {
  await seedConnection("claude", {
    authType: "oauth",
    name: "claude-main",
    apiKey: null,
    accessToken: "claude-access",
  });

  const response = await providerModelsRoute.GET(
    new Request("http://localhost/api/v1/providers/cc/models"),
    {
      params: Promise.resolve({ provider: "cc" }),
    }
  );

  const body = (await response.json()) as ProviderModelsResponse;
  const ids = body.data.map((model) => String(model.id));

  assert.equal(response.status, 200);
  assert.ok(ids.includes("claude-sonnet-4-6"));
  assert.equal(
    ids.some((id: string) => id.startsWith("cc/") || id.startsWith("claude/")),
    false
  );
});

test("provider models route supports service provider 9router", async () => {
  serviceModelsDb.saveServiceModels("9router", [
    { id: "gpt-4o-mini", name: "Local9R Test", available: true },
  ]);

  const response = await providerModelsRoute.GET(
    new Request("http://localhost/api/v1/providers/9router/models"),
    {
      params: Promise.resolve({ provider: "9router" }),
    }
  );

  const body = (await response.json()) as ProviderModelsResponse;
  const ids = body.data.map((model) => String(model.id));

  assert.equal(response.status, 200);
  assert.ok(ids.includes("gpt-4o-mini"));
  assert.equal(
    ids.some((id: string) => id.includes("/")),
    false
  );
});

test("provider models route supports service provider cliproxyapi", async () => {
  serviceModelsDb.saveServiceModels("cliproxyapi", [
    { id: "llama-3", name: "Clip Test", available: true },
  ]);

  const response = await providerModelsRoute.GET(
    new Request("http://localhost/api/v1/providers/cliproxyapi/models"),
    {
      params: Promise.resolve({ provider: "cliproxyapi" }),
    }
  );

  const body = (await response.json()) as ProviderModelsResponse;
  const ids = body.data.map((model) => String(model.id));

  assert.equal(response.status, 200);
  assert.ok(ids.includes("llama-3"));
  assert.equal(
    ids.some((id: string) => id.includes("/")),
    false
  );
});

test("provider models route returns 400 for unknown provider", async () => {
  const response = await providerModelsRoute.GET(
    new Request("http://localhost/api/v1/providers/nope/models"),
    {
      params: Promise.resolve({ provider: "nope" }),
    }
  );

  const body = (await response.json()) as ProviderModelsResponse;

  assert.equal(response.status, 400);
  assert.equal(body.error.code, "invalid_provider");
});

test("provider models route resolves local provider by canonical ID (ollama-local)", async () => {
  const response = await providerModelsRoute.GET(
    new Request("http://localhost/api/v1/providers/ollama-local/models"),
    {
      params: Promise.resolve({ provider: "ollama-local" }),
    }
  );

  // Must NOT return 400 invalid_provider — should resolve via catalog fallback
  assert.notEqual(response.status, 400, "ollama-local must not return 400");
  const body = (await response.json()) as ProviderModelsResponse;
  assert.notEqual(
    body.error?.code,
    "invalid_provider",
    "ollama-local must not be rejected as unknown provider"
  );
});

test("provider models route resolves local provider by alias (ollama)", async () => {
  const response = await providerModelsRoute.GET(
    new Request("http://localhost/api/v1/providers/ollama/models"),
    {
      params: Promise.resolve({ provider: "ollama" }),
    }
  );

  assert.notEqual(response.status, 400, "ollama (alias) must not return 400");
  const body = (await response.json()) as ProviderModelsResponse;
  assert.notEqual(
    body.error?.code,
    "invalid_provider",
    "ollama (alias) must not be rejected as unknown provider"
  );
});

test("provider models route resolves another local provider by ID (lm-studio)", async () => {
  const response = await providerModelsRoute.GET(
    new Request("http://localhost/api/v1/providers/lm-studio/models"),
    {
      params: Promise.resolve({ provider: "lm-studio" }),
    }
  );

  assert.notEqual(response.status, 400, "lm-studio must not return 400");
  const body = (await response.json()) as ProviderModelsResponse;
  assert.notEqual(
    body.error?.code,
    "invalid_provider",
    "lm-studio must not be rejected as unknown provider"
  );
});
