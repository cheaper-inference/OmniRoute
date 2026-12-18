import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "native-responses-routing-"));
process.env.DATA_DIR = dataDir;
process.env.APP_LOG_TO_FILE = "false";
process.env.REQUIRE_API_KEY = "true";
process.env.API_KEY_SECRET = crypto.randomUUID();
process.env.OMNIROUTE_WS_BRIDGE_SECRET = crypto.randomUUID();

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createApiKey, resetApiKeyState } = await import("../../src/lib/db/apiKeys.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { createProviderConnection, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { createProviderNode } = await import("../../src/lib/db/providers/nodes.ts");
const { flushProxyLogsSync } = await import("../../src/lib/proxyLogger.ts");
const { POST } = await import("../../src/app/api/v1/responses/route.ts");
const { POST: prepareWs } = await import("../../src/app/api/internal/codex-responses-ws/route.ts");

const tools = [
  {
    type: "function",
    name: "lookup",
    parameters: { type: "object", properties: {}, additionalProperties: true },
  },
  {
    type: "custom",
    name: "patch",
    format: { type: "grammar", syntax: "lark", definition: 'start: "ok"' },
  },
];
const reasoning = { effort: "high", summary: "auto" };
const usage = {
  input_tokens: 16,
  output_tokens: 7,
  total_tokens: 23,
  output_tokens_details: { reasoning_tokens: 3 },
};
const output = [
  {
    type: "reasoning",
    id: "rs_fixture",
    summary: [{ type: "summary_text", text: "checking" }],
    encrypted_content: "opaque",
  },
  { type: "custom_tool_call", name: "patch", call_id: "call_fixture", input: "ok" },
];
const delta = { type: "response.custom_tool_call_input.delta", output_index: 1, delta: "ok" };
const requests: Array<{ path: string; body: Record<string, unknown> }> = [];
let key: string;
let openaiConnectionId: string;

function sse(events: object[]) {
  return new Response(events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join(""), {
    headers: { "Content-Type": "text/event-stream" },
  });
}

test.before(async () => {
  test.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    const pathname = new URL(url).pathname;
    const body = JSON.parse(String(init.body));
    requests.push({ path: pathname, body });
    if (body.model.startsWith("unavailable")) {
      return Response.json({ error: { message: "model unavailable" } }, { status: 404 });
    }
    if (pathname.endsWith("/messages")) {
      return Response.json({
        id: "fixture",
        model: body.model,
        type: "message",
        role: "assistant",
        content: [{ type: "text", text: "messages answer" }],
        stop_reason: "end_turn",
        usage: { input_tokens: 16, output_tokens: 7 },
      });
    }
    if (pathname.endsWith("/chat/completions")) {
      const message = { role: "assistant", content: "chat answer" };
      const common = {
        id: "fixture",
        model: body.model,
        usage: { prompt_tokens: 16, completion_tokens: 7, total_tokens: 23 },
      };
      return body.stream
        ? sse([
            {
              ...common,
              object: "chat.completion.chunk",
              choices: [{ index: 0, delta: message, finish_reason: "stop" }],
            },
          ])
        : Response.json({
            ...common,
            object: "chat.completion",
            choices: [{ index: 0, message, finish_reason: "stop" }],
          });
    }
    const response = {
      id: "fixture",
      model: body.model,
      object: "response",
      status: "completed",
      output,
      usage,
    };
    return body.stream
      ? sse([
          {
            type: "response.created",
            response: { ...response, status: "in_progress", output: [] },
          },
          delta,
          { type: "response.completed", response },
        ])
      : Response.json(response);
  });
  key = (await createApiKey("routing", "fixture")).key;
  for (const provider of ["openai", "codex"]) {
    const connection = await createProviderConnection({
      provider,
      name: provider,
      isActive: true,
      testStatus: "active",
      ...(provider === "codex"
        ? {
            authType: "oauth",
            accessToken: "fixture",
            providerSpecificData: { codexFingerprintMode: "off" },
          }
        : { authType: "apikey", apiKey: "fixture" }),
    });
    if (provider === "openai") openaiConnectionId = String(connection.id);
  }
  for (const apiType of ["chat", "responses"]) {
    const prefix = `mock-${apiType}`;
    const provider = `openai-compatible-${apiType}-fixture`;
    const baseUrl = `https://${prefix}.invalid/v1`;
    await createProviderNode({
      id: provider,
      name: prefix,
      type: "openai-compatible",
      prefix,
      apiType,
      baseUrl,
    });
    await createProviderConnection({
      provider,
      authType: "apikey",
      name: prefix,
      apiKey: "fixture",
      isActive: true,
      testStatus: "active",
      providerSpecificData: { prefix, apiType, baseUrl },
    });
  }
  for (const provider of ["azure-ai", "oci", "anthropic-compatible-fixture"]) {
    const baseUrl = `https://${provider}.invalid/v1`;
    const prefix = provider === "anthropic-compatible-fixture" ? "mock-messages" : provider;
    if (provider !== prefix)
      await createProviderNode({
        id: provider,
        name: prefix,
        type: "anthropic-compatible",
        prefix,
        baseUrl,
      });
    await createProviderConnection({
      provider,
      authType: "apikey",
      name: prefix,
      apiKey: "fixture",
      isActive: true,
      testStatus: "active",
      providerSpecificData: {
        prefix,
        apiType: provider === prefix ? "responses" : "messages",
        baseUrl,
      },
    });
  }
  await createCombo({
    name: "native-second",
    strategy: "priority",
    models: ["mock-chat/unavailable-chat", "openai/gpt-5.4"],
  });
  await createCombo({
    name: "chat-second",
    strategy: "priority",
    models: ["mock-responses/unavailable-native", "mock-chat/gpt-5.4"],
  });
  await createCombo({
    name: "messages-second",
    strategy: "priority",
    models: ["mock-responses/unavailable-other", "mock-messages/claude-sonnet-4-6"],
  });
  await createCombo({
    name: "http-required",
    strategy: "priority",
    models: ["openai/gpt-5.4", "chatgpt-web-codex/gpt-5.5"],
  });
});

test.after(() => {
  test.mock.restoreAll();
  flushProxyLogsSync();
  resetApiKeyState();
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function invoke(model: string, stream: boolean, store?: boolean) {
  requests.length = 0;
  const response = await POST(
    new Request("http://localhost/v1/responses", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${key}`,
        "user-agent": "codex-cli/fixture",
      },
      body: JSON.stringify({
        model,
        stream,
        store,
        input: [{ role: "user", content: `hello ${model} ${stream} ${store}` }],
        tools,
        reasoning,
        include: ["reasoning.encrypted_content"],
      }),
    })
  );
  const text = await response.text();
  assert.equal(response.status, 200, text);
  const events = stream
    ? text
        .split("\n")
        .filter((line) => line.startsWith("data: {"))
        .map((line) => JSON.parse(line.slice(6)))
    : [];
  const result = stream
    ? events.find((event) => event.type === "response.completed")?.response
    : JSON.parse(text);
  assert.equal(result?.object, "response", text);
  return { result, events };
}

function assertNative(index: number) {
  const request = requests[index];
  assert.ok(Array.isArray(request.body.input), JSON.stringify(request));
  assert.match(request.path, /\/responses$/);
  assert.equal(request.body.messages, undefined);
  assert.equal(request.body.stream_options, undefined);
  assert.deepEqual(request.body.tools, tools);
  assert.deepEqual(request.body.reasoning, reasoning);
  assert.deepEqual(request.body.include, ["reasoning.encrypted_content"]);
}

function assertChat(index: number) {
  const request = requests[index];
  assert.equal(request.path, "/v1/chat/completions");
  assert.ok(Array.isArray(request.body.messages));
  assert.equal(request.body.input, undefined);
  assert.ok(Array.isArray(request.body.tools));
  assert.equal(request.body.tools[0].function.name, "lookup");
}

for (const stream of [false, true]) {
  for (const model of [
    "openai/gpt-5.4",
    "openai/gpt-6.3-astra",
    "codex/gpt-5.5",
    "mock-responses/gpt-5.4",
    "azure-ai/fixture",
    "oci/fixture",
  ]) {
    test(`${model} preserves Responses tools, reasoning and usage (stream=${stream})`, async () => {
      const { result, events } = await invoke(model, stream);
      assert.equal(requests.length, 1);
      assertNative(0);
      assert.equal(requests[0].body.stream, stream || model.startsWith("codex/"));
      assert.deepEqual(result.output, output);
      assert.deepEqual(result.usage.output_tokens_details, usage.output_tokens_details);
      assert.equal(result.usage.total_tokens, usage.total_tokens);
      if (stream)
        assert.deepEqual(
          events.find((event) => event.type === delta.type),
          delta
        );
    });
  }
  test(`Chat-only compatible target translates both ways (stream=${stream})`, async () => {
    const { result } = await invoke("mock-chat/gpt-5.4", stream);
    assertChat(0);
    assert.equal(result.output[0].content[0].text, "chat answer");
    assert.equal(result.usage.total_tokens, usage.total_tokens);
  });
  test(`native routing still strips unsupported reasoning for GPT-4o Mini (stream=${stream})`, async () => {
    await invoke("openai/gpt-4o-mini", stream);
    assert.equal(requests[0].path, "/v1/responses");
    assert.ok(Array.isArray(requests[0].body.input));
    assert.equal(requests[0].body.reasoning, undefined);
  });
}

test("a request without API credentials cannot reach even a native target", async () => {
  requests.length = 0;
  const response = await POST(
    new Request("http://localhost/v1/responses", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model: "openai/gpt-5.4", input: "hello", stream: false }),
    })
  );
  await response.text();
  assert.equal(response.status, 401);
  assert.equal(requests.length, 0);
});

test("Chat failure retries the original Responses input on native OpenAI", async () => {
  const { result } = await invoke("native-second", false);
  assertChat(0);
  assertNative(1);
  assert.deepEqual(result.output, output);
});

test("native failure translates for a Chat-only streaming fallback", async () => {
  const { result } = await invoke("chat-second", true);
  assertNative(0);
  assertChat(1);
  assert.equal(result.output[0].content[0].text, "chat answer");
});

test("native failure translates for a Messages fallback", async () => {
  const { result } = await invoke("messages-second", false);
  assertNative(0);
  assert.match(requests[1].path, /\/messages$/);
  assert.ok(Array.isArray(requests[1].body.messages));
  assert.equal(requests[1].body.input, undefined);
  assert.equal(result.output[0].content[0].text, "messages answer");
});

test("WS HTTP-fallback signal leaves combo selection to the Responses route", async () => {
  const model = "http-required";
  const prepared = await prepareWs(
    new Request("http://localhost/api/internal/codex-responses-ws", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-omniroute-ws-bridge-secret": process.env.OMNIROUTE_WS_BRIDGE_SECRET,
      },
      body: JSON.stringify({
        action: "prepare",
        requestUrl: "http://localhost/v1/responses",
        headers: { authorization: `Bearer ${key}` },
        response: { model, input: "hello", tools, reasoning },
      }),
    })
  );
  const payload = await prepared.json();
  assert.equal(prepared.status, 426, JSON.stringify(payload));
  assert.equal(payload.error.code, "responses_websocket_http_fallback");
  const { result } = await invoke(model, true);
  assertNative(0);
  assert.equal(requests[0].body.model, "gpt-5.4");
  assert.deepEqual(result.output, output);
});

for (const enabled of [false, true]) {
  for (const store of [undefined, false, true]) {
    test(`native public OpenAI storage follows connection opt-in=${enabled}, store=${store}`, async () => {
      await updateProviderConnection(openaiConnectionId, {
        providerSpecificData: { openaiStoreEnabled: enabled },
      });
      const combo = `storage-${enabled}-${store}`;
      await createCombo({
        name: combo,
        strategy: "priority",
        models: [`mock-chat/unavailable-${combo}`, "openai/gpt-5.4"],
      });
      for (const model of ["openai/gpt-5.4", combo]) {
        await invoke(model, model === "openai/gpt-5.4", store);
        const index = model === combo ? 1 : 0;
        if (index === 1) assertChat(0);
        assertNative(index);
        assert.equal(requests[index].body.store, enabled ? store : false, model);
      }
    });
  }
}
