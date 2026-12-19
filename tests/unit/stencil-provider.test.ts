import assert from "node:assert/strict";
import dns from "node:dns";
import test from "node:test";
import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("omniroute-stencil-");
// The database and request pipeline capture DATA_DIR on first import.
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { getDefaultModel, getModelTargetFormat } =
  await import("../../open-sse/config/providerModels.ts");
const { parseModel } = await import("../../open-sse/services/model.ts");
const { buildProviderHeaders, buildProviderUrl } =
  await import("../../open-sse/services/provider.ts");
const { getProviderById, resolveProviderId } =
  await import("../../src/shared/constants/providers.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { POST: translate } = await import("../../src/app/api/translator/translate/route.ts");
const { GET: discoverModels } = await import("../../src/app/api/providers/[id]/models/route.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { assignProxyToScope, createProxy } = await import("../../src/lib/db/proxies.ts");
const { replaceSyncedAvailableModelsForConnection } = await import("../../src/lib/db/models.ts");

test.after(async () => {
  await waitForCallLogSaves(10_000);
  await cleanup();
});

const cloud = "https://cloud.stencil.so/v1";
const credentials = { apiKey: "sk-omp-test-only" };
const tool = {
  type: "function",
  function: {
    name: "weather",
    description: "Weather",
    parameters: { type: "object", properties: {} },
  },
};
const messages = [{ role: "user", content: "Check the weather" }];

test("OMP Pass resolves the dashboard prefix and native Stencil ID without losing the vendor", () => {
  const provider = getProviderById("stencil");
  assert.ok(provider);
  assert.equal(resolveProviderId("omp-pass"), "stencil");
  const model = getDefaultModel(provider.alias!);
  assert.equal(model, "deepseek/deepseek-v4.1-flash");
  for (const prefix of [provider.alias, provider.id]) {
    const parsed = parseModel(`${prefix}/${model}`);
    assert.equal(parsed.provider, "stencil");
    assert.equal(parsed.model, model);
  }
  assert.equal(parseModel("openai/gpt-6.3-astra").provider, "openai");
});

test("new vendor IDs choose the same endpoint in the executor and the translator", async () => {
  const executor = await getExecutor("omp-pass");
  for (const [model, format, path] of [
    ["openai/new-model", "openai-responses", "responses"],
    ["anthropic/new-model", "claude", "messages"],
    ["other/openai/example", "openai", "chat/completions"],
  ]) {
    assert.equal(getModelTargetFormat("stencil", `omp-pass/${model}`), format);
    assert.equal(getModelTargetFormat("omp-pass", model), format);
    assert.equal(executor.buildUrl(model, true), `${cloud}/${path}`);
    assert.equal(buildProviderUrl("stencil", model), `${cloud}/${path}`);
    const headers = new Headers(buildProviderHeaders("stencil", credentials, true, { model }));
    assert.equal(headers.get("authorization"), `Bearer ${credentials.apiKey}`);
    assert.equal(headers.get("anthropic-version"), format === "claude" ? "2023-06-01" : null);
    const response = await translate(
      new Request("http://localhost/api/translator/translate", {
        method: "POST",
        body: JSON.stringify({
          step: "direct",
          provider: "stencil",
          sourceFormat: "openai",
          body: { model, messages },
        }),
      })
    );
    assert.equal((await response.json()).targetFormat, format);
  }
});

for (const [model, path, response] of [
  [
    "anthropic/claude-sonnet-5-5",
    "messages",
    {
      id: "msg_pass",
      type: "message",
      role: "assistant",
      stop_reason: "tool_use",
      usage: { input_tokens: 5, output_tokens: 1 },
    },
  ],
  [
    "openai/gpt-6.3-astra",
    "responses",
    {
      id: "resp_pass",
      object: "response",
      status: "completed",
      created_at: 1,
      output: [
        { type: "message", role: "assistant", content: [{ type: "output_text", text: "OK" }] },
      ],
      usage: { input_tokens: 5, output_tokens: 1, total_tokens: 6 },
    },
  ],
  [
    "deepseek/deepseek-v4.1-flash",
    "chat/completions",
    {
      id: "chatcmpl-pass",
      object: "chat.completion",
      created: 1,
      choices: [{ index: 0, message: { role: "assistant", content: "OK" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 5, completion_tokens: 1, total_tokens: 6 },
    },
  ],
] as const) {
  test(`OpenAI chat tools and replies round-trip through Stencil /${path}`, async (t) => {
    const calls: Request[] = [];
    t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
      calls.push(new Request(url, init));
      if (path === "messages") {
        // Claude sees the translator's wire name. A tool call must return to
        // the client under the original name, even when these differ.
        const name = JSON.parse(String(init.body)).tools[0].name;
        return Response.json({
          ...response,
          model,
          content: [{ type: "tool_use", id: "toolu_pass", name, input: {} }],
        });
      }
      return Response.json({ ...response, model });
    });
    const body = {
      model: `omp-pass/${model}`,
      messages,
      tools: [tool],
      max_tokens: 64,
      stream: false,
    };
    const result = await handleChatCore({
      body,
      modelInfo: parseModel(body.model),
      credentials,
      skipUpstreamRetry: true,
      clientRawRequest: {
        endpoint: "/v1/chat/completions",
        headers: new Headers({ accept: "application/json" }),
        body: structuredClone(body),
      },
    } as Parameters<typeof handleChatCore>[0]);
    assert.equal(calls.length, 1);
    const [request] = calls;
    assert.equal(request.method, "POST");
    assert.equal(request.url, `${cloud}/${path}`);
    assert.equal(request.headers.get("authorization"), `Bearer ${credentials.apiKey}`);
    assert.equal(request.headers.get("x-api-key"), null);
    assert.match(request.headers.get("x-stencil-client") ?? "", /^OmniRoute\//);
    assert.equal(
      request.headers.get("anthropic-version"),
      path === "messages" ? "2023-06-01" : null
    );
    const sent = await request.json();
    assert.equal(sent.model, model);
    if (path === "responses") {
      assert.ok(Array.isArray(sent.input));
      assert.equal(sent.messages, undefined);
      assert.equal(sent.tools[0].name, "weather");
    } else {
      assert.ok(Array.isArray(sent.messages));
      if (path === "messages") {
        assert.match(sent.tools[0].name, /^[a-zA-Z0-9_-]{1,64}$/);
        assert.equal(sent.tools[0].input_schema.type, "object");
        assert.equal(sent.stream_options, undefined);
      } else {
        assert.equal(sent.tools[0].function.name, "weather");
      }
    }
    assert.equal(result.response?.status, 200);
    const reply = await result.response!.json();
    if (path === "messages") {
      assert.equal(reply.choices[0].message.tool_calls[0].function.name, "weather");
    } else {
      assert.equal(reply.choices[0].message.content, "OK");
    }
  });
}

test("only the resolved Messages wire trims trailing assistant prefill whitespace", async (t) => {
  const executor = await getExecutor("stencil");
  const sent: string[] = [];
  t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit) => {
    sent.push(JSON.parse(String(init.body)).messages.at(-1).content);
    return Response.json({});
  });
  for (const model of ["anthropic/claude-sonnet-5-5", "google/gemini-4-neon"]) {
    await executor.execute({
      model,
      body: { model, messages: [...messages, { role: "assistant", content: "Answer:  " }] },
      stream: false,
      credentials,
    });
  }
  assert.deepEqual(sent, ["Answer:", "Answer:  "]);
});

test("only streaming Chat Completions request usage chunks", async () => {
  const executor = await getExecutor("stencil");
  for (const [model, stream, wantUsage] of [
    ["deepseek/deepseek-v4.1-flash", true, true],
    ["deepseek/deepseek-v4.1-flash", false, false],
    ["anthropic/claude-opus-5-5", true, false],
    ["openai/gpt-6.2-sol", true, false],
  ] as const) {
    const body = { model, stream, stream_options: { include_usage: false } };
    const sent = await executor.transformRequest(model, body, stream, credentials);
    assert.deepEqual(
      (sent as Record<string, unknown>).stream_options,
      wantUsage ? { include_usage: true } : undefined
    );
  }
});

test("a refused refresh degrades to local or cached Stencil models without direct egress", async (t) => {
  const connection = await createProviderConnection({
    provider: "stencil",
    authType: "oauth",
    name: "Stencil discovery",
    accessToken: "fixture-expired",
    refreshToken: "fixture-refresh",
    expiresAt: "2020-01-01T00:00:00.000Z",
    proxyEnabled: true,
  });
  const proxy = await createProxy({
    name: "Inactive discovery proxy",
    type: "http",
    host: "127.0.0.1",
    port: 9470,
    status: "inactive",
  });
  assert.ok(proxy);
  await assignProxyToScope("account", connection.id, proxy.id);
  t.mock.method(dns.promises, "lookup", async () => [{ address: "93.184.216.34", family: 4 }]);
  const outbound = t.mock.method(globalThis, "fetch", async () => Response.json({ data: [] }));
  const refresh = async () => {
    const response = await discoverModels(
      new Request(`http://localhost/api/providers/${connection.id}/models?refresh=true`),
      { params: { id: connection.id } }
    );
    assert.equal(response.status, 200);
    const data = await response.json();
    assert.equal(data.degraded, true);
    assert.equal(data.error, "UPSTREAM_ERROR");
    assert.match(data.warning, /token refresh failed/i);
    return data;
  };

  const local = await refresh();
  assert.equal(local.source, "local_catalog");
  assert.ok(local.models.some(({ id }) => id === "anthropic/claude-opus-5-5"));
  await replaceSyncedAvailableModelsForConnection("stencil", connection.id, [
    { id: "openai/cached-test-model", name: "Cached test model" },
  ]);
  const cached = await refresh();
  assert.equal(cached.source, "cache");
  assert.deepEqual(cached.models.map(({ id }) => id), ["openai/cached-test-model"]);

  // A personal key never goes through token refresh, but its egress policy still applies.
  const key = await createProviderConnection({
    provider: "stencil",
    authType: "apikey",
    name: "Blocked personal key",
    apiKey: "fixture-blocked-key",
    proxyEnabled: true,
  });
  await assignProxyToScope("account", key.id, proxy.id);
  const blocked = await discoverModels(
    new Request(`http://localhost/api/providers/${key.id}/models?refresh=true`),
    { params: { id: key.id } }
  );
  assert.equal((await blocked.json()).degraded, true);
  assert.equal(outbound.mock.callCount(), 0);
});

test("sync uses the key-scoped chat roster and keeps it when only a ranker is returned", async (t) => {
  const connection = await createProviderConnection({
    provider: "stencil",
    name: "OMP Pass",
    authType: "apikey",
    ...credentials,
  });
  const chat = { id: "openai/new-model", capabilities: ["streaming", "tools"] };
  const ranker = { id: "stencil/ranker", capabilities: ["ranking"] };
  const calls: Request[] = [];
  t.mock.method(dns.promises, "lookup", async () => [{ address: "93.184.216.34", family: 4 }]);
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    calls.push(new Request(url, init));
    return Response.json({ data: calls.length === 1 ? [ranker, chat] : [ranker] });
  });
  const refresh = async () => {
    const response = await discoverModels(
      new Request(`http://localhost/api/providers/${connection.id}/models?refresh=true`),
      { params: { id: connection.id } }
    );
    assert.equal(response.status, 200);
    return response.json();
  };
  const live = await refresh();
  assert.equal(live.source, "api");
  assert.deepEqual(
    live.models.map(({ id }: { id: string }) => id),
    [chat.id]
  );
  const fallback = await refresh();
  assert.equal(fallback.source, "cache");
  assert.equal(fallback.error, "EMPTY_CATALOG");
  assert.deepEqual(
    fallback.models.map(({ id }: { id: string }) => id),
    [chat.id]
  );
  assert.equal(calls.length, 2);
  for (const request of calls) {
    assert.equal(request.url, `${cloud}/models`);
    assert.equal(request.headers.get("authorization"), `Bearer ${credentials.apiKey}`);
  }
});

test("validation uses only the authenticated models GET, even on errors", async (t) => {
  t.mock.method(dns.promises, "lookup", async () => [{ address: "93.184.216.34", family: 4 }]);
  const calls: Request[] = [];
  let status = 200;
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    calls.push(new Request(url, init));
    return Response.json(status === 200 ? { data: [] } : { error: "denied" }, { status });
  });
  for (status of [200, 401, 402]) {
    const result = await validateProviderApiKey({ provider: "stencil", ...credentials });
    assert.equal(result.valid, status === 200);
  }
  assert.equal(calls.length, 3);
  for (const request of calls) {
    assert.equal(request.method, "GET");
    assert.equal(request.url, `${cloud}/models`);
    assert.equal(request.headers.get("authorization"), `Bearer ${credentials.apiKey}`);
  }
});
