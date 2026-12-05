import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const previousDataDir = process.env.DATA_DIR;
const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-rapid-mlx-"));
process.env.DATA_DIR = testDataDir;

const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { getModelInfoCore, parseModel } = await import("../../open-sse/services/model.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");
const { closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const {
  AI_PROVIDERS,
  isLocalProvider,
  isSelfHostedChatProvider,
  providerAllowsOptionalApiKey,
  resolveProviderId,
} = await import("../../src/shared/constants/providers.ts");
const { resolveLocalProviderBaseUrl } =
  await import("../../src/shared/utils/localProviderBaseUrl.ts");

const provider = "rapid-mlx";
const model = "mlx-community/Qwen3.5-4B-MLX-4bit";

test.after(async () => {
  try {
    await closeCallLogSaves();
    resetDbInstance();
    fs.rmSync(testDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  } finally {
    if (previousDataDir === undefined) {
      delete process.env.DATA_DIR;
    } else {
      process.env.DATA_DIR = previousDataDir;
    }
  }
});

test("Rapid-MLX is a key-optional local provider with model passthrough", () => {
  const entry = AI_PROVIDERS[provider];

  assert.ok(entry);
  assert.equal(entry.name, "Rapid-MLX");
  assert.deepEqual(entry.serviceKinds, ["llm"]);
  assert.equal(entry.localDefault, "http://localhost:8000/v1");
  assert.equal(entry.passthroughModels, true);
  assert.equal(resolveProviderId("rapidmlx"), provider);
  assert.equal(isLocalProvider(provider), true);
  assert.equal(isSelfHostedChatProvider(provider), true);
  assert.equal(providerAllowsOptionalApiKey(provider), true);
  assert.equal(resolveLocalProviderBaseUrl(provider, undefined), entry.localDefault);
});

test("Rapid-MLX builds chat URLs from the local default or a connection override", () => {
  const executor = new DefaultExecutor(provider);

  assert.equal(executor.buildUrl(model, false, 0, {}), "http://localhost:8000/v1/chat/completions");
  assert.equal(
    executor.buildUrl(model, true, 0, {
      providerSpecificData: { baseUrl: "http://127.0.0.1:8100/v1/" },
    }),
    "http://127.0.0.1:8100/v1/chat/completions"
  );
  assert.equal(executor.buildHeaders({}, false).Authorization, undefined);
});

test("Rapid-MLX model prefixes resolve to the local provider and preserve upstream IDs", () => {
  for (const prefix of [provider, "rapidmlx"]) {
    const parsed = parseModel(`${prefix}/${model}`);
    assert.equal(parsed.provider, provider);
    assert.equal(parsed.model, model);
  }
});

test("Rapid-MLX validates a keyless connection at its configured models URL", async (t) => {
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (_input: URL | RequestInfo, _init?: RequestInit) => Response.json({ data: [] })
  );

  const result = await validateProviderApiKey({
    provider,
    providerSpecificData: { baseUrl: "http://localhost:8000/v1" },
  });

  assert.equal(result.valid, true);
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), "http://localhost:8000/v1/models");
  assert.equal(new Headers(init?.headers).has("Authorization"), false);
});

test("Rapid-MLX rejects validation when its models endpoint returns 401", async (t) => {
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (_input: URL | RequestInfo) => new Response(null, { status: 401 })
  );

  const result = await validateProviderApiKey({
    provider,
    providerSpecificData: { baseUrl: "http://localhost:8000/v1" },
  });

  assert.equal(result.valid, false);
  assert.equal(fetchMock.mock.callCount(), 1);
  assert.equal(String(fetchMock.mock.calls[0].arguments[0]), "http://localhost:8000/v1/models");
});

test("Rapid-MLX routes chat through the rapidmlx alias", async (t) => {
  const messages = [
    { role: "system", content: "Keep it brief." },
    { role: "user", content: "Say hello." },
  ];
  const body = { model: `rapidmlx/${model}`, messages: structuredClone(messages), stream: false };
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (_input: URL | RequestInfo, _init?: RequestInit) =>
      Response.json({
        id: "chatcmpl-rapid-mlx",
        object: "chat.completion",
        model,
        choices: [
          {
            index: 0,
            message: { role: "assistant", content: "Hello from Rapid-MLX!" },
            finish_reason: "stop",
          },
        ],
      })
  );

  const result = await handleChatCore({
    body,
    modelInfo: await getModelInfoCore(body.model, null),
    credentials: {},
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body: structuredClone(body),
      headers: new Headers({ accept: "application/json" }),
    },
    userAgent: "unit-test",
    log: {
      debug() {},
      info() {},
      warn() {},
      error() {},
    },
  });

  assert.equal(result.success, true);
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), "http://localhost:8000/v1/chat/completions");
  assert.equal(typeof init?.body, "string");
  const upstreamBody = JSON.parse(init.body);
  assert.equal(upstreamBody.model, model);
  assert.deepEqual(upstreamBody.messages, messages);

  const payload = await result.response.json();
  assert.equal(payload.choices[0].message.content, "Hello from Rapid-MLX!");
});
