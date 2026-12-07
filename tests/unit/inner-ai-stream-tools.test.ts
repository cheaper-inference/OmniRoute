import test from "node:test";
import assert from "node:assert/strict";

const { InnerAiExecutor } = await import("../../open-sse/executors/inner-ai.ts");

type Frame = Record<string, unknown>;

const TOKEN = "fake-inner-token user@example.com";
const TOOLS = [
  {
    type: "function",
    function: {
      name: "get_weather",
      parameters: { type: "object", properties: { city: { type: "string" } } },
    },
  },
];

const sse = (frames: Frame[]) => frames.map((f) => `data: ${JSON.stringify(f)}\n\n`).join("");

// Stub the three Inner.ai endpoints; `chat` is the body of the chat SSE answer.
async function run(chat: Frame[], { stream = true, tools = true } = {}) {
  const original = globalThis.fetch;
  globalThis.fetch = (async (url: string) => {
    const u = String(url);
    if (u.includes("users/profile")) return Response.json({ email: "user@example.com" });
    if (u.includes("ai_models")) return Response.json([{ id: "m1", llm_model: "gpt-4o" }]);
    return new Response(sse(chat), {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    });
  }) as typeof fetch;
  try {
    const body = {
      model: "gpt-4o",
      stream,
      ...(tools ? { tools: TOOLS } : {}),
      messages: [{ role: "user", content: "weather in Paris" }],
    };
    const result = await new InnerAiExecutor().execute({
      model: "gpt-4o",
      body,
      stream,
      credentials: { apiKey: TOKEN },
      signal: null,
    } as never);
    return { status: result.response.status, text: await result.response.text() };
  } finally {
    globalThis.fetch = original;
  }
}

type Choice = {
  delta: {
    content?: string;
    tool_calls?: Array<{ function: { name: string; arguments: string } }>;
  };
  finish_reason: string | null;
};

const choicesOf = (text: string): Choice[] =>
  text
    .split("\n")
    .filter((l) => l.startsWith("data: ") && !l.includes("[DONE]"))
    .map((l) => JSON.parse(l.slice(6)).choices[0]);

const TOOL_TEXT = '<tool>{"name":"get_weather","arguments":{"city":"Paris"}}</tool>';

test("stream + tools: a <tool> block in the answer becomes a tool_calls delta", async () => {
  const { status, text } = await run([
    { type: "text", item: TOOL_TEXT },
    { type: "end_stream", item: "end" },
  ]);
  assert.equal(status, 200);
  const choices = choicesOf(text);
  const calls = choices.flatMap((c) => c.delta.tool_calls ?? []);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].function.name, "get_weather");
  assert.deepEqual(JSON.parse(calls[0].function.arguments), { city: "Paris" });
  assert.deepEqual(choices.map((c) => c.finish_reason).filter(Boolean), ["tool_calls"]);
  assert.ok(!text.includes("<tool>"), "the raw <tool> text must not reach the client");
});

test("stream + tools: a plain answer still streams as content and ends with stop", async () => {
  const { text } = await run([
    { type: "text", item: "It is " },
    { type: "text", item: "sunny." },
    { type: "end_stream", item: "end" },
  ]);
  const choices = choicesOf(text);
  assert.equal(choices.map((c) => c.delta.content ?? "").join(""), "It is sunny.");
  assert.deepEqual(choices.map((c) => c.finish_reason).filter(Boolean), ["stop"]);
});

test("stream + tools: a credits error answers with its HTTP status, as the JSON path does", async () => {
  const { status, text } = await run([{ type: "missing_credits", item: "x" }]);
  assert.equal(status, 429);
  assert.match(text, /not enough credits/);
});

test("stream without tools still passes text through unchanged", async () => {
  const { text } = await run(
    [
      { type: "text", item: "hi" },
      { type: "end_stream", item: "end" },
    ],
    { tools: false }
  );
  const choices = choicesOf(text);
  assert.equal(choices.map((c) => c.delta.content ?? "").join(""), "hi");
});

test("JSON + tools still returns a tool_calls message", async () => {
  const { text } = await run(
    [
      { type: "text", item: TOOL_TEXT },
      { type: "end_stream", item: "end" },
    ],
    { stream: false }
  );
  const choice = JSON.parse(text).choices[0];
  assert.equal(choice.finish_reason, "tool_calls");
  assert.equal(choice.message.tool_calls[0].function.name, "get_weather");
});
