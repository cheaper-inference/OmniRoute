// #24121 — A Chat-downgraded `tool_search` call came back to Codex as a plain
// `function_call` (with `response.function_call_arguments.*` events), which Codex's
// ToolSearchHandler rejects outright — the discovery turn died and later turns replayed
// the poisoned shape. The response translator now emits Codex's native client-executed
// `tool_search_call` item (object arguments, no name, no function_call_arguments.* events,
// mirroring the vendored codex-chatgpt-web bridge), and the request translator replays
// `tool_search_call` + result items as a real assistant tool call + tool message instead
// of dropping them (the model then re-issued tool_search forever) or throwing
// (unhandled `tool_search_output`).
import test from "node:test";
import assert from "node:assert/strict";

const { openaiToOpenAIResponsesResponse } = await import(
  "../../open-sse/translator/response/openai-responses.ts"
);
const { openaiResponsesToOpenAIRequest } = await import(
  "../../open-sse/translator/request/openai-responses.ts"
);

const CLIENT_TOOLS = [
  {
    type: "tool_search",
    name: "tool_search",
    description: "Search for additional deferred tools by query",
    execution: "client",
  },
];

function responseState() {
  return {
    responseId: "res_toolsearch",
    funcCallIds: {},
    funcNames: {},
    funcArgsBuf: {},
    funcArgsDone: {},
    funcItemAdded: {},
    funcItemDone: {},
    msgItemAdded: {},
    msgContentAdded: {},
    msgTextBuf: {},
    msgItemDone: {},
    // What the streaming seam keeps from the client request (stream.ts: clientTools).
    clientTools: CLIENT_TOOLS,
    declaredToolNames: new Set(["tool_search"]),
  };
}

test("#24121: a Chat tool_search call streams back as a native client-executed tool_search_call", () => {
  const state = responseState();
  const events = [];
  const processChunk = (chunk) => {
    for (const ev of openaiToOpenAIResponsesResponse(chunk, state)) {
      events.push(ev.data);
    }
  };

  processChunk({
    choices: [
      {
        index: 0,
        delta: {
          tool_calls: [
            {
              index: 0,
              id: "call_ts1",
              function: { name: "tool_search", arguments: '{"query":"shell tool"}' },
            },
          ],
        },
      },
    ],
  });
  processChunk({
    choices: [{ index: 0, delta: {}, finish_reason: "tool_calls" }],
  });
  processChunk({ usage: { prompt_tokens: 10, completion_tokens: 5 } });

  const added = events.find((e) => e.type === "response.output_item.added");
  assert.ok(added, "expected an output_item.added event");
  assert.equal(added.item.type, "tool_search_call");
  assert.equal(added.item.id, "tsc_call_ts1");
  assert.equal(added.item.call_id, "call_ts1");
  assert.equal(added.item.execution, "client");
  assert.deepEqual(added.item.arguments, {});
  assert.equal(added.item.status, "in_progress");
  assert.equal(added.item.name, undefined, "a tool_search_call carries no name");

  // The item's object arguments are the only argument carrier — Codex rejects the
  // string-delta events a plain function_call gets.
  assert.equal(
    events.some((e) => e.type === "response.function_call_arguments.delta"),
    false,
    "no function_call_arguments.delta for a tool_search_call"
  );
  assert.equal(
    events.some((e) => e.type === "response.function_call_arguments.done"),
    false,
    "no function_call_arguments.done for a tool_search_call"
  );

  const done = events.find((e) => e.type === "response.output_item.done");
  assert.ok(done, "expected an output_item.done event");
  assert.equal(done.item.type, "tool_search_call");
  assert.equal(done.item.status, "completed");
  assert.deepEqual(done.item.arguments, { query: "shell tool" });

  const completed = events.find((e) => e.type === "response.completed");
  assert.ok(completed, "expected a terminal response.completed");
  const completedItem = completed.response.output.find(
    (item) => item.type === "tool_search_call"
  );
  assert.ok(completedItem, "the completed output carries the tool_search_call item");
  assert.deepEqual(completedItem.arguments, { query: "shell tool" });
});

test("#24121: a plain function_call for a non-tool_search tool is untouched", () => {
  const state = responseState();
  state.clientTools = [
    ...CLIENT_TOOLS,
    {
      type: "function",
      name: "shell",
      parameters: { type: "object", properties: { command: { type: "string" } } },
    },
  ];
  const events = [];
  const processChunk = (chunk) => {
    for (const ev of openaiToOpenAIResponsesResponse(chunk, state)) {
      events.push(ev.data);
    }
  };

  processChunk({
    choices: [
      {
        index: 0,
        delta: {
          tool_calls: [
            {
              index: 0,
              id: "call_sh1",
              function: { name: "shell", arguments: '{"command":"ls"}' },
            },
          ],
        },
      },
    ],
  });
  processChunk({
    choices: [{ index: 0, delta: {}, finish_reason: "tool_calls" }],
  });
  processChunk({ usage: { prompt_tokens: 10, completion_tokens: 5 } });

  const added = events.find((e) => e.type === "response.output_item.added");
  assert.equal(added.item.type, "function_call");
  assert.equal(added.item.id, "fc_call_sh1");
  assert.equal(added.item.name, "shell");
  assert.ok(
    events.some((e) => e.type === "response.function_call_arguments.delta"),
    "plain function calls keep their delta stream"
  );
});

test("#24121: replayed tool_search_call + result become a real assistant tool call and tool message", () => {
  const out = openaiResponsesToOpenAIRequest(
    "opencode-go/big-pickle",
    {
      input: [
        { type: "message", role: "user", content: [{ type: "input_text", text: "find a shell tool" }] },
        {
          type: "tool_search_call",
          id: "tsc_1",
          call_id: "call_ts1",
          execution: "client",
          arguments: { query: "shell" },
          status: "completed",
        },
        {
          type: "tool_search_output",
          call_id: "call_ts1",
          status: "completed",
          tools: [
            {
              type: "function",
              name: "shell",
              description: "Run a shell command",
              parameters: { type: "object", properties: { command: { type: "string" } } },
            },
          ],
        },
      ],
      tools: CLIENT_TOOLS,
    },
    false,
    {}
  ) as { messages: Record<string, unknown>[] };

  const assistant = out.messages.find(
    (m) => m.role === "assistant" && Array.isArray(m.tool_calls) && m.tool_calls.length > 0
  );
  assert.ok(assistant, "the replayed tool_search_call must become an assistant tool call");
  const toolCall = (assistant!.tool_calls as Record<string, unknown>[])[0] as {
    id: string;
    type: string;
    function: { name: string; arguments: string };
  };
  assert.equal(toolCall.id, "call_ts1");
  assert.equal(toolCall.type, "function");
  assert.equal(toolCall.function.name, "tool_search");
  assert.deepEqual(JSON.parse(toolCall.function.arguments), { query: "shell" });

  const toolMsg = out.messages.find(
    (m) => m.role === "tool" && m.tool_call_id === "call_ts1"
  );
  assert.ok(toolMsg, "the replayed result must become a tool message for the call");
  assert.match(
    toolMsg!.content as string,
    /Call one by its EXACT name: shell/,
    "the model must see the exact wire name it loaded"
  );
});

test("#24121: a replayed tool_search_output alone no longer throws", () => {
  // The old behavior: `tool_search_output` was neither dropped nor handled — the whole
  // follow-up turn 400'd with unsupportedFeature.
  const out = openaiResponsesToOpenAIRequest(
    "opencode-go/big-pickle",
    {
      input: [
        { type: "message", role: "user", content: [{ type: "input_text", text: "hi" }] },
        {
          type: "tool_search_output",
          call_id: "call_ts9",
          status: "completed",
          tools: [],
        },
      ],
    },
    false,
    {}
  ) as { messages: Record<string, unknown>[] };
  assert.ok(Array.isArray(out.messages));
});
