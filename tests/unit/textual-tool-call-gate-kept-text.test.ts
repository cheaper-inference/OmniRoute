// The textual tool-call gate must not take anything a client gets today: a call the request
// permits stays a call, and the text of one it does not permit stays whole and in its place.
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("textual-tool-call-gate-kept");
const chat = await import("../../src/app/api/v1/chat/completions/route.ts");
const responses = await import("../../src/app/api/v1/responses/route.ts");
const { toClaudeResponse } =
  await import("../../open-sse/executors/commandCode/claudeFallbackResponse.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

test.after(harness.cleanup);

type Event = Record<string, unknown>;
type StreamOptions = Parameters<typeof createSSEStream>[0];

const SCHEMA = { type: "object", properties: { city: { type: "string" } } };
const BRACKET = '[Tool call: get_weather]\nArguments: {"city":"Oslo"}';
const INVOKE = '<invoke name="get_weather">\n<parameter name="city">Oslo</parameter>\n</invoke>';
const TAG = '<tool_call>{"name":"get_weather","arguments":{"city":"Oslo"}}</tool_call>';
// Two tools are declared and `tool_choice` forces the one the model did not write.
const CHAT_REQUEST = {
  tools: ["get_weather", "read_note"].map((name) => ({
    type: "function",
    function: { name, parameters: SCHEMA },
  })),
  tool_choice: { type: "function", function: { name: "read_note" } },
};
const RESPONSES_REQUEST = {
  tools: ["get_weather", "read_note"].map((name) => ({
    type: "function",
    name,
    parameters: SCHEMA,
  })),
  tool_choice: { type: "function", name: "read_note" },
};

const sse = (events: Event[], done = "") =>
  new Response(events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join("") + done, {
    headers: { "Content-Type": "text/event-stream" },
  });

const chatChunk = (delta: Event, finish: string | null = null): Event => ({
  id: "c1",
  object: "chat.completion.chunk",
  model: "m",
  choices: [{ index: 0, delta, finish_reason: finish }],
});

const chatStream = (...pieces: string[]) =>
  sse(
    [...pieces.map((content) => chatChunk({ content })), chatChunk({}, "stop")],
    "data: [DONE]\n\n"
  );

const responsesStream = (...pieces: string[]) =>
  sse([
    { type: "response.created", response: { id: "r1", status: "in_progress", output: [] } },
    ...pieces.map((delta) => ({
      type: "response.output_text.delta",
      item_id: "m1",
      output_index: 0,
      content_index: 0,
      delta,
    })),
    { type: "response.completed", response: { id: "r1", status: "completed", output: [] } },
  ]);

function readEvents(raw: string) {
  return raw
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)));
}

async function passthrough(
  format: string,
  upstream: Response,
  request: { tools: unknown; tool_choice?: unknown }
) {
  const options = {
    mode: "passthrough",
    sourceFormat: format,
    targetFormat: format,
    clientResponseFormat: format,
    provider: "openai",
    model: "m",
    body: request,
    clientTools: request.tools,
    clientToolChoice: request.tool_choice ?? null,
  } as StreamOptions;
  const stream = upstream.body!.pipeThrough(createSSEStream(options));
  return readEvents(await new Response(stream).text());
}

const chatText = (events: ReturnType<typeof readEvents>) =>
  events.map((event) => event.choices?.[0]?.delta?.content ?? "").join("");
const chatCalls = (events: ReturnType<typeof readEvents>) =>
  events.flatMap((event) => event.choices?.[0]?.delta?.tool_calls ?? []);
const responsesText = (events: ReturnType<typeof readEvents>) =>
  events
    .filter((event) => event.type === "response.output_text.delta")
    .map((event) => event.delta)
    .join("");

function claudeReply(raw: string) {
  const events = readEvents(raw);
  return {
    calls: events.flatMap((event) =>
      event.content_block?.type === "tool_use" ? [event.content_block.name] : []
    ),
    text: events.map((event) => event.delta?.text ?? "").join(""),
  };
}

for (const [form, text] of Object.entries({ invoke: INVOKE, tool_call: TAG })) {
  test(`the Command Code fallback stream runs a declared ${form} call, and only that`, async () => {
    const reply = async (declared: string) => {
      const response = await toClaudeResponse(chatStream(text), {
        url: "https://api.example/v1/messages",
        body: { messages: [], tools: [{ name: declared, input_schema: SCHEMA }] },
        stream: true,
        clientResponseFormat: FORMATS.CLAUDE,
        model: "m",
      });
      return claudeReply(await response.text());
    };
    assert.deepEqual((await reply("get_weather")).calls, ["get_weather"]);
    assert.deepEqual(await reply("read_note"), { calls: [], text });
  });
}

test("a call to a tool declared in the deprecated functions field is still a call", async () => {
  await harness.resetStorage();
  await harness.seedConnection("openai");
  globalThis.fetch = async () => harness.buildOpenAIResponse(BRACKET);
  const functions = ["get_weather", "read_note"].map((name) => ({ name, parameters: SCHEMA }));
  const reply = async (function_call?: unknown) => {
    const response = await chat.POST(
      new Request("http://localhost/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "openai/gpt-4o-mini",
          stream: false,
          messages: [{ role: "user", content: `synthetic turn ${JSON.stringify(function_call)}` }],
          functions,
          function_call,
        }),
      })
    );
    const { message } = (await response.json()).choices[0];
    const calls = (message.tool_calls ?? []).map((call) => call.function.name);
    return { calls, text: message.content };
  };
  for (const choice of [undefined, "auto", { name: "get_weather" }]) {
    assert.deepEqual((await reply(choice)).calls, ["get_weather"]);
  }
  for (const choice of ["none", { name: "read_note" }]) {
    assert.deepEqual(await reply(choice), { calls: [], text: BRACKET });
  }
});

test("a forced namespaced tool still becomes a call on a Gemini upstream", async () => {
  await harness.resetStorage();
  await harness.seedConnection("gemini");
  globalThis.fetch = async (_url, init) => {
    const wire = JSON.parse(String(init?.body)).tools[0].functionDeclarations[0].name;
    const text = `[Tool call: ${wire}]\nArguments: {"city":"Oslo"}`;
    return sse([{ candidates: [{ content: { parts: [{ text }] }, finishReason: "STOP" }] }]);
  };
  const response = await responses.POST(
    new Request("http://localhost/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gemini/gemini-2.5-flash",
        stream: true,
        input: "synthetic namespaced turn",
        tools: [
          {
            type: "namespace",
            name: "mcp__github",
            tools: [{ type: "function", name: "create_issue", parameters: SCHEMA }],
          },
        ],
        tool_choice: { type: "function", name: "create_issue", namespace: "mcp__github" },
      }),
    })
  );
  const calls = readEvents(await response.text())
    .filter((event) => event.type === "response.output_item.done")
    .map(({ item }) => [item.type, item.namespace, item.name]);
  assert.deepEqual(calls, [["function_call", "mcp__github", "create_issue"]]);
});

test("a forced namespaced tool still becomes a call on a Responses upstream", async () => {
  const tools = [
    {
      type: "namespace",
      name: "mcp__github",
      tools: [{ type: "function", name: "create_issue", parameters: SCHEMA }],
    },
    { type: "function", name: "read_note", parameters: SCHEMA },
  ];
  const forced = { type: "function", name: "create_issue", namespace: "mcp__github" };
  const text = '[Tool call: create_issue]\nArguments: {"city":"Oslo"}';
  const upstream = responsesStream(text);
  const events = await passthrough(FORMATS.OPENAI_RESPONSES, upstream, {
    tools,
    tool_choice: forced,
  });
  const done = events.filter((event) => event.type === "response.output_item.done");
  assert.deepEqual(
    done.map(({ item }) => item.name),
    ["create_issue"]
  );
});

test("a Responses stream keeps the whole text of a refused call split over two deltas", async () => {
  const pieces = ["See: [Tool call: get_", 'weather]\nArguments: {"city":"Oslo"}', " Done."];
  const notDeclared = { tools: RESPONSES_REQUEST.tools.slice(1) };
  for (const request of [RESPONSES_REQUEST, notDeclared]) {
    const events = await passthrough(FORMATS.OPENAI_RESPONSES, responsesStream(...pieces), request);
    assert.equal(responsesText(events), pieces.join(""));
    assert.doesNotMatch(JSON.stringify(events), /function_call/);
  }
});

test("a Chat stream keeps the text of a declared call that tool_choice rules out", async () => {
  for (const pieces of [[BRACKET], ["See: [Tool call: get_", BRACKET.slice(16)]]) {
    const events = await passthrough(FORMATS.OPENAI, chatStream(...pieces), CHAT_REQUEST);
    assert.equal(chatText(events), pieces.join(""));
    assert.deepEqual(chatCalls(events), []);
  }
  const { tools } = CHAT_REQUEST;
  const permitted = await passthrough(FORMATS.OPENAI, chatStream(BRACKET), { tools });
  assert.equal(chatCalls(permitted).length, 1, "without a forced tool it is still a call");
});

test("a Messages stream leaves a refused call where and as the model wrote it", async () => {
  const text = `Before. ${TAG} Between. ${INVOKE} After.`;
  const tools = [{ name: "read_note", input_schema: SCHEMA }];
  const stream = createSSEStream({
    targetFormat: FORMATS.OPENAI,
    sourceFormat: FORMATS.CLAUDE,
    provider: "openai",
    model: "m",
    body: { tools },
    clientTools: tools,
  } as StreamOptions);
  const raw = await new Response(chatStream(text).body!.pipeThrough(stream)).text();
  assert.deepEqual(claudeReply(raw), { calls: [], text });
});
