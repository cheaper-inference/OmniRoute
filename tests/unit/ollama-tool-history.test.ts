import assert from "node:assert/strict";
import test from "node:test";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";
import { compressContext } from "../../open-sse/services/contextManager.ts";
import { ensureToolCallIds } from "../../open-sse/translator/helpers/toolCallHelper.ts";
import { translateOllamaChatRequest } from "../../open-sse/utils/ollamaRequest.ts";

const harness = await createChatPipelineHarness("ollama-tool-history");
const { handleChat, buildRequest, resetStorage, seedConnection, buildOpenAIResponse } = harness;

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

const call = (name: string, args: Record<string, unknown>) => ({
  function: { name, arguments: args },
});
const result = (tool_name: string, content: string) => ({ role: "tool", tool_name, content });

type SentMessage = {
  role: string;
  content?: unknown;
  tool_call_id?: string;
  tool_calls?: Array<{ id: string; type: string; function: { name: string; arguments: string } }>;
};

/** Tool name -> result text, read from the ids the way a provider reads them. */
function resultsByTool(messages: SentMessage[]): Record<string, unknown> {
  const names = new Map(
    messages.flatMap(({ tool_calls }) =>
      (tool_calls ?? []).map(({ id, function: fn }) => [id, fn.name] as const)
    )
  );
  return Object.fromEntries(
    messages
      .filter(({ role }) => role === "tool")
      .map(({ tool_call_id, content }) => [names.get(tool_call_id ?? ""), content])
  );
}

const parallelHistory = [
  { role: "user", content: "How is the weather in Tokyo?" },
  {
    role: "assistant",
    content: "",
    tool_calls: [
      call("get_temperature", { city: "Tokyo" }),
      call("get_conditions", { city: "Tokyo" }),
    ],
  },
  result("get_conditions", "Sunny"),
  result("get_temperature", "18°C"),
];

test("Ollama tool results reach the provider on the call that tool_name names", async () => {
  await seedConnection("openai", { apiKey: "sk-test" });
  const bodies: Array<{ messages: SentMessage[] }> = [];
  globalThis.fetch = async (_url, init) => {
    bodies.push(JSON.parse(String((init as RequestInit)?.body ?? "{}")));
    return buildOpenAIResponse("Sunny, 18 degrees.", "gpt-4o-mini");
  };

  const response = await handleChat(
    buildRequest({
      url: "http://localhost/v1/api/chat",
      body: {
        model: "openai/gpt-4o-mini",
        stream: false,
        messages: parallelHistory,
      },
    })
  );

  assert.equal(response.status, 200, await response.clone().text());
  assert.equal(bodies.length, 1);
  const { messages } = bodies[0];
  assert.deepEqual(resultsByTool(messages), { get_conditions: "Sunny", get_temperature: "18°C" });
  assert.equal(messages[1].tool_calls?.[0].function.arguments, '{"city":"Tokyo"}');
  assert.ok(messages.every((message) => !Object.hasOwn(message, "tool_name")));
});

test("Ollama tool history reaches Ollama Cloud on its native endpoint", async () => {
  await seedConnection("ollama-cloud", { apiKey: "test-key" });
  const sent: Array<{ url: string; body: { messages: Array<Record<string, unknown>> } }> = [];
  globalThis.fetch = async (url, init) => {
    sent.push({ url: String(url), body: JSON.parse(String((init as RequestInit)?.body)) });
    return Response.json({
      model: "gpt-oss:20b",
      message: { role: "assistant", content: "Sunny, 18 degrees." },
      done: true,
      done_reason: "stop",
    });
  };

  const response = await handleChat(
    buildRequest({
      url: "http://localhost/v1/api/chat",
      body: { model: "ollama-cloud/gpt-oss:20b", stream: false, messages: parallelHistory },
    })
  );

  assert.deepEqual(
    sent.map(({ url }) => url),
    ["https://ollama.com/api/chat"]
  );
  assert.equal(response.status, 200, await response.clone().text());
  assert.deepEqual(sent[0].body.messages.slice(2), [
    { role: "tool", content: "Sunny", tool_name: "get_conditions" },
    { role: "tool", content: "18°C", tool_name: "get_temperature" },
  ]);
});

const thinking = "I need both tools.";
for (const { model, url, answer, sent } of [
  {
    model: "deepseek/deepseek-v4-pro",
    url: "https://api.deepseek.com/chat/completions",
    answer: () => buildOpenAIResponse("Sunny, 18 degrees."),
    sent: { reasoning_content: thinking },
  },
  {
    model: "ollama-cloud/deepseek-v4-pro",
    url: "https://ollama.com/api/chat",
    answer: () => Response.json({ message: { role: "assistant", content: "Sunny." }, done: true }),
    sent: { thinking },
  },
  {
    // Mistral refuses unknown message fields, and reasoning_content too.
    model: "mistral/mistral-large-latest",
    url: "https://api.mistral.ai/v1/chat/completions",
    answer: () => buildOpenAIResponse("Sunny, 18 degrees."),
    sent: {},
  },
]) {
  test(`the thinking of an Ollama tool turn is sent the way ${model} takes it`, async () => {
    await seedConnection(model.split("/")[0], { apiKey: "test-key" });
    const requests: Array<{ url: string; message: Record<string, unknown> }> = [];
    globalThis.fetch = async (input, init) => {
      const { messages } = JSON.parse(String((init as RequestInit)?.body));
      requests.push({ url: String(input), message: messages[1] });
      return answer();
    };

    const [question, turn, ...results] = parallelHistory;
    const response = await handleChat(
      buildRequest({
        url: "http://localhost/v1/api/chat",
        body: { model, stream: false, messages: [question, { ...turn, thinking }, ...results] },
      })
    );

    assert.equal(response.status, 200, await response.clone().text());
    assert.equal(requests.length, 1);
    assert.equal(requests[0].url, url);
    const { role: _role, content: _content, tool_calls, ...reasoning } = requests[0].message;
    assert.equal((tool_calls as unknown[]).length, 2);
    assert.deepEqual(reasoning, sent);
  });
}

const gheCopilot = {
  copilotToken: "test-token",
  copilotTokenExpiresAt: 4102444800,
  copilotApiUrl: "https://copilot-api.example.com",
};
for (const { model, providerSpecificData } of [
  { model: "github/gpt-5.6-sol" },
  { model: "ghe-copilot/gpt-5.4", providerSpecificData: gheCopilot },
  { model: "cheaperinference/gpt-5.5" },
  { model: "perplexity-agent/openai/gpt-5.6-sol" },
]) {
  test(`the thinking of an Ollama tool turn is not sent to ${model} on /responses`, async () => {
    await seedConnection(model.split("/")[0], { apiKey: "test-key", providerSpecificData });
    const inputs: Array<Array<{ type: string }>> = [];
    globalThis.fetch = async (_url, init) => {
      inputs.push(JSON.parse(String((init as RequestInit)?.body)).input);
      return Response.json({
        object: "response",
        status: "completed",
        output: [
          {
            type: "message",
            role: "assistant",
            content: [{ type: "output_text", text: "Sunny." }],
          },
        ],
      });
    };

    const [question, turn, ...results] = parallelHistory;
    const response = await handleChat(
      buildRequest({
        url: "http://localhost/v1/api/chat",
        body: { model, stream: false, messages: [question, { ...turn, thinking }, ...results] },
      })
    );

    assert.equal(response.status, 200, await response.clone().text());
    assert.deepEqual(
      inputs.map((input) => input.map(({ type }) => type)),
      [
        [
          "message",
          "function_call",
          "function_call",
          "function_call_output",
          "function_call_output",
        ],
      ]
    );
  });
}

test("Ollama thinking is dropped when it is empty or the message already has reasoning", () => {
  const answer = { role: "assistant", content: "Sunny." };

  for (const [message, translated] of [
    [
      { ...answer, thinking: "Hm." },
      { ...answer, reasoning_content: "Hm." },
    ],
    [
      { ...answer, thinking: "Hm.", reasoning_content: "" },
      { ...answer, reasoning_content: "Hm." },
    ],
    [
      { ...answer, thinking: "Hm.", reasoning_content: " " },
      { ...answer, reasoning_content: "Hm." },
    ],
    [{ ...answer, thinking: "" }, answer],
    [{ ...answer, thinking: null }, answer],
    [
      { ...answer, thinking: "Hm.", reasoning_content: "Kept." },
      { ...answer, reasoning_content: "Kept." },
    ],
    [
      { ...answer, thinking: "Hm.", reasoning: "Kept." },
      { ...answer, reasoning: "Kept." },
    ],
  ]) {
    const original = structuredClone(message);
    assert.deepEqual(translateOllamaChatRequest({ messages: [message] }).messages, [translated]);
    assert.deepEqual(message, original);
  }
});

/** The `tool_call_id` of every tool result after translation. */
function resultIds(messages: unknown[]): unknown[] {
  const translated = translateOllamaChatRequest({ messages }).messages as SentMessage[];
  return translated.filter(({ role }) => role === "tool").map(({ tool_call_id }) => tool_call_id);
}

test("results of the same tool are linked in call order, within their own turn", () => {
  const turn = [
    { role: "assistant", tool_calls: [call("search", { q: "a" }), call("search", { q: "b" })] },
    result("search", "A"),
    result("search", "B"),
  ];

  assert.deepEqual(resultIds([...turn, ...turn]), [
    "call_ollama_0_0",
    "call_ollama_0_1",
    "call_ollama_3_0",
    "call_ollama_3_1",
  ]);
});

test("ids sent by the client are kept, and a call they answer is not used again", () => {
  const tool_calls = ["first", "second"].map((id) => ({ id, ...call("search", {}) }));
  const named = result("search", "A");

  for (const [answers, ids] of [
    [
      [{ role: "tool", tool_call_id: "first" }, named],
      ["first", "second"],
    ],
    [
      [{ role: "tool", tool_call_id: "second" }, named],
      ["second", "first"],
    ],
    [
      [named, { ...named, tool_call_id: "first" }],
      ["second", "first"],
    ],
  ]) {
    assert.deepEqual(resultIds([{ role: "assistant", tool_calls }, ...answers]), ids);
  }
});

test("a turn whose results do not all name a call only loses tool_name", () => {
  const unnamed = { role: "tool", content: "A" };

  for (const answers of [
    [unnamed, unnamed],
    [unnamed, result("search", "B")],
    [result("unknown", "A"), result("search", "B")],
    [result("search", "A"), result("search", "B"), result("search", "C")],
  ]) {
    const messages = [
      { role: "assistant", content: "", tool_calls: [call("search", {}), call("search", {})] },
      ...answers,
    ];
    const original = structuredClone(messages);

    assert.deepEqual(translateOllamaChatRequest({ messages }).messages, [
      messages[0],
      ...answers.map(({ role, content }) => ({ role, content })),
    ]);
    assert.deepEqual(messages, original);
  }
});

test("an id that is neither text nor a number leaves its turn unlinked", () => {
  const id = { toString: 1 };
  const search = call("search", {});

  for (const [tool_calls, answer] of [
    [[{ id, ...search }], result("search", "A")],
    [[search], { ...result("search", "A"), tool_call_id: id }],
  ]) {
    const { tool_name: _toolName, ...sent } = answer as Record<string, unknown>;
    const turn = { role: "assistant", tool_calls };

    assert.deepEqual(translateOllamaChatRequest({ messages: [turn, answer] }).messages, [
      turn,
      sent,
    ]);
  }
});

test("a long history keeps its calls and results when it is compacted", () => {
  const unnamed = (_name: string, content: string) => ({ role: "tool", content });

  for (const answer of [result, unnamed]) {
    const messages = Array.from({ length: 12 }, (_, turn) => [
      { role: "user", content: `Question ${turn} ${"word ".repeat(700)}` },
      { role: "assistant", content: "", tool_calls: [call("x", { turn }), call("y", { turn })] },
      answer("x", `X${turn}`),
      answer("y", `Y${turn}`),
      { role: "assistant", content: `Answer ${turn}` },
    ]).flat();

    const { body, compressed } = compressContext(translateOllamaChatRequest({ messages }), {
      maxTokens: 6000,
    });
    assert.equal(compressed, true);
    const sent = ensureToolCallIds(body as { messages: SentMessage[] }).messages;
    const callIds = sent.flatMap(({ tool_calls }) => tool_calls ?? []).map(({ id }) => id);
    assert.ok(callIds.length > 0);
    assert.deepEqual(
      sent.filter(({ role }) => role === "tool").map(({ tool_call_id }) => tool_call_id),
      callIds
    );
  }
});
