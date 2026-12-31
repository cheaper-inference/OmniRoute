import assert from "node:assert/strict";
import test from "node:test";
import { z } from "zod";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("ollama-cloud-native-chat");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { getUsageHistory } = await import("../../src/lib/usage/usageHistory.ts");
const model = "gemma4:31b";
const nativeUrl = "https://ollama.com/api/chat";
const usage = {
  done: true,
  done_reason: "stop",
  prompt_eval_count: 11,
  prompt_eval_cached_count: 8,
  eval_count: 18,
};
const toolCall = { function: { name: "weather", arguments: { city: "São Paulo" } } };
const tools = [
  {
    type: "function",
    function: {
      name: "weather",
      parameters: {
        type: "object",
        properties: { city: { type: "string" } },
        additionalProperties: true,
      },
    },
  },
];

const usageSchema = z.object({
  prompt_tokens: z.number(),
  total_tokens: z.number(),
  prompt_tokens_details: z.object({ cached_tokens: z.number() }),
});
const completion = z.object({
  choices: z
    .array(z.object({ message: z.object({ content: z.string(), reasoning_content: z.string() }) }))
    .min(1),
  usage: usageSchema,
});
const chunkSchema = z.object({
  choices: z.array(
    z.object({
      finish_reason: z.string().nullish(),
      delta: z
        .object({
          reasoning_content: z.string().nullish(),
          tool_calls: z
            .array(
              z.object({
                id: z.string(),
                function: z.object({ name: z.string(), arguments: z.string() }),
              })
            )
            .optional(),
        })
        .optional(),
    })
  ),
  usage: usageSchema.nullish(),
});

function requestBody(init?: RequestInit) {
  assert.ok(typeof init?.body === "string");
  return z.record(z.string(), z.unknown()).parse(JSON.parse(init.body));
}

test.beforeEach(async () => {
  await harness.resetStorage();
  await harness.seedConnection("ollama-cloud", { apiKey: "fixture-ollama-key" });
});
test.after(() => harness.cleanup());

function chat(stream: boolean, extra: Record<string, unknown> = {}) {
  return harness.handleChat(
    harness.buildRequest({
      body: {
        model: `ollama-cloud/${model}`,
        messages: [{ role: "user", content: "Check the weather." }],
        stream,
        ...extra,
      },
    })
  );
}

async function assertUsagePersisted() {
  const stored: unknown = await harness.waitFor(async () => {
    const [row] = await getUsageHistory({ provider: "ollama-cloud" });
    return row?.tokens;
  });
  assert.ok(stored, "expected Ollama Cloud usage to be persisted");
  const tokenCounts = z
    .object({ input: z.number(), output: z.number(), cacheRead: z.number() })
    .parse(stored);
  assert.equal(tokenCounts.input, 11);
  assert.equal(tokenCounts.output, 18);
  assert.equal(tokenCounts.cacheRead, 8);
}

test("native Ollama Cloud JSON preserves cache usage as part of the prompt", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      model,
      message: { role: "assistant", content: "Sunny", thinking: "Check forecast" },
      ...usage,
    })
  );
  const response = await chat(false);
  assert.equal(String(fetch.mock.calls[0]?.arguments[0]), nativeUrl);
  assert.equal(response.status, 200);
  assert.equal(
    new Headers(fetch.mock.calls[0].arguments[1]?.headers).get("authorization"),
    "Bearer fixture-ollama-key"
  );
  const result = completion.parse(await response.json());
  assert.equal(result.choices[0].message.content, "Sunny");
  assert.equal(result.choices[0].message.reasoning_content, "Check forecast");
  assert.equal(result.usage.prompt_tokens, 11);
  assert.equal(result.usage.total_tokens, 29);
  assert.equal(result.usage.prompt_tokens_details.cached_tokens, 8);
  await assertUsagePersisted();
});

test("native Ollama Cloud NDJSON preserves reasoning, tool calls and cache usage", async (t) => {
  const ndjson = [
    { model, done: false, message: { role: "assistant", thinking: "Use weather tool" } },
    { model, ...usage, message: { role: "assistant", tool_calls: [toolCall] } },
  ]
    .map((line) => JSON.stringify(line))
    .join("\n");
  const bytes = new TextEncoder().encode(ndjson);
  const split = bytes.indexOf(0xc3) + 1;
  const fetch = t.mock.method(
    globalThis,
    "fetch",
    async () =>
      new Response(
        new ReadableStream<Uint8Array>({
          start(controller) {
            controller.enqueue(bytes.slice(0, split));
            controller.enqueue(bytes.slice(split));
            controller.close();
          },
        }),
        { headers: { "content-type": "application/x-ndjson" } }
      )
  );
  const response = await chat(true, { tools, stream_options: { include_usage: true } });
  assert.equal(String(fetch.mock.calls[0]?.arguments[0]), nativeUrl);
  assert.equal(response.status, 200);
  assert.deepEqual(requestBody(fetch.mock.calls[0].arguments[1]).tools, tools);
  const wire = await response.text();
  assert.equal(wire.match(/data: \[DONE\]/g)?.length, 1);
  const chunks = wire
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => chunkSchema.parse(JSON.parse(line.slice(6))));
  assert.ok(
    chunks.some((chunk) => chunk.choices[0]?.delta?.reasoning_content === "Use weather tool")
  );
  const call = chunks.flatMap((chunk) => chunk.choices[0]?.delta?.tool_calls ?? [])[0];
  assert.ok(call, "Expected a streamed tool call");
  assert.match(call.id, /^call_/);
  assert.equal(call.function.name, "weather");
  assert.deepEqual(JSON.parse(call.function.arguments), { city: "São Paulo" });
  assert.ok(chunks.some((chunk) => chunk.choices[0]?.finish_reason === "tool_calls"));
  const reported = chunks.find(
    (chunk) => chunk.usage?.prompt_tokens_details?.cached_tokens === 8
  )?.usage;
  assert.equal(reported?.prompt_tokens, 11);
  assert.equal(reported?.total_tokens, 29);
  await assertUsagePersisted();
});

test("native Ollama Cloud replay uses the tool name and preserves its arguments", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ model, message: { role: "assistant", content: "Sunny" }, ...usage })
  );
  const response = await chat(false, {
    tools,
    max_tokens: 100,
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
  assert.equal(String(fetch.mock.calls[0]?.arguments[0]), nativeUrl);
  assert.equal(response.status, 200, await response.text());
  const body = z
    .object({
      messages: z.array(z.looseObject({ tool_calls: z.array(z.unknown()).optional() })),
      options: z.object({ num_predict: z.number() }),
    })
    .parse(requestBody(fetch.mock.calls[0].arguments[1]));
  assert.deepEqual(body.messages[1].tool_calls, [
    {
      type: "function",
      function: { index: 0, ...toolCall.function },
    },
  ]);
  assert.deepEqual(body.messages[2], { role: "tool", tool_name: "weather", content: "Sunny" });
  assert.equal(body.options.num_predict, 100);
});

test("explicit tool selection keeps Ollama Cloud streaming on Chat Completions", async (t) => {
  const chosenTool = { type: "function", function: { name: "weather" } };
  const fetch = t.mock.method(globalThis, "fetch", async () => {
    const wireTool = {
      ...chosenTool,
      id: "call_weather",
      index: 0,
      function: { name: "weather", arguments: '{"city":"São Paulo"}' },
    };
    const chunk = {
      id: "chatcmpl-compat",
      object: "chat.completion.chunk",
      model,
      created: 1,
      choices: [
        {
          index: 0,
          delta: { role: "assistant", tool_calls: [wireTool] },
          finish_reason: "tool_calls",
        },
      ],
    };
    return new Response(`data: ${JSON.stringify(chunk)}\n\ndata: [DONE]\n\n`, {
      headers: { "content-type": "text/event-stream" },
    });
  });
  const response = await chat(true, { tools, tool_choice: chosenTool });
  assert.equal(String(fetch.mock.calls[0]?.arguments[0]), "https://ollama.com/v1/chat/completions");
  assert.deepEqual(requestBody(fetch.mock.calls[0].arguments[1]).tool_choice, chosenTool);
  assert.equal(response.status, 200);
  const wire = await response.text();
  assert.match(wire, /"id":"call_weather"/);
  assert.match(wire, /"finish_reason":"tool_calls"/);
  assert.match(wire, /data: \[DONE\]/);
});

test("cancelling translated Ollama Cloud SSE cancels the native response body", async (t) => {
  const cancelled = Promise.withResolvers<unknown>();
  const upstream = new ReadableStream<Uint8Array>({
    start(controller) {
      const frame = { model, done: false, message: { role: "assistant", content: "Hello" } };
      controller.enqueue(new TextEncoder().encode(`${JSON.stringify(frame)}\n`));
    },
    cancel(reason: unknown) {
      cancelled.resolve(reason);
    },
  });
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(upstream, { headers: { "content-type": "application/x-ndjson" } })
  );
  const executor = await getExecutor("ollama-cloud");
  const result = await executor.execute({
    model,
    stream: true,
    credentials: { apiKey: "fixture-ollama-key" },
    body: { model, messages: [{ role: "user", content: "Hello" }] },
  });
  assert.ok(!(result instanceof Response));
  assert.equal(result.url, nativeUrl);
  const reader = result.response.body?.getReader();
  assert.ok(reader);
  const { value } = await reader.read();
  assert.match(new TextDecoder().decode(value), /"content":"Hello"/);
  await reader.cancel("client cancelled");
  assert.equal(await cancelled.promise, "client cancelled");
});
