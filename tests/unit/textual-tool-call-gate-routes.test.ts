// Text that looks like a tool call stays text unless the request declares that tool and its
// tool_choice allows a call.
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("textual-tool-call-gate");
const { buildGeminiResponse, buildOpenAIResponse, resetStorage, seedConnection } = harness;
const chat = await import("../../src/app/api/v1/chat/completions/route.ts");
const messages = await import("../../src/app/api/v1/messages/route.ts");
const antigravity = await import("../../src/app/api/v1/antigravity/route.ts");
const responses = await import("../../src/app/api/v1/responses/route.ts");

const FORMS = {
  bracket: '[Tool call: get_weather]\nArguments: {"city":"Oslo"}',
  invoke: '<invoke name="get_weather">\n<parameter name="city">Oslo</parameter>\n</invoke>',
  tag: '<tool_call>{"name":"get_weather","arguments":{"city":"Oslo"}}</tool_call>',
};
const MODELS = { openai: "openai/gpt-4o-mini", gemini: "gemini/gemini-2.5-flash" };
const ROUTES = { chat: chat.POST, messages: messages.POST };

type Route = keyof typeof ROUTES;
type Provider = keyof typeof MODELS;
type Tools = "declared" | "none" | "other" | "choice-none";

const sse = (events: unknown[], done = "") =>
  new Response(events.map((e) => `data: ${JSON.stringify(e)}\n\n`).join("") + done, {
    headers: { "Content-Type": "text/event-stream" },
  });

function upstream(provider: Provider, stream: boolean, text: string, buffered = false) {
  if (!stream && !buffered)
    return provider === "openai" ? buildOpenAIResponse(text) : buildGeminiResponse(text);
  if (provider === "gemini") {
    return sse([{ candidates: [{ content: { parts: [{ text }] }, finishReason: "STOP" }] }]);
  }
  const chunk = (delta: unknown, finish: string | null) => ({
    id: "c1",
    object: "chat.completion.chunk",
    model: "gpt-4o-mini",
    choices: [{ index: 0, delta, finish_reason: finish }],
  });
  return sse([chunk({ content: text }, null), chunk({}, "stop")], "data: [DONE]\n\n");
}

function toolFields(route: Route, tools: Tools) {
  if (tools === "none") return {};
  const name = tools === "other" ? "read_note" : "get_weather";
  const schema = { type: "object", properties: { city: { type: "string" } } };
  return {
    tools: [
      route === "chat"
        ? { type: "function", function: { name, parameters: schema } }
        : { name, input_schema: schema },
    ],
    ...(tools === "choice-none"
      ? { tool_choice: route === "chat" ? "none" : { type: "none" } }
      : {}),
  };
}

/** All visible text of a reply, JSON or SSE, and whether it holds a tool call. */
function readReply(raw: string) {
  const payloads = raw.startsWith("{")
    ? [raw]
    : raw
        .split("\n")
        .filter((line) => line.startsWith("data: ") && !line.includes("[DONE]"))
        .map((line) => line.slice(6));
  let text = "";
  let called = false;
  const visit = (node: unknown) => {
    if (Array.isArray(node)) return node.forEach(visit);
    if (!node || typeof node !== "object") return;
    const record = node as Record<string, unknown>;
    if (record.type === "tool_use" || record.type === "function_call") called = true;
    if (record.functionCall) called = true;
    if (Array.isArray(record.tool_calls) && record.tool_calls.length > 0) called = true;
    for (const key of ["content", "text"]) {
      if (typeof record[key] === "string") text += record[key];
    }
    Object.values(record).forEach(visit);
  };
  for (const payload of payloads) visit(JSON.parse(payload));
  return { text, called };
}

async function run(
  route: Route,
  provider: Provider,
  stream: boolean,
  form: keyof typeof FORMS,
  tools: Tools,
  buffered = false
) {
  await resetStorage();
  await seedConnection(provider);
  globalThis.fetch = async () => upstream(provider, stream, FORMS[form], buffered);
  const path = route === "chat" ? "/v1/chat/completions" : "/v1/messages";
  const response = await ROUTES[route](
    new Request(`http://localhost${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: stream ? "text/event-stream" : "*/*" },
      body: JSON.stringify({
        model: MODELS[provider],
        max_tokens: 64,
        stream,
        messages: [{ role: "user", content: `synthetic ${route} ${provider} ${form} ${tools}` }],
        ...toolFields(route, tools),
      }),
    }),
    undefined as never
  );
  assert.equal(response.status, 200);
  return readReply(await response.text());
}

test.after(harness.cleanup);

const promoting: string[] = [];
for (const route of Object.keys(ROUTES) as Route[]) {
  for (const provider of Object.keys(MODELS) as Provider[]) {
    for (const stream of [false, true]) {
      for (const form of Object.keys(FORMS) as Array<keyof typeof FORMS>) {
        const cell = `${route}/${provider}/${stream ? "stream" : "json"}/${form}`;
        test(`${cell}: a declared tool`, async () => {
          if ((await run(route, provider, stream, form, "declared")).called) promoting.push(cell);
        });
        for (const tools of ["none", "choice-none", "other"] as const) {
          test(`${cell}: ${tools} keeps the text`, async () => {
            const reply = await run(route, provider, stream, form, tools);
            assert.equal(reply.called, false, "no tool call");
            // A passthrough stream removes a call for a tool that is not offered (pinned by
            // stream-utils.test.ts), so there is no text to compare in that case.
            if (cell === "chat/openai/stream/bracket" && tools === "other") return;
            assert.match(reply.text, /Oslo/, "the text is still there");
          });
        }
      }
    }
  }
}

test("the forms that became calls for a declared tool still do", () => {
  assert.deepEqual(promoting.sort(), [
    "chat/gemini/json/bracket",
    "chat/gemini/stream/bracket",
    "chat/openai/json/bracket",
    "chat/openai/stream/bracket",
    "messages/gemini/json/bracket",
    "messages/gemini/stream/invoke",
    "messages/gemini/stream/tag",
    "messages/openai/stream/invoke",
    "messages/openai/stream/tag",
  ]);
});

// A Gemini upstream may answer a non-streaming request with an event stream.
for (const route of Object.keys(ROUTES) as Route[]) {
  test(`${route}/gemini/buffered: a declared tool still becomes a call`, async () => {
    assert.equal((await run(route, "gemini", false, "bracket", "declared", true)).called, true);
  });
  for (const tools of ["none", "choice-none", "other"] as const) {
    test(`${route}/gemini/buffered: ${tools} keeps the text`, async () => {
      const reply = await run(route, "gemini", false, "bracket", tools, true);
      assert.equal(reply.called, false, "no tool call");
      assert.match(reply.text, /Oslo/, "the text is still there");
    });
  }
}

// A Gemini-shaped client declares its tools as functionDeclarations.
for (const declared of [true, false]) {
  test(`antigravity/gemini/stream/bracket: ${declared ? "a declared tool becomes a call" : "no tools keeps the text"}`, async () => {
    await resetStorage();
    await seedConnection("gemini");
    globalThis.fetch = async () => upstream("gemini", true, FORMS.bracket);
    const declarations = [{ name: "get_weather", parameters: { type: "object" } }];
    const response = await antigravity.POST(
      new Request("http://localhost/v1/antigravity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gemini/gemini-2.5-flash",
          userAgent: "antigravity",
          request: {
            contents: [{ role: "user", parts: [{ text: `synthetic turn ${declared}` }] }],
            ...(declared ? { tools: [{ functionDeclarations: declarations }] } : {}),
          },
        }),
      })
    );
    assert.equal(response.status, 200);
    const reply = readReply(await response.text());
    assert.equal(reply.called, declared);
    if (!declared) assert.match(reply.text, /Oslo/);
  });
}

// The model writes the name it was given: shortened for the upstream, or in other casing.
const LONG_NAME = "get_weather_for_the_requested_city_with_a_very_long_descriptive_name_0001";

async function runNamed(
  route: Route,
  stream: boolean,
  declared: string,
  written?: string,
  buffered = false
) {
  await resetStorage();
  await seedConnection("gemini");
  let wire = "";
  globalThis.fetch = async (_url, init) => {
    wire = written ?? JSON.parse(String(init?.body)).tools[0].functionDeclarations[0].name;
    return upstream("gemini", stream, `[Tool call: ${wire}]\nArguments: {"city":"Oslo"}`, buffered);
  };
  const path = route === "chat" ? "/v1/chat/completions" : "/v1/messages";
  const schema = { type: "object", properties: { city: { type: "string" } } };
  const response = await ROUTES[route](
    new Request(`http://localhost${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODELS.gemini,
        max_tokens: 64,
        stream,
        messages: [{ role: "user", content: `synthetic ${route} ${stream} ${declared}` }],
        tools: [
          route === "chat"
            ? { type: "function", function: { name: declared, parameters: schema } }
            : { name: declared, input_schema: schema },
        ],
      }),
    }),
    undefined as never
  );
  assert.equal(response.status, 200);
  return readReply(await response.text()).called;
}

for (const [route, stream] of [
  ["chat", false],
  ["chat", true],
  ["messages", false],
] as Array<[Route, boolean]>) {
  const label = `${route}/${stream ? "stream" : "json"}`;
  test(`${label}: a shortened long name still becomes a call`, async () => {
    assert.equal(await runNamed(route, stream, LONG_NAME), true);
  });
  test(`${label}: a name in other casing still becomes a call`, async () => {
    assert.equal(await runNamed(route, stream, "Get_Weather", "get_weather"), true);
  });
}

for (const route of Object.keys(ROUTES) as Route[]) {
  test(`${route}/buffered: a shortened long name still becomes a call`, async () => {
    assert.equal(await runNamed(route, false, LONG_NAME, undefined, true), true);
  });
}

// A Responses request carries `input`, and its tools are flat.
for (const [stream, tools] of [false, true].flatMap((stream) =>
  (["declared", "none", "choice-none", "other"] as const).map((tools) => [stream, tools] as const)
)) {
  test(`responses/gemini/${stream ? "stream" : "json"}/bracket: ${tools}`, async () => {
    await resetStorage();
    await seedConnection("gemini");
    globalThis.fetch = async () => upstream("gemini", stream, FORMS.bracket);
    const name = tools === "other" ? "read_note" : "get_weather";
    const response = await responses.POST(
      new Request("http://localhost/v1/responses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: MODELS.gemini,
          stream,
          input: `synthetic responses turn ${stream} ${tools}`,
          ...(tools === "none"
            ? {}
            : { tools: [{ type: "function", name, parameters: { type: "object" } }] }),
          ...(tools === "choice-none" ? { tool_choice: "none" } : {}),
        }),
      })
    );
    assert.equal(response.status, 200);
    const raw = await response.text();
    const reply = readReply(raw.startsWith("event:") ? `\n${raw}` : raw);
    assert.equal(reply.called, tools === "declared");
    if (tools !== "declared") assert.match(raw, /Oslo/);
  });
}
