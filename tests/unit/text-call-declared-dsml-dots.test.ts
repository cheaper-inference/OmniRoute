// A DSML or Dots call written as text is a call only when the request declares that tool and its
// tool_choice allows one. Otherwise the client gets the text, whole and in its place.
import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("text-call-declared-dsml-dots");
const chat = await import("../../src/app/api/v1/chat/completions/route.ts");
const messages = await import("../../src/app/api/v1/messages/route.ts");

test.before(async () => {
  await harness.resetStorage();
  await harness.seedConnection("openai");
});
test.after(harness.cleanup);

const DSML = "<｜DSML｜:get_weather>\n<city>Oslo</city>\n</｜DSML｜:get_weather>";
const DOTS =
  '<dots_function_call><invoke name="get_weather"><parameter name="city">Oslo</parameter></invoke></dots_function_call>';
const SCHEMA = { type: "object", properties: { city: { type: "string" } } };

type Case = { tools: string[]; none?: boolean; call: boolean };
type Ending = { finish?: string; native?: boolean };
const CASES: Record<string, Case> = {
  "a request without tools": { tools: [], call: false },
  "a request that declares another tool": { tools: ["read_note"], call: false },
  "tool_choice none": { tools: ["get_weather"], none: true, call: false },
  "a declared tool": { tools: ["get_weather", "read_note"], call: true },
};

const NATIVE = [
  {
    index: 0,
    id: "call_12345678",
    type: "function",
    function: { name: "read_note", arguments: "{}" },
  },
];

function streamOf(pieces: string[], { finish = "stop", native }: Ending = {}) {
  const chunk = (delta: unknown, finish: string | null) => ({
    id: "chatcmpl-abc12345",
    object: "chat.completion.chunk",
    model: "gpt-4o-mini",
    choices: [{ index: 0, delta, finish_reason: finish }],
  });
  const events = [
    ...pieces.map((content) => chunk({ content }, null)),
    ...(native ? [chunk({ tool_calls: NATIVE }, null)] : []),
    chunk({}, finish),
  ];
  return new Response(
    events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join("") + "data: [DONE]\n\n",
    { headers: { "Content-Type": "text/event-stream" } }
  );
}

let turn = 0;
function request(path: string, stream: boolean, tools: unknown[], choice: unknown) {
  return new Request(`http://localhost/v1/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "openai/gpt-4o-mini",
      max_tokens: 64,
      stream,
      messages: [{ role: "user", content: `synthetic turn ${++turn}` }],
      ...(tools.length > 0 ? { tools } : {}),
      ...(choice ? { tool_choice: choice } : {}),
    }),
  });
}

async function messagesStream(pieces: string[], { tools, none }: Omit<Case, "call">, end?: Ending) {
  globalThis.fetch = async () => streamOf(pieces, end);
  const declared = tools.map((name) => ({ name, input_schema: SCHEMA }));
  const response = await messages.POST(
    request("messages", true, declared, none && { type: "none" }),
    undefined as never
  );
  const events = (await response.text())
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)));
  return {
    calls: events.flatMap((event) =>
      event.content_block?.type === "tool_use" ? [event.content_block.name] : []
    ),
    text: events.map((event) => event.delta?.text ?? "").join(""),
    stop: events.find((event) => event.type === "message_delta")?.delta.stop_reason,
  };
}

async function chatJson(text: string, { tools, none }: Omit<Case, "call">, end: Ending = {}) {
  globalThis.fetch = async () =>
    Response.json({
      id: "chatcmpl-abc12345",
      object: "chat.completion",
      model: "gpt-4o-mini",
      choices: [
        {
          index: 0,
          message: {
            role: "assistant",
            content: text,
            ...(end.native ? { tool_calls: NATIVE } : {}),
          },
          finish_reason: end.finish ?? "stop",
        },
      ],
    });
  const declared = tools.map((name) => ({
    type: "function",
    function: { name, parameters: SCHEMA },
  }));
  const response = await chat.POST(request("chat/completions", false, declared, none && "none"));
  const { message, finish_reason: stop } = (await response.json()).choices[0];
  return {
    calls: (message.tool_calls ?? []).map((call) => call.function.name),
    text: message.content ?? "",
    stop,
  };
}

for (const [name, input] of Object.entries(CASES)) {
  for (const [form, block] of Object.entries({ DSML, Dots: DOTS })) {
    const whole = `See: ${block} Done.`;
    const expected = input.call
      ? { calls: ["get_weather"], text: "See:  Done.", stop: "tool_use" }
      : { calls: [], text: whole, stop: "end_turn" };

    test(`Messages stream, ${form} text, ${name}`, async () => {
      const middle = whole.indexOf("weather");
      const pieces = [whole.slice(0, middle), whole.slice(middle)];
      assert.deepEqual(await messagesStream(pieces, input), expected);
    });
  }

  test(`Chat without streaming, Dots text, ${name}`, async () => {
    const reply = await chatJson(`See: ${DOTS} Done.`, input);
    assert.deepEqual(reply.calls, input.call ? ["get_weather"] : []);
    assert.equal(reply.text, input.call ? "See:  Done." : `See: ${DOTS} Done.`);
  });
}

const INVOKE = '<invoke name="get_weather"><parameter name="city">Oslo</parameter></invoke>';
const MARKER = '[Tool call: get_weather]\nArguments: {"city":"Oslo"}';
const OTHER = { tools: ["read_note"] };
const NO_CALL = { finish: "tool_calls" };

// A client that reads "the turn stops for a tool" and finds no call waits forever.
for (const [form, block] of Object.entries({ DSML, Dots: DOTS, invoke: INVOKE })) {
  for (const [name, input] of Object.entries({
    "another tool": OTHER,
    "no tools": { tools: [] },
  })) {
    test(`Messages stream ends the turn when the only call is a refused ${form} text, ${name}`, async () => {
      const reply = await messagesStream([`See: ${block} Done.`], input, NO_CALL);
      assert.deepEqual(reply, { calls: [], text: `See: ${block} Done.`, stop: "end_turn" });
    });
  }

  test(`Messages stream keeps the other endings next to a refused ${form} text`, async () => {
    const stopOf = async (end: Ending) => (await messagesStream([block], OTHER, end)).stop;
    assert.equal(await stopOf({ finish: "length" }), "max_tokens");
    assert.equal(await stopOf({ finish: "content_filter" }), "refusal");
    const mixed = await messagesStream([block], OTHER, { finish: "tool_calls", native: true });
    assert.deepEqual(mixed, { calls: ["read_note"], text: block, stop: "tool_use" });
  });
}

for (const [form, block] of Object.entries({ Dots: DOTS, marker: MARKER })) {
  for (const [name, input] of Object.entries({
    "another tool": OTHER,
    "no tools": { tools: [] },
  })) {
    test(`Chat without streaming ends the turn when the only call is a refused ${form} text, ${name}`, async () => {
      const reply = await chatJson(`See: ${block}`, input, NO_CALL);
      assert.deepEqual(reply, { calls: [], text: `See: ${block}`, stop: "stop" });
    });
  }

  test(`Chat without streaming keeps the other endings next to a refused ${form} text`, async () => {
    for (const finish of ["length", "content_filter"]) {
      assert.equal((await chatJson(block, OTHER, { finish })).stop, finish);
    }
    const mixed = await chatJson(block, OTHER, { finish: "tool_calls", native: true });
    assert.deepEqual(mixed, { calls: ["read_note"], text: block, stop: "tool_calls" });
  });
}

const refused = (inner: string) => ({
  DSML: `<｜DSML｜:send_mail>\n<body>${inner}</body>\n</｜DSML｜:send_mail>`,
  Dots: `<dots_function_call><invoke name="send_mail"><parameter name="body">${inner}</parameter></invoke></dots_function_call>`,
});
const WEATHER = { tools: ["get_weather"] };

for (const [form, block] of Object.entries({ Dots: DOTS, invoke: INVOKE })) {
  test(`Messages stream does not take a permitted ${form} call out of a refused DSML block`, async () => {
    const whole = `See: ${refused(block).DSML} Done.`;
    const reply = await messagesStream([whole], WEATHER);
    assert.deepEqual(reply, { calls: [], text: whole, stop: "end_turn" });
  });
}

const jsonCall = (city: string) =>
  `<tool_call>${JSON.stringify({ name: "get_weather", arguments: { city } })}</tool_call>`;

test("Messages stream still reads the permitted calls around a refused DSML block", async () => {
  const block = refused("Hi").DSML;
  const reply = await messagesStream([`${jsonCall("Oslo")} ${block} ${jsonCall("Rome")}`], WEATHER);
  assert.deepEqual(reply, {
    calls: ["get_weather", "get_weather"],
    text: ` ${block} `,
    stop: "tool_use",
  });
});

test("Messages stream keeps a refused DSML block inside the argument of a permitted call", async () => {
  const block = refused("Hi").DSML.replaceAll("\n", "");
  globalThis.fetch = async () => streamOf([jsonCall(block)]);
  const tools = [{ name: "get_weather", input_schema: SCHEMA }];
  const response = await messages.POST(request("messages", true, tools, null), undefined as never);
  const body = await response.text();
  assert.ok(body.includes(JSON.stringify({ city: block })), body);
});

test("Chat without streaming keeps a refused Dots block that has a marker call inside", async () => {
  const whole = `See: ${refused(MARKER).Dots} Done.`;
  const reply = await chatJson(whole, WEATHER);
  assert.deepEqual(reply, { calls: [], text: whole, stop: "stop" });
});

test("Chat without streaming keeps a refused marker that is not a readable call", async () => {
  const quoted = JSON.stringify({ body: MARKER });
  for (const end of [quoted, '{"body":"Hi"}\nDone.', '{"body":']) {
    const whole = `See:\n[Tool call: send_mail]\nArguments: ${end}`;
    const reply = await chatJson(whole, WEATHER, NO_CALL);
    assert.deepEqual(reply, { calls: [], text: whole, stop: "stop" });
  }
});

test("Chat without streaming reads a long run of unclosed markers in linear time", async () => {
  const whole = "[Tool call: ".repeat(12_000).trim();
  const start = performance.now();
  const reply = await chatJson(whole, WEATHER, NO_CALL);
  const elapsed = performance.now() - start;
  assert.equal(reply.text, whole);
  assert.ok(elapsed < 3000, `${Math.round(elapsed)} ms`);
});

test("Chat without streaming reads a permitted marker call next to a refused Dots block", async () => {
  const block = refused("Hi").Dots;
  for (const whole of [`${block}\n${MARKER}`, `${MARKER}\n${block}`]) {
    const reply = await chatJson(whole, WEATHER);
    assert.deepEqual(reply, { calls: ["get_weather"], text: block, stop: "tool_calls" });
  }
});
