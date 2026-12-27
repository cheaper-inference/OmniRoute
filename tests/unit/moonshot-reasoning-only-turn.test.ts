/**
 * A client that keeps history can send back an assistant turn that holds only reasoning. The
 * Moonshot API asks for the full history and accepts `content: ""` next to real
 * `reasoning_content`, but two steps used to remove the turn: the OpenAI-format filter in
 * translation and `fixToolPairs` right before the request is sent. These tests read the body that
 * leaves the executor, because a test that stops at translation misses the second step.
 */
import test from "node:test";
import assert from "node:assert/strict";

const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { fixToolPairs } = await import("../../open-sse/services/contextManager.ts");
const { NON_ANTHROPIC_THINKING_PLACEHOLDER } =
  await import("../../open-sse/utils/reasoningPlaceholder.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

type Message = Record<string, unknown>;

const THOUGHT = "Only thinking.";
const originalFetch = globalThis.fetch;

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  resetDbInstance();
});

const between = (assistant: Message): Message[] => [
  { role: "user", content: "question" },
  { role: "assistant", ...assistant },
  { role: "user", content: "go on" },
];

/** Translates and dispatches a request the way the chat route does; returns the raw sent body. */
async function sentBody(
  provider: string,
  model: string,
  messages: Message[],
  sourceFormat = "openai"
): Promise<string> {
  const translated = translateRequest(
    sourceFormat,
    "openai",
    model,
    { model, messages: structuredClone(messages), max_tokens: 64 },
    true,
    null,
    provider
  );
  let sent = "";
  globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) => {
    sent = String(init.body);
    return new Response("data: [DONE]\n\n", {
      status: 200,
      headers: { "Content-Type": "text/event-stream" },
    });
  }) as typeof fetch;

  const executor = await getExecutor(provider);
  await executor.execute({
    model,
    body: translated,
    stream: true,
    credentials: { apiKey: "test-key" },
    signal: null,
    log: null,
  } as unknown as Parameters<typeof executor.execute>[0]);

  assert.ok(sent, "the executor must have dispatched a request");
  return sent;
}

async function sentMessages(...args: Parameters<typeof sentBody>): Promise<Message[]> {
  return JSON.parse(await sentBody(...args)).messages;
}

const assistantTurns = (messages: Message[]) => messages.filter((m) => m.role === "assistant");

for (const [provider, model] of [
  ["kimi", "kimi-k3"],
  ["kimi", "kimi-k2.6"],
  ["moonshot", "kimi-k3"],
]) {
  test(`${provider}/${model}: a reasoning-only turn reaches the upstream with a blank string`, async () => {
    const messages = await sentMessages(
      provider,
      model,
      between({ content: "", reasoning_content: THOUGHT })
    );

    assert.deepEqual(
      messages.map((m) => m.role),
      ["user", "assistant", "user"]
    );
    assert.equal(messages[1].content, "");
    assert.equal(messages[1].reasoning_content, THOUGHT);
  });
}

test("content without visible text is sent as a blank string, never as an empty text part", async () => {
  const shapes: Message[] = [
    { content: null, reasoning_content: THOUGHT },
    { content: "  ", reasoning_content: THOUGHT },
    { content: [{ type: "text", text: "" }], reasoning_content: THOUGHT },
    { content: [{ type: "thinking", thinking: THOUGHT }] },
    { content: "", reasoning_content: THOUGHT, tool_calls: [] },
  ];
  for (const shape of shapes) {
    const label = JSON.stringify(shape);
    const [turn] = assistantTurns(await sentMessages("kimi", "kimi-k3", between(shape)));
    assert.ok(turn, label);
    assert.equal(turn.content, "", label);
    assert.equal(turn.reasoning_content, THOUGHT, label);
    assert.equal("tool_calls" in turn, false, label);
  }
});

// Moonshot reads `reasoning` as an alias and answers 400 "duplicate field" when both are present.
test("a kept turn carries its reasoning in one field only", async () => {
  const [turn] = assistantTurns(
    await sentMessages(
      "kimi",
      "kimi-k3",
      between({ content: "", reasoning: THOUGHT, reasoning_content: THOUGHT })
    )
  );
  assert.ok(turn);
  assert.equal(turn.content, "");
  assert.equal(turn.reasoning_content, THOUGHT);
  assert.equal("reasoning" in turn, false);
});

test("a Claude Messages client gets the same result", async () => {
  const [turn] = assistantTurns(
    await sentMessages(
      "kimi",
      "kimi-k3",
      between({ content: [{ type: "thinking", thinking: THOUGHT, signature: "sig" }] }),
      "claude"
    )
  );
  assert.ok(turn);
  assert.equal(turn.content, "");
  assert.equal(turn.reasoning_content, THOUGHT);
});

test("a turn with nothing real to replay is still dropped", async () => {
  const shapes: Message[] = [
    { content: "" },
    { content: "", reasoning_content: "" },
    { content: "", reasoning_content: "   " },
    { content: "", reasoning_content: NON_ANTHROPIC_THINKING_PLACEHOLDER },
  ];
  for (const shape of shapes) {
    const messages = await sentMessages("kimi", "kimi-k3", between(shape));
    assert.deepEqual(assistantTurns(messages), [], JSON.stringify(shape));
  }
});

test("the history never ends in a reasoning-only turn", async () => {
  const turn = { role: "assistant", content: "", reasoning_content: THOUGHT };
  const orphanResult = { role: "tool", tool_call_id: "call_gone", content: "found" };
  for (const tail of [[turn], [turn, turn], [turn, orphanResult]]) {
    const messages = await sentMessages("kimi", "kimi-k3", [
      { role: "user", content: "question" },
      ...tail,
    ]);
    assert.deepEqual(
      messages.map((m) => m.role),
      ["user"],
      JSON.stringify(tail.map((m) => m.role))
    );
  }
});

test("other targets send the same bytes as a history without the turn", async () => {
  const targets = [
    ["deepseek", "deepseek-v4-pro"],
    ["openai", "gpt-5.1"],
    ["xiaomi-mimo", "mimo-v2.5-pro"],
    ["fireworks", "accounts/fireworks/models/kimi-k3"],
    ["openrouter", "moonshotai/kimi-k3"],
    ["kimi", "moonshot-v1-8k"],
  ];
  const [question, , goOn] = between({});
  for (const [provider, model] of targets) {
    const history = between({ content: "", reasoning_content: THOUGHT });
    assert.equal(
      await sentBody(provider, model, history),
      await sentBody(provider, model, [question, goOn]),
      `${provider}/${model}`
    );
  }
});

test("a turn with reasoning and a tool call keeps its result next to it", async () => {
  const toolTurn = {
    role: "assistant",
    content: "",
    reasoning_content: "I need the tool.",
    tool_calls: [
      { id: "call_1", type: "function", function: { name: "lookup", arguments: '{"q":"x"}' } },
    ],
  };
  const toolResult = { role: "tool", tool_call_id: "call_1", content: "found" };
  const history: Message[] = [
    ...between({ content: "", reasoning_content: THOUGHT }),
    toolTurn,
    toolResult,
    { role: "user", content: "and now?" },
  ];

  assert.deepEqual(fixToolPairs(history, { keepReasoningOnlyTurns: true }), history);

  const messages = await sentMessages("kimi", "kimi-k3", history);
  assert.deepEqual(
    messages.map((m) => m.role),
    ["user", "assistant", "user", "assistant", "tool", "user"]
  );
  assert.equal(messages[3].reasoning_content, "I need the tool.");
  assert.deepEqual(messages[3].tool_calls, toolTurn.tool_calls);
  assert.equal(messages[4].tool_call_id, "call_1");
});

test("fixToolPairs keeps a reasoning-only turn only when the caller asks for it", () => {
  const history = between({ content: "", reasoning_content: THOUGHT });
  assert.equal(fixToolPairs(history).length, 2);
  assert.deepEqual(fixToolPairs(history, { keepReasoningOnlyTurns: true }), history);
});

test("a turn emptied by the orphan tool-call repair is dropped, with or without reasoning", () => {
  const history = between({
    content: "",
    reasoning_content: THOUGHT,
    tool_calls: [{ id: "call_1", type: "function", function: { name: "f", arguments: "{}" } }],
  });
  assert.equal(fixToolPairs(history, { keepReasoningOnlyTurns: true }).length, 2);
});
