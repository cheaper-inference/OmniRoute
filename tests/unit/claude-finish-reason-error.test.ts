import test from "node:test";
import assert from "node:assert/strict";

await import("../../open-sse/translator/bootstrap.ts");
const { openaiToClaudeResponse } =
  await import("../../open-sse/translator/response/openai-to-claude.ts");
const { createChatPipelineHarness } = await import("../integration/_chatPipelineHarness.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const harness = await createChatPipelineHarness("claude-finish-error");
const messagesRoute = await import("../../src/app/api/v1/messages/route.ts");
const { getProviderConnectionById } = await import("../../src/lib/db/providers.ts");
const originalFetch = globalThis.fetch;

type Event = Record<string, unknown> & { type?: string; delta?: Record<string, unknown> };

const chunk = (delta: object, finish: string | null) => ({
  id: "chatcmpl-1",
  object: "chat.completion.chunk",
  model: "gpt-4o-mini",
  choices: [{ index: 0, delta, finish_reason: finish }],
});

function stream(finish: string) {
  const state: Record<string, unknown> = {
    messageStartSent: false,
    nextBlockIndex: 0,
    toolCalls: new Map(),
    thinkingBlockStarted: false,
    textBlockStarted: false,
    textBlockClosed: false,
  };
  const events: Event[] = [];
  for (const item of [
    chunk({ role: "assistant", content: "Half of an answer" }, null),
    chunk({}, finish),
    null,
  ]) {
    events.push(...((openaiToClaudeResponse(item, state) as Event[] | null) ?? []));
  }
  return { events, state };
}

test("Claude stream: a Chat finish_reason error ends the turn with an error event", () => {
  const { events, state } = stream("error");
  const types = events.map((event) => event.type);
  assert.equal(types.filter((type) => type === "error").length, 1, JSON.stringify(types));
  assert.equal(types.includes("message_stop"), false, JSON.stringify(types));
  assert.equal(
    events.some((event) => event.delta?.stop_reason === "end_turn"),
    false
  );
  assert.equal((state.upstreamError as { status?: number })?.status, 502);
  assert.equal(types.at(-1), "error");
});

test("Claude stream: the text sent before the error is kept and its block is closed", () => {
  const { events } = stream("error");
  const types = events.map((event) => event.type);
  assert.ok(types.indexOf("content_block_stop") < types.indexOf("error"), JSON.stringify(types));
  assert.ok(events.some((event) => event.delta?.text === "Half of an answer"));
});

test("Claude stream: a normal finish still ends with end_turn and message_stop", () => {
  const { events, state } = stream("stop");
  assert.equal(
    events.some((event) => event.delta?.stop_reason === "end_turn"),
    true
  );
  assert.equal(events.at(-1)?.type, "message_stop");
  assert.equal(state.upstreamError, undefined);
});

async function throughPipeline(finish: string) {
  const statuses: number[] = [];
  const failures: string[] = [];
  const wire = [chunk({ role: "assistant", content: "Half of an answer" }, null), chunk({}, finish)]
    .map((item) => `data: ${JSON.stringify(item)}\n\n`)
    .join("");
  const input = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(wire));
      controller.close();
    },
  });
  const transform = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.OPENAI,
    sourceFormat: FORMATS.CLAUDE,
    clientResponseFormat: FORMATS.CLAUDE,
    model: "gpt-4o-mini",
    provider: "openai",
    pendingRequestId: false,
    onComplete: (x) => {
      statuses.push(x.status);
    },
    onFailure: (x) => {
      failures.push(String(x.code));
      return true;
    },
  });
  let output = "";
  const reader = input.pipeThrough(transform).getReader();
  try {
    for (;;) {
      const item = await reader.read();
      if (item.done) break;
      output += new TextDecoder().decode(item.value);
    }
  } catch {
    // The failure path may error the readable side after the queued frames.
  }
  const types = [...output.matchAll(/^data: (\{.*\})$/gm)].map(
    (match) => (JSON.parse(match[1]) as { type?: string }).type
  );
  return { statuses, failures, types };
}

test("Claude stream through the pipeline: finish_reason error is one error and a failed call", async () => {
  const { statuses, failures, types } = await throughPipeline("error");
  assert.equal(types.filter((type) => type === "error").length, 1, JSON.stringify(types));
  assert.equal(types.includes("message_stop"), false, JSON.stringify(types));
  assert.deepEqual(statuses, [502]);
  assert.deepEqual(failures, ["upstream_response_failed"]);
});

test("Claude stream through the pipeline: finish_reason stop is a complete turn", async () => {
  const { statuses, failures, types } = await throughPipeline("stop");
  assert.equal(types.includes("error"), false, JSON.stringify(types));
  assert.equal(types.at(-1), "message_stop");
  assert.deepEqual(statuses, [200]);
  assert.deepEqual(failures, []);
});

const completion = (finish: string) => ({
  id: "chatcmpl-nonstream",
  object: "chat.completion",
  model: "gpt-4o-mini",
  choices: [
    {
      index: 0,
      message: { role: "assistant", content: "Half of an answer" },
      finish_reason: finish,
    },
  ],
  usage: { prompt_tokens: 10, completion_tokens: 5, total_tokens: 15 },
});

async function postMessages(
  finish: string,
  upstream = () =>
    new Response(JSON.stringify(completion(finish)), {
      headers: { "Content-Type": "application/json" },
    })
) {
  await harness.resetStorage();
  const { id } = await harness.seedConnection("openai", {
    apiKey: ["sk", "test", "0000"].join("-"),
  });
  let sends = 0;
  globalThis.fetch = (async () => {
    sends += 1;
    return upstream();
  }) as typeof fetch;
  const response = await messagesRoute.POST(
    harness.buildRequest({
      url: "http://localhost/v1/messages",
      headers: { "x-omniroute-no-cache": "true" },
      body: {
        model: "openai/gpt-4o-mini",
        max_tokens: 100,
        stream: false,
        messages: [{ role: "user", content: "Tell me" }],
      },
    })
  );
  const body = await response.json();
  const connection = await getProviderConnectionById(id);
  return { status: response.status, body, sends, connection };
}

test.after(async () => {
  globalThis.fetch = originalFetch;
  await harness.cleanup();
});

test("Claude non-stream: a Chat finish_reason error fails the call with a 502", async () => {
  const { status, body } = await postMessages("error");
  assert.equal(status, 502, JSON.stringify(body));
  assert.equal(body.stop_reason, undefined);
  assert.equal(body.content, undefined);
});

test("Claude non-stream: a finish_reason error is sent once and keeps the connection in use", async () => {
  const { sends, connection } = await postMessages("error");
  assert.equal(sends, 1);
  assert.equal(connection?.testStatus, "active");
  assert.ok(!connection?.rateLimitedUntil);
  assert.ok(!connection?.lastError);
});

for (const [finish, stopReason] of [
  ["stop", "end_turn"],
  ["length", "max_tokens"],
] as const) {
  test(`Claude non-stream: finish_reason ${finish} stays a successful call`, async () => {
    const { status, body } = await postMessages(finish);
    assert.equal(status, 200, JSON.stringify(body));
    assert.equal(body.stop_reason, stopReason);
  });
}

// A provider can answer a non-stream request with an event stream, which is buffered first.
const toolCall = {
  index: 0,
  id: "call_1",
  type: "function",
  function: { name: "read_file", arguments: '{"path":"a"}' },
};
const bufferedToolCall = (finish: string) => () =>
  new Response(
    [chunk({ role: "assistant", content: null, tool_calls: [toolCall] }, null), chunk({}, finish)]
      .map((item) => `data: ${JSON.stringify(item)}\n\n`)
      .join("") + "data: [DONE]\n\n",
    { headers: { "Content-Type": "text/event-stream" } }
  );

test("Claude non-stream, event-stream reply: a tool call with finish_reason error fails with a 502", async () => {
  const { status, body, sends } = await postMessages("error", bufferedToolCall("error"));
  assert.equal(status, 502, JSON.stringify(body));
  assert.equal(body.content, undefined);
  assert.equal(sends, 1);
});

test("Claude non-stream, event-stream reply: a finished tool call is still a tool_use turn", async () => {
  const { status, body } = await postMessages("stop", bufferedToolCall("stop"));
  assert.equal(status, 200, JSON.stringify(body));
  assert.equal(body.stop_reason, "tool_use");
  assert.equal(body.content[0].name, "read_file");
});

test("Chat non-stream, event-stream reply: a tool call with finish_reason error keeps tool_calls", async () => {
  await harness.resetStorage();
  await harness.seedConnection("openai");
  globalThis.fetch = (async () => bufferedToolCall("error")()) as typeof fetch;
  const response = await harness.handleChat(
    harness.buildRequest({
      url: "http://localhost/v1/chat/completions",
      headers: { "x-omniroute-no-cache": "true" },
      body: {
        model: "openai/gpt-4o-mini",
        stream: false,
        messages: [{ role: "user", content: "Read a" }],
      },
    })
  );
  const body = await response.json();
  assert.equal(response.status, 200, JSON.stringify(body));
  assert.equal(body.choices[0].finish_reason, "tool_calls");
  assert.equal(body.choices[0].message.tool_calls[0].function.name, "read_file");
});
