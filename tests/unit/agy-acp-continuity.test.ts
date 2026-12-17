import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

import { BridgeToolCatalog } from "../../open-sse/services/agyMcpBridge.ts";
import { AgyAcpProcess, processKey, selectedAgyEffort } from "../../open-sse/services/agyCliAcp.ts";
import { GEMINI_PLACEHOLDER_SCHEMA } from "../../open-sse/translator/helpers/geminiHelper.ts";
import { withTransport } from "./agy-acp-fake.ts";
import { antigravityBodyToMessages } from "../../open-sse/services/agyPromptRender.ts";
import { openaiToAntigravityRequest } from "../../open-sse/translator/request/openai-to-gemini.ts";
import { applyClaudeEffortVariant } from "../../open-sse/handlers/chatCore/claudeEffortVariant.ts";
import { agyEffort, replyParts } from "../../open-sse/executors/agyCliExecutor.ts";

const credentials = { _provider: "agy-acp", projectId: "test" };

test("worker keys separate profiles and cannot collide at field boundaries", () => {
  const key = { connectionId: "c", conversationId: "v", agyPath: "bin", home: "one" };
  assert.notEqual(processKey(key), processKey({ ...key, home: "two" }));
  assert.notEqual(
    processKey({ ...key, connectionId: "a\u0000b", conversationId: "c" }),
    processKey({ ...key, connectionId: "a", conversationId: "b\u0000c" })
  );
});

test("follow-up prompts share an ACP session and send only new messages", async () => {
  await withTransport("happy", async ({ run, log }) => {
    const conversationId = "warm";
    const user = { role: "user" as const, parts: [{ type: "text" as const, text: "first" }] };
    const first = await run({ conversationId, messages: [user] });
    await run({
      conversationId,
      messages: [
        user,
        { role: "assistant", parts: [{ type: "text", text: first.text }] },
        { role: "user", parts: [{ type: "text", text: "second" }] },
      ],
    });
    const requests = log().filter((entry) => entry.method === "session/prompt");
    assert.equal(requests.length, 2);
    assert.deepEqual(requests[1].params, {
      sessionId: first.sessionId,
      prompt: [{ type: "text", text: "second" }],
    });
    assert.equal(log().filter((entry) => entry.method === "session/new").length, 1);
  });
});

test("changed system instructions start a fresh conversation with the supplied history", async () => {
  await withTransport("happy", async ({ run, log }) => {
    const conversationId = "changed-instructions";
    const user = { role: "user" as const, parts: [{ type: "text" as const, text: "first" }] };
    const first = await run({ conversationId, instructions: "Old policy", messages: [user] });
    await run({
      conversationId,
      instructions: "New policy",
      messages: [
        user,
        { role: "assistant", parts: [{ type: "text", text: first.text }] },
        { role: "user", parts: [{ type: "text", text: "next" }] },
      ],
    });
    const requests = log().filter((entry) => entry.method === "session/prompt");
    assert.equal(log().filter((entry) => entry.method === "session/new").length, 2);
    const prompt = JSON.stringify(requests[1].params);
    assert.match(prompt, /New policy/);
    assert.match(prompt, /first/);
    assert.doesNotMatch(prompt, /Old policy/);
  });
});

test("a replacement worker continues numbering after replayed tool calls", async () => {
  await withTransport("handoff", async ({ run }) => {
    const { messages } = antigravityBodyToMessages({
      contents: [
        { role: "user", parts: [{ text: "read" }] },
        { role: "model", parts: [{ functionCall: { name: "read_file", id: "agy_call_7" } }] },
        { role: "user", parts: [{ functionResponse: { id: "agy_call_7", response: {} } }] },
      ],
    });
    const response = await run({ messages, tools: [{ name: "read_file" }] });
    assert.equal(response.toolCalls[0].id, "agy_call_8");
  });
});

test("managed calls use the wire name but only strip the schema's injected reason", async () => {
  await withTransport("empty-tool", async ({ run }) => {
    for (const [reason, expected] of [
      [GEMINI_PLACEHOLDER_SCHEMA, {}],
      [{ type: "string" }, { reason: "inspect" }],
    ] as const) {
      const calls: unknown[] = [];
      const result = await run({
        tools: [{ name: "list", inputSchema: { type: "object", properties: { reason } } }],
        onToolCall(name, args) {
          calls.push({ name, args });
          return { content: [{ type: "text", text: "items" }] };
        },
      });
      assert.deepEqual(calls, [{ name: "mcp_ide-tools_list", args: expected }]);
      assert.deepEqual(result.toolCalls, [{ id: "agy_call_0", name: "list", arguments: expected }]);
      assert.equal(result.text, "received items");
    }
  });
});

test("a managed handler cannot run a tool removed from this turn", async () => {
  await withTransport("empty-tool", async ({ fake, log }) => {
    const worker = new AgyAcpProcess(
      "removed-tool",
      { agyPath: fake.path, workDir: path.dirname(fake.path), tools: [{ name: "list" }] },
      () => {}
    );
    let called = false;
    try {
      const result = await worker.prompt({
        parts: [{ type: "text", text: "list" }],
        tools: [{ name: "List" }],
        onToolCall() {
          called = true;
        },
      });
      assert.equal(called, false);
      assert.deepEqual(result.toolCalls, []);
      assert.deepEqual(log().find((entry) => entry.event === "tool-result")?.result, {
        error: { code: -32602, message: "Tool not declared for this turn." },
      });
    } finally {
      worker.dispose("end of managed tool test");
    }
  });
});

test("a parameterless call continues with the caller's empty arguments and exact result", async (t) => {
  const inputSchema = {
    type: "object",
    properties: { reason: GEMINI_PLACEHOLDER_SCHEMA },
    required: ["reason"],
  };
  await withTransport("empty-tool", async ({ run, log }) => {
    const tools = [{ name: "list", inputSchema }];
    const conversationId = "empty-arguments";
    const user = { role: "user", parts: [{ text: "list items" }] };
    const first = await run({
      conversationId,
      tools,
      ...antigravityBodyToMessages({ contents: [user] }),
    });
    assert.deepEqual(first.toolCalls, [{ id: "agy_call_0", name: "list", arguments: {} }]);
    const contents = [
      user,
      { role: "model", parts: [{ functionCall: { name: "list", id: "agy_call_0", args: {} } }] },
      {
        role: "user",
        parts: [{ functionResponse: { id: "agy_call_0", response: { content: "item-42" } } }],
      },
    ];
    const wrongId = contents.slice(0, 2).concat({
      role: "user",
      parts: [{ functionResponse: { id: "other", response: { content: "wrong" } } }],
    });
    const sync = t.mock.method(BridgeToolCatalog.prototype, "syncTools");
    const changedTools = [{ name: "read" }];
    await assert.rejects(
      run({
        conversationId,
        tools: changedTools,
        ...antigravityBodyToMessages({ contents: wrongId }),
      }),
      /do not match the pending ACP calls/
    );
    await assert.rejects(
      run({
        conversationId,
        tools: changedTools,
        ...antigravityBodyToMessages({ contents: contents.slice(1) }),
      }),
      /do not match the pending ACP calls/
    );
    const missingId = [
      ...contents.slice(0, 2),
      { role: "user", parts: [{ functionResponse: { response: { content: "no id" } } }] },
    ];
    await assert.rejects(
      run({ conversationId, tools, ...antigravityBodyToMessages({ contents: missingId }) }),
      /do not match the pending ACP calls/
    );
    await assert.rejects(
      run({
        conversationId,
        instructions: "Different system instructions",
        tools: changedTools,
        ...antigravityBodyToMessages({ contents }),
      }),
      /system instructions changed/i
    );
    assert.equal(sync.mock.callCount(), 0);
    assert.ok(!log().some((entry) => entry.event === "tool-result"));
    const next = await run({
      conversationId,
      tools: changedTools,
      ...antigravityBodyToMessages({ contents }),
    });
    assert.equal(sync.mock.callCount(), 1);
    assert.equal(next.text, "received item-42");
    assert.equal(next.sessionId, first.sessionId);
    assert.equal(log().filter((entry) => entry.event === "prompt-parts").length, 1);
    assert.ok(!log().some((entry) => entry.method === "session/cancel"));
    assert.deepEqual(log().find((entry) => entry.event === "tool-result")?.result, {
      result: { content: [{ type: "text", text: "item-42" }] },
    });
  });
});

test("parallel results are delivered by call ID, without an extra user prompt", async () => {
  await withTransport("paired-tools", async ({ run, log }) => {
    const options = {
      conversationId: "parallel-tools",
      tools: [{ name: "read" }, { name: "list" }],
    };
    const user = { role: "user", parts: [{ text: "read and list" }] };
    const first = await run({ ...options, ...antigravityBodyToMessages({ contents: [user] }) });
    assert.equal(first.toolCalls.length, 2);
    const calls = first.toolCalls.map(({ id, name }) => ({ functionCall: { id, name, args: {} } }));
    const results = first.toolCalls
      .map(({ id, name }) => ({
        functionResponse: {
          id,
          name,
          response: name === "read" ? { result: "data" } : { error: "denied" },
        },
      }))
      .reverse();
    const contents = [user, { role: "model", parts: calls }, { role: "user", parts: results }];
    const followUp = await run({ ...options, ...antigravityBodyToMessages({ contents }) });
    assert.equal(followUp.text, "both results arrived");
    assert.deepEqual(log().find((entry) => entry.event === "paired-results")?.results, [
      { result: { content: [{ type: "text", text: "data" }] } },
      { result: { content: [{ type: "text", text: "denied" }], isError: true } },
    ]);
    assert.equal(log().filter((entry) => entry.event === "prompt-parts").length, 1);
  });
});

test("parallel ACP replies keep hooks on the original sockets and omit thoughts", async () => {
  await withTransport("paired-tools", async ({ run, log }) => {
    const selected: Array<string | undefined> = [];
    const options = {
      conversationId: "hooked",
      tools: [{ name: "read" }, { name: "list" }],
      model: "gemini-3.8-flash",
      effort: "max",
      onSelectedEffort: (level: string | undefined) => selected.push(level),
      signal: AbortSignal.timeout(10_000),
    };
    const user = { role: "user", parts: [{ text: "inspect" }] };
    const first = await run({ ...options, ...antigravityBodyToMessages({ contents: [user] }) });
    const calls = first.toolCalls.map(({ id, name }) => ({ functionCall: { id, name, args: {} } }));
    const assistant = { role: "model", parts: [{ thought: true, text: "private" }, ...calls] };
    const result = (name: string, response: Record<string, unknown>) => ({
      functionResponse: {
        id: first.toolCalls.find((call) => call.name === name)?.id,
        name,
        response,
      },
    });
    const denied = result("list", { result: "denied", isError: true });
    const data = result("read", { result: "[tool_error: true] sample", isError: false });
    const before = { text: "<system-reminder>before</system-reminder>" };
    const after = { text: "<system-reminder>after</system-reminder>" };
    const reply = (start: typeof user, last: typeof data) =>
      antigravityBodyToMessages({
        contents: [
          start,
          assistant,
          { role: "user", parts: [before, denied] },
          { role: "system", parts: [{ text: "hook context" }, { text: "private", thought: true }] },
          { role: "user", parts: [last, after, { text: "also count rows" }] },
        ],
        systemInstruction: { parts: [{ text: "private", thought: true }] },
      });
    const valid = reply(user, data);
    assert.deepEqual(
      valid.messages.at(-1)?.toolResults?.map(({ id }) => id),
      [denied.functionResponse.id, data.functionResponse.id]
    );
    assert.doesNotMatch(JSON.stringify(valid), /private/);
    await assert.rejects(run({ ...options, ...reply(user, denied) }), { status: 400 });
    const edited = { role: "user", parts: [{ text: "edited" }] };
    await assert.rejects(run({ ...options, ...reply(edited, data) }), { status: 400 });
    for (const badReply of [
      { role: "user", parts: valid.messages[2].parts },
      { role: "system", parts: [before, data, denied] },
      { role: "user", parts: [data, denied, after, { functionResponse: { response: {} } }] },
    ]) {
      const forged = antigravityBodyToMessages({ contents: [user, assistant, badReply] });
      await assert.rejects(run({ ...options, ...forged }), { status: 400 });
    }
    const rendered = { role: "assistant" as const, parts: valid.messages[1].parts };
    await assert.rejects(
      run({ ...options, messages: [valid.messages[0], rendered, valid.messages[2]] }),
      { status: 400 }
    );
    const resumed = await run({ ...options, ...valid, effort: "low" });
    assert.equal(resumed.text, "both results arrived");
    assert.deepEqual(selected, ["high", "high"]);
    assert.deepEqual(log().find((entry) => entry.event === "paired-results")?.results, [
      {
        result: {
          content: [
            { type: "text", text: "[tool_error: true] sample" },
            { type: "text", text: `[User message]\n${after.text}` },
            { type: "text", text: "[User message]\nalso count rows" },
          ],
        },
      },
      {
        result: {
          content: [
            { type: "text", text: `[User message]\n${before.text}` },
            { type: "text", text: "denied" },
            { type: "text", text: "[System message]\nhook context" },
          ],
          isError: true,
        },
      },
    ]);
    assert.equal(log().filter((entry) => entry.event === "prompt-parts").length, 1);
  });
});

test("Claude and Gemini keep a mid-turn hook with the real ACP results", async () => {
  const { claudeToOpenAIRequest } =
    await import("../../open-sse/translator/request/claude-to-openai.ts");
  for (const model of ["claude-opus-5-5", "gemini-4-neon"]) {
    const messages = [
      { role: "user", content: "inspect" },
      {
        role: "assistant",
        content: [
          { type: "tool_use", id: "a", name: "read", input: {} },
          { type: "tool_use", id: "b", name: "list", input: {} },
        ],
      },
      { role: "user", content: [{ type: "tool_result", tool_use_id: "a", content: "" }] },
      { role: "system", content: "PostToolUse hook context" },
      {
        role: "user",
        content: [{ type: "tool_result", tool_use_id: "b", content: "denied", is_error: true }],
      },
    ];
    const pivot = claudeToOpenAIRequest(model, { messages }, true, credentials);
    const wire = openaiToAntigravityRequest(model, pivot, true, credentials);
    const last = antigravityBodyToMessages(wire).messages.at(-1);
    assert.deepEqual(last?.toolResults, [
      { id: "a", response: { result: "" } },
      { id: "b", response: { result: "denied", isError: true } },
    ]);
    assert.equal(last?.toolContext?.flat().length, 1);
    assert.match(last?.toolContext?.flat()[0] ?? "", /PostToolUse hook context/);
  }
});

test("a tool's own reason is never stripped", async () => {
  await withTransport("empty-tool", async ({ run }) => {
    const inputSchema = { type: "object", properties: { reason: { type: "string" } } };
    const first = await run({ tools: [{ name: "list", inputSchema }] });
    assert.deepEqual(first.toolCalls[0].arguments, { reason: "inspect" });
  });
});

test("a reordered schema does not rebuild the MCP tool list", async () => {
  const catalog = new BridgeToolCatalog(
    [{ name: "inspect", inputSchema: { a: 1, z: 2 } }],
    (v) => v
  );
  const list = catalog.listTools();
  await catalog.syncTools([{ inputSchema: { z: 2, a: 1 }, name: "inspect" }]);
  assert.equal(catalog.listTools(), list);
});

test("ACP retains paired tool ids and canonical arguments without a Gemini signature", () => {
  const body = {
    messages: [
      { role: "user", content: "Read" },
      {
        role: "assistant",
        tool_calls: [
          {
            type: "function",
            id: "agy_call_3",
            function: { name: "read", arguments: '{"z":2,"a":1}' },
          },
        ],
      },
      { role: "tool", tool_call_id: "agy_call_3", content: "done" },
    ],
  };
  const wire = openaiToAntigravityRequest("gemini-4-test", body, true, credentials);
  const { messages } = antigravityBodyToMessages(wire);
  assert.deepEqual(messages[1], {
    role: "assistant",
    toolCallIds: ["agy_call_3"],
    parts: [{ type: "text", text: '[tool call read id=agy_call_3 args={"a":1,"z":2}]' }],
  });
  assert.match(JSON.stringify(messages[2]), /tool result id=agy_call_3/);
});

test("ACP never borrows an earlier result for a repeated call id", () => {
  const call = {
    role: "assistant",
    tool_calls: [
      { type: "function", id: "agy_call_0", function: { name: "list", arguments: "{}" } },
    ],
  };
  const body = {
    messages: [
      { role: "user", content: "list" },
      call,
      { role: "tool", tool_call_id: "agy_call_0", content: "first result" },
      { role: "user", content: "again" },
      call,
    ],
  };
  const wire = openaiToAntigravityRequest("gemini-4-test", body, false, credentials);
  const { messages } = antigravityBodyToMessages(wire);
  assert.deepEqual(
    messages.flatMap((message) => message.toolResults ?? []),
    [{ id: "agy_call_0", response: { result: "first result" } }]
  );
  assert.equal(messages.at(-1)?.role, "assistant");
});

test("ACP rejects duplicate results before collapsing the response batch", () => {
  const result = { role: "tool", tool_call_id: "agy_call_0", content: "file contents" };
  const messages = [
    { role: "user", content: "read" },
    {
      role: "assistant",
      tool_calls: [
        { type: "function", id: "agy_call_0", function: { name: "read", arguments: "{}" } },
      ],
    },
    result,
    result,
  ];
  assert.throws(
    () => openaiToAntigravityRequest("gemini-4-test", { messages }, true, credentials),
    { statusCode: 400 }
  );
});

test("thinking and call ids survive a completed tool response", () => {
  const { parts } = replyParts({
    text: "answer",
    thinking: "progress",
    stopReason: "tool_use",
    toolCalls: [{ id: "agy_call_3", name: "read", arguments: {} }],
  });
  assert.deepEqual(parts, [
    { text: "progress", thought: true },
    { text: "answer" },
    { functionCall: { id: "agy_call_3", name: "read", args: {} } },
  ]);
});

test("ACP effort comes from the selected level or an exact model variant, never an opaque value", () => {
  const model = { id: "model", type: "select", currentValue: "gemini-4-test-low" };
  const thought = { id: "thought_level", type: "select", currentValue: "high" };
  assert.equal(selectedAgyEffort([model, thought], "gemini-4-test"), "high");
  assert.equal(selectedAgyEffort([model], "gemini-4-test"), "low");
  assert.equal(selectedAgyEffort([model], "gemini-4"), undefined);
  assert.equal(selectedAgyEffort([{ ...thought, currentValue: "private-id" }], null), undefined);
});

for (const model of ["claude-opus-5-5", "gemini-4-test"]) {
  test(`ACP keeps Claude Code effort for ${model} without changing native Claude`, () => {
    for (const level of ["none", "low", "medium", "high", "xhigh", "max"]) {
      for (const fields of [{ output_config: { effort: level } }, { reasoning_effort: level }]) {
        const body = { messages: [{ role: "user", content: "hello" }], ...fields };
        const wire = openaiToAntigravityRequest(model, body, false, credentials);
        assert.equal(agyEffort(model, wire.request), level);
        if (model.startsWith("claude")) {
          const native = openaiToAntigravityRequest(model, body, false, {
            _provider: "agy",
            projectId: "test",
          });
          assert.equal(native.request.generationConfig.thinkingConfig, undefined);
        }
      }
      const request = { model: `${model}-${level}` };
      const { effectiveModel } = applyClaudeEffortVariant({
        provider: "agy-acp",
        effectiveModel: request.model,
        body: request,
        sourceFormat: "claude",
      });
      assert.equal(agyEffort(effectiveModel, request), level);
    }
    assert.equal(
      agyEffort(model, { generationConfig: { thinkingConfig: { thinkingLevel: "HIGH" } } }),
      "high"
    );
  });
}

test("stream recovery carries the authenticated ACP conversation on both dispatches", () => {
  const source = readFileSync(
    new URL("../../open-sse/handlers/chatCore/executeProviderRequest.ts", import.meta.url),
    "utf8"
  );
  const calls = source.split("return executor.execute({").slice(1);
  assert.ok(calls.length >= 2);
  for (const call of calls) assert.match(call.split("});")[0], /\bagyConversationId\b/);
});
