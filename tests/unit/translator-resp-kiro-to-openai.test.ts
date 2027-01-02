import test from "node:test";
import assert from "node:assert/strict";

const { convertKiroToOpenAI } =
  await import("../../open-sse/translator/response/kiro-to-openai.ts");

test("Kiro -> OpenAI: first assistantResponseEvent emits role and content", () => {
  const state = {};
  const chunk = 'event:assistantResponseEvent\ndata:{"content":"Hello"}\n\n';
  const result = convertKiroToOpenAI(chunk, state);

  assert.equal(result.object, "chat.completion.chunk");
  assert.equal(result.choices[0].delta.role, "assistant");
  assert.equal(result.choices[0].delta.content, "Hello");
});

test("Kiro -> OpenAI: subsequent assistantResponseEvent omits role", () => {
  const state = {};
  convertKiroToOpenAI('event:assistantResponseEvent\ndata:{"content":"Hel"}\n\n', state);
  const result = convertKiroToOpenAI(
    'event:assistantResponseEvent\ndata:{"content":"lo"}\n\n',
    state
  );

  assert.equal(result.choices[0].delta.role, undefined);
  assert.equal(result.choices[0].delta.content, "lo");
});

test("Kiro -> OpenAI: reasoningContentEvent emits native reasoning_content", () => {
  const result = convertKiroToOpenAI(
    'event:reasoningContentEvent\ndata:{"content":"Need to inspect first"}\n\n',
    {}
  );

  assert.equal(result.choices[0].delta.reasoning_content, "Need to inspect first");
  assert.equal(result.choices[0].delta.content, undefined);
});

test("Kiro -> OpenAI: toolUseEvent becomes OpenAI tool_calls", () => {
  const result = convertKiroToOpenAI(
    {
      _eventType: "toolUseEvent",
      toolUseId: "call_1",
      name: "read_file",
      input: { path: "/tmp/a" },
    },
    {}
  );

  assert.equal(result.choices[0].delta.tool_calls[0].id, "call_1");
  assert.equal(result.choices[0].delta.tool_calls[0].function.name, "read_file");
  assert.equal(
    result.choices[0].delta.tool_calls[0].function.arguments,
    JSON.stringify({ path: "/tmp/a" })
  );
});

test("Kiro -> OpenAI: parallel toolUseEvents receive sequential indices and stream continuations cleanly", () => {
  const state = {
    responseId: "chatcmpl-preinit",
    created: 1700000000,
    chunkIndex: 0,
    toolNameMap: new Map([["short_read", "very_long_read_file_tool"]]),
  };

  // Tool 0: incremental string deltas (start + continuation + empty stop frame)
  const firstStart = convertKiroToOpenAI(
    {
      _eventType: "toolUseEvent",
      toolUseId: "call_1",
      name: "short_read",
      input: '{"path":',
    },
    state
  );
  // Tool 1: complete object snapshot followed by duplicate/stop frame
  const second = convertKiroToOpenAI(
    {
      _eventType: "toolUseEvent",
      toolUseId: "call_2",
      name: "write_file",
      input: { path: "/tmp/b" },
    },
    state
  );
  const firstCont = convertKiroToOpenAI(
    {
      _eventType: "toolUseEvent",
      toolUseId: "call_1",
      name: "short_read",
      input: '"/tmp/a"}',
    },
    state
  );
  const firstStop = convertKiroToOpenAI(
    {
      _eventType: "toolUseEvent",
      toolUseId: "call_1",
    },
    state
  );
  const secondDuplicateObj = convertKiroToOpenAI(
    {
      _eventType: "toolUseEvent",
      toolUseId: "call_2",
      name: "write_file",
      input: { path: "/tmp/b", extra: true },
    },
    state
  );
  const secondDuplicateStr = convertKiroToOpenAI(
    {
      _eventType: "toolUseEvent",
      toolUseId: "call_2",
      input: '{"extra":true}',
    },
    state
  );
  // Anonymous / malformed toolUseId fallbacks: omitted, whitespace, non-string
  const anonMissing = convertKiroToOpenAI(
    {
      _eventType: "toolUseEvent",
      name: "list_dir",
      input: { path: "/tmp" },
    },
    state
  );
  const anonWhitespace = convertKiroToOpenAI(
    {
      _eventType: "toolUseEvent",
      toolUseId: "   ",
      name: "stat_file",
      input: { path: "/tmp/a" },
    },
    state
  );
  const anonNonString = convertKiroToOpenAI(
    {
      _eventType: "toolUseEvent",
      toolUseId: 123,
      name: "glob",
      input: { pattern: "*.ts" },
    },
    state
  );
  const done = convertKiroToOpenAI({ _eventType: "messageStopEvent" }, state);

  assert.equal(firstStart.choices[0].delta.tool_calls[0].index, 0);
  assert.equal(firstStart.choices[0].delta.tool_calls[0].id, "call_1");
  assert.equal(firstStart.choices[0].delta.tool_calls[0].function.name, "very_long_read_file_tool");

  assert.equal(second.choices[0].delta.tool_calls[0].index, 1);
  assert.equal(second.choices[0].delta.tool_calls[0].id, "call_2");
  assert.equal(second.choices[0].delta.tool_calls[0].function.arguments, '{"path":"/tmp/b"}');

  // Continuation reuses index 0 without repeating id/type/name and produces valid JSON
  assert.deepEqual(firstCont.choices[0].delta.tool_calls, [
    { index: 0, function: { arguments: '"/tmp/a"}' } },
  ]);
  const reassembled =
    firstStart.choices[0].delta.tool_calls[0].function.arguments +
    firstCont.choices[0].delta.tool_calls[0].function.arguments;
  assert.deepEqual(JSON.parse(reassembled), { path: "/tmp/a" });

  // Empty stop frame and duplicate object/string frames after closed object do not corrupt arguments
  assert.equal(firstStop, null);
  assert.equal(secondDuplicateObj, null);
  assert.equal(secondDuplicateStr, null);

  // Missing, whitespace, and non-string toolUseIds each get distinct indexed fallback IDs
  assert.equal(anonMissing.choices[0].delta.tool_calls[0].index, 2);
  assert.match(anonMissing.choices[0].delta.tool_calls[0].id, /^call_2_\d+$/);
  assert.equal(anonWhitespace.choices[0].delta.tool_calls[0].index, 3);
  assert.match(anonWhitespace.choices[0].delta.tool_calls[0].id, /^call_3_\d+$/);
  assert.equal(anonNonString.choices[0].delta.tool_calls[0].index, 4);
  assert.match(anonNonString.choices[0].delta.tool_calls[0].id, /^call_4_\d+$/);

  assert.equal(done.choices[0].finish_reason, "tool_calls");
});

test("Kiro -> OpenAI: header-only and empty-string tool start frames stream args or flush '{}' on stop/finish", () => {
  const state = {};

  // Tool 0: header-only start frame followed by string delta with stop:true, then stray frame
  const startNoInput = convertKiroToOpenAI(
    { _eventType: "toolUseEvent", toolUseId: "call_hdr", name: "read_file" },
    state
  );
  const contWithStop = convertKiroToOpenAI(
    {
      _eventType: "toolUseEvent",
      toolUseId: "call_hdr",
      input: '{"path":"/tmp/x"}',
      stop: true,
    },
    state
  );
  const strayAfterStop = convertKiroToOpenAI(
    { _eventType: "toolUseEvent", toolUseId: "call_hdr", input: "garbage" },
    state
  );

  // Tool 1: empty-string start frame followed by object payload
  const startEmptyStr = convertKiroToOpenAI(
    { _eventType: "toolUseEvent", toolUseId: "call_obj", name: "stat_file", input: "" },
    state
  );
  const objFollowup = convertKiroToOpenAI(
    { _eventType: "toolUseEvent", toolUseId: "call_obj", input: { path: "/tmp/y" } },
    state
  );

  // Tool 2: zero-arg tool closed via stop:true
  const zeroArgStopStart = convertKiroToOpenAI(
    { _eventType: "toolUseEvent", toolUseId: "call_zero_stop", name: "ping", input: "" },
    state
  );
  const zeroArgStopEnd = convertKiroToOpenAI(
    { _eventType: "toolUseEvent", toolUseId: "call_zero_stop", stop: true },
    state
  );

  // Tool 3: zero-arg tool closed via stop:true with whitespace-only input
  const zeroArgWhitespaceStart = convertKiroToOpenAI(
    { _eventType: "toolUseEvent", toolUseId: "call_zero_ws", name: "healthcheck" },
    state
  );
  const zeroArgWhitespaceEnd = convertKiroToOpenAI(
    { _eventType: "toolUseEvent", toolUseId: "call_zero_ws", input: "  ", stop: true },
    state
  );
  const zeroArgWhitespaceStray = convertKiroToOpenAI(
    { _eventType: "toolUseEvent", toolUseId: "call_zero_ws", input: "extra" },
    state
  );

  // Tool 4: zero-arg tool left open until messageStopEvent
  const zeroArgFinishStart = convertKiroToOpenAI(
    { _eventType: "toolUseEvent", toolUseId: "call_zero_eof", name: "get_status" },
    state
  );
  const finishChunks = convertKiroToOpenAI({ _eventType: "messageStopEvent" }, state);

  assert.equal(startNoInput.choices[0].delta.tool_calls[0].index, 0);
  assert.equal(startNoInput.choices[0].delta.tool_calls[0].function.arguments, "");
  assert.deepEqual(contWithStop.choices[0].delta.tool_calls, [
    { index: 0, function: { arguments: '{"path":"/tmp/x"}' } },
  ]);
  assert.equal(strayAfterStop, null);

  assert.equal(startEmptyStr.choices[0].delta.tool_calls[0].index, 1);
  assert.equal(startEmptyStr.choices[0].delta.tool_calls[0].function.arguments, "");
  assert.deepEqual(objFollowup.choices[0].delta.tool_calls, [
    { index: 1, function: { arguments: '{"path":"/tmp/y"}' } },
  ]);

  assert.equal(zeroArgStopStart.choices[0].delta.tool_calls[0].index, 2);
  assert.deepEqual(zeroArgStopEnd.choices[0].delta.tool_calls, [
    { index: 2, function: { arguments: "{}" } },
  ]);

  assert.equal(zeroArgWhitespaceStart.choices[0].delta.tool_calls[0].index, 3);
  assert.deepEqual(zeroArgWhitespaceEnd.choices[0].delta.tool_calls, [
    { index: 3, function: { arguments: "{}" } },
  ]);
  assert.equal(zeroArgWhitespaceStray, null);

  assert.equal(zeroArgFinishStart.choices[0].delta.tool_calls[0].index, 4);
  assert.ok(Array.isArray(finishChunks), "finishStream flushes '{}' before terminal chunk");
  assert.equal(finishChunks.length, 2);
  assert.deepEqual(finishChunks[0].choices[0].delta.tool_calls, [
    { index: 4, function: { arguments: "{}" } },
  ]);
  assert.equal(finishChunks[1].choices[0].finish_reason, "tool_calls");
});

test("Kiro -> OpenAI: usageEvent is stored and final done event includes usage", () => {
  const state = {};
  const usage = convertKiroToOpenAI(
    'event:usageEvent\ndata:{"inputTokens":4,"outputTokens":6}\n\n',
    state
  );
  const done = convertKiroToOpenAI("event:done\ndata:{}\n\n", state);

  assert.equal(usage, null);
  assert.equal(done.choices[0].finish_reason, "stop");
  assert.deepEqual(done.usage, {
    prompt_tokens: 4,
    completion_tokens: 6,
    total_tokens: 10,
  });
});

test("Kiro -> OpenAI: already-normalized OpenAI chunks pass through unchanged", () => {
  const chunk = {
    object: "chat.completion.chunk",
    choices: [{ index: 0, delta: { content: "Hello" }, finish_reason: null }],
  };

  assert.equal(convertKiroToOpenAI(chunk, {}), chunk);
});

test("Kiro -> OpenAI: unknown or empty events are ignored", () => {
  assert.equal(convertKiroToOpenAI("event:unknown\ndata:{}\n\n", {}), null);
  assert.equal(convertKiroToOpenAI("event:assistantResponseEvent\n\n", {}), null);
});

test("Kiro mixed events emit one role and advance the index only for deltas", () => {
  const state = { chunkIndex: 0 };
  assert.equal(convertKiroToOpenAI("event:done\n", state), null);
  assert.deepEqual(state, { chunkIndex: 0 });
  const first = convertKiroToOpenAI(
    ':event-type:reasoningContentEvent\n:content-type:application/json\n{"content":"plan"}',
    state
  );
  assert.deepEqual(first.choices[0].delta, { role: "assistant", reasoning_content: "plan" });
  assert.equal(convertKiroToOpenAI({ assistantResponseEvent: { content: "" } }, state), null);
  const next = convertKiroToOpenAI({ assistantResponseEvent: { content: "answer" } }, state);
  assert.deepEqual(next.choices[0].delta, { content: "answer" });
  const done = convertKiroToOpenAI({ messageStopEvent: {} }, state);
  assert.deepEqual(done.choices[0].delta, {});
  assert.equal(state.chunkIndex, 2);
});
