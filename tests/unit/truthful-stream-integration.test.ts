import assert from "node:assert/strict";
import test from "node:test";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import type { StreamCompletePayload } from "../../open-sse/utils/streamCompletePayload.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { computeCostFromPricing } from "../../src/lib/usage/costCalculator.ts";
import { createGeneratedContentTracker } from "../../open-sse/utils/streamGeneratedContent.ts";
import {
  getLoggedInputTokens,
  getPromptCacheReadTokensOrNull,
} from "../../src/lib/usage/tokenAccounting.ts";
import { deriveUsageEvidence } from "../../open-sse/utils/usageEvidence.ts";
import { estimateOutputTokens, type UsageLike } from "../../open-sse/utils/usageTracking.ts";
import { readStreamPartialUsage } from "../../open-sse/utils/streamPartialUsage.ts";
import { resolveTrailingUsageSummary } from "../../open-sse/utils/passthroughTrailingUsage.ts";

test.after(() => resetDbInstance());
const body = { messages: [{ role: "user", content: "A synthetic accounting request" }] };
const modes = ["translate", "passthrough"] as const;
const encodeEvents = (events: unknown[]) =>
  events.map((e) => `data: ${JSON.stringify(e)}\n\n`).join("");
async function run(mode: "translate" | "passthrough", blocks: unknown[], final = 0) {
  let receipt: Record<string, unknown> = {};
  const stream = createSSEStream({
    mode,
    targetFormat: FORMATS.CLAUDE,
    sourceFormat: mode === "translate" ? FORMATS.OPENAI : FORMATS.CLAUDE,
    clientResponseFormat: FORMATS.CLAUDE,
    provider: "anthropic",
    body,
    onComplete(result) {
      receipt = result.usage as Record<string, unknown>;
    },
  });
  const events = [
    {
      type: "message_start",
      message: {
        id: "msg_fixture",
        role: "assistant",
        content: [],
        usage: { input_tokens: 10, output_tokens: 0 },
      },
    },
    ...blocks,
    { type: "message_delta", delta: { stop_reason: "end_turn" }, usage: { output_tokens: final } },
    { type: "message_stop" },
  ];
  const bytes = new TextEncoder().encode(encodeEvents(events));
  const input = new ReadableStream({
    start(controller) {
      for (const byte of bytes) controller.enqueue(Uint8Array.of(byte));
      controller.close();
    },
  });
  const wire = await new Response(input.pipeThrough(stream)).text();
  return { receipt, wire };
}
for (const mode of modes) {
  test(`${mode}: zero final output with UTF-8 text is estimated independently of reported input`, async () => {
    const { receipt, wire } = await run(mode, [
      { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } },
      {
        type: "content_block_delta",
        index: 0,
        delta: { type: "text_delta", text: "سلام synthetic answer" },
      },
      { type: "content_block_stop", index: 0 },
    ]);
    assert.equal(receipt.prompt_tokens, 10);
    assert.ok(Number(receipt.completion_tokens) > 0);
    assert.equal(receipt.estimated, true);
    assert.equal(receipt.cache_read_input_tokens, undefined);
    assert.equal(receipt.cache_creation_input_tokens, undefined);
    assert.ok(wire.includes("سلام"));
  });
  test(`${mode}: positive final receipt wins fallback`, async () => {
    const { receipt } = await run(
      mode,
      [
        {
          type: "content_block_start",
          index: 0,
          content_block: { type: "text", text: "initial generated answer" },
        },
        { type: "content_block_stop", index: 0 },
      ],
      37
    );
    assert.equal(receipt.completion_tokens, 37);
    assert.notEqual(receipt.estimated, true);
  });
  test(`${mode}: tool arguments counted once and evidence survives reconstructed summaries`, async () => {
    let complete: Record<string, unknown> = {};
    const stream = createSSEStream({
      mode,
      targetFormat: FORMATS.OPENAI,
      sourceFormat: FORMATS.OPENAI,
      clientResponseFormat: FORMATS.OPENAI,
      provider: "openai",
      body,
      onComplete(value) {
        complete = value as unknown as Record<string, unknown>;
      },
    });
    const args = '{"location":"synthetic location"}';
    const events = [
      {
        choices: [
          {
            index: 0,
            delta: {
              tool_calls: [
                {
                  index: 0,
                  id: "call_fixture",
                  type: "function",
                  function: { name: "lookup", arguments: args },
                },
              ],
            },
            finish_reason: null,
          },
        ],
      },
      { choices: [{ index: 0, delta: {}, finish_reason: "tool_calls" }] },
    ];
    await new Response(
      new Response(encodeEvents(events) + "data: [DONE]\n\n").body!.pipeThrough(stream)
    ).text();
    const receipt = complete.usage as Record<string, unknown>;
    assert.equal(receipt.completion_tokens, estimateOutputTokens(args.length));
    const summary = JSON.parse(JSON.stringify(complete.responseBody));
    assert.deepEqual(summary.usage.usage_evidence, receipt.usage_evidence);
    assert.deepEqual(readStreamPartialUsage(stream)?.usage_evidence, receipt.usage_evidence);
  });
  test(`${mode}: Responses tool deltas and completed snapshots do not double count`, async () => {
    let usage: Record<string, unknown> = {};
    const stream = createSSEStream({
      mode,
      targetFormat: FORMATS.OPENAI_RESPONSES,
      sourceFormat: FORMATS.OPENAI,
      clientResponseFormat: FORMATS.OPENAI_RESPONSES,
      provider: "openai",
      body,
      onComplete(result) {
        usage = result.usage as Record<string, unknown>;
      },
    });
    const args = '{"action":"synthetic tool argument"}';
    const item = {
      id: "fc_truthful",
      call_id: "call_truthful",
      name: "lookup",
      type: "function_call",
      arguments: args,
      status: "completed",
    };
    const response = { id: "resp_truthful", object: "response", status: "in_progress", output: [] };
    const events = [
      { type: "response.created", response },
      {
        type: "response.output_item.added",
        output_index: 0,
        item: { ...item, arguments: "", status: "in_progress" },
      },
      {
        type: "response.function_call_arguments.delta",
        output_index: 0,
        item_id: item.id,
        delta: args,
      },
      {
        type: "response.function_call_arguments.done",
        output_index: 0,
        item_id: item.id,
        arguments: args,
      },
      { type: "response.output_item.done", output_index: 0, item },
      {
        type: "response.completed",
        response: {
          ...response,
          status: "completed",
          output: [item],
          usage: { input_tokens: 10, output_tokens: 0, total_tokens: 10 },
        },
      },
    ];
    await new Response(new Response(encodeEvents(events)).body!.pipeThrough(stream)).text();
    assert.equal(usage.completion_tokens ?? usage.output_tokens, estimateOutputTokens(args.length));
  });
  test(`${mode}: concurrent native receipts do not share generated content`, async () => {
    const blocks = (text: string) => [
      { type: "content_block_start", index: 0, content_block: { type: "text", text } },
      { type: "content_block_stop", index: 0 },
    ];
    const [first, second] = await Promise.all([
      run(mode, blocks("tiny")),
      run(mode, blocks("a considerably longer synthetic output")),
    ]);
    assert.equal(first.receipt.completion_tokens, estimateOutputTokens(4));
    assert.equal(
      second.receipt.completion_tokens,
      estimateOutputTokens("a considerably longer synthetic output".length)
    );
  });
  test(`${mode}: error after native thinking/tool output retains mixed partial evidence`, async () => {
    let completion: Record<string, unknown> = {};
    const stream = createSSEStream({
      mode,
      targetFormat: FORMATS.CLAUDE,
      sourceFormat: FORMATS.OPENAI,
      clientResponseFormat: FORMATS.CLAUDE,
      provider: "anthropic",
      body,
      onComplete(value) {
        completion = value as unknown as Record<string, unknown>;
      },
    });
    const events = [
      {
        type: "message_start",
        message: {
          id: "msg_partial",
          role: "assistant",
          content: [],
          usage: { input_tokens: 10, output_tokens: 0 },
        },
      },
      {
        type: "content_block_start",
        index: 0,
        content_block: { type: "thinking", thinking: "thinking" },
      },
      {
        type: "content_block_delta",
        index: 0,
        delta: { type: "signature_delta", signature: "opaque" },
      },
      { type: "content_block_stop", index: 0 },
      {
        type: "content_block_start",
        index: 1,
        content_block: { type: "tool_use", id: "tool_partial", name: "lookup", input: {} },
      },
      {
        type: "content_block_delta",
        index: 1,
        delta: { type: "input_json_delta", partial_json: '{"a":1}' },
      },
      { type: "error", error: { type: "overloaded_error", message: "Synthetic upstream failure" } },
    ];
    await new Response(new Response(encodeEvents(events)).body!.pipeThrough(stream))
      .text()
      .catch(() => {});
    const receipt = (completion.usage ?? readStreamPartialUsage(stream)) as Record<string, unknown>;
    assert.equal(receipt.prompt_tokens, 10);
    assert.equal(
      receipt.completion_tokens,
      estimateOutputTokens("thinking".length + '{"a":1}'.length)
    );
    assert.deepEqual(receipt.usage_evidence, {
      input: { source: "reported" },
      output: { source: "estimated", method: "observed_characters" },
      cacheRead: { source: "unknown" },
      cacheCreation: { source: "unknown" },
    });
  });
  test(`${mode}: repeated OpenAI message snapshots after deltas are counted once`, async () => {
    let receipt: Record<string, unknown> = {};
    const stream = createSSEStream({
      mode,
      targetFormat: FORMATS.OPENAI,
      sourceFormat: FORMATS.OPENAI,
      clientResponseFormat: FORMATS.OPENAI,
      provider: "openai",
      body,
      onComplete(value) {
        receipt = value.usage as Record<string, unknown>;
      },
    });
    const tool = (args: string) => [
      {
        index: 0,
        id: "call_snapshot",
        type: "function",
        function: { name: "lookup", arguments: args },
      },
    ];
    const message = {
      role: "assistant",
      content: "hello synthetic",
      reasoning_content: "readable reasoning",
      tool_calls: tool('{"query":"fixture"}'),
    };
    const events = [
      {
        choices: [
          {
            index: 0,
            delta: {
              content: "hello ",
              reasoning_content: "readable ",
              tool_calls: tool('{"query":'),
            },
          },
        ],
      },
      { choices: [{ index: 0, message }] },
      { choices: [{ index: 0, message: JSON.parse(JSON.stringify(message)) }] },
      { choices: [{ index: 0, delta: { content: " answer" } }] },
      { choices: [{ index: 0, message: { ...message, content: message.content + " answer" } }] },
      { choices: [{ index: 0, delta: {}, finish_reason: "stop" }] },
    ];
    await new Response(
      new Response(encodeEvents(events) + "data: [DONE]\n\n").body!.pipeThrough(stream)
    ).text();
    assert.equal(
      receipt.completion_tokens,
      estimateOutputTokens(
        "hello synthetic answerreadable reasoning".length + '{"query":"fixture"}'.length
      )
    );
  });
}

test("raw content tracking excludes opaque data and does not repeat Responses snapshots", () => {
  const tracker = createGeneratedContentTracker();
  const args = '{"answer":"synthetic"}';
  const item = { id: "fc_fixture", type: "function_call", arguments: args };
  tracker.observe({
    type: "response.function_call_arguments.delta",
    item_id: item.id,
    delta: args,
  });
  tracker.observe({ type: "response.output_item.done", item });
  tracker.observe({ type: "response.completed", response: { output: [item] } });
  tracker.observe({
    type: "response.reasoning.encrypted_content.delta",
    delta: "opaque encrypted bytes",
  });
  assert.equal(tracker.getLength(), args.length);
});
test("Claude initial blocks, thinking and tool deltas are counted once without signatures", () => {
  const tracker = createGeneratedContentTracker();
  const initial = {
    type: "content_block_start",
    index: 0,
    content_block: { type: "text", text: "initial" },
  };
  tracker.observe(initial);
  tracker.observe(initial);
  tracker.observe({ ...initial });
  tracker.observe({
    type: "content_block_delta",
    index: 0,
    delta: { type: "text_delta", text: "text" },
  });
  tracker.observe({
    type: "content_block_start",
    index: 1,
    content_block: { type: "thinking", thinking: "thought" },
  });
  tracker.observe({
    type: "content_block_delta",
    index: 1,
    delta: { type: "signature_delta", signature: "not generated text" },
  });
  tracker.observe({
    type: "content_block_start",
    index: 2,
    content_block: { type: "tool_use", input: {} },
  });
  tracker.observe({
    type: "content_block_delta",
    index: 2,
    delta: { type: "input_json_delta", partial_json: '{"a":1}' },
  });
  assert.equal(tracker.getLength(), "initialtextthought".length + '{"a":1}'.length);
  assert.equal(createGeneratedContentTracker().getLength(), 0);
});
test("trailing input repair labels only input and preserves final reported output", () => {
  const result = resolveTrailingUsageSummary(
    { prompt_tokens: 0, completion_tokens: 19, total_tokens: 19 },
    null,
    body,
    700,
    FORMATS.OPENAI
  );
  assert.ok(result.prompt_tokens > 0);
  assert.equal(result.completion_tokens, 19);
  assert.equal(result.estimated, true);
  assert.deepEqual(result.usage_evidence, {
    input: { source: "estimated", method: "request_body_heuristic" },
    output: { source: "reported" },
    cacheRead: { source: "unknown" },
    cacheCreation: { source: "unknown" },
  });
});
test("output-only trailing receipt retains previous reported input and unknown cache", () => {
  const result = resolveTrailingUsageSummary(
    { completion_tokens: 7 },
    { prompt_tokens: 100, completion_tokens: 1 },
    body,
    700,
    FORMATS.OPENAI
  );
  assert.equal(result.prompt_tokens, 100);
  assert.equal(result.completion_tokens, 7);
  assert.notEqual(result.estimated, true);
  assert.deepEqual(result.usage_evidence, {
    input: { source: "reported" },
    output: { source: "reported" },
    cacheRead: { source: "unknown" },
    cacheCreation: { source: "unknown" },
  });
});
test("trailing repair and partial merge derive omitted totals without replacing reported totals", () => {
  const repaired = resolveTrailingUsageSummary(
    { prompt_tokens: 0, completion_tokens: 7 },
    null,
    body,
    70,
    FORMATS.OPENAI
  );
  assert.equal(repaired.total_tokens, repaired.prompt_tokens + 7);
  const merged = resolveTrailingUsageSummary(
    { completion_tokens: 7 },
    { prompt_tokens: 100, completion_tokens: 1, total_tokens: 101 },
    body,
    70,
    FORMATS.OPENAI
  );
  assert.equal(merged.total_tokens, 107);
  const reported = resolveTrailingUsageSummary(
    { prompt_tokens: 100, completion_tokens: 7, total_tokens: 109 },
    null,
    body,
    70,
    FORMATS.OPENAI
  );
  assert.equal(reported.total_tokens, 109);
});
test("passthrough wire trailing partial receipt keeps input and derives total", async () => {
  const stream = createSSEStream({
    mode: "passthrough",
    clientResponseFormat: FORMATS.OPENAI,
    provider: "openai",
    body,
    onComplete() {},
  });
  const events = [
    {
      choices: [{ index: 0, delta: { content: "synthetic" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 100, completion_tokens: 1, total_tokens: 101 },
    },
    { choices: [], usage: { completion_tokens: 7 } },
  ];
  const wire = await new Response(
    new Response(encodeEvents(events) + "data: [DONE]\n\n").body!.pipeThrough(stream)
  ).text();
  const frames = wire
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)));
  const trailing = frames.find((frame) => frame.choices?.length === 0 && frame.usage)?.usage;
  assert.equal(trailing.prompt_tokens, 100);
  assert.equal(trailing.completion_tokens, 7);
  assert.equal(trailing.total_tokens, 107);
});

const chatOptions = {
  mode: "translate",
  targetFormat: FORMATS.OPENAI,
  sourceFormat: FORMATS.CLAUDE,
  provider: "google-ai-ultra-hermes",
  body,
};
const chatText = (usage?: UsageLike) => ({
  choices: [{ index: 0, delta: { content: "answer" }, finish_reason: null }],
  usage,
});
const chatFinish = { choices: [{ index: 0, delta: {}, finish_reason: "stop" }] };
const chatInput = { prompt_tokens: 100, prompt_tokens_details: { cached_tokens: 80 } };
const chatOutput = { completion_tokens: 7, completion_tokens_details: { reasoning_tokens: 2 } };

type ChatBody = { usage: UsageLike };
type ChatPayload = { summary: ChatBody };

async function replayChat(input: string) {
  const completions: StreamCompletePayload[] = [];
  const stream = createSSEStream({
    ...chatOptions,
    onComplete(result) {
      completions.push(result);
    },
  });
  const wire = await new Response(new Response(input).body!.pipeThrough(stream)).text();
  assert.equal(completions.length, 1);
  const [result] = completions;
  assert.equal(result.status, 200);
  const frames = wire
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)) as { type: string; usage?: UsageLike });
  const terminal = frames.filter(
    (event) => event.type === "message_delta" || event.type === "message_stop"
  );
  assert.deepEqual(
    terminal.map((event) => event.type),
    ["message_delta", "message_stop"]
  );
  const client = terminal[0].usage;
  assert.ok(client);
  assert.equal(frames.filter((event) => event.usage !== undefined).length, 1);
  const partial = readStreamPartialUsage(stream);
  assert.ok(partial);
  return {
    receipt: result.usage as UsageLike,
    response: (result.responseBody as ChatBody).usage,
    logged: (result.callLogResponseBody as ChatBody).usage,
    provider: (result.providerPayload as ChatPayload).summary.usage,
    clientSummary: (result.clientPayload as ChatPayload).summary.usage,
    client,
    partial,
  };
}

function readChatAsClaude(
  first: UsageLike | undefined,
  last: UsageLike,
  ending = "\n\ndata: [DONE]\n\n"
) {
  const tail = { choices: [], usage: last };
  return replayChat(
    encodeEvents([chatText(first), chatFinish]) + `data: ${JSON.stringify(tail)}${ending}`
  );
}

function assertChatTotals(result: Awaited<ReturnType<typeof replayChat>>, providerTotal: number) {
  const { receipt, response, logged, provider, clientSummary, client, partial } = result;
  for (const counts of [receipt, response, clientSummary, partial, logged, provider]) {
    assert.equal(counts.prompt_tokens, 100);
    assert.equal(getLoggedInputTokens(counts), 100);
    assert.equal(getPromptCacheReadTokensOrNull(counts), 80);
    assert.equal(counts.completion_tokens, 7);
    assert.equal(counts.reasoning_tokens, 2);
    assert.equal(counts.usage_evidence?.input.source, "reported");
    assert.equal(counts.usage_evidence?.output.source, "reported");
    assert.notEqual(counts.estimated, true);
  }
  for (const counts of [receipt, response, clientSummary, partial])
    assert.equal(counts.total_tokens, 107);
  assert.equal(logged.total_tokens, providerTotal);
  assert.equal(provider.total_tokens, providerTotal);
  assert.equal(client.input_tokens, 20);
  assert.equal(client.cache_read_input_tokens, 80);
  assert.equal(client.output_tokens, 7);
  assert.equal(client.reasoning_tokens, undefined);
  assert.equal(client.total_tokens, undefined);
}

for (const ending of ["\n\n", "\n", ""]) {
  test(`Chat to Claude: keep inclusive cache accounting with ${ending.length} final newlines`, async () => {
    const result = await readChatAsClaude(chatInput, { ...chatOutput, total_tokens: 109 }, ending);
    assertChatTotals(result, 109);
  });
}

test("Chat to Claude: combine an early cache-only count with the later prompt", async () => {
  const result = await readChatAsClaude(
    { prompt_tokens_details: { cached_tokens: 80 } },
    { prompt_tokens: 100, ...chatOutput }
  );
  assertChatTotals(result, 107);
});

for (const total of [113.5, Number.MAX_SAFE_INTEGER + 1, 0, -1]) {
  test(`Chat to Claude: invalid total ${total} clears an earlier provider total`, async () => {
    const result = await readChatAsClaude(
      { ...chatInput, total_tokens: 109 },
      { ...chatInput, ...chatOutput, total_tokens: total }
    );
    assertChatTotals(result, 107);
  });
}

for (const placement of ["text", "finish"]) {
  test(`Chat to Claude: keep usage on the ${placement} chunk without a trailing receipt`, async () => {
    const usage = { ...chatInput, ...chatOutput, total_tokens: 113 };
    const events =
      placement === "text" ? [chatText(usage), chatFinish] : [chatText(), { ...chatFinish, usage }];
    assertChatTotals(await replayChat(encodeEvents(events) + "data: [DONE]\n\n"), 113);
  });
}

test("Chat to Claude: disconnect before finish retains inclusive usage without the raw total", async () => {
  const stream = createSSEStream(chatOptions);
  const writer = stream.writable.getWriter();
  try {
    const event = chatText({ ...chatInput, ...chatOutput, total_tokens: 113 });
    await writer.write(new TextEncoder().encode(encodeEvents([event])));
    const partial = readStreamPartialUsage(stream);
    assert.ok(partial);
    assert.equal(partial.prompt_tokens, 100);
    assert.equal(partial.cache_read_input_tokens, 80);
    assert.equal(partial.completion_tokens, 7);
    assert.equal(partial.reasoning_tokens, 2);
    assert.equal(partial.total_tokens, 107);
    assert.notEqual(partial.estimated, true);
  } finally {
    await stream.readable.cancel("client_disconnected");
    writer.releaseLock();
  }
});

for (const [raw, expected] of [
  [0, 0],
  ["0", null],
  ["80", 80],
] as const) {
  test(`Chat to Claude: legacy cached_tokens=${JSON.stringify(raw)} keeps its wire meaning`, async () => {
    // The legacy string form belongs on the wire, not in normalized UsageLike counters.
    const usage = { prompt_tokens: 100, completion_tokens: 7, cached_tokens: raw };
    const events = [chatText(), chatFinish, { choices: [], usage }];
    const { receipt, logged, partial, client } = await replayChat(
      encodeEvents(events) + "data: [DONE]\n\n"
    );
    for (const counts of [receipt, logged, partial]) {
      assert.equal(getPromptCacheReadTokensOrNull(counts), expected);
      assert.equal(
        counts.usage_evidence?.cacheRead.source,
        expected === null ? "unknown" : "reported"
      );
    }
    assert.equal(client.cache_read_input_tokens, expected ?? undefined);
    assert.equal(client.input_tokens, 100 - (expected ?? 0));
  });
}

for (const read of [0, 3]) {
  test(`Chat to Claude: estimated input preserves a zero but cannot prove a hit (read=${read})`, async () => {
    const { receipt, logged, partial, client } = await readChatAsClaude(undefined, {
      completion_tokens: 7,
      prompt_tokens_details: { cached_tokens: read },
    });
    for (const counts of [receipt, logged, partial]) {
      assert.ok(getLoggedInputTokens(counts) > 0);
      assert.equal(counts.estimated, true);
      assert.equal(counts.usage_evidence?.input.source, "estimated");
      assert.equal(counts.usage_evidence?.output.source, "reported");
      assert.equal(counts.completion_tokens, 7);
      assert.equal(getPromptCacheReadTokensOrNull(counts), read === 0 ? 0 : null);
      assert.equal(counts.usage_evidence?.cacheRead.source, read === 0 ? "reported" : "unknown");
    }
    assert.equal(client.cache_read_input_tokens, read === 0 ? 0 : undefined);
    assert.equal(client.output_tokens, 7);
  });
}

for (const read of [undefined, 0, 80, 100]) {
  test(`Chat to Claude: keep the final read ${read ?? "unknown"} separate from fresh input`, async () => {
    const { receipt, client } = await readChatAsClaude(
      read === 0 ? { prompt_tokens: 100, cached_tokens: 80 } : {},
      { prompt_tokens: 100, completion_tokens: 7, prompt_tokens_details: { cached_tokens: read } },
      "\n\ndata: [DONE]\n\n"
    );
    assert.equal(getLoggedInputTokens(receipt), 100);
    assert.equal(getPromptCacheReadTokensOrNull(receipt), read ?? null);
    assert.equal(client.input_tokens, 100 - (read ?? 0));
    assert.equal(client.cache_read_input_tokens, read);
  });
}

for (const [included, fresh] of [
  [true, 15],
  [false, 20],
] as const) {
  test(`Chat to Claude: cache creation included in prompt=${included}`, async () => {
    const { receipt, client, partial, logged } = await readChatAsClaude(
      {
        prompt_tokens: 100,
        prompt_tokens_details: {
          cached_tokens: 80,
          cache_creation_tokens: 5,
          cache_creation_in_prompt: included,
        },
      },
      { completion_tokens: 7 },
      "\n\n"
    );
    for (const usage of [receipt, partial, logged]) {
      assert.equal(usage.prompt_tokens, 100);
      assert.equal(usage.cache_creation_input_tokens, 5);
      const rates = { input: 1_000_000, cached: 0, cache_creation: 2_000_000, output: 0 };
      assert.equal(computeCostFromPricing(rates, usage), included ? 25 : 30);
    }
    assert.equal(client.input_tokens, fresh);
    assert.equal(client.cache_creation_input_tokens, 5);
    assert.equal(client.cache_read_input_tokens, 80);
  });
}

const nestedWrite = { cached_tokens: 0, cache_creation_input_tokens: 1911 };
for (const counts of [
  { prompt_tokens: 5000, completion_tokens: 100, prompt_tokens_details: nestedWrite },
  { input_tokens: 5000, output_tokens: 100, input_tokens_details: nestedWrite },
]) {
  const details =
    "prompt_tokens_details" in counts ? "prompt_tokens_details" : "input_tokens_details";
  test(`Chat to Claude: subtract a nested write in ${details} once`, async () => {
    const { receipt, client } = await readChatAsClaude(undefined, counts);
    assert.equal(receipt.prompt_tokens, 5000);
    assert.equal(receipt.cache_creation_input_tokens, 1911);
    assert.equal(receipt.usage_evidence?.cacheCreation.source, "reported");
    assert.equal(client.input_tokens, 3089);
    assert.equal(client.cache_creation_input_tokens, 1911);
    assert.equal(client.usage_evidence?.cacheCreation.source, "reported");
    assert.equal(client.cache_read_input_tokens, 0);
    assert.equal(client.usage_evidence?.cacheRead.source, "reported");
  });
}

for (const write of [5, 0]) {
  test(`Chat to Claude: prompt repair keeps only measured zero writes (${write})`, async () => {
    const { receipt, partial, logged, client } = await readChatAsClaude(
      {
        prompt_tokens: 100,
        prompt_tokens_details: { cache_creation_input_tokens: write },
        cache_creation: { ephemeral_5m_input_tokens: write, ephemeral_1h_input_tokens: 0 },
      },
      { prompt_tokens: 400_000, completion_tokens: 7 }
    );
    const source = write === 0 ? "reported" : "unknown";
    for (const usage of [receipt, partial, logged, client]) {
      assert.equal(usage.usage_evidence?.input.source, "estimated");
      assert.equal(usage.cache_creation_input_tokens, write === 0 ? 0 : undefined);
      assert.equal(usage.usage_evidence?.cacheCreation.source, source);
    }
    assert.equal(receipt.cache_creation, undefined);
    assert.equal(client.input_tokens, receipt.prompt_tokens);
  });
}

for (const prior of [7, undefined]) {
  test(`Chat to Claude: reasoning-only update after output=${prior ?? "unknown"}`, async () => {
    const { receipt, partial, logged, client } = await readChatAsClaude(
      { prompt_tokens: 100, completion_tokens: prior },
      {
        completion_tokens: 5,
        completion_tokens_details: { reasoning_tokens: 5 },
        usage_evidence: deriveUsageEvidence({}),
      }
    );
    const source = prior === undefined ? "unknown" : "reported";
    for (const usage of [receipt, partial, logged]) {
      assert.equal(usage.usage_evidence?.output.source, source);
      assert.equal(usage.completion_tokens, prior ?? 5);
      assert.equal(usage.reasoning_tokens, 5);
    }
    assert.equal(client.usage_evidence?.output.source, source);
    assert.equal(client.output_tokens, prior ?? 5);
  });
}

test("Hermes records conflicting counters without promising a full hit to Claude", async () => {
  const { receipt, partial, logged, client } = await readChatAsClaude(chatInput, {
    prompt_tokens: 100,
    completion_tokens: 7,
    cached_tokens: 110,
  });
  for (const counts of [receipt, partial, logged]) {
    assert.equal(counts.prompt_tokens, 100);
    assert.equal(getPromptCacheReadTokensOrNull(counts), 110);
    assert.equal(counts.usage_evidence?.cacheRead.source, "reported");
  }
  assert.equal(client.cache_read_input_tokens, undefined);
  assert.equal(client.usage_evidence?.cacheRead.source, "unknown");
  assert.equal(client.input_tokens, 100);
});

test("Chat to Claude: a malformed read cannot inherit the earlier hit", async () => {
  const { receipt, client } = await readChatAsClaude(
    { prompt_tokens: 100, prompt_tokens_details: { cached_tokens: 80 } },
    { prompt_tokens: 100, completion_tokens: 7, cached_tokens: -1 },
    "\n"
  );
  assert.equal(getPromptCacheReadTokensOrNull(receipt), null);
  assert.equal(receipt.usage_evidence?.cacheRead.source, "unknown");
  assert.equal(client.cache_read_input_tokens, undefined);
  assert.equal(client.input_tokens, 100);
});
