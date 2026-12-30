import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("cmd-claude-fallback");
const { buildRequest, handleChat, resetStorage, seedConnection, settingsDb } = harness;
const originalFetch = globalThis.fetch;

test.beforeEach(async () => {
  await resetStorage();
  await seedConnection("command-code", { apiKey: "sk-test-0000" });
  // The error cases below end at the first error. With the default wait they would sleep 3 s three
  // times each and take the file past a 60 s limit.
  await settingsDb.updateSettings({
    resilienceSettings: { waitForCooldown: { enabled: false, maxRetries: 0, maxRetryWaitSec: 0 } },
  });
});
test.after(async () => {
  globalThis.fetch = originalFetch;
  await harness.cleanup();
});

const cliStream = [
  { type: "text-delta", text: "Hello from the fallback" },
  { type: "finish", finishReason: "stop", totalUsage: { inputTokens: 5, outputTokens: 4 } },
]
  .map((event) => `data: ${JSON.stringify(event)}\n\n`)
  .join("");

async function ask(stream: boolean) {
  const paths: string[] = [];
  globalThis.fetch = async (url) => {
    const { pathname } = new URL(String(url));
    paths.push(pathname);
    if (pathname === "/alpha/generate") {
      return new Response(cliStream, { headers: { "Content-Type": "text/event-stream" } });
    }
    return Response.json({ error: { message: "upgrade_required" } }, { status: 403 });
  };
  const response = await handleChat(
    buildRequest({
      url: "http://localhost/v1/messages",
      headers: { "anthropic-version": "2023-06-01" },
      body: {
        model: "command-code/claude-sonnet-4-6",
        max_tokens: 64,
        stream,
        messages: [{ role: "user", content: "Say hello." }],
      },
    })
  );
  const text = await response.text();
  assert.ok(paths.includes("/alpha/generate"), `fallback not used: ${paths.join(", ")}`);
  return { status: response.status, text };
}

test("a streamed Claude request on the CLI fallback gets a Claude stream", async () => {
  const { status, text } = await ask(true);

  assert.equal(status, 200, text);
  assert.doesNotMatch(text, /Invalid Claude SSE frame/);
  assert.match(text, /event: message_start/);
  assert.match(text, /Hello from the fallback/);
  assert.match(text, /event: message_stop/);
});

test("a non-stream Claude request on the CLI fallback gets a Claude message", async () => {
  const { status, text } = await ask(false);

  assert.equal(status, 200, text);
  const message = JSON.parse(text) as {
    type: string;
    content: Array<{ text?: string }>;
    stop_reason: string;
    usage: { input_tokens: number; output_tokens: number };
  };
  assert.equal(message.type, "message", text);
  assert.equal(message.content[0].text, "Hello from the fallback");
  assert.equal(message.stop_reason, "end_turn");
  assert.deepEqual([message.usage.input_tokens, message.usage.output_tokens], [5, 4]);
});

test("a non-stream Chat request on the fallback of a Claude model keeps its reply", async () => {
  globalThis.fetch = async (url) =>
    new URL(String(url)).pathname === "/alpha/generate"
      ? new Response(cliStream, { headers: { "Content-Type": "text/event-stream" } })
      : Response.json({ error: { message: "upgrade_required" } }, { status: 403 });

  const response = await handleChat(
    buildRequest({
      body: {
        model: "command-code/claude-sonnet-4-6",
        stream: false,
        messages: [{ role: "user", content: "Say hello." }],
      },
    })
  );
  const body = (await response.json()) as {
    choices: Array<{ message: { content: string }; finish_reason: string }>;
    usage: { prompt_tokens: number; completion_tokens: number };
  };

  assert.equal(body.choices[0].message.content, "Hello from the fallback");
  assert.equal(body.choices[0].finish_reason, "stop");
  assert.deepEqual([body.usage.prompt_tokens, body.usage.completion_tokens], [5, 4]);
});

test("a streamed Chat request on the fallback of a Claude model gets the reply", async () => {
  globalThis.fetch = async (url) =>
    new URL(String(url)).pathname === "/alpha/generate"
      ? new Response(cliStream, { headers: { "Content-Type": "text/event-stream" } })
      : Response.json({ error: { message: "upgrade_required" } }, { status: 403 });

  const response = await handleChat(
    buildRequest({
      body: {
        model: "command-code/claude-sonnet-4-6",
        stream: true,
        messages: [{ role: "user", content: "Say hello." }],
      },
    })
  );
  const text = await response.text();

  assert.doesNotMatch(text, /Invalid Claude SSE frame/);
  assert.match(text, /Hello from the fallback/);
  assert.match(text, /"finish_reason":"stop"/);
});

type CliEvent = Record<string, unknown>;

const lines = (events: CliEvent[]) =>
  events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join("");

const USAGE = { inputTokens: 5, outputTokens: 4 };
const TOOL_EVENTS: CliEvent[] = [
  { type: "reasoning-delta", text: "I need the weather." },
  { type: "text-delta", text: "Let me look." },
  { type: "tool-call", toolCallId: "toolu_one", toolName: "get_weather", input: { city: "Oslo" } },
  { type: "tool-call", toolCallId: "toolu_two", toolName: "get_weather", input: { city: "Rome" } },
  { type: "finish", finishReason: "tool-calls", totalUsage: USAGE },
];

/** The Messages endpoint refuses; `cli` answers as the CLI endpoint. */
function refuseThenAnswer(cli: () => Response) {
  globalThis.fetch = async (url) =>
    new URL(String(url)).pathname === "/alpha/generate"
      ? cli()
      : Response.json({ error: { message: "upgrade_required" } }, { status: 403 });
}

/** No tools are declared: only the translation of the answer is under test. */
async function askAs(path: "messages" | "chat/completions", stream: boolean) {
  const response = await handleChat(
    buildRequest({
      url: `http://localhost/v1/${path}`,
      headers: path === "messages" ? { "anthropic-version": "2023-06-01" } : {},
      body: {
        model: "command-code/claude-sonnet-4-6",
        max_tokens: 64,
        stream,
        messages: [{ role: "user", content: "Weather in Oslo and Rome?" }],
      },
    })
  );
  return { status: response.status, text: await response.text() };
}

const sseData = (text: string) =>
  text
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)));

test("tool calls arrive as whole tool_use blocks in a Claude stream", async () => {
  refuseThenAnswer(() => new Response(lines(TOOL_EVENTS)));
  const { status, text } = await askAs("messages", true);
  assert.equal(status, 200, text);

  // Each block: one start, its deltas, one stop. Tool blocks stay open until the finish event.
  const blocks: Array<{ type: string; id?: string; name?: string; json: string }> = [];
  const open = new Set<number>();
  let stopReason: string | undefined;
  const events = sseData(text);
  for (const event of events) {
    if (event.type === "content_block_start") {
      assert.equal(event.index, blocks.length, text);
      open.add(event.index);
      blocks.push({ ...event.content_block, json: "" });
    } else if (event.type === "content_block_delta") {
      assert.ok(open.has(event.index), text);
      blocks[event.index].json += event.delta.partial_json ?? "";
    } else if (event.type === "content_block_stop") {
      assert.ok(open.delete(event.index), text);
    } else if (event.type === "message_delta") {
      assert.equal(open.size, 0, "the message ends with an open block");
      stopReason = event.delta.stop_reason;
    }
  }

  assert.deepEqual(
    blocks.filter((b) => b.type === "tool_use").map((b) => [b.id, b.name, JSON.parse(b.json)]),
    [
      ["toolu_one", "get_weather", { city: "Oslo" }],
      ["toolu_two", "get_weather", { city: "Rome" }],
    ]
  );
  assert.equal(stopReason, "tool_use");
  assert.equal(events.at(-1).type, "message_stop");
});

test("tool calls arrive as tool_use blocks in a Claude message", async () => {
  refuseThenAnswer(() => new Response(lines(TOOL_EVENTS)));
  const { status, text } = await askAs("messages", false);
  assert.equal(status, 200, text);

  const message = JSON.parse(text);
  assert.equal(message.stop_reason, "tool_use", text);
  assert.deepEqual(
    message.content.filter((b: { type: string }) => b.type === "tool_use"),
    [
      { type: "tool_use", id: "toolu_one", name: "get_weather", input: { city: "Oslo" } },
      { type: "tool_use", id: "toolu_two", name: "get_weather", input: { city: "Rome" } },
    ]
  );
});

for (const stream of [false, true]) {
  test(`a Chat client of a Claude model keeps its tool calls (stream: ${stream})`, async () => {
    refuseThenAnswer(() => new Response(lines(TOOL_EVENTS)));
    const { status, text } = await askAs("chat/completions", stream);
    assert.equal(status, 200, text);

    type Call = { id?: string; function: { name?: string; arguments?: string } };
    const calls: Call[] = stream
      ? sseData(text).flatMap((chunk) => chunk.choices?.[0]?.delta?.tool_calls ?? [])
      : JSON.parse(text).choices[0].message.tool_calls;
    assert.deepEqual(
      calls.filter((c) => c.id).map((c) => [c.id, c.function.name]),
      [
        ["toolu_one", "get_weather"],
        ["toolu_two", "get_weather"],
      ],
      text
    );
    assert.equal(
      calls.map((c) => c.function.arguments ?? "").join(""),
      '{"city":"Oslo"}{"city":"Rome"}'
    );
    assert.match(text, /"finish_reason":"tool_calls"/);
  });
}

test("the answer carries no length or encoding header of the CLI answer", async () => {
  const { CommandCodeExecutor } = await import("../../open-sse/executors/commandCode.ts");
  for (const stream of [false, true]) {
    refuseThenAnswer(
      () =>
        new Response(cliStream, {
          headers: { "content-length": "7", "content-encoding": "gzip" },
        })
    );
    const { response } = await new CommandCodeExecutor().execute({
      model: "claude-sonnet-4-6",
      body: { max_tokens: 64, messages: [{ role: "user", content: "Say hello." }] },
      stream,
      credentials: { apiKey: "sk-test-0000" },
      clientResponseFormat: "claude",
    });
    assert.equal(response.headers.get("content-length"), null);
    assert.equal(response.headers.get("content-encoding"), null);
    assert.match(await response.text(), /"type":"message/);
  }
});

for (const stream of [false, true]) {
  test(`an error answer of the CLI endpoint stays an error (stream: ${stream})`, async () => {
    refuseThenAnswer(() =>
      Response.json({ error: { message: "slow down please" } }, { status: 429 })
    );
    const { status, text } = await askAs("messages", stream);
    assert.equal(status, 429, text);
    assert.match(text, /slow down please/);
  });

  test(`an error frame before any output keeps its status (stream: ${stream})`, async () => {
    refuseThenAnswer(
      () =>
        new Response(lines([{ type: "error", error: { statusCode: 402, message: "no credit" } }]))
    );
    const { status, text } = await askAs("messages", stream);
    assert.equal(status, 402, text);
  });

  test(`a cut before any output reaches the client is an error status (stream: ${stream})`, async () => {
    refuseThenAnswer(() => new Response(lines([{ type: "text-delta", text: "Half of an ans" }])));
    const { status, text } = await askAs("messages", stream);
    assert.match(text, /ended before a finish event/);
    // A stream may let its first frames out before it sees the cut. It then ends with an error
    // event and never with a normal stop.
    const failed =
      status >= 500 ||
      (stream &&
        status === 200 &&
        /event: error/.test(text) &&
        !/"stop_reason":"end_turn"/.test(text));
    assert.ok(failed, `${status} ${text}`);
  });
}

test("a CLI stream that is cut after output ends the Claude stream with an error", async () => {
  // The CLI stream is closed only after the client has read the first text.
  let cut = () => {};
  refuseThenAnswer(
    () =>
      new Response(
        new ReadableStream({
          start(controller) {
            const first = lines([{ type: "text-delta", text: "Half of an ans" }]);
            controller.enqueue(new TextEncoder().encode(first));
            cut = () => controller.close();
          },
        })
      )
  );
  const response = await handleChat(
    buildRequest({
      url: "http://localhost/v1/messages",
      headers: { "anthropic-version": "2023-06-01" },
      body: {
        model: "command-code/claude-sonnet-4-6",
        max_tokens: 64,
        stream: true,
        messages: [{ role: "user", content: "Say hello." }],
      },
    })
  );
  assert.equal(response.status, 200);
  const reader = response.body!.getReader();
  const decoder = new TextDecoder();
  let text = "";
  let closed = false;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    text += decoder.decode(value, { stream: true });
    if (!closed && text.includes("Half of an ans")) {
      closed = true;
      cut();
    }
  }

  assert.ok(closed, text);
  assert.match(text, /event: error[^]*ended before a finish event/);
  assert.doesNotMatch(text, /"stop_reason":"end_turn"/);
});

const CACHE_USAGE: CliEvent[] = [
  { type: "text-delta", text: "ok" },
  {
    type: "finish",
    finishReason: "stop",
    totalUsage: {
      inputTokens: 100,
      outputTokens: 20,
      inputTokenDetails: { cacheReadTokens: 60, cacheWriteTokens: 30 },
      outputTokenDetails: { reasoningTokens: 7 },
    },
  },
];

test("a non-stream Chat client keeps the usage that the CLI endpoint reports", async () => {
  refuseThenAnswer(() => new Response(lines(CACHE_USAGE)));
  const { status, text } = await askAs("chat/completions", false);
  assert.equal(status, 200, text);
  const { usage } = JSON.parse(text);
  assert.equal(usage.prompt_tokens, 100, text);
  assert.equal(usage.completion_tokens_details.reasoning_tokens, 7, text);
});

test("a Claude client gets the input count without the cached part", async () => {
  refuseThenAnswer(() => new Response(lines(CACHE_USAGE)));
  const { status, text } = await askAs("messages", false);
  assert.equal(status, 200, text);
  const { usage } = JSON.parse(text);
  assert.deepEqual(
    [usage.input_tokens, usage.cache_read_input_tokens, usage.cache_creation_input_tokens],
    [10, 60, 30]
  );
});

test("a streamed Responses request on the fallback of a Claude model completes", async () => {
  refuseThenAnswer(() => new Response(cliStream));
  const response = await handleChat(
    buildRequest({
      url: "http://localhost/v1/responses",
      body: { model: "command-code/claude-sonnet-4-6", stream: true, input: "Say hello." },
    })
  );
  const text = await response.text();

  assert.match(text, /Hello from the fallback/);
  assert.match(text, /event: response\.completed/);
});
