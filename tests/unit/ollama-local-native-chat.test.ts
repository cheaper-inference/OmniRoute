import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("ollama-local-native-chat");
const model = "llama3.2:3b";
const baseUrl = "http://127.0.0.1:11434";
const nativeUrl = `${baseUrl}/api/chat`;
const compatUrl = `${baseUrl}/v1/chat/completions`;
const FLAG = "OLLAMA_NATIVE_CHAT_ENABLED";
const LIMIT_ENV = "CONTEXT_LENGTH_OLLAMA_LOCAL";
const usage = {
  done: true,
  done_reason: "stop",
  prompt_eval_count: 11,
  eval_count: 18,
};
const toolCall = { function: { name: "weather", arguments: { city: "São Paulo" } } };
const tools = [
  {
    type: "function",
    function: {
      name: "weather",
      parameters: { type: "object", properties: { city: { type: "string" } } },
    },
  },
];
// 1x1 PNG, base64 without the data-URL prefix.
const PIXEL =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==";

test.beforeEach(async () => {
  delete process.env[FLAG];
  delete process.env[LIMIT_ENV];
  await harness.resetStorage();
  await harness.seedConnection("ollama-local", {
    providerSpecificData: { baseUrl: `${baseUrl}/v1` },
  });
});
test.after(() => {
  delete process.env[FLAG];
  delete process.env[LIMIT_ENV];
  return harness.cleanup();
});

function chat(extra: Record<string, unknown> = {}) {
  return harness.handleChat(
    harness.buildRequest({
      body: {
        model: `ollama-local/${model}`,
        messages: [{ role: "user", content: "Check the weather." }],
        stream: false,
        ...extra,
      },
    })
  );
}

const sentBody = (fetch: { mock: { calls: Array<{ arguments: unknown[] }> } }) =>
  JSON.parse(String((fetch.mock.calls[0].arguments[1] as RequestInit).body));

function compatReply() {
  return Response.json({
    id: "chatcmpl-compat",
    object: "chat.completion",
    created: 1,
    model,
    choices: [
      { index: 0, message: { role: "assistant", content: "Sunny" }, finish_reason: "stop" },
    ],
    usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
  });
}

test("flag off: the request stays on /v1/chat/completions with no native fields", async (t) => {
  process.env[LIMIT_ENV] = "32768";
  const fetch = t.mock.method(globalThis, "fetch", async () => compatReply());
  const response = await chat({ tools });
  assert.equal(response.status, 200);
  assert.equal(String(fetch.mock.calls[0]?.arguments[0]), compatUrl);
  const body = sentBody(fetch);
  assert.equal(body.options, undefined);
  assert.equal(body.num_ctx, undefined);
  assert.deepEqual(body.tools, tools);
});

test("flag on: JSON reply goes to /api/chat with num_ctx from the model limit", async (t) => {
  process.env[FLAG] = "true";
  process.env[LIMIT_ENV] = "32768";
  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ model, message: { role: "assistant", content: "Sunny" }, ...usage })
  );
  const response = await chat({ max_tokens: 64, temperature: 0.2 });
  assert.equal(String(fetch.mock.calls[0]?.arguments[0]), nativeUrl);
  assert.equal(response.status, 200);
  const body = sentBody(fetch);
  assert.equal(body.stream, false);
  assert.equal(body.options.num_ctx, 32768);
  assert.equal(body.options.num_predict, 64);
  assert.equal(body.options.temperature, 0.2);
  const result = await response.json();
  assert.equal(result.choices[0].message.content, "Sunny");
  assert.equal(result.usage.prompt_tokens, 11);
  assert.equal(result.usage.completion_tokens, 18);
});

test("flag on: a client options.num_ctx wins over the model limit", async (t) => {
  process.env[FLAG] = "true";
  process.env[LIMIT_ENV] = "32768";
  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ model, message: { role: "assistant", content: "ok" }, ...usage })
  );
  const response = await chat({ options: { num_ctx: 8192 } });
  assert.equal(response.status, 200, await response.text());
  assert.equal(String(fetch.mock.calls[0]?.arguments[0]), nativeUrl);
  assert.equal(sentBody(fetch).options.num_ctx, 8192);
});

test("flag on: with no sourced model limit num_ctx is left out", async (t) => {
  process.env[FLAG] = "true";
  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ model, message: { role: "assistant", content: "ok" }, ...usage })
  );
  const response = await chat();
  assert.equal(response.status, 200, await response.text());
  assert.equal(String(fetch.mock.calls[0]?.arguments[0]), nativeUrl);
  assert.equal("num_ctx" in sentBody(fetch).options, false);
});

test("flag on: tools and tool history map to native fields", async (t) => {
  process.env[FLAG] = "true";
  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ model, message: { role: "assistant", content: "Sunny" }, ...usage })
  );
  const response = await chat({
    tools,
    messages: [
      { role: "user", content: "Check the weather." },
      {
        role: "assistant",
        content: null,
        tool_calls: [
          {
            id: "call_weather",
            type: "function",
            function: { name: "weather", arguments: '{"city":"São Paulo"}' },
          },
        ],
      },
      { role: "tool", tool_call_id: "call_weather", content: "Sunny" },
    ],
  });
  assert.equal(response.status, 200, await response.text());
  assert.equal(String(fetch.mock.calls[0]?.arguments[0]), nativeUrl);
  const body = sentBody(fetch);
  assert.deepEqual(body.tools, tools);
  assert.deepEqual(body.messages[1].tool_calls, [
    { type: "function", function: { index: 0, ...toolCall.function } },
  ]);
  assert.deepEqual(body.messages[2], { role: "tool", tool_name: "weather", content: "Sunny" });
});

test("flag on: data-URL images move to the native images array", async (t) => {
  process.env[FLAG] = "true";
  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ model, message: { role: "assistant", content: "A pixel" }, ...usage })
  );
  const response = await chat({
    messages: [
      { role: "system", content: "Describe images." },
      {
        role: "user",
        content: [
          { type: "text", text: "What is this?" },
          { type: "image_url", image_url: { url: `data:image/png;base64,${PIXEL}` } },
        ],
      },
    ],
  });
  assert.equal(response.status, 200, await response.text());
  assert.equal(String(fetch.mock.calls[0]?.arguments[0]), nativeUrl);
  const body = sentBody(fetch);
  assert.equal(body.messages[0].images, undefined);
  assert.equal(body.messages[1].content, "What is this?");
  assert.deepEqual(body.messages[1].images, [PIXEL]);
});

test("flag on: a remote image URL keeps the request on /v1/chat/completions", async (t) => {
  process.env[FLAG] = "true";
  const fetch = t.mock.method(globalThis, "fetch", async () => compatReply());
  const content = [
    { type: "text", text: "What is this?" },
    { type: "image_url", image_url: { url: "https://example.com/pixel.png" } },
  ];
  const response = await chat({ messages: [{ role: "user", content }] });
  assert.equal(response.status, 200, await response.text());
  assert.equal(String(fetch.mock.calls[0]?.arguments[0]), compatUrl);
  assert.deepEqual(sentBody(fetch).messages[0].content, content);
});

test("flag on: an explicit tool_choice keeps the request on /v1/chat/completions", async (t) => {
  process.env[FLAG] = "true";
  const fetch = t.mock.method(globalThis, "fetch", async () => compatReply());
  const response = await chat({ tools, tool_choice: "required" });
  assert.equal(response.status, 200, await response.text());
  assert.equal(String(fetch.mock.calls[0]?.arguments[0]), compatUrl);
});

test("flag on: NDJSON stream becomes SSE with tool calls, finish reason and usage", async (t) => {
  process.env[FLAG] = "true";
  const ndjson = [
    { model, done: false, message: { role: "assistant", content: "Checking. " } },
    { model, done: false, message: { role: "assistant", content: "", tool_calls: [toolCall] } },
    { model, ...usage, message: { role: "assistant", content: "" } },
  ]
    .map((line) => JSON.stringify(line))
    .join("\n");
  const bytes = new TextEncoder().encode(ndjson);
  const split = bytes.indexOf(0xc3) + 1; // cut the multi-byte "ã" in two chunks
  const fetch = t.mock.method(
    globalThis,
    "fetch",
    async () =>
      new Response(
        new ReadableStream({
          start(controller) {
            controller.enqueue(bytes.slice(0, split));
            controller.enqueue(bytes.slice(split));
            controller.close();
          },
        }),
        { headers: { "content-type": "application/x-ndjson" } }
      )
  );
  const response = await chat({ stream: true, tools, stream_options: { include_usage: true } });
  assert.equal(String(fetch.mock.calls[0]?.arguments[0]), nativeUrl);
  assert.equal(
    new Headers((fetch.mock.calls[0].arguments[1] as RequestInit).headers).get("accept"),
    "application/x-ndjson"
  );
  assert.equal(response.status, 200);
  const wire = await response.text();
  assert.equal(wire.match(/data: \[DONE\]/g)?.length, 1);
  const chunks = wire
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)));
  assert.ok(chunks.some((chunk) => chunk.choices[0]?.delta?.content === "Checking. "));
  const call = chunks.flatMap((chunk) => chunk.choices[0]?.delta?.tool_calls ?? [])[0];
  assert.match(call.id, /^call_/);
  assert.equal(call.function.name, "weather");
  assert.deepEqual(JSON.parse(call.function.arguments), { city: "São Paulo" });
  assert.ok(chunks.some((chunk) => chunk.choices[0]?.finish_reason === "tool_calls"));
  const reported = chunks.find((chunk) => chunk.usage)?.usage;
  assert.equal(reported?.prompt_tokens, 11);
  assert.equal(reported?.completion_tokens, 18);
  assert.equal(reported?.total_tokens, 29);
});

test("flag on: an Ollama error line becomes a 502 that keeps the upstream message", async (t) => {
  process.env[FLAG] = "true";
  t.mock.method(
    globalThis,
    "fetch",
    async () =>
      new Response(JSON.stringify({ error: "model requires more system memory" }) + "\n", {
        headers: { "content-type": "application/x-ndjson" },
      })
  );
  const response = await chat({ stream: true });
  assert.equal(response.status, 502);
  assert.match(await response.text(), /model requires more system memory/);
});
