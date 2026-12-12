import assert from "node:assert/strict";
import { describe, test, type TestContext } from "node:test";

import { getExecutor } from "../../open-sse/executors/index.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

const connectionBaseUrl = "https://gateway.example.com/v1";
const connectionChatUrl = "https://gateway.example.com/v1/chat/completions";

async function execute(
  context: TestContext,
  provider: string,
  providerSpecificData?: Record<string, unknown>,
  model = "test-model"
) {
  const executor = await getExecutor(provider);
  const requests: string[] = [];
  context.mock.method(globalThis, "fetch", async (url: string | URL) => {
    requests.push(String(url));
    return Response.json({ answer: "ok" });
  });
  const result = await executor.execute({
    model,
    body: { model, messages: [{ role: "user", content: "Hello" }] },
    stream: false,
    credentials: { apiKey: "test-key", providerSpecificData },
  });
  return { requests, response: result instanceof Response ? result : result.response };
}

async function assertRequestUrl(
  context: TestContext,
  provider: string,
  url: string,
  providerSpecificData?: Record<string, unknown>,
  model?: string
) {
  const { requests, response } = await execute(context, provider, providerSpecificData, model);
  assert.deepEqual(requests, [url]);
  assert.equal(response.status, 200);
}

test.after(() => resetDbInstance());

describe("local providers", () => {
  const defaults = {
    "ollama-local": "http://localhost:11434/v1",
    "lm-studio": "http://localhost:1234/v1",
    vllm: "http://localhost:8000/v1",
    lemonade: "http://localhost:13305/api/v1",
    llamafile: "http://127.0.0.1:8080/v1",
    "llama-cpp": "http://127.0.0.1:8080/v1",
    triton: "http://localhost:8000/v1",
    "docker-model-runner": "http://localhost:12434/engines/v1",
    xinference: "http://localhost:9997/v1",
    oobabooga: "http://localhost:5000/v1",
    jan: "http://127.0.0.1:1337/v1",
    koboldcpp: "http://localhost:5001/v1",
    gpt4all: "http://localhost:4891/v1",
    sglang: "http://127.0.0.1:30000/v1",
    tabbyapi: "http://localhost:5000/v1",
  };

  for (const [provider, baseUrl] of Object.entries(defaults)) {
    test(`${provider} uses its local default`, (context) =>
      assertRequestUrl(context, provider, `${baseUrl}/chat/completions`));

    test(`${provider} uses its connection URL when configured`, (context) =>
      assertRequestUrl(context, provider, "http://127.0.0.1:9000/v1/chat/completions", {
        baseUrl: "http://127.0.0.1:9000/v1",
      }));
  }
});

describe("enterprise providers", () => {
  const gateways = [
    ["watsonx", "https://watsonx.example.com", "/ml/gateway/v1/chat/completions"],
    ["oci", "https://oci.example.com", "/openai/v1/chat/completions"],
    ["sap", "https://sap.example.com/v2/lm/deployments/demo", "/chat/completions"],
    ["datarobot", "https://datarobot.example.com", "/api/v2/genai/llmgw/chat/completions/"],
  ];

  for (const [provider, baseUrl, chatPath] of gateways) {
    test(`${provider} uses its configured gateway`, (context) =>
      assertRequestUrl(context, provider, `${baseUrl}${chatPath}`, { baseUrl }));
  }
});

describe("Azure executors", () => {
  test("azure-openai uses the deployment URL", (context) =>
    assertRequestUrl(
      context,
      "azure-openai",
      "https://example.openai.azure.com/openai/deployments/demo-deployment/chat/completions?api-version=2024-12-01-preview",
      { baseUrl: "https://example.openai.azure.com" },
      "demo-deployment"
    ));

  test("azure-ai uses the configured Foundry endpoint", (context) =>
    assertRequestUrl(
      context,
      "azure-ai",
      "https://example.services.ai.azure.com/openai/v1/chat/completions",
      { baseUrl: "https://example.services.ai.azure.com" }
    ));
});

describe("compatible nodes and Custom JSON", () => {
  const nodes = [
    ["openai-compatible-chat-demo", connectionBaseUrl, connectionChatUrl],
    ["openai-compatible-responses-demo", connectionBaseUrl, `${connectionBaseUrl}/responses`],
    ["anthropic-compatible-demo", connectionBaseUrl, `${connectionBaseUrl}/messages`],
    [
      "anthropic-compatible-cc-demo",
      "https://gateway.example.com",
      "https://gateway.example.com/v1/messages?beta=true",
    ],
  ];

  for (const [provider, baseUrl, url] of nodes) {
    test(`${provider} uses its node URL`, (context) =>
      assertRequestUrl(context, provider, url, { baseUrl }));
  }

  test("Custom JSON uses the full node endpoint", (context) => {
    const endpoint = "https://gateway.example.com/api/run?version=2";
    return assertRequestUrl(context, "openai-compatible-custom-json-demo", endpoint, {
      apiType: "custom-json",
      baseUrl: endpoint,
      customJson: {
        method: "POST",
        authType: "bearer",
        requestTemplate: { prompt: "{{prompt}}" },
        responsePath: "answer",
      },
    });
  });
});

describe("gateways that require a connection URL", () => {
  // piapi, getgoapi and laozhang get their own chat endpoints in #22679, so they are
  // left out here to keep this file independent of the order the two PRs land in.
  for (const provider of [
    "unknown-provider",
    "thebai",
    "fenayai",
    "empower",
    "360ai",
    "clarifai",
  ]) {
    test(`${provider} rejects a missing upstream URL before fetching`, async (context) => {
      const { requests, response } = await execute(context, provider);
      assert.deepEqual(requests, []);
      assert.equal(response.status, 400);
      assert.match(response.headers.get("content-type") ?? "", /^application\/json/);
      const { error } = await response.json();
      assert.equal(error.type, "invalid_request_error");
      assert.ok(error.message.includes(provider));
    });

    test(`${provider} uses its explicit connection URL`, (context) =>
      assertRequestUrl(context, provider, connectionChatUrl, { baseUrl: connectionBaseUrl }));
  }
});

describe("OpenAI", () => {
  test("openai uses its registered endpoint", (context) =>
    assertRequestUrl(context, "openai", "https://api.openai.com/v1/chat/completions"));
});

describe("provider aliases", () => {
  test("getExecutor resolves a provider alias before the generic executor", async () => {
    const { getExecutor } = await import("../../open-sse/executors/index.ts");
    const viaAlias = await getExecutor("opencode");
    const viaId = await getExecutor("opencode-zen");
    assert.equal(viaAlias.constructor.name, viaId.constructor.name);
    assert.notEqual(viaAlias.constructor.name, "DefaultExecutor");
  });
});
