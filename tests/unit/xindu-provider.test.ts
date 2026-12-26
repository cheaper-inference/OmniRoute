import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

import "../_setup/isolateDataDir.ts";
import { FREE_TIER_BUDGETS, FREE_TIER_TOS } from "../../open-sse/config/freeTierCatalog.ts";
import { getDefaultModel, getProviderModels } from "../../open-sse/config/providerModels.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { xinduProvider } from "../../open-sse/config/providers/registry/xindu/index.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import { getModelInfoCore, parseModel } from "../../open-sse/services/model.ts";
import { ALIAS_TO_PROVIDER_ID } from "../../open-sse/services/providerAlias.ts";
import {
  buildOpenAiStyleModelsCandidates,
  inspectOpenAiStyleModelsPayload,
} from "../../src/app/api/providers/[id]/models/discovery/openAiStyleDiscovery.ts";
import {
  NAMED_OPENAI_STYLE_PROVIDERS,
  isNamedOpenAIStyleProvider,
} from "../../src/app/api/providers/[id]/models/discovery/providerSets.ts";
import * as providerModelsRoute from "../../src/app/api/providers/[id]/models/route.ts";
import * as coreDb from "../../src/lib/db/core.ts";
import * as providersDb from "../../src/lib/db/providers.ts";
import {
  resolveProviderApiKeyUrl,
  resolveProviderCatalogEntry,
} from "../../src/lib/providers/catalog.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { PROVIDER_ENDPOINTS } from "../../src/shared/constants/config.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { AGGREGATOR_PROVIDER_IDS, APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";
import { ProviderSchema } from "../../src/shared/validation/providerSchema.ts";
import { getModelInfo } from "../../src/sse/services/model.ts";

const API_ROOT = "https://xindu.xyz/v1";
const HOMEPAGE_URL = "https://xindu.xyz";
const TEST_CREDENTIAL = ["sk", "xindu", "unit-test-placeholder"].join("-");
const VERIFIED_SEED_IDS = [
  "deepseek-v3.2",
  "gpt-5.4",
  "gpt-5.4-mini",
  "claude-sonnet-4-6",
  "claude-opus-4-6",
  "gemini-2.5-pro",
  "gemini-2.5-flash",
];

test("Xindu is registered across REGISTRY, APIKEY_PROVIDERS, discovery sets, and SVG assets", () => {
  const catalogEntry = resolveProviderCatalogEntry("xindu");
  assert.ok(catalogEntry, "xindu must resolve in the static provider catalog");
  assert.equal(REGISTRY.xindu, xinduProvider);
  assert.equal(catalogEntry.id, "xindu");
  assert.equal(catalogEntry.alias, "xindu");
  assert.equal(catalogEntry.name, "Xindu");
  assert.equal(catalogEntry.category, "apikey");
  assert.equal(catalogEntry.passthroughModels, true);
  assert.equal(catalogEntry.website, HOMEPAGE_URL);
  assert.equal(catalogEntry.apiKeyUrl, HOMEPAGE_URL);
  assert.equal(catalogEntry.notice?.apiKeyUrl, HOMEPAGE_URL);
  assert.equal(resolveProviderApiKeyUrl(catalogEntry), HOMEPAGE_URL);
  assert.equal(AGGREGATOR_PROVIDER_IDS.has("xindu"), true);
  assert.equal(NAMED_OPENAI_STYLE_PROVIDERS.has("xindu"), true);
  assert.equal(isNamedOpenAIStyleProvider("xindu"), true);
  assert.equal(PROVIDER_ENDPOINTS.xindu, `${API_ROOT}/chat/completions`);
  assert.equal(FREE_TIER_TOS.xindu, "ok");
  assert.equal(FREE_TIER_BUDGETS.xindu, undefined);

  // Direct API-key links must point cleanly to the Xindu homepage without /docs or tracking query params.
  for (const url of [
    catalogEntry.website,
    catalogEntry.apiKeyUrl,
    catalogEntry.notice?.apiKeyUrl,
    resolveProviderApiKeyUrl(catalogEntry),
  ]) {
    assert.equal(url, "https://xindu.xyz");
    const parsed = new URL(String(url));
    assert.equal(parsed.pathname, "/");
    assert.equal(parsed.search, "");
  }

  assert.equal(xinduProvider.format, "openai");
  assert.equal(xinduProvider.executor, "default");
  assert.equal(xinduProvider.authType, "apikey");
  assert.equal(xinduProvider.authHeader, "bearer");
  assert.equal(xinduProvider.baseUrl, `${API_ROOT}/chat/completions`);
  assert.equal(xinduProvider.modelsUrl, `${API_ROOT}/models`);
  assert.equal(xinduProvider.defaultContextLength, 128_000);
  assert.equal(xinduProvider.passthroughModels, true);
  assert.equal(xinduProvider.manualRoutingOnly, true);

  assert.deepEqual(
    Object.keys(ALIAS_TO_PROVIDER_ID).filter((alias) => ALIAS_TO_PROVIDER_ID[alias] === "xindu"),
    ["xindu"]
  );

  const svgPath = path.resolve(process.cwd(), "public/providers/xindu.svg");
  assert.equal(fs.existsSync(svgPath), true, "public/providers/xindu.svg must exist");
});

test("Xindu seeds only verified models with prefix-only routing so bare IDs do not shadow direct vendors", () => {
  const models = getProviderModels("xindu");
  assert.deepEqual(
    models.map((m) => m.id),
    VERIFIED_SEED_IDS
  );
  assert.equal(getDefaultModel("xindu"), "deepseek-v3.2");

  for (const model of xinduProvider.models) {
    assert.equal(
      model.requiresProviderPrefix,
      true,
      `${model.id} must require xindu/ prefix to avoid shadowing direct vendors`
    );
  }

  for (const modelId of VERIFIED_SEED_IDS) {
    const prefixed = parseModel(`xindu/${modelId}`);
    assert.equal(prefixed.provider, "xindu");
    assert.equal(prefixed.model, modelId);

    const bare = parseModel(modelId);
    assert.notEqual(
      bare.provider,
      "xindu",
      `bare ${modelId} must not hijack routing away from direct providers`
    );
  }

  assert.equal(isValidModel("xindu", "future-vendor/live-discovered-model"), true);
});

test("Xindu executes Chat Completions and validates API keys against https://xindu.xyz/v1", async (t) => {
  const responses = [
    Response.json({ id: "chatcmpl-1", choices: [] }, { status: 200 }),
    new Response(JSON.stringify({ error: { message: "Unauthorized" } }), { status: 401 }),
    Response.json({ object: "list", data: [{ id: "deepseek-v3.2" }] }, { status: 200 }),
  ];
  let callIndex = 0;
  const fetchMock = t.mock.method(globalThis, "fetch", async (..._args: Parameters<typeof fetch>) =>
    responses[callIndex++].clone()
  );

  const executor = await getExecutor("xindu");
  assert.ok(executor instanceof DefaultExecutor);

  const chatResult = await executor.execute({
    model: "deepseek-v3.2",
    body: {
      model: "deepseek-v3.2",
      messages: [{ role: "user", content: "Hello" }],
    },
    stream: false,
    credentials: { apiKey: TEST_CREDENTIAL },
  });
  assert.equal(chatResult.response.status, 200);
  const [chatUrl, chatInit] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(chatUrl), `${API_ROOT}/chat/completions`);
  assert.equal(chatInit?.method, "POST");
  assert.equal(new Headers(chatInit?.headers).get("authorization"), `Bearer ${TEST_CREDENTIAL}`);
  assert.equal(JSON.parse(String(chatInit?.body)).model, "deepseek-v3.2");

  const invalidKey = await validateProviderApiKey({
    provider: "xindu",
    apiKey: "invalid-key",
  });
  assert.equal(invalidKey.valid, false);
  assert.equal(String(fetchMock.mock.calls[1].arguments[0]), `${API_ROOT}/models`);

  const validKey = await validateProviderApiKey({
    provider: "xindu",
    apiKey: TEST_CREDENTIAL,
  });
  assert.equal(validKey.valid, true);
  const [modelsUrl, modelsInit] = fetchMock.mock.calls[2].arguments;
  assert.equal(String(modelsUrl), `${API_ROOT}/models`);
  assert.equal(new Headers(modelsInit?.headers).get("authorization"), `Bearer ${TEST_CREDENTIAL}`);
});

test("resolveProviderApiKeyUrl and ProviderSchema support top-level apiKeyUrl and notice URLs safely", () => {
  const atlasEntry = (APIKEY_PROVIDERS as Record<string, { apiKeyUrl?: string }>).atlascloud;
  assert.equal(
    resolveProviderApiKeyUrl(atlasEntry),
    "https://www.atlascloud.ai/console/api-keys",
    "top-level apiKeyUrl entries in gateways.ts must resolve cleanly"
  );
  assert.equal(
    resolveProviderApiKeyUrl({
      apiKeyUrl: "https://top-level.example/keys",
      notice: { apiKeyUrl: "https://notice.example/keys", signupUrl: "https://signup.example" },
    }),
    "https://notice.example/keys"
  );
  assert.equal(
    resolveProviderApiKeyUrl({
      apiKeyUrl: "https://top-level.example/keys",
      notice: { signupUrl: "https://signup.example" },
    }),
    "https://top-level.example/keys"
  );
  assert.equal(resolveProviderApiKeyUrl({ apiKeyUrl: "javascript:alert(1)" }), undefined);
  assert.equal(resolveProviderApiKeyUrl({}), undefined);

  const invalidSchemaResult = ProviderSchema.safeParse({
    id: "bad-url-provider",
    name: "Bad URL",
    icon: "router",
    color: "#123456",
    serviceKinds: ["llm"],
    apiKeyUrl: "not-a-valid-url",
  });
  assert.equal(invalidSchemaResult.success, false);
});

test("buildOpenAiStyleModelsCandidates honors registryModelsUrl and normalizes trailing slashes and /models", () => {
  // Custom registry modelsUrl (e.g. ashna /v1/api/models) must take precedence over blind /v1/models derivation.
  assert.deepEqual(
    buildOpenAiStyleModelsCandidates({
      baseUrl: "https://api.ashna.ai/v1/api/chat/completions",
      registryModelsUrl: "https://api.ashna.ai/v1/api/models",
    }),
    ["https://api.ashna.ai/v1/api/models", "https://api.ashna.ai/v1/api/v1/models"]
  );

  // Operator-supplied baseUrl with multiple trailing slashes or a trailing /models path must not double /models.
  assert.deepEqual(
    buildOpenAiStyleModelsCandidates({
      baseUrl: "https://gateway.example.com/v1/models///",
    }),
    ["https://gateway.example.com/v1/models", "https://gateway.example.com/models"]
  );
  assert.deepEqual(
    buildOpenAiStyleModelsCandidates({
      baseUrl: "https://gateway.example.com/v1///",
    }),
    ["https://gateway.example.com/v1/models", "https://gateway.example.com/models"]
  );

  // Literal scheme://v1, scheme://models, and scheme://completions host authorities remain intact.
  assert.deepEqual(buildOpenAiStyleModelsCandidates({ baseUrl: "http://v1" }), [
    "http://v1/v1/models",
    "http://v1/models",
  ]);
  assert.deepEqual(buildOpenAiStyleModelsCandidates({ baseUrl: "http://models" }), [
    "http://models/v1/models",
    "http://models/models",
  ]);
  assert.deepEqual(buildOpenAiStyleModelsCandidates({ baseUrl: "http://models///" }), [
    "http://models/v1/models",
    "http://models/models",
  ]);
  assert.deepEqual(buildOpenAiStyleModelsCandidates({ baseUrl: "http://models/models" }), [
    "http://models/v1/models",
    "http://models/models",
  ]);
  assert.deepEqual(buildOpenAiStyleModelsCandidates({ baseUrl: "http://models:8080/v1/models" }), [
    "http://models:8080/v1/models",
    "http://models:8080/models",
  ]);
  assert.deepEqual(buildOpenAiStyleModelsCandidates({ baseUrl: "http://completions" }), [
    "http://completions/v1/models",
    "http://completions/models",
  ]);
});

test("inspectOpenAiStyleModelsPayload rejects HTTP-200 error and non-catalog payloads while preserving empty catalogs", () => {
  assert.deepEqual(
    inspectOpenAiStyleModelsPayload(
      { error: { message: "Invalid API key", code: 401 } },
      { isNamedProvider: true, provider: "xindu" }
    ),
    { kind: "invalid", authStatus: 401 }
  );
  assert.deepEqual(
    inspectOpenAiStyleModelsPayload(
      { success: false, status: "403", message: "Forbidden" },
      { isNamedProvider: false, provider: "openai-compatible-gw" }
    ),
    { kind: "invalid", authStatus: 403 }
  );
  assert.deepEqual(
    inspectOpenAiStyleModelsPayload(
      { status: "ok", version: "1.0.0" },
      { isNamedProvider: true, provider: "xindu" }
    ),
    { kind: "invalid" }
  );
  assert.deepEqual(
    inspectOpenAiStyleModelsPayload(
      { data: { unexpected: true } },
      { isNamedProvider: false, provider: "openai-compatible-gw" }
    ),
    { kind: "invalid" }
  );
  assert.deepEqual(
    inspectOpenAiStyleModelsPayload(null, {
      isNamedProvider: false,
      provider: "openai-compatible-gw",
    }),
    { kind: "invalid" }
  );

  // Genuine empty model arrays remain valid.
  assert.deepEqual(
    inspectOpenAiStyleModelsPayload(
      { object: "list", data: [] },
      { isNamedProvider: true, provider: "xindu" }
    ),
    { kind: "ok", models: [] }
  );
});

test("GET /api/providers/[id]/models discovers Xindu live models and falls back cleanly on HTTP-200 non-catalog or error envelopes", async (t) => {
  coreDb.resetDbInstance();

  const connection = await providersDb.createProviderConnection({
    provider: "xindu",
    authType: "apikey",
    name: "Xindu Test Connection",
    apiKey: TEST_CREDENTIAL,
    isActive: true,
    providerSpecificData: { autoFetchModels: true },
  });

  try {
    let mode: "live" | "non_catalog_200" | "auth_error_200" = "non_catalog_200";
    const seenUrls: string[] = [];
    t.mock.method(globalThis, "fetch", async (url: string | URL | Request) => {
      seenUrls.push(String(url));
      if (mode === "live") {
        return Response.json({
          object: "list",
          data: [
            { id: "deepseek-v3.2", object: "model", owned_by: "deepseek" },
            { id: "gpt-5.4", object: "model", owned_by: "openai" },
            { id: "qwen-max-live-2026", object: "model", owned_by: "qwen" },
          ],
        });
      }
      if (mode === "non_catalog_200") {
        // Unimplemented/proxy status JSON on HTTP 200 must NOT wipe the fallback seed catalog.
        return Response.json({ status: "ok", service: "gateway-root" }, { status: 200 });
      }
      return Response.json({ error: { message: "Invalid token", code: 401 } }, { status: 200 });
    });

    // 1. Before any cached sync exists, HTTP-200 non-catalog JSON probes remaining candidates
    //    and falls back to the verified local_catalog seed instead of returning 0 models.
    const fallbackRes = await providerModelsRoute.GET(
      new Request(`http://localhost/api/providers/${connection.id}/models?refresh=true`),
      { params: Promise.resolve({ id: connection.id }) }
    );
    const fallbackBody = (await fallbackRes.json()) as {
      source: string;
      models: Array<{ id: string }>;
    };
    assert.equal(fallbackRes.status, 200);
    assert.equal(fallbackBody.source, "local_catalog");
    assert.ok(seenUrls.length >= 2, "must probe remaining candidate endpoints before fallback");
    assert.deepEqual(
      fallbackBody.models.map((m) => m.id),
      VERIFIED_SEED_IDS
    );

    // 2. Live discovery from https://xindu.xyz/v1/models (including a non-seed live model)
    mode = "live";
    seenUrls.length = 0;
    const liveRes = await providerModelsRoute.GET(
      new Request(`http://localhost/api/providers/${connection.id}/models?refresh=true`),
      { params: Promise.resolve({ id: connection.id }) }
    );
    const liveBody = (await liveRes.json()) as {
      source: string;
      models: Array<{ id: string }>;
    };
    assert.equal(liveRes.status, 200);
    assert.equal(liveBody.source, "api");
    assert.equal(seenUrls[0], "https://xindu.xyz/v1/models");
    assert.deepEqual(
      liveBody.models.map((m) => m.id),
      ["deepseek-v3.2", "gpt-5.4", "qwen-max-live-2026"]
    );

    // 2b. Even after non-preview live discovery persists a non-seed model ("qwen-max-live-2026")
    //     on an active Xindu connection, bare requests must NEVER infer Xindu (`manualRoutingOnly`),
    //     whereas explicit `xindu/qwen-max-live-2026` routes cleanly to Xindu.
    const bareCore = await getModelInfoCore("qwen-max-live-2026", null);
    assert.notEqual(bareCore.provider, "xindu");
    assert.equal(bareCore.provider, null);

    const bareFull = await getModelInfo("qwen-max-live-2026");
    assert.notEqual(bareFull.provider, "xindu");
    assert.equal(bareFull.provider, null);

    const prefixedCore = await getModelInfoCore("xindu/qwen-max-live-2026", null);
    assert.equal(prefixedCore.provider, "xindu");
    assert.equal(prefixedCore.model, "qwen-max-live-2026");

    const prefixedFull = await getModelInfo("xindu/qwen-max-live-2026");
    assert.equal(prefixedFull.provider, "xindu");
    assert.equal(prefixedFull.model, "qwen-max-live-2026");

    // 3. HTTP-200 auth error envelope stops immediately and surfaces Auth failed (401)
    //    instead of overwriting or returning a silent empty [] catalog.
    mode = "auth_error_200";
    seenUrls.length = 0;

    const authRes = await providerModelsRoute.GET(
      new Request(`http://localhost/api/providers/${connection.id}/models?refresh=true`),
      { params: Promise.resolve({ id: connection.id }) }
    );
    const authBody = (await authRes.json()) as {
      source?: string;
      warning?: string;
      error?: string;
    };
    assert.equal(seenUrls.length, 1, "must stop probing other paths once auth failure is detected");
    assert.ok(
      authRes.status === 401 || /Auth failed \(401\)/i.test(String(authBody.warning)),
      `expected 401 auth failure handling, received status=${authRes.status} body=${JSON.stringify(authBody)}`
    );

    // 4. Compatible connection with Docker service hostname `http://models` probes
    //    `http://models/v1/models` rather than stripping the hostname as a path suffix.
    const previousAllowPrivate = process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
    process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = "true";
    try {
      const dockerModelsConn = await providersDb.createProviderConnection({
        provider: "openai-compatible-docker-models",
        authType: "apikey",
        name: "Docker Models Host",
        apiKey: TEST_CREDENTIAL,
        isActive: true,
        providerSpecificData: { autoFetchModels: true, baseUrl: "http://models" },
      });
      const dockerSeenUrls: string[] = [];
      t.mock.method(globalThis, "fetch", async (url: string | URL | Request) => {
        dockerSeenUrls.push(String(url));
        return Response.json({ data: [{ id: "docker-served-model", name: "Docker Model" }] });
      });

      const dockerRes = await providerModelsRoute.GET(
        new Request(`http://localhost/api/providers/${dockerModelsConn.id}/models?refresh=true`),
        { params: Promise.resolve({ id: dockerModelsConn.id }) }
      );
      const dockerBody = (await dockerRes.json()) as {
        source: string;
        models: Array<{ id: string }>;
      };
      assert.equal(dockerRes.status, 200);
      assert.equal(dockerBody.source, "api");
      assert.deepEqual(dockerSeenUrls, ["http://models/v1/models"]);
      assert.deepEqual(
        dockerBody.models.map((m) => m.id),
        ["docker-served-model"]
      );
    } finally {
      if (previousAllowPrivate === undefined) {
        delete process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
      } else {
        process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = previousAllowPrivate;
      }
    }
  } finally {
    coreDb.resetDbInstance();
  }
});
