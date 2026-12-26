import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

import { AzureAiExecutor } from "../../open-sse/executors/azure-ai.ts";
import { AzureOpenAIExecutor } from "../../open-sse/executors/azure-openai.ts";
import type { ExecuteInput } from "../../open-sse/executors/base.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { deleteParamFilterConfig, setParamFilterConfig } from "../../src/lib/db/paramFilters.ts";

test.after(() => resetDbInstance());

const request: ExecuteInput = {
  model: "production",
  body: Object.freeze({ model: "production", max_tokens: 120 }),
  stream: false,
  credentials: { apiKey: "test-key" },
};

function captureRequests(t: TestContext, ...reply: Array<() => Response>) {
  const requests: Array<{ url: string; body: unknown }> = [];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    assert.equal(typeof init.body, "string");
    const respond = reply[requests.length];
    requests.push({ url, body: JSON.parse(String(init.body)) });
    assert.ok(respond, `unexpected request to ${url}`);
    return respond();
  });
  return requests;
}

function unsupported(param: string) {
  return Response.json(
    {
      error: { code: "unsupported_parameter", param, message: `Unsupported parameter: '${param}'` },
    },
    { status: 400 }
  );
}

const success = () => Response.json({ choices: [] });
const modernBody = { model: "production", max_completion_tokens: 120 };

for (const [Executor, baseUrl] of [
  [AzureOpenAIExecutor, "https://token-recovery.openai.azure.com"],
  [AzureAiExecutor, "https://token-recovery.services.ai.azure.com/openai/v1"],
] as const) {
  test(`${Executor.name} retries the rejected token limit and remembers the accepted name`, async (t) => {
    const executor = new Executor();
    const input = {
      ...request,
      credentials: { ...request.credentials, providerSpecificData: { baseUrl } },
    };
    const sent = captureRequests(t, () => unsupported("max_tokens"), success, success);

    const first = await executor.execute(input);
    assert.ok(!(first instanceof Response));
    assert.equal(first.response.status, 200);
    const second = await executor.execute({ ...input, stream: true });
    assert.ok(!(second instanceof Response));
    assert.equal(second.response.status, 200);

    assert.deepEqual(
      sent.map(({ body }) => body),
      [
        request.body,
        modernBody,
        { ...modernBody, stream: true, stream_options: { include_usage: true } },
      ]
    );
    assert.ok(sent.every(({ url }) => url === sent[0].url));
    assert.deepEqual(first.transformedBody, modernBody);
    assert.deepEqual(request.body, { model: "production", max_tokens: 120 });
  });
}

function classicRequest(resource: string, apiVersion = "2024-12-01-preview"): ExecuteInput {
  return {
    ...request,
    credentials: {
      ...request.credentials,
      providerSpecificData: { baseUrl: `https://${resource}.openai.azure.com`, apiVersion },
    },
  };
}

test("Azure OpenAI scopes learned limits to the resource and API version", async (t) => {
  const executor = new AzureOpenAIExecutor();
  const input = classicRequest("scope");
  const sent = captureRequests(t, () => unsupported("max_tokens"), success, success, success);

  await executor.execute(input);
  await executor.execute(classicRequest("scope", "2025-01-01-preview"));
  await executor.execute(classicRequest("another-resource"));

  assert.deepEqual(
    sent.map(({ body }) => body),
    [request.body, modernBody, request.body, request.body]
  );
  assert.equal(new Set(sent.map(({ url }) => url)).size, 3);
});

test("Azure AI Foundry scopes learned limits to the deployment in the body on shared URLs", async (t) => {
  const executor = new AzureAiExecutor();
  const input = {
    ...request,
    credentials: {
      ...request.credentials,
      providerSpecificData: { baseUrl: "https://scope.services.ai.azure.com/openai/v1" },
    },
  };
  const sent = captureRequests(t, () => unsupported("max_tokens"), success, success);
  const otherDeployment = { model: "canary", max_tokens: 120 };

  await executor.execute(input);
  await executor.execute({ ...input, body: otherDeployment });

  assert.deepEqual(
    sent.map(({ body }) => body),
    [request.body, modernBody, otherDeployment]
  );
  assert.equal(new Set(sent.map(({ url }) => url)).size, 1);
});

test("Azure tries the legacy limit once when a cached deployment rejects the completion limit", async (t) => {
  const executor = new AzureOpenAIExecutor();
  const input = classicRequest("repointed");
  const sent = captureRequests(
    t,
    () => unsupported("max_tokens"),
    success,
    () => unsupported("max_completion_tokens"),
    () => unsupported("max_tokens"),
    success
  );

  await executor.execute(input);
  const retry = await executor.execute(input);
  assert.ok(!(retry instanceof Response));
  assert.equal(retry.response.status, 400);
  await executor.execute(input);

  assert.deepEqual(
    sent.map(({ body }) => body),
    [request.body, modernBody, modernBody, request.body, request.body]
  );
});

test("Azure preserves explicit completion limits on retry and when a cached preference fails", async (t) => {
  const executor = new AzureOpenAIExecutor();
  const input = {
    ...classicRequest("explicit-limit"),
    body: Object.freeze({ model: "production", max_tokens: 120, max_completion_tokens: 0 }),
  };
  const sent = captureRequests(
    t,
    () => unsupported("max_tokens"),
    success,
    () => unsupported("max_completion_tokens")
  );

  await executor.execute(input);
  const result = await executor.execute(input);
  assert.ok(!(result instanceof Response));
  assert.equal(result.response.status, 400);
  const explicitLimit = { model: "production", max_completion_tokens: 0 };
  assert.deepEqual(
    sent.map(({ body }) => body),
    [input.body, explicitLimit, explicitLimit]
  );
});

test("Azure stops after a failed compatibility retry and keeps the legacy default", async (t) => {
  setParamFilterConfig("azure-openai", { block: [], allow: [], autoLearn: true });
  t.after(() => deleteParamFilterConfig("azure-openai"));
  const executor = new AzureOpenAIExecutor();
  const input = classicRequest("failed-retry");
  const sent = captureRequests(
    t,
    () => unsupported("max_tokens"),
    () => unsupported("max_completion_tokens"),
    success
  );

  const result = await executor.execute(input);
  assert.ok(!(result instanceof Response));
  assert.equal(result.response.status, 400);
  await executor.execute(input);
  assert.deepEqual(
    sent.map(({ body }) => body),
    [request.body, modernBody, request.body]
  );
});

test("Azure keeps the negotiated name through a transient 429 and learns after success", async (t) => {
  const executor = new AzureOpenAIExecutor();
  const input = classicRequest("rate-limited-retry");
  const sent = captureRequests(
    t,
    () => unsupported("max_tokens"),
    () => new Response(null, { status: 429, headers: { "Retry-After": "0.001" } }),
    success,
    success
  );

  const result = await executor.execute(input);
  assert.ok(!(result instanceof Response));
  assert.equal(result.response.status, 200);
  await executor.execute(input);
  assert.deepEqual(
    sent.map(({ body }) => body),
    [request.body, modernBody, modernBody, modernBody]
  );
});

test("Azure preserves unrelated or malformed 400s and their readable bodies", async (t) => {
  const executor = new AzureOpenAIExecutor();
  const input = classicRequest("other-errors");
  const wrongParameter = JSON.stringify({
    error: { code: "unsupported_parameter", param: "temperature" },
  });
  const wrongCode = JSON.stringify({ error: { code: "invalid_value", param: "max_tokens" } });
  const errors = [wrongParameter, wrongCode, "upstream bad request"];
  const sent = captureRequests(
    t,
    ...errors.map((body) => () => new Response(body, { status: 400 }))
  );

  for (const error of errors) {
    const result = await executor.execute(input);
    assert.ok(!(result instanceof Response));
    assert.equal(result.response.status, 400);
    assert.equal(await result.response.text(), error);
  }
  assert.deepEqual(
    sent.map(({ body }) => body),
    errors.map(() => request.body)
  );
});

test("Azure leaves the token rejection intact when the caller cancels before retry", async (t) => {
  const controller = new AbortController();
  const sent = captureRequests(t, () => {
    controller.abort();
    return unsupported("max_tokens");
  });
  const executor = new AzureOpenAIExecutor();
  const result = await executor.execute({
    ...classicRequest("cancelled"),
    signal: controller.signal,
  });
  assert.ok(!(result instanceof Response));
  assert.equal(result.response.status, 400);
  assert.deepEqual(await result.response.json(), {
    error: {
      code: "unsupported_parameter",
      param: "max_tokens",
      message: "Unsupported parameter: 'max_tokens'",
    },
  });
  assert.deepEqual(
    sent.map(({ body }) => body),
    [request.body]
  );
});

test("Azure AI Foundry applies negotiation only on Chat Completions", async (t) => {
  const executor = new AzureAiExecutor();
  const sent = captureRequests(t, () => unsupported("max_tokens"));
  const result = await executor.execute({
    ...request,
    credentials: {
      ...request.credentials,
      providerSpecificData: {
        baseUrl: "https://responses.services.ai.azure.com/openai/v1",
        apiType: "responses",
      },
    },
  });
  assert.ok(!(result instanceof Response));
  assert.equal(result.response.status, 400);
  assert.deepEqual(sent, [
    { url: "https://responses.services.ai.azure.com/openai/v1/responses", body: request.body },
  ]);
});
