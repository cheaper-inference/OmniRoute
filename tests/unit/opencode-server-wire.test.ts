import assert from "node:assert/strict";
import test from "node:test";

import {
  OpencodeTurnCollector,
  OpencodeV2TurnCollector,
  V2_DENY_ALL_PERMISSIONS,
  buildParts,
  buildTurns,
  buildV2Prompt,
  collectFiles,
  createSseSink,
  createStreamFrames,
  finalStreamFrames,
  firstExistingPath,
  isV2TerminalEvent,
  opencodeBinaryCandidates,
  parseCatalog,
  parseToolEnvelope,
  parseV2Catalog,
  partTextEmission,
  turnErrorOf,
  turnResultFromParts,
  turnResultFromV2Messages,
} from "../../open-sse/services/opencodeServerWire.ts";

// Pure helpers extracted from open-sse/executors/opencodeServer.ts. The end-to-end
// wire behaviour stays covered by tests/unit/opencode-server-executor.test.ts (v1)
// and tests/unit/opencode-server-executor-v2.test.ts (v2) against a fake
// `opencode serve`; these pin the branches one by one.

const TOOLS = [{ name: "get_weather", description: "weather", parameters: {} }];

function frameData(frame: string): unknown {
  assert.ok(frame.startsWith("data: ") && frame.endsWith("\n\n"), `not an SSE frame: ${frame}`);
  return JSON.parse(frame.slice("data: ".length, -2));
}

test("opencodeBinaryCandidates: POSIX install locations, then the bare command", () => {
  const { candidates, fallback } = opencodeBinaryCandidates("linux", { HOME: "/home/op" });
  assert.deepEqual(candidates, [
    "/home/op/.bun/bin/opencode",
    "/usr/local/bin/opencode",
    "/opt/homebrew/bin/opencode",
  ]);
  assert.equal(fallback, "opencode");
});

test("opencodeBinaryCandidates: Windows skips LOCALAPPDATA when unset", () => {
  const withLocal = opencodeBinaryCandidates("win32", { USERPROFILE: "U", LOCALAPPDATA: "L" });
  assert.equal(withLocal.candidates.length, 4);
  assert.match(withLocal.candidates[0], /opencode\.exe$/);
  assert.equal(withLocal.fallback, "opencode.cmd");
  const withoutLocal = opencodeBinaryCandidates("win32", { USERPROFILE: "U" });
  assert.equal(withoutLocal.candidates.length, 3);
});

test("firstExistingPath: returns the first hit and survives a throwing probe", () => {
  const exists = (candidate: string): boolean => {
    if (candidate === "b") throw new Error("EACCES");
    return candidate === "c";
  };
  assert.equal(firstExistingPath(["a", "b", "c", "d"], exists), "c");
  assert.equal(firstExistingPath(["a", "b"], exists), null);
});

test("parseCatalog: indexes models, derives free/limits/capabilities, first provider wins", () => {
  const { byModel, defaultProvider } = parseCatalog({
    providers: [
      {
        id: "opencode",
        models: {
          "free-model": {
            name: "Free Model",
            cost: { input: 0, output: 0 },
            limit: { context: 200000, output: 8192 },
            capabilities: { toolcall: true, reasoning: true, input: { image: true } },
          },
          "paid-model": { cost: { input: 1, output: 2 } },
        },
      },
      { id: "other", models: { "free-model": { name: "Shadowed" } } },
    ],
    default: { other: "x" },
  });
  assert.deepEqual(byModel.get("free-model"), {
    providerID: "opencode",
    modelID: "free-model",
    name: "Free Model",
    isFree: true,
    contextLength: 200000,
    outputLimit: 8192,
    toolCalling: true,
    reasoning: true,
    image: true,
  });
  const paid = byModel.get("paid-model");
  assert.equal(paid?.isFree, false);
  assert.equal(paid?.name, "paid-model");
  assert.equal(paid?.contextLength, 0);
  assert.equal(paid?.image, false);
  assert.equal(defaultProvider, "other");
  assert.equal(
    parseCatalog({ default: { opencode: "x", other: "y" } }).defaultProvider,
    "opencode"
  );
  assert.equal(parseCatalog(null).defaultProvider, "opencode");
  assert.equal(parseCatalog(null).byModel.size, 0);
});

test("collectFiles: reads the three OpenAI file shapes and drops unsafe or unknown parts", () => {
  const png = "data:image/png;base64,AAAA";
  const files = collectFiles([
    { type: "image_url", image_url: png },
    { type: "image_url", image_url: { url: "https://example.com/a.webp", mime: "image/x-own" } },
    { type: "input_image", image_url: { url: "https://example.com/b.jpg" } },
    { type: "input_image", url: "https://example.com/c.gif", mime_type: "image/gif" },
    { type: "input_file", file_url: "https://example.com/d.pdf" },
    { type: "input_file", url: "file:///etc/passwd" },
    { type: "image_url", image_url: "http://127.0.0.1/x.png" },
    // A prototype key must not resolve to a reader.
    { type: "constructor", url: "https://example.com/e.png" },
    { type: "text", text: "ignored" },
    null,
  ]);
  assert.deepEqual(files, [
    { url: png, mime: "image/png" },
    { url: "https://example.com/a.webp", mime: "image/x-own" },
    { url: "https://example.com/b.jpg", mime: "image/jpeg" },
    { url: "https://example.com/c.gif", mime: "image/gif" },
    { url: "https://example.com/d.pdf", mime: "application/pdf" },
  ]);
  assert.deepEqual(collectFiles("not an array"), []);
});

test("buildTurns: system chunks, function outputs as tool turns, Responses string input", () => {
  const { systemChunks, turns } = buildTurns({
    messages: [
      { role: "system", content: "be terse" },
      { role: "developer", content: [{ type: "text", text: "dev rule" }] },
      { role: "system", content: "" },
      { role: "user", content: "hi" },
      { type: "function_call_output", name: "get_weather", content: "sunny" },
      "garbage",
    ],
  });
  assert.deepEqual(systemChunks, ["be terse", "dev rule"]);
  assert.deepEqual(turns, [
    { role: "user", text: "hi", files: [] },
    { role: "tool", text: "get_weather -> sunny", files: [] },
  ]);

  assert.deepEqual(buildTurns({ input: "  just say OK " }).turns, [
    { role: "user", text: "  just say OK ", files: [] },
  ]);
  assert.deepEqual(buildTurns({ input: "   " }).turns, []);
  assert.deepEqual(buildTurns({ input: [{ role: "assistant", content: "prev" }] }).turns, [
    { role: "assistant", text: "prev", files: [] },
  ]);
});

test("parseToolEnvelope: plain and fenced envelopes become tool_calls", () => {
  const plain = parseToolEnvelope(
    '{"tool_calls":[{"name":"get_weather","arguments":{"city":"Lisboa"}}]}',
    TOOLS
  );
  assert.equal(plain?.length, 1);
  assert.equal(plain?.[0].type, "function");
  assert.match(String(plain?.[0].id), /^call_[0-9a-f]{32}$/);
  assert.deepEqual(plain?.[0].function, {
    name: "get_weather",
    arguments: '{"city":"Lisboa"}',
  });

  const fenced = parseToolEnvelope(
    'Sure:\n```json\n{"tool_calls":[{"name":"get_weather","arguments":"{\\"city\\":\\"Porto\\"}"}]}\n```',
    TOOLS
  );
  assert.equal(fenced?.[0].function.arguments, '{"city":"Porto"}');

  const noArgs = parseToolEnvelope('{"tool_calls":[{"name":"anything"}]}', []);
  assert.equal(noArgs?.[0].function.arguments, "{}");
});

test("parseToolEnvelope: prose, broken JSON, empty lists and unknown tools are rejected", () => {
  assert.equal(parseToolEnvelope("", TOOLS), null);
  assert.equal(parseToolEnvelope("just prose", TOOLS), null);
  assert.equal(parseToolEnvelope("{not json}", TOOLS), null);
  assert.equal(parseToolEnvelope('{"tool_calls":[]}', TOOLS), null);
  assert.equal(parseToolEnvelope('{"answer":"x"}', TOOLS), null);
  // One unknown or nameless call rejects the whole envelope.
  assert.equal(
    parseToolEnvelope('{"tool_calls":[{"name":"get_weather"},{"name":"rm_rf"}]}', TOOLS),
    null
  );
  assert.equal(parseToolEnvelope('{"tool_calls":[{"arguments":{}}]}', TOOLS), null);
});

test("partTextEmission: first sight, growth, rewrite and repeat", () => {
  assert.deepEqual(partTextEmission(undefined, "Hel"), { chunk: "Hel", countsAsDelta: true });
  assert.deepEqual(partTextEmission(undefined, ""), { chunk: null, countsAsDelta: true });
  assert.deepEqual(partTextEmission("Hel", "Hello"), { chunk: "lo", countsAsDelta: true });
  assert.deepEqual(partTextEmission("Hello", "Bye"), { chunk: "Bye", countsAsDelta: false });
  assert.deepEqual(partTextEmission("abc", ""), { chunk: "", countsAsDelta: false });
  assert.equal(partTextEmission("Hello", "Hello"), null);
});

test("OpencodeTurnCollector: only assistant parts count; deltas and part updates both stream", () => {
  const text: string[] = [];
  const reasoning: string[] = [];
  const collector = new OpencodeTurnCollector({
    onText: (delta) => text.push(delta),
    onReasoning: (delta) => reasoning.push(delta),
  });

  // The echoed user prompt arrives before any assistant message is known.
  collector.handle({
    type: "message.part.updated",
    properties: { part: { id: "u1", type: "text", text: "user prompt", messageID: "m-user" } },
  });
  collector.handle({
    type: "message.updated",
    properties: { info: { id: "m-user", role: "user", sessionID: "s" } },
  });
  collector.handle({
    type: "message.updated",
    properties: { info: { id: "m1", role: "assistant", sessionID: "s", finish: "stop" } },
  });
  collector.handle({
    type: "message.part.delta",
    properties: { messageID: "m1", partID: "p1", field: "text", delta: "Hel" },
  });
  collector.handle({
    type: "message.part.delta",
    properties: { messageID: "m1", partID: "p1", field: "reasoning", delta: "think" },
  });
  collector.handle({
    type: "message.part.delta",
    properties: { messageID: "m-user", partID: "u1", field: "text", delta: "leak" },
  });
  // A growing part.text after the deltas forwards only the unseen tail.
  collector.handle({
    type: "message.part.updated",
    properties: { part: { id: "p1", type: "text", text: "Hello", messageID: "m1" } },
  });
  collector.handle({
    type: "message.part.updated",
    properties: { part: { id: "r1", type: "thinking", text: "deep", messageID: "m1" } },
  });
  collector.handle({ type: "session.idle", properties: {} });

  assert.deepEqual(text, ["Hel", "lo"]);
  assert.deepEqual(reasoning, ["think", "deep"]);
  const result = collector.result();
  assert.equal(result.text, "Hello");
  assert.equal(result.reasoning, "deep");
  assert.equal(result.info.id, "m1");
});

test("OpencodeTurnCollector: falls back to the delta transcript when no part snapshot arrives", () => {
  const collector = new OpencodeTurnCollector();
  collector.handle({
    type: "message.updated",
    properties: { info: { id: "m1", role: "assistant", sessionID: "s" } },
  });
  for (const delta of ["str", "eamed"]) {
    collector.handle({
      type: "message.part.delta",
      properties: { messageID: "m1", field: "text", delta },
    });
  }
  assert.equal(collector.result().text, "streamed");
  assert.equal(collector.result().reasoning, "");
});

test("turnResultFromParts: joins text and reasoning parts of a blocking turn", () => {
  const result = turnResultFromParts({ id: "m1" }, [
    { type: "text", text: "A" },
    { type: "reasoning", text: "r1" },
    { type: "tool" },
    { type: "text", text: "B" },
    { type: "thinking", text: "r2" },
  ]);
  assert.deepEqual(result, { info: { id: "m1" }, text: "AB", reasoning: "r1r2" });
  assert.deepEqual(turnResultFromParts(undefined, undefined), {
    info: {},
    text: "",
    reasoning: "",
  });
});

test("stream frames (chat): role chunk, deltas, tool call, usage on the final chunk", () => {
  const frames = createStreamFrames("chat", { id: "chatcmpl-1", created: 7, model: "m" });
  assert.deepEqual(frameData(frames.created()), {
    id: "chatcmpl-1",
    object: "chat.completion.chunk",
    created: 7,
    model: "m",
    choices: [{ index: 0, delta: { role: "assistant", content: "" }, finish_reason: null }],
  });
  assert.deepEqual(dataChoiceDelta(frames.text("hi")), { content: "hi" });
  assert.deepEqual(dataChoiceDelta(frames.reasoning("r")), { reasoning_content: "r" });

  const out = finalStreamFrames(frames, { info: {}, text: "x", reasoning: "" }, TOOLS, false);
  assert.equal(out.length, 2);
  assert.equal(
    (frameData(out[0]) as { choices: Array<{ finish_reason: string }> }).choices[0].finish_reason,
    "stop"
  );
  assert.equal(out[1], "data: [DONE]\n\n");

  const toolOut = finalStreamFrames(
    frames,
    {
      info: { tokens: { input: 3, output: 2 } },
      text: '{"tool_calls":[{"name":"get_weather"}]}',
      reasoning: "",
    },
    TOOLS,
    true
  );
  assert.equal(toolOut.length, 3);
  assert.equal(
    (dataChoiceDelta(toolOut[0]) as { tool_calls: Array<{ function: { name: string } }> })
      .tool_calls[0].function.name,
    "get_weather"
  );
  const final = frameData(toolOut[1]) as {
    choices: Array<{ finish_reason: string }>;
    usage: { prompt_tokens: number; completion_tokens: number };
  };
  assert.equal(final.choices[0].finish_reason, "tool_calls");
  assert.equal(final.usage.prompt_tokens, 3);
  assert.equal(final.usage.completion_tokens, 2);
  assert.equal(toolOut[2], "data: [DONE]\n\n");
});

test("finalStreamFrames: in tool mode, plain prose is released at the end in one piece", () => {
  const frames = createStreamFrames("chat", { id: "c", created: 1, model: "m" });
  const out = finalStreamFrames(
    frames,
    { info: {}, text: "no tools needed", reasoning: "" },
    TOOLS,
    true
  );
  assert.equal(out.length, 3);
  assert.deepEqual(dataChoiceDelta(out[0]), { content: "no tools needed" });
  // Without tool mode the deltas already streamed, so nothing is repeated.
  const plain = finalStreamFrames(frames, { info: {}, text: "streamed", reasoning: "" }, [], false);
  assert.equal(plain.length, 2);
});

test("stream frames (responses): created, deltas, function_call item, completed, error", () => {
  const frames = createStreamFrames("responses", { id: "resp-1", created: 9, model: "m" });
  assert.deepEqual(frameData(frames.created()), {
    type: "response.created",
    response: {
      id: "resp-1",
      object: "response",
      created_at: 9,
      status: "in_progress",
      model: "m",
      output: [],
    },
  });
  assert.deepEqual(frameData(frames.text("d")), {
    type: "response.output_text.delta",
    item_id: "resp-1",
    output_index: 0,
    delta: "d",
  });
  assert.deepEqual(frameData(frames.reasoning("r")), {
    type: "response.reasoning_summary_text.delta",
    item_id: "resp-1",
    delta: "r",
  });
  const out = finalStreamFrames(
    frames,
    { info: {}, text: '{"tool_calls":[{"name":"get_weather","arguments":{}}]}', reasoning: "" },
    TOOLS,
    true
  );
  const item = frameData(out[0]) as { type: string; item: { type: string; name: string } };
  assert.equal(item.type, "response.output_item.done");
  assert.equal(item.item.type, "function_call");
  assert.equal(item.item.name, "get_weather");
  const completed = frameData(out[1]) as { type: string; response: { tool_choice: string } };
  assert.equal(completed.type, "response.completed");
  assert.equal(completed.response.tool_choice, "required");
  assert.deepEqual(frameData(frames.error({ message: "x" })), {
    type: "error",
    error: { message: "x" },
  });
  const chat = createStreamFrames("chat", { id: "c", created: 1, model: "m" });
  assert.deepEqual(frameData(chat.error({ message: "x" })), { error: { message: "x" } });
});

test("createSseSink: emits until closed, ignores empty text and a second close", async () => {
  const sink = createSseSink();
  sink.emit("data: a\n\n");
  sink.emit("");
  sink.close();
  sink.emit("data: late\n\n");
  sink.close();
  assert.equal(await new Response(sink.stream).text(), "data: a\n\n");
});

function dataChoiceDelta(frame: string): unknown {
  const parsed = frameData(frame) as { choices: Array<{ delta: unknown }> };
  return parsed.choices[0].delta;
}

test("buildTurns: assistant tool calls are replayed and tool results name their function", () => {
  const { turns } = buildTurns({
    messages: [
      { role: "user", content: "weather in Paris?" },
      {
        role: "assistant",
        content: null,
        tool_calls: [
          {
            id: "call_1",
            type: "function",
            function: { name: "get_weather", arguments: '{"city":"Paris"}' },
          },
        ],
      },
      { role: "tool", tool_call_id: "call_1", content: "sunny" },
      { role: "tool", tool_call_id: "call_unknown", content: "orphan" },
    ],
  });
  assert.deepEqual(turns, [
    { role: "user", text: "weather in Paris?", files: [] },
    {
      role: "assistant",
      text: '{"tool_calls":[{"name":"get_weather","arguments":{"city":"Paris"}}]}',
      files: [],
    },
    { role: "tool", text: "get_weather -> sunny", files: [] },
    { role: "tool", text: "orphan", files: [] },
  ]);
  const prompt = buildParts(turns)[0] as { text?: string };
  assert.match(String(prompt.text), /\[assistant\] \{"tool_calls":\[\{"name":"get_weather"/);
});

test("parseV2Catalog: keeps enabled chat models, ref id and upstream alias, drops disabled/non-chat", () => {
  const { byModel, defaultProvider } = parseV2Catalog({
    data: [
      {
        id: "ref-model",
        modelID: "upstream-model",
        providerID: "opencode",
        name: "Ref Model",
        type: "chat",
        enabled: true,
        capabilities: { tools: true, input: ["text", "image"], output: ["reasoning"] },
        cost: [{ input: 0, output: 0, cache: { read: 0, write: 0 } }],
        limit: { context: 200000, output: 8192 },
      },
      {
        id: "paid-model",
        modelID: "paid-model",
        providerID: "opencode",
        name: "Paid Model",
        type: "chat",
        enabled: true,
        capabilities: { tools: false, input: ["text"], output: ["text"] },
        cost: [{ input: 2.5, output: 15, cache: { read: 0, write: 0 } }],
        limit: { context: 100000, output: 4096 },
      },
      {
        id: "disabled-model",
        modelID: "disabled-model",
        providerID: "opencode",
        name: "Disabled",
        type: "chat",
        enabled: false,
        capabilities: { tools: true },
        cost: [],
        limit: { context: 1, output: 1 },
      },
      {
        id: "embed-model",
        modelID: "embed-model",
        providerID: "opencode",
        name: "Embed",
        type: "embedding",
        enabled: true,
        capabilities: { tools: false, input: ["text"], output: ["text"] },
        cost: [],
        limit: { context: 1, output: 1 },
      },
    ],
  });
  assert.equal(defaultProvider, "opencode");
  const ref = byModel.get("ref-model");
  assert.ok(ref);
  assert.equal(ref.providerID, "opencode");
  assert.equal(ref.modelID, "ref-model");
  assert.equal(ref.name, "Ref Model");
  assert.equal(ref.isFree, true);
  assert.equal(ref.contextLength, 200000);
  assert.equal(ref.outputLimit, 8192);
  assert.equal(ref.toolCalling, true);
  assert.equal(ref.reasoning, true);
  assert.equal(ref.image, true);
  assert.equal(byModel.get("upstream-model"), ref, "upstream modelID is an alias");
  const paid = byModel.get("paid-model");
  assert.ok(paid);
  assert.equal(paid.isFree, false);
  assert.equal(paid.toolCalling, false);
  assert.equal(byModel.has("disabled-model"), false);
  assert.equal(byModel.has("embed-model"), false);
});

test("parseV2Catalog: canonical reference IDs win over an earlier model's upstream alias", () => {
  const { byModel } = parseV2Catalog({
    data: [
      {
        id: "ref-a",
        modelID: "ref-b",
        providerID: "opencode",
        name: "A",
        type: "chat",
        enabled: true,
        capabilities: { input: ["text"], output: ["text"] },
        cost: [{ input: 0, output: 0, cache: { read: 0, write: 0 } }],
        limit: { context: 1000, output: 100 },
      },
      {
        id: "ref-b",
        modelID: "ref-b-upstream",
        providerID: "opencode",
        name: "B",
        type: "chat",
        enabled: true,
        capabilities: { input: ["text"], output: ["text"] },
        cost: [{ input: 0, output: 0, cache: { read: 0, write: 0 } }],
        limit: { context: 1000, output: 100 },
      },
    ],
  });
  assert.equal(byModel.get("ref-a")?.modelID, "ref-a");
  assert.equal(byModel.get("ref-b")?.modelID, "ref-b");
  assert.equal(byModel.get("ref-b")?.name, "B");
  assert.equal(byModel.get("ref-b-upstream")?.modelID, "ref-b");
});

test("buildV2Prompt: flattens system/tool text into the prompt and forwards data URLs only", () => {
  const prompt = buildV2Prompt(
    {
      messages: [
        { role: "system", content: "be terse" },
        {
          role: "user",
          content: [
            { type: "text", text: "look" },
            { type: "image_url", image_url: { url: "https://example.com/ok.png" } },
            { type: "image_url", image_url: { url: "data:image/png;base64,AAAA" } },
            { type: "input_file", file_url: "/etc/shadow" },
          ],
        },
      ],
    },
    "tool protocol"
  );
  assert.match(prompt.text, /\[system\] be terse/);
  assert.match(prompt.text, /\[system\] tool protocol/);
  assert.match(prompt.text, /\[user\] look/);
  assert.match(prompt.text, /\[attachment: image\/png\]/);
  assert.doesNotMatch(prompt.text, /ok\.png|shadow|data:image/);
  assert.deepEqual(prompt.files, [{ uri: "data:image/png;base64,AAAA", name: "attachment.png" }]);
});

test("turnResultFromV2Messages: joins assistant parts, sums tokens and normalizes structured errors", () => {
  const ok = turnResultFromV2Messages({
    data: [
      { type: "idle", id: "msg_idle", outcome: "succeeded" },
      {
        type: "assistant",
        id: "msg_a",
        finish: "stop",
        tokens: { input: 12, output: 3, reasoning: 1, cache: { read: 8, write: 0 } },
        content: [
          { type: "reasoning", text: "think" },
          { type: "text", text: "hi" },
        ],
      },
      { type: "user", id: "msg_u", text: "look" },
    ],
  });
  assert.equal(ok.text, "hi");
  assert.equal(ok.reasoning, "think");
  assert.equal(ok.info.finish, "stop");
  assert.equal(ok.info.tokens?.input, 12);
  assert.equal(ok.info.tokens?.cache?.read, 8);
  assert.equal(ok.error, undefined);

  const failed = turnResultFromV2Messages({
    data: [
      {
        type: "assistant",
        id: "msg_e",
        finish: "error",
        error: { type: "provider.free-limit", message: "secret upstream text", status: 429 },
        content: [],
      },
    ],
  });
  assert.equal(failed.text, "");
  assert.deepEqual(failed.error, { name: "provider.free-limit", status: 429 });
  assert.doesNotMatch(JSON.stringify(failed.error), /secret upstream text/);

  const idleOnly = turnResultFromV2Messages({
    data: [
      {
        type: "idle",
        id: "msg_idle_failed",
        outcome: "failed",
        error: { type: "provider.idle-limit", message: "secret idle text", status: 429 },
      },
      {
        type: "assistant",
        id: "msg_no_error",
        finish: "error",
        content: [{ type: "text", text: "partial" }],
      },
    ],
  });
  assert.equal(idleOnly.text, "partial");
  assert.deepEqual(idleOnly.error, { name: "provider.idle-limit", status: 429 });
  assert.doesNotMatch(JSON.stringify(idleOnly.error), /secret idle text/);

  assert.deepEqual(turnErrorOf({ name: "ProviderAuthError", data: { statusCode: 401 } }), {
    name: "ProviderAuthError",
    status: 401,
  });
  assert.deepEqual(turnErrorOf({ type: "provider.rate-limit", status: 429 }), {
    name: "provider.rate-limit",
    status: 429,
  });
});

test("OpencodeV2TurnCollector: streams deltas, uses ended snapshots as fallback, and maps terminal events", () => {
  const text: string[] = [];
  const reasoning: string[] = [];
  const collector = new OpencodeV2TurnCollector({
    onText: (delta) => text.push(delta),
    onReasoning: (delta) => reasoning.push(delta),
  });
  const events = [
    {
      type: "session.step.started",
      data: { sessionID: "ses_1", assistantMessageID: "msg_a", agent: "build", started: 1 },
    },
    {
      type: "session.reasoning.delta",
      data: { sessionID: "ses_1", assistantMessageID: "msg_a", ordinal: 1, delta: "th" },
    },
    {
      type: "session.reasoning.delta",
      data: { sessionID: "ses_1", assistantMessageID: "msg_a", ordinal: 1, delta: "ink" },
    },
    {
      type: "session.reasoning.ended",
      data: { sessionID: "ses_1", assistantMessageID: "msg_a", ordinal: 1, text: "think" },
    },
    {
      type: "session.text.delta",
      data: { sessionID: "ses_1", assistantMessageID: "msg_a", ordinal: 0, delta: "hel" },
    },
    {
      type: "session.text.delta",
      data: { sessionID: "ses_1", assistantMessageID: "msg_a", ordinal: 0, delta: "lo" },
    },
    {
      type: "session.text.ended",
      data: { sessionID: "ses_1", assistantMessageID: "msg_a", ordinal: 0, text: "hello" },
    },
    {
      type: "session.step.ended",
      data: {
        sessionID: "ses_1",
        assistantMessageID: "msg_a",
        finish: "stop",
        tokens: { input: 12, output: 3, reasoning: 1, cache: { read: 8, write: 0 } },
      },
    },
  ];
  for (const event of events) collector.handle(event);
  assert.equal(text.join(""), "hello");
  assert.equal(reasoning.join(""), "think");
  const result = collector.result();
  assert.equal(result.text, "hello");
  assert.equal(result.reasoning, "think");
  assert.equal(result.info.id, "msg_a");
  assert.equal(result.info.finish, "stop");
  assert.equal(result.info.tokens?.input, 12);
  assert.equal(result.error, undefined);

  const snapshotOnly: string[] = [];
  const snapshot = new OpencodeV2TurnCollector({ onText: (delta) => snapshotOnly.push(delta) });
  snapshot.handle({
    type: "session.text.ended",
    data: { sessionID: "ses_2", assistantMessageID: "msg_b", ordinal: 0, text: "snapshot" },
  });
  assert.deepEqual(snapshotOnly, ["snapshot"]);
  assert.equal(snapshot.result().text, "snapshot");

  assert.equal(isV2TerminalEvent({ type: "session.execution.succeeded" }), true);
  assert.equal(isV2TerminalEvent({ type: "session.execution.failed" }), true);
  assert.equal(isV2TerminalEvent({ type: "session.execution.interrupted" }), true);
  assert.equal(isV2TerminalEvent({ type: "session.idle" }), true);
  assert.equal(
    isV2TerminalEvent({ type: "session.status", data: { status: { type: "idle" } } }),
    true
  );
  assert.equal(
    isV2TerminalEvent({ type: "session.status", data: { status: { type: "busy" } } }),
    false
  );
  assert.equal(isV2TerminalEvent({ type: "session.text.delta" }), false);

  const retry = new OpencodeV2TurnCollector({});
  retry.handle({
    type: "session.step.failed",
    data: {
      sessionID: "ses_3",
      assistantMessageID: "msg_c",
      error: { type: "provider.busy", message: "retry", status: 503 },
    },
  });
  assert.equal(retry.result().error?.name, "provider.busy");
  retry.handle({
    type: "session.step.started",
    data: { sessionID: "ses_3", assistantMessageID: "msg_d", agent: "build", started: 2 },
  });
  retry.handle({
    type: "session.text.ended",
    data: { sessionID: "ses_3", assistantMessageID: "msg_d", ordinal: 0, text: "ok" },
  });
  retry.handle({ type: "session.execution.succeeded", data: { sessionID: "ses_3" } });
  assert.equal(retry.result().text, "ok");
  assert.equal(retry.result().error, undefined);

  assert.deepEqual([...V2_DENY_ALL_PERMISSIONS], [{ action: "*", resource: "*", effect: "deny" }]);
});
