// #24121 — Chat-downgraded providers emitting `tool_search` must return native Responses
// `tool_search_call` items (`execution: "client"`, object `arguments`, no
// `response.function_call_arguments.*` events) and replay `tool_search_call` +
// `tool_search_output` / `tool_search_result` back to Chat messages on follow-up turns.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-tool-search-24121-"));
process.env.DATA_DIR = dataDir;

await import("../../open-sse/translator/bootstrap.ts");
const { openaiResponsesToOpenAIRequest } =
  await import("../../open-sse/translator/request/openai-responses.ts");
const { collectResponsesToolSearchToolNames } =
  await import("../../open-sse/translator/request/openai-responses/additionalTools.ts");
const { createSSEStream, createSSETransformStreamWithLogger } =
  await import("../../open-sse/utils/stream.ts");
const { createResponsesApiTransformStream } =
  await import("../../open-sse/transformer/responsesTransformer.ts");
const { translateNonStreamingClientResponse } =
  await import("../../open-sse/handlers/chatCore/nonStreamingClientTranslate.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

test.after(async () => {
  const { resetDbInstance } = await import("../../src/lib/db/core.ts");
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

function parseSseEvents(raw: string): Array<{ event?: string; data: Record<string, unknown> }> {
  const events: Array<{ event?: string; data: Record<string, unknown> }> = [];
  for (const frame of raw.split(/\r?\n\r?\n/)) {
    const lines = frame.split(/\r?\n/);
    let eventName: string | undefined;
    const dataLines: string[] = [];
    for (const line of lines) {
      if (line.startsWith("event:")) eventName = line.slice(6).trim();
      else if (line.startsWith("data:")) dataLines.push(line.slice(5).trim());
    }
    const payload = dataLines.join("\n");
    if (!payload || payload === "[DONE]") continue;
    events.push({ event: eventName, data: JSON.parse(payload) as Record<string, unknown> });
  }
  return events;
}

async function runTransformStream(
  transform: TransformStream<Uint8Array | string, Uint8Array | string>,
  chunks: Array<Record<string, unknown>>
) {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const writable = transform.writable.getWriter();
  const readable = transform.readable.getReader();

  const readAll = (async () => {
    let out = "";
    while (true) {
      const { value, done } = await readable.read();
      if (done) break;
      out += typeof value === "string" ? value : decoder.decode(value, { stream: true });
    }
    out += decoder.decode();
    return out;
  })();

  for (const chunk of chunks) {
    await writable.write(encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`));
  }
  await writable.write(encoder.encode("data: [DONE]\n\n"));
  await writable.close();
  return parseSseEvents(await readAll);
}

test("#24121: Chat tool_search call streams as native Responses tool_search_call without function_call_arguments events", async () => {
  const clientBody = {
    model: "claude/claude-opus-4-6",
    input: [
      { type: "message", role: "user", content: [{ type: "input_text", text: "find whatsapp" }] },
    ],
    tools: [{ type: "tool_search", execution: "client" }],
    stream: true,
  };
  const chatBody = openaiResponsesToOpenAIRequest(
    "claude/claude-opus-4-6",
    clientBody,
    true,
    {}
  ) as Record<string, unknown>;
  const toolSearchToolNames = collectResponsesToolSearchToolNames(
    clientBody.tools,
    clientBody.input
  );

  const transform = createSSETransformStreamWithLogger(
    FORMATS.OPENAI,
    FORMATS.OPENAI_RESPONSES,
    "claude",
    null,
    null,
    "claude/claude-opus-4-6",
    null,
    chatBody,
    null,
    null,
    null,
    false,
    false,
    undefined,
    new Set<string>(),
    null,
    null,
    undefined,
    null,
    toolSearchToolNames
  );

  const events = await runTransformStream(transform, [
    {
      id: "chatcmpl_1",
      object: "chat.completion.chunk",
      created: 1700000000,
      model: "claude-opus-4-6",
      choices: [
        {
          index: 0,
          delta: {
            role: "assistant",
            tool_calls: [
              {
                index: 0,
                id: "call_ts_1",
                type: "function",
                function: { name: "tool_search", arguments: '{"query":"what' },
              },
            ],
          },
          finish_reason: null,
        },
      ],
    },
    {
      id: "chatcmpl_1",
      object: "chat.completion.chunk",
      created: 1700000000,
      model: "claude-opus-4-6",
      choices: [
        {
          index: 0,
          delta: {
            tool_calls: [{ index: 0, function: { arguments: 'sapp","limit":10}' } }],
          },
          finish_reason: "tool_calls",
        },
      ],
    },
  ]);

  const fnArgEvents = events.filter((e) =>
    String(e.data.type || "").startsWith("response.function_call_arguments.")
  );
  assert.equal(fnArgEvents.length, 0, "must not emit response.function_call_arguments.* events");

  const added = events.find((e) => e.data.type === "response.output_item.added");
  assert.ok(added, "expected response.output_item.added");
  assert.deepEqual(added.data.item, {
    id: "tsc_call_ts_1",
    type: "tool_search_call",
    call_id: "call_ts_1",
    execution: "client",
    arguments: {},
    status: "in_progress",
  });

  const done = events.find((e) => e.data.type === "response.output_item.done");
  assert.ok(done, "expected response.output_item.done");
  assert.deepEqual(done.data.item, {
    id: "tsc_call_ts_1",
    type: "tool_search_call",
    call_id: "call_ts_1",
    execution: "client",
    arguments: { query: "whatsapp", limit: 10 },
    status: "completed",
  });

  const completed = events.find((e) => e.data.type === "response.completed");
  assert.ok(completed, "expected response.completed");
  const resp = completed.data.response as { output: unknown[] };
  assert.deepEqual(resp.output, [done.data.item]);
});

test("#24121: createResponsesApiTransformStream emits tool_search_call without function_call_arguments events", async () => {
  const transform = createResponsesApiTransformStream(null, 3000, {
    toolSearchToolNames: ["tool_search"],
  });
  const events = await runTransformStream(transform, [
    {
      id: "chatcmpl_tx_1",
      object: "chat.completion.chunk",
      created: 1700000000,
      model: "claude-opus-4-6",
      choices: [
        {
          index: 0,
          delta: {
            role: "assistant",
            tool_calls: [
              {
                index: 0,
                id: "call_tx_1",
                type: "function",
                function: { name: "tool_search", arguments: '{"query":"linear","limit":5}' },
              },
            ],
          },
          finish_reason: "tool_calls",
        },
      ],
    },
  ]);

  assert.equal(
    events.filter((e) => String(e.data.type || "").startsWith("response.function_call_arguments."))
      .length,
    0
  );
  const done = events.find((e) => e.data.type === "response.output_item.done");
  assert.ok(done);
  assert.deepEqual(done.data.item, {
    id: "tsc_call_tx_1",
    type: "tool_search_call",
    call_id: "call_tx_1",
    execution: "client",
    arguments: { query: "linear", limit: 5 },
    status: "completed",
  });
});

test("#24121: explicit user function named tool_search stays function_call when toolSearchToolNames is empty", async () => {
  const transform = createSSEStream({
    targetFormat: FORMATS.OPENAI,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    provider: "openai",
    model: "gpt-4o",
    body: {
      tools: [
        {
          type: "function",
          function: { name: "tool_search", parameters: { type: "object", properties: {} } },
        },
      ],
    },
    customToolNames: new Set<string>(),
    toolSearchToolNames: new Set<string>(),
  });

  const events = await runTransformStream(transform, [
    {
      id: "chatcmpl_fn_1",
      choices: [
        {
          index: 0,
          delta: {
            tool_calls: [
              {
                index: 0,
                id: "call_fn_1",
                type: "function",
                function: { name: "tool_search", arguments: '{"q":"abc"}' },
              },
            ],
          },
          finish_reason: "tool_calls",
        },
      ],
    },
  ]);

  const done = events.find((e) => e.data.type === "response.output_item.done");
  assert.ok(done);
  assert.equal((done.data.item as { type: string }).type, "function_call");
});

test("#24121: non-streaming Chat->Responses translation converts tool_search function_call to tool_search_call", () => {
  const clientBody = {
    model: "claude/claude-opus-4-6",
    input: [
      { type: "message", role: "user", content: [{ type: "input_text", text: "find slack" }] },
    ],
    tools: [{ type: "tool_search", execution: "client" }],
    stream: false,
  };
  const chatResponse = {
    id: "chatcmpl_ns_1",
    object: "chat.completion",
    created: 1700000000,
    model: "claude-opus-4-6",
    choices: [
      {
        index: 0,
        message: {
          role: "assistant",
          content: null,
          tool_calls: [
            {
              id: "call_ns_1",
              type: "function",
              function: { name: "tool_search", arguments: '{"query":"slack","limit":3}' },
            },
          ],
        },
        finish_reason: "tool_calls",
      },
    ],
  };
  const { response } = translateNonStreamingClientResponse({
    responseBody: chatResponse,
    responsePayloadFormat: FORMATS.OPENAI,
    clientResponseFormat: FORMATS.OPENAI_RESPONSES,
    sourceFormat: FORMATS.OPENAI_RESPONSES,
    provider: "claude",
    model: "claude/claude-opus-4-6",
    requestBody: clientBody,
    clientRequestBody: clientBody,
    responseToolNameMap: null,
    customToolNames: new Set(),
    toolSearchToolNames: collectResponsesToolSearchToolNames(clientBody.tools, clientBody.input),
    requestToolIdentityMap: null,
    reasoningCacheScope: null,
    clientHeaders: null,
    isClaudeCodeCompatible: false,
    phase: "final",
  });

  assert.deepEqual(response.output, [
    {
      id: "tsc_call_ns_1",
      type: "tool_search_call",
      call_id: "call_ns_1",
      execution: "client",
      arguments: { query: "slack", limit: 3 },
      status: "completed",
    },
  ]);
});

test("#24121: replayed tool_search_call and tool_search_output/result preserve assistant tool_calls and tool results for Chat", () => {
  const body = {
    input: [
      { type: "message", role: "user", content: [{ type: "input_text", text: "send a whatsapp" }] },
      {
        type: "tool_search_call",
        id: "tsc_1",
        call_id: "call_ts_1",
        execution: "client",
        arguments: { query: "whatsapp", limit: 10 },
      },
      {
        type: "tool_search_output",
        call_id: "call_ts_1",
        execution: "client",
        status: "completed",
        tools: [
          {
            type: "namespace",
            name: "mcp__codex_apps__whatsapp",
            tools: [{ type: "function", name: "send_message" }],
          },
          { type: "function", name: "whatsapp_list_chats" },
        ],
      },
      {
        type: "tool_search_call",
        id: "tsc_2",
        call_id: "call_ts_2",
        execution: "client",
        arguments: { query: "calendar" },
      },
      {
        type: "tool_search_result",
        call_id: "call_ts_2",
        output: "Found calendar_create_event",
      },
    ],
    tools: [{ type: "tool_search", execution: "client" }],
  };

  const out = openaiResponsesToOpenAIRequest("claude/claude-opus-4-6", body, false, {}) as {
    tools: Array<{
      type?: string;
      function?: { name: string; description?: string; parameters?: unknown };
    }>;
    messages: Array<{
      role: string;
      tool_calls?: Array<{
        id: string;
        type: string;
        function: { name: string; arguments: string };
      }>;
      tool_call_id?: string;
      content: unknown;
    }>;
  };

  // Discovered tools from tool_search_output.tools are also added to the upstream Chat tools[].
  const toolNames = out.tools.map((t) => t.function?.name);
  assert.ok(toolNames.includes("tool_search"));
  assert.ok(toolNames.includes("mcp__codex_apps__whatsapp__send_message"));
  assert.ok(toolNames.includes("whatsapp_list_chats"));

  assert.equal(out.messages.length, 5);
  assert.deepEqual(out.messages[1], {
    role: "assistant",
    content: null,
    tool_calls: [
      {
        id: "call_ts_1",
        type: "function",
        function: {
          name: "tool_search",
          arguments: '{"query":"whatsapp","limit":10}',
        },
      },
    ],
  });
  assert.equal(out.messages[2].role, "tool");
  assert.equal(out.messages[2].tool_call_id, "call_ts_1");
  assert.match(String(out.messages[2].content), /mcp__codex_apps__whatsapp__send_message/);
  assert.match(String(out.messages[2].content), /whatsapp_list_chats/);

  assert.equal(out.messages[3].role, "assistant");
  assert.equal(out.messages[3].tool_calls?.[0].id, "call_ts_2");
  assert.deepEqual(out.messages[4], {
    role: "tool",
    tool_call_id: "call_ts_2",
    content: "Found calendar_create_event",
  });
});

test("#24121: createDisconnectAwareStream accepts a tool_search_call-only stream without empty-content error", async () => {
  const { createDisconnectAwareStream, createStreamController } =
    await import("../../open-sse/utils/streamHandler.ts");
  const clientBody = {
    model: "claude/claude-opus-4-6",
    input: [
      { type: "message", role: "user", content: [{ type: "input_text", text: "search tools" }] },
    ],
    tools: [{ type: "tool_search", execution: "client" }],
    stream: true,
  };
  const chatBody = openaiResponsesToOpenAIRequest(
    "claude/claude-opus-4-6",
    clientBody,
    true,
    {}
  ) as Record<string, unknown>;
  const toolSearchToolNames = collectResponsesToolSearchToolNames(
    clientBody.tools,
    clientBody.input
  );
  const transform = createSSETransformStreamWithLogger(
    FORMATS.OPENAI,
    FORMATS.OPENAI_RESPONSES,
    "claude",
    null,
    null,
    "claude/claude-opus-4-6",
    null,
    chatBody,
    null,
    null,
    null,
    false,
    false,
    undefined,
    new Set<string>(),
    null,
    null,
    undefined,
    null,
    toolSearchToolNames
  );

  const encoder = new TextEncoder();
  const upstream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(
        encoder.encode(
          `data: ${JSON.stringify({
            id: "chatcmpl_da_1",
            choices: [
              {
                index: 0,
                delta: {
                  role: "assistant",
                  tool_calls: [
                    {
                      index: 0,
                      id: "call_da_1",
                      type: "function",
                      function: { name: "tool_search", arguments: '{"query":"slack"}' },
                    },
                  ],
                },
                finish_reason: "tool_calls",
              },
            ],
          })}\n\n`
        )
      );
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });

  const sc = createStreamController({
    provider: "claude",
    model: "claude/claude-opus-4-6",
    clientResponseFormat: FORMATS.OPENAI_RESPONSES,
  });
  const clientStream = createDisconnectAwareStream(
    {
      readable: upstream.pipeThrough(transform),
      writable: { getWriter: () => ({ abort: async () => {} }) },
    },
    sc
  );
  const reader = clientStream.getReader();
  const decoder = new TextDecoder();
  let raw = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    raw += decoder.decode(value, { stream: true });
  }
  raw += decoder.decode();
  const events = parseSseEvents(raw);

  assert.equal(
    events.some((e) => e.data.type === "response.failed"),
    false,
    `unexpected response.failed in ${raw}`
  );
  const completed = events.find((e) => e.data.type === "response.completed");
  assert.ok(completed, "expected response.completed through createDisconnectAwareStream");
  assert.deepEqual((completed.data.response as { output: unknown[] }).output, [
    {
      id: "tsc_call_da_1",
      type: "tool_search_call",
      call_id: "call_da_1",
      execution: "client",
      arguments: { query: "slack" },
      status: "completed",
    },
  ]);
});

test("#24121: ID-less tool_search_output/result never steals an unrelated pending function_call ID", () => {
  const body = {
    input: [
      { type: "message", role: "user", content: [{ type: "input_text", text: "run tool" }] },
      { type: "function_call", call_id: "call_fn_1", name: "bash", arguments: '{"command":"ls"}' },
      { type: "tool_search_result", matched: ["unused_tool"] },
      { type: "function_call_output", output: "file.txt" },
    ],
  };

  const out = openaiResponsesToOpenAIRequest("gpt-4o", body, false, {}) as {
    messages: Array<{ role: string; tool_call_id?: string; content: unknown }>;
  };

  assert.equal(out.messages.length, 3);
  assert.deepEqual(out.messages[2], {
    role: "tool",
    tool_call_id: "call_fn_1",
    content: "file.txt",
  });
});

test("#24121: malformed tool_search arguments emit response.failed instead of completing with empty {}", async () => {
  const clientBody = {
    model: "claude/claude-opus-4-6",
    input: [
      { type: "message", role: "user", content: [{ type: "input_text", text: "find slack" }] },
    ],
    tools: [{ type: "tool_search", execution: "client" }],
    stream: true,
  };
  const chatBody = openaiResponsesToOpenAIRequest(
    "claude/claude-opus-4-6",
    clientBody,
    true,
    {}
  ) as Record<string, unknown>;
  const transform = createSSETransformStreamWithLogger(
    FORMATS.OPENAI,
    FORMATS.OPENAI_RESPONSES,
    "claude",
    null,
    null,
    "claude/claude-opus-4-6",
    null,
    chatBody,
    null,
    null,
    null,
    false,
    false,
    undefined,
    new Set<string>(),
    null,
    null,
    undefined,
    null,
    collectResponsesToolSearchToolNames(clientBody.tools, clientBody.input)
  );

  const events = await runTransformStream(transform, [
    {
      id: "chatcmpl_bad_1",
      choices: [
        {
          index: 0,
          delta: {
            tool_calls: [
              {
                index: 0,
                id: "call_bad_1",
                type: "function",
                function: { name: "tool_search", arguments: '{"query":"slack' },
              },
            ],
          },
          finish_reason: "tool_calls",
        },
      ],
    },
  ]);

  const failed = events.find((e) => e.data.type === "response.failed");
  assert.ok(failed, "expected response.failed when tool_search arguments fail JSON parsing");
  const err = (failed.data.response as { error?: { code?: string; message?: string } }).error;
  assert.equal(err?.code, "502");
  assert.match(String(err?.message || ""), /Invalid tool_search arguments/i);
  assert.equal(
    events.some((e) => e.data.type === "response.output_item.done"),
    false,
    "must not publish a completed empty tool_search_call on malformed JSON"
  );
});

test("#24121: semantic cache and response validation recognize native tool_search_call items", async () => {
  const { responseCarriesToolCalls } = await import("../../src/lib/semanticCache.ts");
  const { evaluateResponseValidation } =
    await import("../../open-sse/services/combo/responseValidation.ts");
  const sample = {
    object: "response",
    status: "completed",
    output: [
      {
        id: "tsc_call_1",
        type: "tool_search_call",
        call_id: "call_1",
        execution: "client",
        arguments: { query: "slack" },
        status: "completed",
      },
    ],
  };

  assert.equal(responseCarriesToolCalls(sample), true);
  assert.deepEqual(evaluateResponseValidation(sample, { minLength: 100 }), { valid: true });
});
