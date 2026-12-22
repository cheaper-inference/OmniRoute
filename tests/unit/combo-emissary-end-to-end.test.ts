/** An `emissary` combo through the real chat handler: only `globalThis.fetch` is mocked. */
import assert from "node:assert/strict";
import net from "node:net";
import test, { type TestContext } from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const EMISSARY = "http://127.0.0.1:45679";
process.env.OMNIROUTE_EMISSARY_BASE_URL = EMISSARY;
process.env.OMNIROUTE_EMISSARY_API_KEY = "sk-em-test";

const harness = await createChatPipelineHarness("emissary-e2e");
const { BaseExecutor, buildRequest, combosDb, handleChat, seedApiKey, seedConnection, waitFor } =
  harness;
const { settingsDb, toPlainHeaders } = harness;
const { getActiveProxyContext } = await import("../../open-sse/utils/proxyFetch.ts");
const { SELF_HOP_HEADER, ownListenerSelfHopToken } =
  await import("../../open-sse/utils/selfHop.ts");
const { handleComboChat } = await import("../../open-sse/services/combo.ts");
const { currentEmissaryAttempt, runInEmissaryAttempt } =
  await import("../../open-sse/services/emissary/scope.ts");
const { on } = await import("../../src/lib/events/eventBus.ts");
const { createProxyAndAssign } = await import("../../src/lib/db/proxies.ts");
const { clearModelsDevCapabilities, saveModelsDevCapabilities } =
  await import("../../src/lib/modelsDevSync.ts");

type Json = Record<string, unknown>;

const GPT = "openai/gpt-5.5";
const GEMINI = "openrouter/google/gemini-3-pro";
const OPUS = "anthropic/claude-opus-5-5";
const FALLBACK = "openai/gpt-4o-mini";

const HOSTS: Record<string, string> = {
  "api.openai.com": "openai",
  "openrouter.ai": "openrouter",
  "api.anthropic.com": "anthropic",
  "generativelanguage.googleapis.com": "gemini",
};

const originalFetch = globalThis.fetch;

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await harness.resetStorage();
});

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => harness.cleanup());

interface ProviderCall {
  provider: string;
  key: string;
  body: Json;
  signal: AbortSignal | null;
  proxied: boolean;
  inAttempt: boolean;
}

interface World {
  routes: Json[];
  reports: { id: string; body: Json; proxied: boolean }[];
  calls: ProviderCall[];
}

type Reply = Response | Promise<Response>;
type Pick = string | { model: string; effort: string };

/** Emissary answers `rd_1`, `rd_2`, … with these labels; every other call goes to `serve`. */
function mockUpstreams(args: {
  picks?: Pick[] | ((route: Json) => Response);
  serve: (call: ProviderCall, count: number) => Reply;
  report?: () => Reply;
}): World {
  const world: World = { routes: [], reports: [], calls: [] };
  globalThis.fetch = async (input, init) => {
    const url = new URL(input instanceof Request ? input.url : String(input));
    const body = init?.body ? (JSON.parse(String(init.body)) as Json) : {};
    const proxied = Boolean(getActiveProxyContext());
    if (url.href === `${EMISSARY}/v1/route`) {
      world.routes.push(body);
      const { picks = [] } = args;
      if (typeof picks === "function") return picks(body);
      return Response.json({
        decision_id: `rd_${world.routes.length}`,
        reason: "routed",
        candidates: picks.map((pick) => ({
          confidence: 0.9,
          ...(typeof pick === "string" ? { model: pick } : pick),
        })),
      });
    }
    const usagePath = /^\/v1\/route\/([^/]+)\/usage$/.exec(url.pathname);
    if (url.origin === EMISSARY && usagePath) {
      world.reports.push({ id: usagePath[1], body, proxied });
      return args.report?.() ?? new Response(null, { status: 202 });
    }
    const provider = HOSTS[url.hostname];
    assert.ok(provider, `unexpected call to ${url.hostname}`);
    // Account quota lookups, which run beside the chat calls.
    const asks = body.messages ?? body.input ?? body.contents;
    if (!asks || body.max_tokens === 1) return new Response("{}", { status: 404 });
    const headers = toPlainHeaders(init?.headers) as Record<string, string>;
    const call = {
      provider,
      key: headers["x-api-key"] ?? headers.authorization?.replace("Bearer ", "") ?? "",
      body,
      signal: init?.signal ?? null,
      proxied,
      inAttempt: currentEmissaryAttempt() !== null,
    };
    world.calls.push(call);
    return args.serve(call, world.calls.length);
  };
  return world;
}

const counts = (input: number, output: number) => ({
  input_tokens: input,
  output_tokens: output,
  cache_read_input_tokens: 0,
  cache_creation_input_tokens: 0,
});

const openAiUsage = (input: number, output: number) => ({
  prompt_tokens: input,
  completion_tokens: output,
  total_tokens: input + output,
});

/** A Chat Completions answer in the shape the call asked for. */
function chatReply(call: ProviderCall, usage: Json | null, text = "The answer is 42."): Response {
  if (call.body.stream) return sse(chatChunks(usage, text));
  return Response.json({
    id: "chatcmpl-1",
    object: "chat.completion",
    model: call.body.model,
    choices: [{ index: 0, message: { role: "assistant", content: text }, finish_reason: "stop" }],
    ...(usage ? { usage } : {}),
  });
}

const chunk = (fields: Json) => ({
  id: "chatcmpl-1",
  object: "chat.completion.chunk",
  model: "served",
  ...fields,
});

function chatChunks(usage: Json | null, text = "The answer is 42."): unknown[] {
  return [
    chunk({ choices: [{ index: 0, delta: { role: "assistant", content: text } }] }),
    chunk({ choices: [{ index: 0, delta: {}, finish_reason: "stop" }] }),
    ...(usage ? [chunk({ choices: [], usage })] : []),
    "[DONE]",
  ];
}

const encodeEvent = (event: unknown) =>
  new TextEncoder().encode(
    `data: ${typeof event === "string" ? event : JSON.stringify(event)}\n\n`
  );

const SSE_HEADERS = { "Content-Type": "text/event-stream" };

function sse(events: unknown[], beforeEnd: Promise<unknown> = Promise.resolve()): Response {
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      controller.enqueue(encodeEvent(events[0]));
      await beforeEnd;
      try {
        for (const event of events.slice(1)) controller.enqueue(encodeEvent(event));
        controller.close();
      } catch {
        // The reader left.
      }
    },
  });
  return new Response(stream, { headers: SSE_HEADERS });
}

function claudeReply(input: number, output: number): Response {
  return Response.json({
    id: "msg_1",
    type: "message",
    role: "assistant",
    model: "claude-opus-5-5",
    content: [{ type: "text", text: "The answer is 42." }],
    stop_reason: "end_turn",
    usage: { input_tokens: input, output_tokens: output },
  });
}

const failure = (status = 500) =>
  Response.json({ error: { message: "upstream failed", type: "server_error" } }, { status });

let comboCount = 0;

/** Every test has its own combo: the breaker and the repeated-warning limit are kept by name. */
async function createEmissaryCombo(
  args: {
    models?: string[];
    labels?: { label: string; targets: string[]; effortRouting?: boolean }[];
    config?: Json;
  } = {}
): Promise<string> {
  const { config } = args;
  const labels = args.labels ?? [
    { label: "gpt", targets: [GPT] },
    { label: "gemini", targets: [GEMINI] },
    { label: "opus", targets: [OPUS] },
  ];
  const name = `emissary-e2e-${++comboCount}`;
  await combosDb.createCombo({
    name,
    strategy: "auto",
    models: args.models ?? labels.flatMap((label) => label.targets),
    config: {
      maxRetries: 0,
      retryDelayMs: 0,
      auto: {
        routerStrategy: "emissary",
        explorationRate: 0,
        emissary: { routerModel: "router-1", default: labels[0].label, models: labels },
      },
      ...config,
    },
  });
  return name;
}

const connectAll = () =>
  Promise.all(["openai", "openrouter", "anthropic"].map((provider) => seedConnection(provider)));

function chat(
  model: string,
  over: Json = {},
  options: { authKey?: string; headers?: Record<string, string> } = {}
) {
  const messages = [{ role: "user", content: "What is the answer?" }];
  const body = { model, messages, stream: false, ...over };
  return handleChat(buildRequest({ body, ...options })) as Promise<Response>;
}

/** Long enough for a report that shouldn't be there to be seen. */
const quiet = () => new Promise((resolve) => setTimeout(resolve, 150));

async function reported(world: World, count = 1): Promise<World["reports"]> {
  await waitFor(() => world.reports.length >= count);
  await quiet();
  assert.equal(world.reports.length, count);
  return world.reports;
}

function captureMissingUsage(t: TestContext): string[] {
  const lines: string[] = [];
  t.mock.method(console, "warn", (line: unknown) => {
    if (String(line).includes("returned no token counts")) lines.push(String(line));
  });
  return lines;
}

test("walk: the first pick fails, the second serves", async () => {
  await connectAll();
  const model = await createEmissaryCombo();
  const world = mockUpstreams({
    picks: ["gemini", "gpt"],
    serve: (call) =>
      call.provider === "openrouter" ? failure() : chatReply(call, openAiUsage(31, 7)),
  });

  const response = await chat(model);
  assert.equal(response.status, 200);
  assert.deepEqual(
    [...new Set(world.calls.map((call) => call.provider))],
    ["openrouter", "openai"]
  );
  assert.equal(world.routes.length, 1);
  assert.deepEqual(await reported(world), [
    { id: "rd_1", body: { model: "gpt", usage: counts(31, 7), status: 200 }, proxied: false },
  ]);
});

test("streaming reports after the stream ends", async () => {
  await connectAll();
  const model = await createEmissaryCombo();
  let end = () => {};
  const ended = new Promise<void>((resolve) => (end = resolve));
  const world = mockUpstreams({
    picks: ["gpt"],
    serve: () => sse(chatChunks(openAiUsage(12, 3)), ended),
  });

  const response = await chat(model, { stream: true });
  assert.equal(response.status, 200);
  await quiet();
  assert.equal(world.routes.length, 1);
  assert.equal(world.reports.length, 0);
  end();
  assert.match(await response.text(), /The answer is 42/);
  const [report] = await reported(world);
  assert.deepEqual(report.body, { model: "gpt", usage: counts(12, 3), status: 200 });
});

test("streaming without a usage chunk: 200 and no report, and the model stays in use", async (t) => {
  await connectAll();
  const warnings = captureMissingUsage(t);
  const model = await createEmissaryCombo();
  const world = mockUpstreams({
    picks: ["gpt"],
    serve: (call, count) => chatReply(call, count === 1 ? null : openAiUsage(15, 4)),
  });

  const first = await chat(model, { stream: true });
  assert.equal(first.status, 200);
  assert.match(await first.text(), /The answer is 42/);
  await quiet();
  assert.equal(world.reports.length, 0);
  assert.equal(warnings.length, 1, "OmniRoute's own estimate counts as no usage");
  assert.match(warnings[0], /openai\/gpt-5\.5 returned no token counts/);

  const second = await chat(model, { stream: true });
  await second.text();
  const [report] = await reported(world);
  assert.deepEqual(
    world.calls.map((call) => call.provider),
    ["openai", "openai"]
  );
  assert.equal(report.id, "rd_2");
  assert.deepEqual(report.body.usage, counts(15, 4));
});

test("a non-streaming answer without usage: 200, no report, one warning", async (t) => {
  await connectAll();
  const warnings = captureMissingUsage(t);
  const world = mockUpstreams({ picks: ["gpt"], serve: (call) => chatReply(call, null) });

  const response = await chat(await createEmissaryCombo());
  assert.equal(response.status, 200);
  const { usage } = (await response.json()) as { usage?: Json };
  assert.ok(Number(usage?.total_tokens) > 0, "the client still gets the estimate");
  await quiet();
  assert.equal(world.reports.length, 0);
  assert.equal(warnings.length, 1);
});

test("two requests at once each report their own usage", async () => {
  await connectAll();
  const model = await createEmissaryCombo();
  const ends: (() => void)[] = [];
  const gates = [0, 1].map((index) => new Promise<void>((resolve) => (ends[index] = resolve)));
  const asked = (body: Json) => (JSON.stringify(body).includes("first question") ? 0 : 1);
  const world = mockUpstreams({
    picks: (route) =>
      Response.json({
        decision_id: `rd_${asked(route) + 1}`,
        reason: "routed",
        candidates: [{ model: asked(route) === 0 ? "gpt" : "gemini", confidence: 1 }],
      }),
    serve: (call) => {
      const index = asked(call.body);
      return sse(chatChunks(openAiUsage(100 + index, 10 + index)), gates[index]);
    },
  });

  const ask = (content: string) =>
    chat(model, { stream: true, messages: [{ role: "user", content }] });
  const [first, second] = await Promise.all([ask("first question"), ask("second question")]);
  const reading = [first.text(), second.text()];
  ends[1]();
  await reading[1];
  await reported(world, 1);
  ends[0]();
  await reading[0];
  assert.deepEqual(
    (await reported(world, 2)).map(({ id, body }) => [id, body.model, body.usage]),
    [
      ["rd_2", "gemini", counts(101, 11)],
      ["rd_1", "gpt", counts(100, 10)],
    ]
  );
  assert.equal(world.routes.length, 2);
});

test("identical requests that share one provider call report it once", async () => {
  await connectAll();
  const model = await createEmissaryCombo();
  let answer = () => {};
  const answered = new Promise<void>((resolve) => (answer = resolve));
  const world = mockUpstreams({
    picks: ["gpt"],
    serve: async (call) => {
      await answered;
      return chatReply(call, openAiUsage(40, 5));
    },
  });

  const requests = [chat(model, { temperature: 0 }), chat(model, { temperature: 0 })];
  await waitFor(() => world.routes.length === 2 && world.calls.length > 0);
  await quiet();
  answer();
  const responses = await Promise.all(requests);
  assert.deepEqual(
    responses.map((response) => response.status),
    [200, 200]
  );
  assert.equal(world.calls.length, 1);
  const [report] = await reported(world);
  assert.deepEqual(report.body.usage, counts(40, 5));
});

test("client cancels the stream: no report and no missing-usage warning", async (t) => {
  await connectAll();
  const warnings = captureMissingUsage(t);
  const world = mockUpstreams({
    picks: ["gpt"],
    serve: () => sse(chatChunks(openAiUsage(12, 3)), new Promise(() => {})),
  });

  const response = await chat(await createEmissaryCombo(), { stream: true });
  const reader = response.body!.getReader();
  assert.match(new TextDecoder().decode((await reader.read()).value), /./);
  await reader.cancel();
  await quiet();
  assert.equal(world.routes.length, 1);
  assert.equal(world.reports.length, 0);
  assert.deepEqual(warnings, []);
});

test("a stream that breaks off halfway: no report and no missing-usage warning", async (t) => {
  await connectAll();
  const warnings = captureMissingUsage(t);
  const choices = [{ index: 0, delta: { role: "assistant", content: "The answer" } }];
  const world = mockUpstreams({
    picks: ["gpt"],
    serve: () => {
      const events = [chunk({ choices, usage: openAiUsage(999, 1) })];
      const body = new ReadableStream<Uint8Array>({
        pull(stream) {
          const event = events.shift();
          if (event) stream.enqueue(encodeEvent(event));
          else stream.error(new Error("connection reset"));
        },
      });
      return new Response(body, { headers: SSE_HEADERS });
    },
  });

  const response = await chat(await createEmissaryCombo(), { stream: true });
  assert.equal(response.status, 200);
  assert.match(await response.text(), /The answer/);
  await quiet();
  assert.equal(world.routes.length, 1);
  assert.equal(world.reports.length, 0);
  assert.deepEqual(warnings, []);
});

test("an answer the combo throws away at the last moment isn't reported", async (t) => {
  await connectAll();
  const client = new AbortController();
  t.after(on("combo.target.succeeded", () => client.abort()));
  const world = mockUpstreams({
    picks: ["gpt"],
    serve: (call) => chatReply(call, openAiUsage(12, 3)),
  });

  const messages = [{ role: "user", content: "What is the answer?" }];
  const request = buildRequest({ body: { model: await createEmissaryCombo(), messages } });
  await handleChat(new Request(request, { signal: client.signal }));
  await quiet();
  assert.equal(client.signal.aborted, true);
  assert.equal(world.calls.length, 1);
  assert.equal(world.reports.length, 0);
});

test("all targets fail, no global fallback: no report", async () => {
  await connectAll();
  const world = mockUpstreams({ picks: ["gemini", "gpt", "opus"], serve: () => failure() });

  const response = await chat(await createEmissaryCombo());
  assert.ok(response.status >= 500, `got ${response.status}`);
  assert.equal(new Set(world.calls.map((call) => call.provider)).size, 3);
  await quiet();
  assert.equal(world.routes.length, 1);
  assert.equal(world.reports.length, 0);
});

test("global fallback serves: reported with its own model and the client's effort", async () => {
  await connectAll();
  const labels = [{ label: "gemini", targets: [GEMINI], effortRouting: true }];
  const model = await createEmissaryCombo({ labels });
  await settingsDb.updateSettings({ globalFallbackModel: GPT });
  const world = mockUpstreams({
    picks: [{ model: "gemini", effort: "low" }],
    serve: (call) =>
      call.provider === "openrouter" ? failure(503) : chatReply(call, openAiUsage(21, 6)),
  });

  const response = await chat(model, { reasoning_effort: "high" });
  assert.equal(response.status, 200);
  const efforts = new Map(world.calls.map((call) => [call.provider, call.body.reasoning_effort]));
  assert.deepEqual(
    [...efforts],
    [
      ["openrouter", "low"],
      ["openai", "high"],
    ]
  );
  const [report] = await reported(world);
  assert.deepEqual(report, {
    id: "rd_1",
    body: { model: GPT, usage: counts(21, 6), status: 200 },
    proxied: false,
  });
  assert.equal(world.routes.length, 1);
});

test("global fallback fails: no report", async () => {
  await connectAll();
  const model = await createEmissaryCombo({ labels: [{ label: "gemini", targets: [GEMINI] }] });
  await settingsDb.updateSettings({ globalFallbackModel: FALLBACK });
  const world = mockUpstreams({ picks: ["gemini"], serve: () => failure(503) });

  const response = await chat(model);
  assert.equal(response.status, 503);
  assert.ok(world.calls.some((call) => call.provider === "openai"));
  await quiet();
  assert.equal(world.routes.length, 1);
  assert.equal(world.reports.length, 0);
});

const MESSAGES = "http://localhost/v1/messages";
const RESPONSES = "http://localhost/v1/responses";
const QUESTION = [{ role: "user", content: "What is the answer?" }];
const STREAM_CLIENTS: Record<string, (model: string) => Request> = {
  chat: (model) => buildRequest({ body: { model, stream: true, messages: QUESTION } }),
  messages: (model) =>
    buildRequest({
      url: MESSAGES,
      body: { model, stream: true, max_tokens: 256, messages: QUESTION },
    }),
  responses: (model) =>
    buildRequest({ url: RESPONSES, body: { model, stream: true, input: "What is the answer?" } }),
};

/** An `openai` combo that fails, with this model as the global fallback. */
async function fallBackTo(model: string): Promise<string> {
  await connectAll();
  await seedConnection("gemini");
  await settingsDb.updateSettings({ globalFallbackModel: model });
  return createEmissaryCombo({ labels: [{ label: "gpt", targets: [GPT] }] });
}

const usageChunk = (output: number) =>
  chunk({ choices: [], usage: openAiUsage(output ? 25 : 999, output) });
const answerChunks = (delta: Json, finish = "stop") => [
  chunk({ choices: [{ index: 0, delta: { role: "assistant", ...delta } }] }),
  chunk({ choices: [{ index: 0, delta: {}, finish_reason: finish }] }),
  usageChunk(6),
  "[DONE]",
];
const TOOL_CALL = {
  index: 0,
  id: "call_1",
  type: "function",
  function: { name: "lookup", arguments: '{"q":"answer"}' },
};
const IMAGE = { type: "image_url", image_url: { url: "data:image/png;base64,iVBORw0KGgo=" } };

const CLAUDE_EVENTS = [
  {
    type: "message_start",
    message: { id: "msg_1", type: "message", role: "assistant", usage: { input_tokens: 25 } },
  },
  { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } },
  { type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "42" } },
  { type: "content_block_stop", index: 0 },
  { type: "message_delta", delta: { stop_reason: "end_turn" }, usage: { output_tokens: 6 } },
  { type: "message_stop" },
];
const GEMINI_EVENTS = [
  {
    candidates: [{ content: { role: "model", parts: [{ text: "42" }] }, finishReason: "STOP" }],
    usageMetadata: { promptTokenCount: 25, candidatesTokenCount: 6, totalTokenCount: 31 },
  },
];
const ALL = ["chat", "messages", "responses"];
const SERVED_STREAMS: [string, string, unknown[], string[]][] = [
  ["text", GEMINI, answerChunks({ content: "42" }), ALL],
  ["text from Claude", OPUS, CLAUDE_EVENTS, ALL],
  ["text from Gemini", "gemini/gemini-2.5-flash", GEMINI_EVENTS, ALL],
  ["reasoning", GEMINI, answerChunks({ reasoning_content: "Thinking." }), ALL],
  ["a tool call", GEMINI, answerChunks({ tool_calls: [TOOL_CALL] }, "tool_calls"), ALL],
  ["a refusal", GEMINI, answerChunks({ refusal: "I can't help with that." }), ALL],
  // The rest has no text, reasoning or tool call. A chat client still gets it as a success.
  ["an image", GEMINI, answerChunks({ images: [IMAGE] }), ["chat"]],
  ["audio", GEMINI, answerChunks({ audio: { id: "audio_1", data: "UklGRg==" } }), ["chat"]],
  ["nothing before the token limit", GEMINI, answerChunks({}, "length"), ["chat"]],
  ["a normal stop and nothing else", GEMINI, answerChunks({}), ["chat"]],
];
for (const [name, fallback, events, clients] of SERVED_STREAMS) {
  for (const client of clients) {
    test(`a global fallback stream is reported once: ${name}, ${client} client`, async () => {
      const model = await fallBackTo(fallback);
      const world = mockUpstreams({
        picks: ["gpt"],
        serve: (call) => (call.provider === "openai" ? failure(503) : sse(events)),
      });

      const response = (await handleChat(STREAM_CLIENTS[client](model))) as Response;
      assert.equal(response.status, 200);
      const text = await response.text();
      assert.ok(text);
      assert.doesNotMatch(text, /"error":\{/);
      const [report] = await reported(world);
      assert.deepEqual(report.body, { model: fallback, usage: counts(25, 6), status: 200 });
    });
  }
}

for (const client of ALL) {
  test(`an empty global fallback stream isn't reported: ${client} client`, async (t) => {
    const warnings = captureMissingUsage(t);
    const model = await fallBackTo(GEMINI);
    const world = mockUpstreams({
      picks: ["gpt"],
      serve: (call) => (call.provider === "openai" ? failure(503) : sse([usageChunk(0)])),
    });

    const response = (await handleChat(STREAM_CLIENTS[client](model))) as Response;
    const text = await response.text();
    assert.match(text, /"error":\{|^$/, "the client gets an error or nothing at all");
    await quiet();
    assert.equal(world.routes.length, 1);
    assert.ok(world.calls.some((call) => call.provider === "openrouter"));
    assert.equal(world.reports.length, 0);
    assert.deepEqual(warnings, []);
  });
}

for (const order of ["before", "after"]) {
  test(`a client that leaves at the finish, ${order} the upstream ends, is reported`, async () => {
    const model = await fallBackTo(GEMINI);
    let end = () => {};
    const ended = new Promise<void>((resolve) => (end = resolve));
    const world = mockUpstreams({
      picks: ["gpt"],
      serve: (call) => {
        if (call.provider === "openai") return failure(503);
        const body = new ReadableStream<Uint8Array>({
          async start(controller) {
            for (const event of answerChunks({ content: "42" })) {
              controller.enqueue(encodeEvent(event));
            }
            await ended;
            controller.close();
          },
        });
        return new Response(body, { headers: SSE_HEADERS });
      },
    });

    const response = await chat(model, { stream: true });
    const reader = response.body!.getReader();
    const decoder = new TextDecoder();
    let text = "";
    while (!text.includes('"finish_reason":"stop"')) {
      text += decoder.decode((await reader.read()).value);
    }
    if (order === "after") end();
    await quiet();
    await reader.cancel();
    await quiet();
    end();
    const [report] = await reported(world);
    assert.deepEqual(report.body, { model: GEMINI, usage: counts(25, 6), status: 200 });
  });
}

const LIMITS = {
  tool_call: true,
  reasoning: true,
  attachment: false,
  temperature: true,
  modalities_input: JSON.stringify(["text"]),
  modalities_output: JSON.stringify(["text"]),
  knowledge_cutoff: null,
  release_date: null,
  last_updated: null,
  status: null,
  family: null,
  open_weights: false,
  limit_context: 128_000,
  limit_input: 128_000,
  interleaved_field: null,
};

/** `gpt` suits the request but its account is rate limited. The others are healthy and don't. */
async function onlyLastResortLeft(
  t: TestContext,
  unsuited: Record<string, string> = { gemini: GEMINI }
): Promise<string> {
  t.after(clearModelsDevCapabilities);
  const rateLimitedUntil = new Date(Date.now() + 3_600_000).toISOString();
  await seedConnection("openai", { rateLimitedUntil });
  await seedConnection("openrouter");
  await seedConnection("anthropic");
  const tooSmall = { ...LIMITS, structured_output: false, limit_output: 4096 };
  saveModelsDevCapabilities({
    openai: { "gpt-5.5": { ...LIMITS, structured_output: true, limit_output: 64_000 } },
    openrouter: { "google/gemini-3-pro": tooSmall },
    anthropic: { "claude-opus-5-5": tooSmall },
  });
  return createEmissaryCombo({
    labels: [
      { label: "gpt", targets: [GPT], effortRouting: true },
      ...Object.entries(unsuited).map(([label, target]) => ({
        label,
        targets: [target],
        effortRouting: true,
      })),
    ],
  });
}

const SCHEMA = { type: "object", properties: { answer: { type: "string" } } };
const UNSUITED: [string, Json][] = [
  [
    "structured output",
    { response_format: { type: "json_schema", json_schema: { name: "answer", schema: SCHEMA } } },
  ],
  ["its output-token cap", { max_tokens: 9000 }],
];
for (const [reason, over] of UNSUITED) {
  for (const stream of [false, true]) {
    test(`the last-resort target is reported: rejected for ${reason}, stream ${stream}`, async (t) => {
      const model = await onlyLastResortLeft(t);
      const world = mockUpstreams({
        picks: ["gpt", { model: "gemini", effort: "low" }],
        serve: (call) => chatReply(call, openAiUsage(70, 7)),
      });

      const response = await chat(model, { ...over, stream, reasoning_effort: "high" });
      assert.equal(response.status, 200);
      assert.match(await response.text(), /The answer is 42/);
      assert.deepEqual(
        world.calls.map((call) => [call.provider, call.body.reasoning_effort]),
        [["openrouter", "high"]],
        "the client's own effort"
      );
      assert.deepEqual(await reported(world), [
        {
          id: "rd_1",
          body: { model: "gemini", usage: counts(70, 7), status: 200 },
          proxied: false,
        },
      ]);
    });
  }

  test(`a last-resort target that fails isn't reported: rejected for ${reason}`, async (t) => {
    const warnings = captureMissingUsage(t);
    const model = await onlyLastResortLeft(t);
    const world = mockUpstreams({ picks: ["gpt", "gemini"], serve: () => failure() });

    const response = await chat(model, over);
    assert.equal(response.ok, false);
    assert.deepEqual([...new Set(world.calls.map((call) => call.provider))], ["openrouter"]);
    await quiet();
    assert.equal(world.reports.length, 0);
    assert.deepEqual(warnings, []);
  });
}

test("the second last-resort target serves: reported, not the first", async (t) => {
  const model = await onlyLastResortLeft(t, { gemini: GEMINI, opus: OPUS });
  const world = mockUpstreams({
    picks: ["gpt"],
    serve: (call) =>
      call.provider === "anthropic" ? failure() : chatReply(call, openAiUsage(80, 8)),
  });

  const response = await chat(model, UNSUITED[0][1]);
  assert.equal(response.status, 200);
  const providers = [...new Set(world.calls.map((call) => call.provider))];
  assert.deepEqual(providers, ["anthropic", "openrouter"]);
  const [report] = await reported(world);
  assert.deepEqual(report.body, { model: "gemini", usage: counts(80, 8), status: 200 });
});

test("Claude Messages requests route and report", async () => {
  await connectAll();
  const world = mockUpstreams({ picks: ["opus"], serve: () => claudeReply(50, 9) });

  const response = (await handleChat(
    buildRequest({
      url: "http://localhost/v1/messages",
      headers: { "anthropic-version": "2023-06-01" },
      body: {
        model: await createEmissaryCombo(),
        max_tokens: 256,
        system: "Be brief.",
        messages: [{ role: "user", content: "What is the answer?" }],
      },
    })
  )) as Response;
  assert.equal(response.status, 200);
  assert.equal(((await response.json()) as Json).type, "message");
  assert.equal(world.routes.length, 1);
  const routed = world.routes[0].body as Json;
  assert.match(JSON.stringify(routed.system), /Be brief/);
  assert.match(JSON.stringify(routed.messages), /What is the answer/);
  const [report] = await reported(world);
  assert.deepEqual(report.body, { model: "opus", usage: counts(50, 9), status: 200 });
});

test("Responses requests route and report", async () => {
  await connectAll();
  const world = mockUpstreams({
    picks: ["gemini"],
    serve: (call) =>
      chatReply(call, {
        ...openAiUsage(60, 8),
        prompt_tokens_details: { cached_tokens: 20 },
      }),
  });

  const response = (await handleChat(
    buildRequest({
      url: "http://localhost/v1/responses",
      body: {
        model: await createEmissaryCombo(),
        instructions: "Be brief.",
        input: "What is the answer?",
        stream: false,
      },
    })
  )) as Response;
  assert.equal(response.status, 200);
  assert.equal(((await response.json()) as Json).object, "response");
  assert.equal(world.routes.length, 1);
  const routed = world.routes[0].body as Json;
  assert.equal(routed.instructions, "Be brief.");
  assert.match(JSON.stringify(routed.input), /What is the answer/);
  const [report] = await reported(world);
  assert.deepEqual(report.body, {
    model: "gemini",
    usage: { ...counts(40, 8), cache_read_input_tokens: 20 },
    status: 200,
  });
});

test("effort reaches the pick's upstream body and not the tail's", async () => {
  await connectAll();
  const labels = [
    { label: "gpt", targets: [GPT], effortRouting: true },
    { label: "gemini", targets: [GEMINI], effortRouting: true },
  ];
  const world = mockUpstreams({
    picks: [{ model: "gemini", effort: "low" }],
    serve: (call) =>
      call.provider === "openrouter" ? failure() : chatReply(call, openAiUsage(9, 2)),
  });

  const response = await chat(await createEmissaryCombo({ labels }), { reasoning_effort: "high" });
  assert.equal(response.status, 200);
  const efforts = new Map(world.calls.map((call) => [call.provider, call.body.reasoning_effort]));
  assert.deepEqual(
    [...efforts],
    [
      ["openrouter", "low"],
      ["openai", "high"],
    ]
  );
});

test("a Messages budget gives way to the effort only where Claude doesn't serve", async () => {
  await connectAll();
  const labels = [
    { label: "opus", targets: [OPUS], effortRouting: true },
    { label: "gemini", targets: [GEMINI], effortRouting: true },
  ];
  const world = mockUpstreams({
    picks: [
      { model: "opus", effort: "low" },
      { model: "gemini", effort: "low" },
    ],
    serve: (call) =>
      call.provider === "anthropic" ? failure() : chatReply(call, openAiUsage(9, 2)),
  });

  const response = (await handleChat(
    buildRequest({
      url: "http://localhost/v1/messages",
      body: {
        model: await createEmissaryCombo({ labels }),
        max_tokens: 16_000,
        thinking: { type: "enabled", budget_tokens: 9_000 },
        messages: [{ role: "user", content: "What is the answer?" }],
      },
    })
  )) as Response;
  assert.equal(response.status, 200);
  const bodies = new Map(world.calls.map((call) => [call.provider, call.body]));
  assert.equal((bodies.get("anthropic")?.output_config as Json).effort, "low");
  assert.equal(bodies.get("openrouter")?.reasoning_effort, "low");
});

test("Emissary down: 200 from the default, no report", async () => {
  await connectAll();
  const world = mockUpstreams({
    picks: () => failure(503),
    serve: (call) => chatReply(call, openAiUsage(9, 2)),
  });

  const response = await chat(await createEmissaryCombo());
  assert.equal(response.status, 200);
  assert.deepEqual(
    world.calls.map((call) => call.provider),
    ["openai"]
  );
  await quiet();
  assert.equal(world.routes.length, 1);
  assert.equal(world.reports.length, 0);
});

test("Emissary's report endpoint down: the client response is unaffected", async () => {
  await connectAll();
  const world = mockUpstreams({
    picks: ["gpt"],
    serve: (call) => chatReply(call, openAiUsage(9, 2)),
    report: () => {
      throw new Error("connection refused");
    },
  });

  const response = await chat(await createEmissaryCombo(), { stream: true });
  assert.equal(response.status, 200);
  assert.match(await response.text(), /The answer is 42[^]*\[DONE\]/);
  await waitFor(() => world.reports.length === 3, 4000);
  assert.deepEqual(
    world.reports.map(({ id }) => id),
    ["rd_1", "rd_1", "rd_1"],
    "one report, tried three times"
  );
});

test("a no-log key is routed with zero retention and not reported", async (t) => {
  await connectAll();
  const warnings = captureMissingUsage(t);
  const { key } = await seedApiKey({ noLog: true });
  const world = mockUpstreams({
    picks: ["gpt"],
    serve: (call) => chatReply(call, openAiUsage(9, 2)),
  });

  const response = await chat(await createEmissaryCombo(), {}, { authKey: key });
  assert.equal(response.status, 200);
  await quiet();
  assert.equal(world.routes.length, 1);
  assert.equal((world.routes[0].router_config as Json).is_zdr, true);
  assert.equal(world.reports.length, 0);
  assert.deepEqual(warnings, []);
});

test("a semantic-cache hit: no report and no missing-usage warning", async (t) => {
  await connectAll();
  const warnings = captureMissingUsage(t);
  const model = await createEmissaryCombo();
  const world = mockUpstreams({
    picks: ["gpt"],
    serve: (call) => chatReply(call, openAiUsage(9, 2)),
  });

  const first = await chat(model, { temperature: 0 });
  await first.json();
  await reported(world);
  const second = await chat(model, { temperature: 0 });
  assert.equal(second.headers.get("X-OmniRoute-Cache"), "HIT");
  await second.json();
  await quiet();
  assert.equal(world.calls.length, 1);
  assert.equal(world.reports.length, 1, "only the first request's");
  assert.deepEqual(warnings, []);
});

test("nested emissary combos: only the first asks, and only its own answer is reported", async () => {
  await connectAll();
  const first = await createEmissaryCombo({ labels: [{ label: "gemini", targets: [GEMINI] }] });
  const second = await createEmissaryCombo({ labels: [{ label: "gpt", targets: [GPT] }] });
  await combosDb.createCombo({
    name: "emissary-e2e-outer",
    strategy: "priority",
    models: [
      { kind: "combo-ref", comboName: first },
      { kind: "combo-ref", comboName: second },
    ],
    config: { maxRetries: 0, retryDelayMs: 0, nestedComboMode: "execute" },
  });
  for (const firstFails of [true, false]) {
    const world = mockUpstreams({
      picks: ["gemini"],
      serve: (call) =>
        call.provider === "openrouter" && firstFails
          ? failure()
          : chatReply(call, openAiUsage(9, 2)),
    });
    const response = await chat("emissary-e2e-outer");
    assert.equal(response.status, 200);
    const providers = [...new Set(world.calls.map((call) => call.provider))];
    assert.deepEqual(providers, firstFails ? ["openrouter", "openai"] : ["openrouter"]);
    await reported(world, firstFails ? 0 : 1);
    assert.equal(world.routes.length, 1);
  }
});

test("the report doesn't go out through the connection's proxy", async (t) => {
  const proxy = net.createServer((socket) => socket.end());
  await new Promise<void>((resolve) => proxy.listen(0, "127.0.0.1", resolve));
  t.after(() => proxy.close());
  const { port } = proxy.address() as net.AddressInfo;
  const connection = (await seedConnection("openai")) as { id: string };
  await createProxyAndAssign(
    { name: "account proxy", type: "http", host: "127.0.0.1", port },
    { scope: "account", scopeId: connection.id }
  );
  const model = await createEmissaryCombo({ labels: [{ label: "gpt", targets: [GPT] }] });
  const world = mockUpstreams({
    picks: ["gpt"],
    serve: (call) => chatReply(call, openAiUsage(9, 2)),
  });

  for (const stream of [false, true]) {
    const response = await chat(model, { stream });
    assert.equal(response.status, 200);
    await response.text();
  }
  const reports = await reported(world, 2);
  assert.deepEqual(
    world.calls.map((call) => call.proxied),
    [true, true]
  );
  assert.deepEqual(
    reports.map((report) => report.proxied),
    [false, false]
  );
});

// The combo pins its targets to an account; the global fallback walks the accounts in one attempt.
for (const inOneAttempt of [false, true]) {
  for (const stream of [false, true]) {
    const name = `${inOneAttempt ? "in one attempt" : "as two targets"}, stream ${stream}`;
    test(`the account that served is reported, not the one that failed: ${name}`, async () => {
      await seedConnection("openai", { name: "a", apiKey: "sk-first", priority: 1 });
      await seedConnection("openai", { name: "b", apiKey: "sk-second", priority: 2 });
      await seedConnection("openrouter");
      const label = inOneAttempt
        ? { label: "gemini", targets: [GEMINI] }
        : { label: "gpt", targets: [GPT] };
      const model = await createEmissaryCombo({ labels: [label] });
      await settingsDb.updateSettings({ globalFallbackModel: inOneAttempt ? GPT : "" });
      const keys: string[] = [];
      const world = mockUpstreams({
        picks: [label.label],
        serve: (call) => {
          if (call.provider === "openrouter") return failure(503);
          keys.push(call.key);
          if (call.key !== keys[0]) return chatReply(call, openAiUsage(33, 3));
          // As a target, the first account's 200 breaks off before any output.
          const breaksOff = stream && !inOneAttempt;
          return breaksOff
            ? sse([chunk({ choices: [], usage: openAiUsage(999, 0) })])
            : failure(429);
        },
      });

      const response = await chat(model, { stream });
      assert.equal(response.status, 200);
      assert.match(await response.text(), /The answer is 42/);
      assert.deepEqual([...new Set(keys)].sort(), ["sk-first", "sk-second"]);
      const [report] = await reported(world);
      const expected = { model: inOneAttempt ? GPT : "gpt", usage: counts(33, 3), status: 200 };
      assert.deepEqual(report.body, expected);
    });
  }
}

const REJECTED: [string, boolean, (call: ProviderCall) => Response][] = [
  ["a forbidden text", false, (call) => chatReply(call, openAiUsage(999, 1), "I'm sorry.")],
  ["no choices", false, () => Response.json({ choices: [], usage: openAiUsage(999, 1) })],
  [
    "a stream without output",
    true,
    () => sse([chunk({ choices: [], usage: openAiUsage(999, 0) })]),
  ],
];
for (const [name, stream, reject] of REJECTED) {
  test(`a 200 the combo rejects isn't reported: ${name}`, async () => {
    await connectAll();
    const model = await createEmissaryCombo({
      config: { responseValidation: { forbiddenSubstrings: ["sorry"] } },
    });
    const world = mockUpstreams({
      picks: ["gemini", "gpt"],
      serve: (call) =>
        call.provider === "openrouter" ? reject(call) : chatReply(call, openAiUsage(17, 2)),
    });
    const response = await chat(model, { stream });
    assert.equal(response.status, 200);
    assert.match(await response.text(), /The answer is 42/);
    assert.equal(world.calls[0].provider, "openrouter");
    const [report] = await reported(world);
    assert.deepEqual(report.body, { model: "gpt", usage: counts(17, 2), status: 200 });
  });
}

test("a combo inside the pick doesn't record into the pick's attempt", async () => {
  await connectAll();
  const world = mockUpstreams({
    picks: ["auto"],
    serve: (call) => chatReply(call, openAiUsage(9, 2)),
  });

  // A combo test skips the availability check, which knows no `auto` account.
  const headers = {
    "X-Internal-Test": "combo-health-check",
    [SELF_HOP_HEADER]: ownListenerSelfHopToken(),
  };
  const labels = [{ label: "auto", targets: ["auto/fast"] }];
  const response = await chat(await createEmissaryCombo({ labels }), {}, { headers });
  assert.equal(response.status, 200);
  await quiet();
  assert.equal(world.routes.length, 1);
  assert.equal(world.reports.length, 0);
  assert.deepEqual(
    world.calls.map((call) => call.inAttempt),
    [false]
  );
});

test("a retry of the same target reports the retry", async () => {
  await connectAll();
  const labels = [{ label: "gemini", targets: [GEMINI] }];
  const model = await createEmissaryCombo({ labels, config: { maxRetries: 1, retryDelayMs: 0 } });
  const world = mockUpstreams({
    picks: ["gemini"],
    serve: (call, count) => (count === 1 ? failure(500) : chatReply(call, openAiUsage(19, 4))),
  });

  const response = await chat(model);
  assert.equal(response.status, 200);
  assert.equal(world.calls.length, 2);
  const [report] = await reported(world);
  assert.deepEqual(report.body, { model: "gemini", usage: counts(19, 4), status: 200 });
});

test("a hedge that loses isn't reported", async (t) => {
  await connectAll();
  const warnings = captureMissingUsage(t);
  const model = await createEmissaryCombo({
    config: {
      maxRetries: 0,
      zeroLatencyOptimizationsEnabled: true,
      hedging: true,
      hedgeDelayMs: 20,
    },
  });
  let lost = 0;
  const world = mockUpstreams({
    picks: ["gemini", "gpt"],
    serve: (call) => {
      if (call.provider === "openai") return chatReply(call, openAiUsage(23, 5));
      return new Promise<Response>((resolve, reject) => {
        const late = setTimeout(() => resolve(chatReply(call, openAiUsage(999, 1))), 300);
        call.signal?.addEventListener("abort", () => {
          lost += 1;
          clearTimeout(late);
          reject(new DOMException("aborted", "AbortError"));
        });
      });
    },
  });

  const response = await chat(model, { stream: true });
  assert.equal(response.status, 200);
  await response.text();
  await new Promise((resolve) => setTimeout(resolve, 350));
  const [report] = await reported(world);
  assert.equal(lost, 1);
  assert.deepEqual(report.body, { model: "gpt", usage: counts(23, 5), status: 200 });
  assert.deepEqual(warnings, []);
});

test("a combo started inside an attempt dispatches outside it, with the client's own body", async () => {
  const outer = { effort: "low" as const, recordUsage() {}, accept() {} };
  for (const strategy of ["priority", "round-robin"]) {
    const seen: unknown[] = [];
    const messages = [{ role: "user", content: "What is the answer?" }];
    const response = await runInEmissaryAttempt(outer, () =>
      handleComboChat({
        body: { messages, reasoning_effort: "high", stream: false },
        combo: { id: "inner", name: "inner", strategy, models: [GPT] },
        handleSingleModel: async (body) => {
          seen.push([currentEmissaryAttempt(), body.reasoning_effort, body.messages]);
          return Response.json({ choices: [{ message: { role: "assistant", content: "ok" } }] });
        },
        isModelAvailable: () => true,
        log: { info() {}, warn() {}, error() {}, debug() {} },
        settings: null,
        relayOptions: null,
        allCombos: null,
        sourceFormat: "openai",
      })
    );
    assert.equal(response.status, 200);
    assert.deepEqual(seen, [[null, "high", messages]], strategy);
  }
});

test("other combos never touch Emissary", async () => {
  await connectAll();
  await combosDb.createCombo({
    name: "plain-priority",
    strategy: "priority",
    models: [GEMINI, GPT],
    config: { maxRetries: 0, retryDelayMs: 0 },
  });
  const world = mockUpstreams({
    serve: (call) =>
      call.provider === "openrouter" ? failure() : chatReply(call, openAiUsage(9, 2)),
  });

  const response = await chat("plain-priority", { reasoning_effort: "high" });
  assert.equal(response.status, 200);
  await quiet();
  assert.equal(world.routes.length + world.reports.length, 0);
  assert.ok(world.calls.length >= 2);
  for (const call of world.calls) {
    assert.equal(call.inAttempt, false);
    assert.equal(call.body.reasoning_effort, "high");
  }
});
