// What ChatGPT Web keeps when a conversation and its tools do not fit in one prompt.
import assert from "node:assert/strict";
import { test } from "node:test";

import { claudeToOpenAIRequest } from "../../open-sse/translator/request/claude-to-openai.ts";
import { prepareChatGptWebBrowserRequest } from "../../open-sse/utils/chatgptWebExecutorAdapter.ts";

const budgetTools = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    type: "function",
    function: {
      name: `budget_tool_${String(index).padStart(3, "0")}`,
      description: "Performs one workspace operation cleanly. ".repeat(5).slice(0, 200),
      parameters: {
        type: "object",
        properties: { path: { type: "string" }, mode: { type: "string" } },
        required: ["path"],
      },
    },
  }));
const countCompleteTools = (prompt: string, tools: ReturnType<typeof budgetTools>) =>
  tools.filter(({ function: fn }) => {
    const start = prompt.search(new RegExp(`\\n- ${fn.name}[:\\n]`));
    if (start < 0) return false;
    const next = prompt.indexOf("\n- budget_tool_", start + 1);
    const entry = prompt.slice(start, next < 0 ? undefined : next);
    return entry.includes(`\n  parameters: ${JSON.stringify(fn.parameters)}`);
  }).length;
const history = (count: number, size: number) =>
  Array.from({ length: count }, (_, index) => ({
    role: index % 2 === 0 ? "assistant" : "user",
    content: `history-${index} ${"z".repeat(size)}`,
  }));
const listedTools = (prompt: string) => prompt.match(/\n- budget_tool_\d+[:\n]/g)?.length ?? 0;

test("cuts the original request only when it does not fit beside the latest one", () => {
  const original = `ORIGINAL-START ${"o".repeat(18_000)} ORIGINAL-END`;
  const roomy = prepareChatGptWebBrowserRequest("gpt-6", {
    messages: [
      { role: "user", content: original },
      ...history(2, 5_000),
      { role: "user", content: "LATEST-REQUEST" },
    ],
  });
  assert.ok(roomy.prompt.includes(original), "there was room for the whole request");
  assert.match(roomy.prompt, /LATEST-REQUEST/);
  assert.match(roomy.prompt, /original request above is preserved/i);

  const latest = `LATEST-START ${"l".repeat(12_000)} LATEST-END`;
  const tight = prepareChatGptWebBrowserRequest("gpt-6", {
    messages: [
      { role: "user", content: original },
      ...history(2, 5_000),
      { role: "user", content: latest },
    ],
  });
  assert.ok(tight.prompt.length <= 24_000, `prompt was ${tight.prompt.length} chars`);
  assert.ok(tight.prompt.includes(latest), "the latest request comes first");
  assert.match(tight.prompt, /ORIGINAL-START[\s\S]*trimmed \d+ chars[\s\S]*ORIGINAL-END/);
  assert.doesNotMatch(tight.prompt, /original request above is preserved/i);
});

test("keeps every tool definition in a long conversation when the short list fits", () => {
  const tools = budgetTools(80);
  const prepared = prepareChatGptWebBrowserRequest("gpt-6", {
    tools,
    messages: [
      { role: "user", content: "ORIGINAL-TASK" },
      ...history(30, 1_000),
      { role: "user", content: "LATEST-REQUEST" },
    ],
  });
  assert.ok(prepared.prompt.length <= 24_000, `prompt was ${prepared.prompt.length} chars`);
  assert.equal(countCompleteTools(prepared.prompt, tools), 80);
  assert.match(prepared.prompt, /ORIGINAL-TASK/);
  assert.match(prepared.prompt, /LATEST-REQUEST/);
});

test("gives up tool descriptions before definitions when the latest request is long", () => {
  const tools = budgetTools(64);
  const latest = `LATEST-START ${"l".repeat(12_000)} LATEST-END`;
  const prepared = prepareChatGptWebBrowserRequest("gpt-6", {
    tools,
    messages: [
      { role: "user", content: "ORIGINAL-TASK" },
      ...history(4, 1_000),
      { role: "user", content: latest },
    ],
  });
  assert.ok(prepared.prompt.length <= 24_000, `prompt was ${prepared.prompt.length} chars`);
  assert.ok(prepared.prompt.includes(latest), "the latest request must reach the model whole");
  assert.equal(countCompleteTools(prepared.prompt, tools), 64);
  assert.match(prepared.prompt, /ORIGINAL-TASK/);
});

test("leaves tool definitions out whole and keeps the one the client requires", () => {
  const tools = budgetTools(300);
  const prepared = prepareChatGptWebBrowserRequest("gpt-6", {
    tools,
    tool_choice: { type: "function", function: { name: "budget_tool_299" } },
    messages: [
      { role: "user", content: "ORIGINAL-TASK" },
      ...history(30, 1_000),
      { role: "user", content: "LATEST-REQUEST" },
    ],
  });
  assert.ok(prepared.prompt.length <= 24_000, `prompt was ${prepared.prompt.length} chars`);
  const complete = countCompleteTools(prepared.prompt, tools);
  assert.ok(complete > 80, `only ${complete} definitions were kept`);
  assert.equal(listedTools(prepared.prompt), complete, "a definition was cut in the middle");
  assert.match(prepared.prompt, /\n- budget_tool_299\n/);
  assert.ok(prepared.prompt.includes(`(${300 - complete} more tools did not fit in this prompt)`));
  assert.match(prepared.prompt, /"_nonce": "/);
  assert.match(prepared.prompt, /LATEST-REQUEST/);
});

test("shortens the tool list before it cuts a long latest request", () => {
  const tools = budgetTools(100);
  const latest = `LATEST-START ${"l".repeat(15_000)} LATEST-END`;
  for (const before of [[], [{ role: "system", content: "RULES" }]]) {
    const prepared = prepareChatGptWebBrowserRequest("gpt-6", {
      tools,
      messages: [...before, { role: "user", content: latest }],
    });
    assert.ok(prepared.prompt.length <= 24_000, `prompt was ${prepared.prompt.length} chars`);
    assert.ok(prepared.prompt.includes(latest), "the latest request must reach the model whole");
    assert.match(prepared.prompt, /"_nonce": "/);
    const complete = countCompleteTools(prepared.prompt, tools);
    assert.ok(complete > 15 && complete < 100, `${complete} complete definitions`);
    assert.equal(listedTools(prepared.prompt), complete, "no definition may be cut in the middle");
  }
});

test("keeps the tool list its share when older protected messages are long", () => {
  const tools = budgetTools(200);
  const prepared = prepareChatGptWebBrowserRequest("gpt-6", {
    tools,
    messages: [
      { role: "user", content: "o".repeat(18_000) },
      { role: "assistant", content: "working on it" },
      { role: "user", content: "LATEST-REQUEST" },
      { role: "tool", tool_call_id: "call_1", content: "t".repeat(20_000) },
    ],
  });
  assert.ok(prepared.prompt.length <= 24_000, `prompt was ${prepared.prompt.length} chars`);
  assert.match(prepared.prompt, /LATEST-REQUEST/);
  const complete = countCompleteTools(prepared.prompt, tools);
  assert.ok(complete >= 50, `only ${complete} complete tool definitions`);
});

test("gives the tool list the space that whole messages leave free", () => {
  const tools = budgetTools(200);
  const prepared = prepareChatGptWebBrowserRequest("gpt-6", {
    tools,
    messages: [
      { role: "assistant", content: "a".repeat(9_000) },
      { role: "user", content: "LATEST-REQUEST" },
    ],
  });
  assert.ok(prepared.prompt.length <= 24_000, `prompt was ${prepared.prompt.length} chars`);
  assert.ok(prepared.prompt.length > 23_500, `only ${prepared.prompt.length} chars were used`);
  assert.match(prepared.prompt, /LATEST-REQUEST/);
});

test("keeps the person's latest request when a huge tool result follows it", () => {
  const request = `REQUEST-START ${"r".repeat(3_000)} REQUEST-END`;
  const prepared = prepareChatGptWebBrowserRequest("gpt-6", {
    tools: budgetTools(9),
    messages: [
      { role: "user", content: "ORIGINAL-TASK" },
      ...history(6, 1_000),
      { role: "user", content: request },
      { role: "assistant", content: "Reading the file." },
      { role: "tool", tool_call_id: "c1", content: `RESULT-START ${"t".repeat(40_000)}` },
    ],
  });
  assert.ok(prepared.prompt.length <= 24_000, `prompt was ${prepared.prompt.length} chars`);
  assert.ok(prepared.prompt.includes(request), "the request must reach the model whole");
  assert.match(prepared.prompt, /RESULT-START t{9000}/);
  assert.match(prepared.prompt, /ORIGINAL-TASK/);
});

const IMAGE_PART = {
  type: "image_url",
  image_url: { url: "data:image/png;base64,iVBORw0KGgo=" },
};
const toolRequest = (...ids: string[]) => ({
  role: "assistant",
  content: null,
  tool_calls: ids.map((id) => ({
    id,
    type: "function",
    function: { name: "budget_tool_1", arguments: `{"path":"${id}.txt"}` },
  })),
});
const toolResult = (id: string, size: number) => ({
  role: "tool",
  tool_call_id: id,
  content: `RESULT-${id}-START ${"t".repeat(size)} RESULT-${id}-END`,
});
const marked = (name: string, size: number) => ({
  role: "user",
  content: `${name}-START ${"m".repeat(size)} ${name}-END`,
});
/** Which of these messages reached the prompt whole. */
const wholeMessages = (prompt: string, messages: Array<{ content: unknown }>) =>
  messages.map(({ content }) => typeof content === "string" && prompt.includes(content));

// What follows the tool call in each shape is what the format translators really send.
const stepShapes: Array<[string, string[], unknown[]]> = [
  ["the tool returned an image", ["a"], [{ role: "user", content: [IMAGE_PART] }]],
  ["the client adds a reminder to the tool result", ["b"], [marked("REMINDER", 400)]],
  ["one turn called three tools", ["c", "d", "e"], []],
];
for (const [shape, ids, after] of stepShapes) {
  test(`keeps the latest request and the tool results when ${shape}`, () => {
    for (const count of [0, 64, 100]) {
      const request = marked("REQUEST", 300);
      const results = ids.map((id) => toolResult(id, 1_900));
      const { prompt } = prepareChatGptWebBrowserRequest("gpt-6", {
        tools: budgetTools(count),
        messages: [
          marked("ORIGINAL", 15_000),
          ...history(6, 1_200),
          request,
          toolRequest(...ids),
          ...results,
          ...after,
        ],
      });
      assert.ok(prompt.length <= 24_000, `prompt was ${prompt.length} chars`);
      assert.deepEqual(
        wholeMessages(prompt, [request, ...results]),
        [true, ...ids.map(() => true)],
        `${count} tools`
      );
      for (const id of ids) assert.ok(prompt.includes(`Assistant tool request (${id})`));
      assert.match(prompt, /ORIGINAL-START/);
    }
  });
}

/** A conversation in Claude format, as the real translator hands it to this adapter. */
const fromClaude = (messages: unknown[]) =>
  (
    claudeToOpenAIRequest("gpt-6", { max_tokens: 100, messages }, false) as {
      messages: Array<{ role: string; content: string }>;
    }
  ).messages;
const claudeResult = (id: string, size: number, reminder?: string) => [
  { role: "assistant", content: [{ type: "tool_use", id, name: "budget_tool_1", input: {} }] },
  {
    role: "user",
    content: [
      { type: "tool_result", tool_use_id: id, content: toolResult(id, size).content },
      ...(reminder ? [{ type: "text", text: reminder }] : []),
    ],
  },
];
/** Claude Code sends hook output as a system message, and the translator turns it into a user one. */
const hook = (size: number) => ({ ...marked("HOOK", size), role: "system" });

for (const [shape, after, kept] of [
  ["a hook follows it", [hook(400)], ["HOOK"]],
  ["a hook and a tool step follow it", [hook(400), ...claudeResult("a", 300)], ["HOOK"]],
  [
    "a reminder and a hook follow the tool result",
    [...claudeResult("a", 1_900, marked("REMINDER", 400).content), hook(400)],
    ["REMINDER", "HOOK"],
  ],
] as Array<[string, unknown[], string[]]>) {
  test(`keeps the latest request when ${shape}`, () => {
    for (const count of [0, 40, 100]) {
      for (const size of [300, 8_000]) {
        const request = marked("REQUEST", size);
        const { prompt } = prepareChatGptWebBrowserRequest("gpt-6", {
          tools: budgetTools(count),
          messages: fromClaude([
            marked("ORIGINAL", 15_000),
            { role: "assistant", content: "done" },
            request,
            ...after,
          ]),
        });
        const label = `${count} tools, request of ${size}`;
        assert.ok(prompt.length <= 24_000, `prompt was ${prompt.length} chars`);
        assert.ok(prompt.includes(request.content), label);
        for (const name of kept)
          assert.match(prompt, new RegExp(`${name}-START m+ ${name}-END`), label);
        if (after.length > 1) assert.match(prompt, /RESULT-a-START t+ RESULT-a-END/, label);
        assert.match(prompt, /ORIGINAL-START/, label);
      }
    }
  });
}

test("keeps the latest request whole before or after a longer text in the same row", () => {
  const request = marked("REQUEST", 5_000);
  const context = marked("CONTEXT", 25_000);
  for (const row of [
    [request, context],
    [context, request],
  ]) {
    for (const before of [[], [marked("ORIGINAL", 300), { role: "assistant", content: "done" }]]) {
      const tools = budgetTools(64);
      const { prompt } = prepareChatGptWebBrowserRequest("gpt-6", {
        tools,
        messages: [...before, ...row],
      });
      assert.ok(prompt.length <= 24_000, `prompt was ${prompt.length} chars`);
      assert.deepEqual(wholeMessages(prompt, [request]), [true]);
      assert.match(prompt, /CONTEXT-START m{1500}[\s\S]* CONTEXT-END/);
      assert.equal(countCompleteTools(prompt, tools), 64, "the list keeps its share");
    }
  }
});

test("keeps a long latest request whole beside a short text in the same row", () => {
  const row = [marked("REQUEST", 9_000), marked("CONTEXT", 400)];
  const { prompt } = prepareChatGptWebBrowserRequest("gpt-6", {
    tools: budgetTools(100),
    messages: [marked("ORIGINAL", 18_000), { role: "assistant", content: "done" }, ...row],
  });
  assert.ok(prompt.length <= 24_000, `prompt was ${prompt.length} chars`);
  assert.deepEqual(wholeMessages(prompt, row), [true, true]);
});

test("keeps the first and the newest texts of a long row of user messages", () => {
  const row = Array.from({ length: 30 }, (_, index) => marked(`NOTE${index}`, 1_500));
  const { prompt } = prepareChatGptWebBrowserRequest("gpt-6", {
    tools: budgetTools(20),
    messages: [marked("ORIGINAL", 300), { role: "assistant", content: "done" }, ...row],
  });
  assert.ok(prompt.length <= 24_000, `prompt was ${prompt.length} chars`);
  assert.deepEqual(wholeMessages(prompt, [row[0], ...row.slice(-3)]), [true, true, true, true]);
  assert.doesNotMatch(prompt, /trimmed \d+ chars/, "no text is left in pieces");
});

test("shortens a long tool list, not a small one, before it drops older messages", () => {
  const messages = [
    marked("ORIGINAL", 2_000),
    ...history(25, 1_200),
    { role: "user", content: "LATEST-REQUEST" },
  ];
  const beside = (count: number) => {
    const tools = budgetTools(count);
    const { prompt } = prepareChatGptWebBrowserRequest("gpt-6", { tools, messages });
    assert.ok(prompt.length <= 24_000, `prompt was ${prompt.length} chars`);
    assert.equal(countCompleteTools(prompt, tools), count);
    return {
      older: prompt.match(/history-\d+ z{1200}/g)?.length ?? 0,
      longDescriptions: prompt.split(tools[0].function.description.trim()).length - 1,
    };
  };
  const [small, long] = [beside(20), beside(40)];
  assert.equal(small.longDescriptions, 20);
  assert.ok(small.older < 25, "older messages were dropped");
  assert.ok(long.older >= 9, `${long.older} older messages beside 40 tools`);
});

test("keeps a request typed over a tool result while later steps bring reminders", () => {
  for (const steps of [["b"], ["b", "c", "d"], ["b", "c", "d", "e", "f"]]) {
    const typed = marked("TYPED", 3_000);
    const messages = fromClaude([
      marked("ORIGINAL", 15_000),
      { role: "assistant", content: "done" },
      marked("EARLIER", 300),
      ...claudeResult("a", 200, typed.content),
      ...steps.flatMap((id) => claudeResult(id, 1_500, marked(`REMINDER-${id}`, 400).content)),
    ]);
    for (const count of [0, 64, 100]) {
      const { prompt } = prepareChatGptWebBrowserRequest("gpt-6", {
        tools: budgetTools(count),
        messages,
      });
      const shape = `${steps.length} steps, ${count} tools`;
      assert.ok(prompt.length <= 24_000, `prompt was ${prompt.length} chars`);
      assert.match(prompt, /TYPED-START[\s\S]* TYPED-END/, shape);
      assert.match(prompt, /EARLIER-START[\s\S]* EARLIER-END/, shape);
      assert.ok(prompt.includes(`RESULT-${steps.at(-1)}-START`), shape);
    }
  }
});

test("does not let a long run of reminders take the space of the newest result", () => {
  const steps = Array.from({ length: 16 }, (_, index) => `s${index}`);
  const result = toolResult("last", 8_000).content;
  const { prompt } = prepareChatGptWebBrowserRequest("gpt-6", {
    messages: fromClaude([
      marked("ORIGINAL", 2_000),
      { role: "assistant", content: "done" },
      marked("REQUEST", 8_000),
      ...steps.flatMap((id) => claudeResult(id, 100, marked(`REMINDER-${id}`, 700).content)),
      ...claudeResult("last", 8_000),
    ]),
  });
  assert.ok(prompt.length <= 24_000, `prompt was ${prompt.length} chars`);
  assert.ok(prompt.includes(result), "the newest result must reach the model whole");
});

test("keeps a request typed over a tool result together with the one before it", () => {
  const earlier = marked("EARLIER", 300);
  const typed = marked("TYPED", 9_000);
  const { prompt } = prepareChatGptWebBrowserRequest("gpt-6", {
    tools: budgetTools(100),
    messages: [
      marked("ORIGINAL", 18_000),
      { role: "assistant", content: "done" },
      earlier,
      toolRequest("a"),
      toolResult("a", 200),
      typed,
      toolRequest("b"),
      toolResult("b", 3_000),
    ],
  });
  assert.ok(prompt.length <= 24_000, `prompt was ${prompt.length} chars`);
  assert.deepEqual(wholeMessages(prompt, [earlier]), [true]);
  assert.match(prompt, /TYPED-START m{3000}[\s\S]* TYPED-END/);
  assert.match(prompt, /RESULT-b-START/);
});

test("keeps the earlier steps of the turn before the end of a long original request", () => {
  const steps = ["a", "b", "c", "d"].map((id) => toolResult(id, 1_500));
  const { prompt } = prepareChatGptWebBrowserRequest("gpt-6", {
    messages: [
      marked("ORIGINAL", 18_000),
      ...history(3, 2_600),
      marked("REQUEST", 300),
      ...steps.flatMap((step) => [toolRequest(step.tool_call_id), step]),
    ],
  });
  assert.ok(prompt.length <= 24_000, `prompt was ${prompt.length} chars`);
  assert.deepEqual(wholeMessages(prompt, steps), [true, true, true, true]);
  assert.match(prompt, /REQUEST-START m{300} REQUEST-END/);
  assert.match(prompt, /ORIGINAL-START m{9000}[\s\S]*trimmed \d+ chars[\s\S]*ORIGINAL-END/);
});

test("keeps the earlier steps of the turn before a longer tool list", () => {
  const steps = ["a", "b", "c"].map((id) => toolResult(id, 3_000));
  const request = marked("REQUEST", 300);
  const tools = budgetTools(100);
  const { prompt } = prepareChatGptWebBrowserRequest("gpt-6", {
    tools,
    messages: [
      marked("ORIGINAL", 2_000),
      { role: "assistant", content: "done" },
      request,
      ...steps.flatMap((step) => [toolRequest(step.tool_call_id), step]),
    ],
  });
  assert.ok(prompt.length <= 24_000, `prompt was ${prompt.length} chars`);
  assert.deepEqual(wholeMessages(prompt, [request, ...steps]), [true, true, true, true]);
  const complete = countCompleteTools(prompt, tools);
  assert.ok(complete >= 60, `only ${complete} complete tool definitions`);
});

test("keeps a short original request whole when the turn has many earlier steps", () => {
  const original = marked("ORIGINAL", 2_000);
  const { prompt } = prepareChatGptWebBrowserRequest("gpt-6", {
    tools: budgetTools(100),
    messages: [
      original,
      { role: "assistant", content: "done" },
      marked("REQUEST", 300),
      ...[..."abcdefgh"].flatMap((id) => [toolRequest(id), toolResult(id, 1_500)]),
    ],
  });
  assert.ok(prompt.length <= 24_000, `prompt was ${prompt.length} chars`);
  assert.deepEqual(wholeMessages(prompt, [original]), [true]);
});

test("does not take space from the tool result for a long tool call", () => {
  const result = toolResult("a", 14_000);
  const call = toolRequest("a");
  call.tool_calls[0].function.arguments = JSON.stringify({ text: "w".repeat(20_000) });
  const { prompt } = prepareChatGptWebBrowserRequest("gpt-6", {
    messages: [marked("REQUEST", 300), call, result],
  });
  assert.ok(prompt.length <= 24_000, `prompt was ${prompt.length} chars`);
  assert.deepEqual(wholeMessages(prompt, [result]), [true]);
});

test("keeps the tool list and most of the request when two long texts come in a row", () => {
  const tools = budgetTools(100);
  const request = marked("REQUEST", 10_000);
  const { prompt } = prepareChatGptWebBrowserRequest("gpt-6", {
    tools,
    messages: [
      { role: "user", content: "ORIGINAL-TASK" },
      { role: "assistant", content: "done" },
      marked("BEFORE", 8_000),
      request,
    ],
  });
  assert.ok(prompt.length <= 24_000, `prompt was ${prompt.length} chars`);
  assert.match(prompt, /BEFORE-START m{8000} BEFORE-END/);
  assert.match(prompt, /REQUEST-START m{4000}[\s\S]*trimmed \d+ chars[\s\S]* REQUEST-END/);
  const complete = countCompleteTools(prompt, tools);
  assert.ok(complete >= 50, `only ${complete} complete tool definitions`);
});

test("keeps the newest results whole when pieces of all of them would be too short", () => {
  const ids = Array.from({ length: 100 }, (_, index) => `r${index}`);
  const results = ids.map((id) => toolResult(id, 400));
  const request = marked("REQUEST", 200);
  const { prompt } = prepareChatGptWebBrowserRequest(
    "gpt-6",
    { messages: [request, toolRequest(...ids), ...results] },
    { CHATGPT_WEB_MAX_PROMPT_CHARS: "4000" }
  );
  assert.ok(prompt.length <= 4_000, `prompt was ${prompt.length} chars`);
  assert.deepEqual(wholeMessages(prompt, [request, ...results.slice(-3)]), [
    true,
    true,
    true,
    true,
  ]);
});

test("keeps a long latest request whole beside other long protected messages", () => {
  const request = marked("REQUEST", 10_000);
  for (const [count, result] of [
    [100, 0],
    [0, 20_000],
    [100, 20_000],
  ]) {
    const tools = budgetTools(count);
    const { prompt } = prepareChatGptWebBrowserRequest("gpt-6", {
      tools,
      messages: [
        marked("ORIGINAL", 18_000),
        { role: "assistant", content: "done" },
        request,
        ...(result ? [toolRequest("a"), toolResult("a", result)] : []),
      ],
    });
    const label = `${count} tools, result of ${result}`;
    assert.ok(prompt.length <= 24_000, `prompt was ${prompt.length} chars, ${label}`);
    assert.deepEqual(wholeMessages(prompt, [request]), [true], label);
    assert.match(prompt, /ORIGINAL-START/, label);
    if (result) {
      const kept = prompt.match(/t{100,}/g)?.join("").length ?? 0;
      assert.match(prompt, /RESULT-a-START t{100}/, label);
      assert.ok(kept >= (count ? 6_000 : 9_000), `${label}: ${kept} chars kept`);
      assert.ok(prompt.includes("Assistant tool request (a)"), label);
    }
    if (count) assert.ok(countCompleteTools(prompt, tools) >= 15, label);
  }
});

test("keeps the latest message at every limit the variable accepts", () => {
  const tools = budgetTools(60);
  for (const limit of [4_000, 5_000, 6_500, 7_700, 12_000, 24_000]) {
    const prepared = prepareChatGptWebBrowserRequest(
      "gpt-6",
      {
        tools,
        messages: [
          { role: "user", content: "ORIGINAL-TASK" },
          ...history(10, 1_000),
          { role: "user", content: `LATEST-START ${"l".repeat(700)} LATEST-END` },
        ],
      },
      { CHATGPT_WEB_MAX_PROMPT_CHARS: String(limit) }
    );
    const { prompt } = prepared;
    assert.ok(prompt.length <= limit, `${prompt.length} chars at limit ${limit}`);
    assert.match(prompt, /LATEST-START l{700} LATEST-END/, `limit ${limit}`);
    assert.match(prompt, /ORIGINAL-TASK/, `limit ${limit}`);
    const complete = countCompleteTools(prompt, tools);
    assert.ok(complete > 0, `no tool definition at limit ${limit}`);
    assert.equal(listedTools(prompt), complete, `cut definition at limit ${limit}`);
  }
});

test("trims a lone message that leaves no room for the smallest tool list", () => {
  const tools = budgetTools(40);
  const prepared = prepareChatGptWebBrowserRequest("gpt-6", {
    tools,
    messages: [{ role: "user", content: `LONE-START ${"w".repeat(22_000)} LONE-END` }],
  });
  assert.ok(prepared.prompt.length <= 24_000, `prompt was ${prepared.prompt.length} chars`);
  const complete = countCompleteTools(prepared.prompt, tools);
  assert.ok(complete >= 10, `only ${complete} complete tool definitions`);
  assert.equal(listedTools(prepared.prompt), complete, "no definition may be cut in the middle");
  assert.match(prepared.prompt, /"_nonce": "/);
  assert.match(prepared.prompt, /LONE-START w{8000}/);
  assert.match(prepared.prompt, /LONE-END/);
  assert.equal(prepared.compacted, true);
});

test("sends a conversation without tools whole when it is exactly at the limit", () => {
  const latest = "\n\nUser:\nLATEST-REQUEST";
  const opening = "User:\n";
  const reply = "\n\nAssistant:\nREPLY";
  const first = "o".repeat(24_000 - opening.length - reply.length - latest.length);
  const prepare = (extra: string) =>
    prepareChatGptWebBrowserRequest("gpt-6", {
      messages: [
        { role: "user", content: first + extra },
        { role: "assistant", content: "REPLY" },
        { role: "user", content: "LATEST-REQUEST" },
      ],
    });
  const whole = prepare("");
  assert.equal(whole.prompt, `${opening}${first}${reply}${latest}`);
  assert.equal(whole.prompt.length, 24_000);
  assert.equal(whole.compacted, undefined);
  const over = prepare("o");
  assert.ok(over.prompt.length <= 24_000, `prompt was ${over.prompt.length} chars`);
  assert.equal(over.compacted, true);
});
