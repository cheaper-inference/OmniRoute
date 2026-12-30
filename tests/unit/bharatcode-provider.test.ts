import assert from "node:assert/strict";
import test from "node:test";

import "../_setup/isolateDataDir.ts";
import { getProviderModels } from "../../open-sse/config/providerModels.ts";
import { REGISTRY } from "../../open-sse/config/providerRegistry.ts";
import { bharatcodeProvider } from "../../open-sse/config/providers/registry/bharatcode/index.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { DefaultExecutor, getExecutor } from "../../open-sse/executors/index.ts";
import { handleChatCore } from "../../open-sse/handlers/chatCore.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { ALIAS_TO_PROVIDER_ID } from "../../open-sse/services/providerAlias.ts";
import { PROVIDER_ENDPOINTS } from "../../src/shared/constants/config.ts";
import { isValidModel } from "../../src/shared/constants/models.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";

const API_ROOT = "https://bharatcode.ai/api/model/v1";

test("BharatCode registers as an API-key OpenAI-compatible gateway without alias collisions", () => {
  const catalogEntry = (
    APIKEY_PROVIDERS as Record<
      string,
      {
        id: string;
        alias: string;
        name: string;
        website: string;
        hasFree: boolean;
        passthroughModels: boolean;
        serviceKinds: string[];
      }
    >
  ).bharatcode;

  assert.equal(REGISTRY.bharatcode, bharatcodeProvider);
  assert.equal(catalogEntry?.id, "bharatcode");
  assert.equal(catalogEntry?.alias, "bharatcode");
  assert.equal(catalogEntry?.name, "BharatCode");
  assert.equal(catalogEntry?.website, "https://bharatcode.ai");
  assert.equal(catalogEntry?.hasFree, false);
  assert.equal(catalogEntry?.passthroughModels, true);
  assert.deepEqual(catalogEntry?.serviceKinds, ["llm"]);

  assert.equal(bharatcodeProvider.format, "openai");
  assert.equal(bharatcodeProvider.executor, "default");
  assert.equal(bharatcodeProvider.authType, "apikey");
  assert.equal(bharatcodeProvider.authHeader, "bearer");
  assert.equal(bharatcodeProvider.baseUrl, `${API_ROOT}/chat/completions`);
  assert.equal(bharatcodeProvider.modelsUrl, `${API_ROOT}/models`);
  assert.equal(PROVIDER_ENDPOINTS.bharatcode, `${API_ROOT}/chat/completions`);

  // The base URL must be the full chat path: the default executor uses it verbatim.
  assert.ok(bharatcodeProvider.baseUrl.endsWith("/chat/completions"));

  assert.deepEqual(
    Object.keys(ALIAS_TO_PROVIDER_ID).filter(
      (alias) => ALIAS_TO_PROVIDER_ID[alias] === "bharatcode"
    ),
    ["bharatcode"]
  );
});

test("BharatCode seeds only live models, prefix-gated, and keeps passthrough for discovery", () => {
  const models = getProviderModels("bharatcode");
  assert.deepEqual(models.map((m) => m.id).sort(), ["deepseek-v4.1-flash", "glm-5.3-flash"]);

  for (const model of bharatcodeProvider.models ?? []) {
    assert.equal(model.requiresProviderPrefix, true, `${model.id} requires provider prefix`);
    assert.equal(model.toolCalling, true, `${model.id} toolCalling`);
    assert.equal(model.supportsReasoning, true, `${model.id} supportsReasoning`);
    assert.equal(model.supportsVision, true, `${model.id} supportsVision`);
    assert.equal(model.maxOutputTokens, 32_000, `${model.id} maxOutputTokens`);
    assert.ok((model.contextLength ?? 0) >= 262_144, `${model.id} contextLength`);
  }

  const glm = bharatcodeProvider.models?.find((m) => m.id === "glm-5.3-flash");
  assert.equal(glm?.contextLength, 262_144);
  const deepseek = bharatcodeProvider.models?.find((m) => m.id === "deepseek-v4.1-flash");
  assert.equal(deepseek?.contextLength, 1_000_000);

  // qwen-3.8-27b answers HTTP 410 retired_model upstream; it must never come back as a seed.
  assert.equal(
    (bharatcodeProvider.models ?? []).some((m) => m.id === "qwen-3.8-27b"),
    false,
    "the retired qwen-3.8-27b id must not be seeded"
  );

  // passthroughModels short-circuits validation, so live-only ids still route.
  assert.equal(isValidModel("bharatcode", "vendor/future-live-model"), true);
});

test("BharatCode model ids parse under the provider prefix", () => {
  assert.deepEqual(parseModel("bharatcode/glm-5.3-flash"), {
    provider: "bharatcode",
    providerAlias: "bharatcode",
    model: "glm-5.3-flash",
    isAlias: false,
    extendedContext: false,
  });
  assert.equal(parseModel("bharatcode/deepseek-v4.1-flash").model, "deepseek-v4.1-flash");
});

const TEST_CREDENTIAL = ["bc", "live", "unit", "test", "placeholder"].join("_");

test("BharatCode executes Chat Completions at the full path with a Bearer key", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json({ choices: [] }));
  const executor = await getExecutor("bharatcode");
  assert.ok(executor instanceof DefaultExecutor);

  const modelId = "glm-5.3-flash";
  const result = await executor.execute({
    model: modelId,
    body: { model: modelId, messages: [{ role: "user", content: "Hello" }] },
    stream: false,
    credentials: { apiKey: TEST_CREDENTIAL },
  });

  assert.equal(result.response.status, 200);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), `${API_ROOT}/chat/completions`);
  assert.equal(init?.method, "POST");
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${TEST_CREDENTIAL}`);
  assert.equal(JSON.parse(String(init?.body)).model, modelId);
});

test("BharatCode forwards the chat body and returns the upstream completion unchanged", async (t) => {
  const upstream = {
    id: "chatcmpl-bc-test",
    object: "chat.completion",
    model: "glm-5.3-flash",
    choices: [{ index: 0, finish_reason: "stop", message: { role: "assistant", content: "pong" } }],
    usage: { prompt_tokens: 3, completion_tokens: 1, total_tokens: 4 },
  };
  const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json(upstream));

  const executor = await getExecutor("bharatcode");
  const result = await executor.execute({
    model: "glm-5.3-flash",
    body: { model: "glm-5.3-flash", messages: [{ role: "user", content: "ping" }], stream: false },
    stream: false,
    credentials: { apiKey: TEST_CREDENTIAL },
  });

  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), `${API_ROOT}/chat/completions`);
  const sent = JSON.parse(String(init?.body));
  assert.deepEqual(sent.messages, [{ role: "user", content: "ping" }]);
  assert.equal(sent.model, "glm-5.3-flash");
  assert.equal(sent.stream, false);
  assert.equal(new Headers(init?.headers).get("content-type"), "application/json");

  const received = await (result.response as Response).json();
  assert.equal(received.choices[0].message.content, "pong");
  assert.equal(received.model, "glm-5.3-flash");
  assert.equal(received.usage.total_tokens, 4);
});

test("BharatCode chat path translates the request and response through handleChatCore", async (t) => {
  const upstream = {
    id: "chatcmpl-bc-chat",
    object: "chat.completion",
    model: "glm-5.3-flash",
    choices: [{ index: 0, finish_reason: "stop", message: { role: "assistant", content: "pong" } }],
    usage: { prompt_tokens: 3, completion_tokens: 1, total_tokens: 4 },
  };
  const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json(upstream));
  const body = {
    model: "bharatcode/glm-5.3-flash",
    stream: false,
    messages: [{ role: "user", content: "ping" }],
  };

  const result = await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider: "bharatcode", model: "glm-5.3-flash", extendedContext: false },
    credentials: { apiKey: TEST_CREDENTIAL, providerSpecificData: {} },
    log: { debug() {}, info() {}, warn() {}, error() {} },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body: structuredClone(body),
      headers: new Headers({ "content-type": "application/json" }),
    },
  } as Parameters<typeof handleChatCore>[0]);

  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), `${API_ROOT}/chat/completions`);
  assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${TEST_CREDENTIAL}`);
  const sent = JSON.parse(String(init?.body));
  assert.equal(sent.model, "glm-5.3-flash");
  assert.deepEqual(sent.messages, [{ role: "user", content: "ping" }]);

  assert.equal(result.success, true);
  const received = await (result.response as Response).json();
  assert.equal(received.choices[0].message.content, "pong");
  assert.equal(received.usage.total_tokens, 4);
});

test("BharatCode key probe separates a valid key (400 on GET) from a bad key (401)", async (t) => {
  // A valid key answers 400 on GET /chat/completions (method not allowed), then the shared
  // chat probe sends max_tokens: 1 and BharatCode answers 400 output_limit_too_small. An
  // unclassified chat status counts as valid, so the key is accepted.
  const methods: string[] = [];
  const headers: Headers[] = [];
  t.mock.method(globalThis, "fetch", async (_url: unknown, init: RequestInit | undefined) => {
    methods.push(init?.method ?? "GET");
    headers.push(new Headers(init?.headers));
    return new Response("{}", { status: 400 });
  });

  const result = await validateProviderApiKey({ provider: "bharatcode", apiKey: TEST_CREDENTIAL });
  assert.equal(result.valid, true);
  assert.deepEqual(methods, ["GET", "POST"], "probe GET then chat POST");
  // Without an explicit Content-Type the chat probe gets 503 instead of the 400 envelope.
  assert.equal(headers[1].get("content-type"), "application/json");
});

test("BharatCode rejects a bad key when the keyless models list returns 200", async (t) => {
  const envelope = {
    error: {
      message: "Invalid BharatCode OAuth session. Sign in again or use an API key.",
      type: "invalid_credentials",
      code: "invalid_credentials",
    },
  };
  const requested: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: unknown) => {
    const target = String(url);
    requested.push(target);
    if (target.endsWith("/models")) {
      return Response.json({ object: "list", data: [{ id: "glm-5.3-flash" }] });
    }
    if (target.endsWith("/chat/completions")) {
      return new Response(JSON.stringify(envelope), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }
    return new Response("unexpected URL", { status: 500 });
  });

  const result = await validateProviderApiKey({ provider: "bharatcode", apiKey: TEST_CREDENTIAL });
  assert.equal(result.valid, false);
  assert.match(String(result.error), /Invalid API key/);
  assert.deepEqual(requested, [`${API_ROOT}/chat/completions`]);
});

test("BharatCode maps the invalid_credentials envelope to an invalid key", async (t) => {
  // The body BharatCode returns for a revoked or malformed key.
  const envelope = {
    error: {
      message: "Invalid BharatCode OAuth session. Sign in again or use an API key.",
      type: "invalid_credentials",
      code: "invalid_credentials",
    },
  };
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(JSON.stringify(envelope), { status: 401 })
  );

  const result = await validateProviderApiKey({ provider: "bharatcode", apiKey: TEST_CREDENTIAL });
  assert.equal(result.valid, false);
  assert.match(String(result.error), /Invalid API key/);
});
