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
const CASES: Record<string, Case> = {
  "a request without tools": { tools: [], call: false },
  "a request that declares another tool": { tools: ["read_note"], call: false },
  "tool_choice none": { tools: ["get_weather"], none: true, call: false },
  "a declared tool": { tools: ["get_weather", "read_note"], call: true },
};

function streamOf(pieces: string[]) {
  const chunk = (delta: unknown, finish: string | null) => ({
    id: "chatcmpl-abc12345",
    object: "chat.completion.chunk",
    model: "gpt-4o-mini",
    choices: [{ index: 0, delta, finish_reason: finish }],
  });
  const events = [...pieces.map((content) => chunk({ content }, null)), chunk({}, "stop")];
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

async function messagesStream(pieces: string[], { tools, none }: Case) {
  globalThis.fetch = async () => streamOf(pieces);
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
  };
}

async function chatJson(text: string, { tools, none }: Case) {
  globalThis.fetch = async () => harness.buildOpenAIResponse(text);
  const declared = tools.map((name) => ({
    type: "function",
    function: { name, parameters: SCHEMA },
  }));
  const response = await chat.POST(request("chat/completions", false, declared, none && "none"));
  const { message } = (await response.json()).choices[0];
  return {
    calls: (message.tool_calls ?? []).map((call) => call.function.name),
    text: message.content ?? "",
  };
}

for (const [name, input] of Object.entries(CASES)) {
  for (const [form, block] of Object.entries({ DSML, Dots: DOTS })) {
    const whole = `See: ${block} Done.`;
    const expected = input.call
      ? { calls: ["get_weather"], text: "See:  Done." }
      : { calls: [], text: whole };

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
