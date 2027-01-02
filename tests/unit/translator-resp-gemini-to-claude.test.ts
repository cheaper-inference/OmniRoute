import test from "node:test";
import assert from "node:assert/strict";

const { geminiToClaudeResponse } =
  await import("../../open-sse/translator/response/gemini-to-claude.ts");

function flatten(items) {
  return items.flatMap((item) => item || []);
}

test("Gemini -> Claude stream: text block stays open across sequential text chunks", () => {
  const state = {};
  const first = geminiToClaudeResponse(
    {
      responseId: "resp-1",
      modelVersion: "gemini-2.5-pro",
      candidates: [{ content: { parts: [{ text: "Hello" }] } }],
    },
    state
  );
  const second = geminiToClaudeResponse(
    {
      candidates: [{ content: { parts: [{ text: " world" }] } }],
    },
    state
  );
  const result = flatten([first, second]);

  assert.equal(result[0].type, "message_start");
  assert.equal(result[1].type, "content_block_start");
  assert.equal(result[1].index, 0);
  assert.equal(result[2].delta.text, "Hello");
  assert.equal(result[3].type, "content_block_delta");
  assert.equal(result[3].index, 0);
  assert.equal(result[3].delta.text, " world");
});

test("Gemini -> Claude stream: thinking chunk closes text block and emits thinking block", () => {
  const state = {};
  geminiToClaudeResponse(
    {
      responseId: "resp-2",
      modelVersion: "gemini-2.5-pro",
      candidates: [{ content: { parts: [{ text: "Hello" }] } }],
    },
    state
  );

  const result = geminiToClaudeResponse(
    {
      candidates: [{ content: { parts: [{ thought: true, text: "Plan" }] } }],
    },
    state
  );

  assert.equal(result[0].type, "content_block_stop");
  assert.equal(result[0].index, 0);
  assert.equal(result[1].content_block.type, "thinking");
  assert.equal(result[2].delta.thinking, "Plan");
  assert.equal(result[3].type, "content_block_stop");
});

test("Gemini -> Claude stream: functionCall becomes tool_use and MAX_TOKENS maps to max_tokens", () => {
  const state = {
    toolNameMap: new Map([
      [
        "read_multiple_files_bundle_ab12cd34",
        "mcp__filesystem__read_multiple_files_with_validation_and_metadata_bundle_v2",
      ],
    ]),
  };
  const result = geminiToClaudeResponse(
    {
      responseId: "resp-3",
      modelVersion: "gemini-2.5-pro",
      candidates: [
        {
          content: {
            parts: [
              {
                functionCall: {
                  name: "read_multiple_files_bundle_ab12cd34",
                  args: { path: "/tmp/a" },
                },
              },
            ],
          },
          finishReason: "MAX_TOKENS",
        },
      ],
      usageMetadata: {
        promptTokenCount: 5,
        candidatesTokenCount: 3,
        thoughtsTokenCount: 2,
        cachedContentTokenCount: 1,
      },
    },
    state
  );

  assert.equal(result[1].content_block.type, "tool_use");
  assert.equal(
    result[1].content_block.name,
    "mcp__filesystem__read_multiple_files_with_validation_and_metadata_bundle_v2"
  );
  assert.match(result[1].content_block.id, /^toolu_/);
  assert.equal(result[2].delta.partial_json, JSON.stringify({ path: "/tmp/a" }));
  assert.equal(result[3].type, "content_block_stop");
  assert.equal(result[4].delta.stop_reason, "tool_use");
  assert.equal(result[4].usage.input_tokens, 4);
  assert.equal(result[4].usage.output_tokens, 5);
  assert.equal(result[4].usage.cache_read_input_tokens, 1);
  assert.equal(result[5].type, "message_stop");
});

test("Gemini -> Claude stream: cached input is separated from uncached input", () => {
  const state = {};
  const result = geminiToClaudeResponse(
    {
      candidates: [{ content: { parts: [{ text: "ok" }] }, finishReason: "STOP" }],
      usageMetadata: {
        promptTokenCount: 46212,
        candidatesTokenCount: 4,
        cachedContentTokenCount: 40929,
      },
    },
    state
  );

  const usage = result.find((event) => event.type === "message_delta").usage;
  assert.deepEqual(usage, {
    input_tokens: 5283,
    cache_read_input_tokens: 40929,
    output_tokens: 4,
  });
});

test("Gemini -> Claude stream: absent prompt field preserves earlier cache usage", () => {
  const state = {};
  geminiToClaudeResponse(
    {
      candidates: [{ content: { parts: [{ text: "ok" }] } }],
      usageMetadata: {
        promptTokenCount: 100,
        candidatesTokenCount: 2,
        cachedContentTokenCount: 80,
      },
    },
    state
  );
  const result = geminiToClaudeResponse(
    {
      candidates: [{ content: { parts: [{ text: " done" }] }, finishReason: "STOP" }],
      usageMetadata: { candidatesTokenCount: 5 },
    },
    state
  );
  const usage = result.find((event) => event.type === "message_delta").usage;
  assert.deepEqual(usage, {
    input_tokens: 20,
    cache_read_input_tokens: 80,
    output_tokens: 5,
  });
});

test("Gemini -> Claude stream: a later snapshot without candidatesTokenCount counts thoughts once", () => {
  const state = {};
  geminiToClaudeResponse(
    {
      candidates: [{ content: { parts: [{ text: "a" }] } }],
      usageMetadata: { promptTokenCount: 1000, candidatesTokenCount: 10, thoughtsTokenCount: 5 },
    },
    state
  );
  const result = geminiToClaudeResponse(
    {
      candidates: [{ content: { parts: [{ text: "b" }] }, finishReason: "STOP" }],
      usageMetadata: { promptTokenCount: 1000, thoughtsTokenCount: 5 },
    },
    state
  );
  const usage = result.find((event) => event.type === "message_delta").usage;
  assert.equal(usage.output_tokens, 15);
});

test("Gemini -> Claude stream: a later snapshot without thoughtsTokenCount keeps the thought tokens", () => {
  const state = {};
  geminiToClaudeResponse(
    {
      candidates: [{ content: { parts: [{ text: "a" }] } }],
      usageMetadata: { promptTokenCount: 1000, candidatesTokenCount: 5, thoughtsTokenCount: 14 },
    },
    state
  );
  const result = geminiToClaudeResponse(
    {
      candidates: [{ content: { parts: [{ text: "b" }] }, finishReason: "STOP" }],
      usageMetadata: { promptTokenCount: 1000, candidatesTokenCount: 10 },
    },
    state
  );
  const usage = result.find((event) => event.type === "message_delta").usage;
  assert.equal(usage.output_tokens, 24);
});

test("Gemini -> Claude stream: explicit zero cache usage remains reported", () => {
  const result = geminiToClaudeResponse(
    {
      candidates: [{ content: { parts: [{ text: "ok" }] }, finishReason: "STOP" }],
      usageMetadata: {
        promptTokenCount: 5,
        candidatesTokenCount: 1,
        cachedContentTokenCount: 0,
      },
    },
    {}
  );

  const usage = result.find((event) => event.type === "message_delta").usage;
  assert.equal(usage.cache_read_input_tokens, 0);
});

test("Gemini -> Claude stream: STOP after prior tool use still maps to tool_use", () => {
  const state = {};
  geminiToClaudeResponse(
    {
      responseId: "resp-4",
      modelVersion: "gemini-2.5-pro",
      candidates: [
        {
          content: {
            parts: [{ functionCall: { name: "weather", args: { city: "Sao Paulo" } } }],
          },
        },
      ],
    },
    state
  );

  const result = geminiToClaudeResponse(
    {
      candidates: [{ content: { parts: [] }, finishReason: "STOP" }],
    },
    state
  );

  assert.equal(result[0].type, "message_delta");
  assert.equal(result[0].delta.stop_reason, "tool_use");
  assert.equal(result[1].type, "message_stop");
});

test("Gemini -> Claude stream: stores thoughtSignature from a standalone part preceding functionCall", async () => {
  const { getGeminiThoughtSignature, clearGeminiThoughtSignatureMemoryForTests } =
    await import("../../open-sse/services/geminiThoughtSignatureStore.ts");
  clearGeminiThoughtSignatureMemoryForTests();

  const state: { signatureNamespace: string; pendingThoughtSignature?: string | null } = {
    signatureNamespace: "conn-claude-1",
  };
  const result = geminiToClaudeResponse(
    {
      responseId: "resp-sig-1",
      modelVersion: "gemini-3.1-flash-lite",
      candidates: [
        {
          content: {
            parts: [
              { thoughtSignature: "sig-claude-1" },
              { functionCall: { id: "toolu_sig_1", name: "read_file", args: { path: "/a" } } },
            ],
          },
        },
      ],
    },
    state
  );

  assert.equal(result[1].content_block.id, "toolu_sig_1");
  assert.equal(state.pendingThoughtSignature, null);
  assert.equal(getGeminiThoughtSignature("conn-claude-1:toolu_sig_1"), "sig-claude-1");
});

test("Gemini -> Claude stream: response wrapper is supported and promptFeedback-only chunk is ignored", () => {
  const wrapped = geminiToClaudeResponse(
    {
      response: {
        responseId: "resp-5",
        modelVersion: "gemini-2.5-pro",
        candidates: [{ content: { parts: [{ text: "wrapped" }] } }],
      },
    },
    {}
  );

  assert.equal(wrapped[0].type, "message_start");
  assert.equal(wrapped[2].delta.text, "wrapped");
  assert.equal(geminiToClaudeResponse({ promptFeedback: { blockReason: "SAFETY" } }, {}), null);
});

test("Gemini -> Claude stream: input_tokens excludes cached tokens", () => {
  const result = geminiToClaudeResponse(
    {
      responseId: "resp-6",
      modelVersion: "gemini-2.5-pro",
      candidates: [
        {
          content: { parts: [{ text: "done" }] },
          finishReason: "STOP",
        },
      ],
      usageMetadata: {
        promptTokenCount: 100,
        candidatesTokenCount: 7,
        cachedContentTokenCount: 90,
      },
    },
    {}
  );

  const delta = result.find((event) => event.type === "message_delta");
  assert.equal(delta.usage.input_tokens, 10);
  assert.equal(delta.usage.cache_read_input_tokens, 90);
});

test("Gemini -> Claude stream: input_tokens equals promptTokenCount when nothing is cached", () => {
  const result = geminiToClaudeResponse(
    {
      responseId: "resp-7",
      modelVersion: "gemini-2.5-pro",
      candidates: [
        {
          content: { parts: [{ text: "done" }] },
          finishReason: "STOP",
        },
      ],
      usageMetadata: {
        promptTokenCount: 100,
        candidatesTokenCount: 7,
      },
    },
    {}
  );

  const delta = result.find((event) => event.type === "message_delta");
  assert.equal(delta.usage.input_tokens, 100);
  assert.equal(delta.usage.cache_read_input_tokens, undefined);
});

test("Gemini -> Claude stream: a re-sent functionCall snapshot with the same id is emitted once (#19183)", () => {
  const state = {};
  const call = (id, args) => ({
    candidates: [
      { content: { role: "model", parts: [{ functionCall: { id, name: "edit", args } }] } },
    ],
  });
  const events = flatten([
    geminiToClaudeResponse(call("call-edit-1", { filePath: "a.ts" }), state),
    geminiToClaudeResponse(call("call-edit-1", { filePath: "a.ts", content: "x" }), state),
    geminiToClaudeResponse(call("call-other", { filePath: "b.ts" }), state),
    geminiToClaudeResponse({ candidates: [{ finishReason: "STOP" }] }, state),
  ]);

  const starts = events.filter(
    (event) => event.type === "content_block_start" && event.content_block.type === "tool_use"
  );
  assert.deepEqual(
    starts.map((event) => [event.index, event.content_block.id]),
    [
      [0, "call-edit-1"],
      [1, "call-other"],
    ]
  );
});

test("Gemini -> Claude stream: a signature on a re-sent call snapshot stays with that call", async () => {
  const { getGeminiThoughtSignature, clearGeminiThoughtSignatureMemoryForTests } =
    await import("../../open-sse/services/geminiThoughtSignatureStore.ts");
  clearGeminiThoughtSignatureMemoryForTests();

  const state = { signatureNamespace: "conn-resent" };
  const call = (id, extra = {}) => ({
    candidates: [
      { content: { parts: [{ functionCall: { id, name: "edit", args: {} }, ...extra }] } },
    ],
  });
  geminiToClaudeResponse(call("call-a"), state);
  geminiToClaudeResponse(call("call-a", { thoughtSignature: "sig-a" }), state);
  geminiToClaudeResponse(call("call-b"), state);

  assert.equal(getGeminiThoughtSignature("conn-resent:call-a"), "sig-a");
  assert.equal(getGeminiThoughtSignature("conn-resent:call-b"), null);
});

test("Gemini -> Claude stream: mid-stream error chunks set state.upstreamError while promptFeedback/empty error return null", () => {
  const directState: Record<string, unknown> = {};
  const directOut = geminiToClaudeResponse(
    { error: { code: 503, message: "Service unavailable", status: "UNAVAILABLE" } },
    directState
  );
  assert.equal(directOut, null);
  assert.deepEqual(directState.upstreamError, {
    status: 503,
    type: "server_error",
    code: "UNAVAILABLE",
    message: "Service unavailable",
  });

  const wrappedState: Record<string, unknown> = {};
  const wrappedOut = geminiToClaudeResponse(
    { response: { error: { code: 429, message: "Quota exceeded", status: "RESOURCE_EXHAUSTED" } } },
    wrappedState
  );
  assert.equal(wrappedOut, null);
  assert.deepEqual(wrappedState.upstreamError, {
    status: 429,
    type: "rate_limit_error",
    code: "RESOURCE_EXHAUSTED",
    message: "Quota exceeded",
  });

  const feedbackState: Record<string, unknown> = {};
  assert.equal(
    geminiToClaudeResponse({ promptFeedback: { blockReason: "SAFETY" } }, feedbackState),
    null
  );
  assert.equal(feedbackState.upstreamError, undefined);

  const emptyErrState: Record<string, unknown> = {};
  assert.equal(geminiToClaudeResponse({ response: { error: {} } }, emptyErrState), null);
  assert.equal(emptyErrState.upstreamError, undefined);
});

test("Gemini -> Claude stream: EOF flushes buffered markdown/xml text and flags stream_early_eof without finishReason", () => {
  // 1) Markdown buffer held across chunk boundary + early EOF
  const mdState: Record<string, unknown> = {};
  const chunk1 = geminiToClaudeResponse(
    {
      responseId: "resp-eof-md",
      modelVersion: "gemini-2.5-pro",
      candidates: [{ content: { parts: [{ text: "Run `" }] } }],
    },
    mdState
  );
  assert.equal(mdState._markdownBuffer, "`");
  const flushedMd = geminiToClaudeResponse(null, mdState);
  assert.ok(Array.isArray(flushedMd) && flushedMd.length > 0);
  const flushedMdDeltas = flushedMd
    .filter((e) => e.type === "content_block_delta")
    .map((e) => e.delta.text)
    .join("");
  assert.equal(flushedMdDeltas, "`");
  assert.ok(flushedMd.some((e) => e.type === "content_block_stop"));
  assert.ok(flushedMd.some((e) => e.type === "error"));
  assert.equal((mdState.upstreamError as { code?: string })?.code, "stream_early_eof");
  assert.equal((mdState.upstreamError as { status?: number })?.status, 502);
  assert.ok(chunk1.some((e) => e.type === "message_start"));

  // 2) XML invoke buffer held + early EOF (without prior openTextBlockIdx)
  const xmlState: Record<string, unknown> = {};
  geminiToClaudeResponse(
    {
      responseId: "resp-eof-xml",
      modelVersion: "gemini-2.5-pro",
      candidates: [{ content: { parts: [{ text: "prefix" }] } }],
    },
    xmlState
  );
  xmlState._xmlInvokeBuffer = '<invoke name="test">';
  const flushedXml = geminiToClaudeResponse(null, xmlState);
  assert.ok(Array.isArray(flushedXml));
  const flushedXmlDeltas = flushedXml
    .filter((e) => e.type === "content_block_delta")
    .map((e) => e.delta.text)
    .join("");
  assert.equal(flushedXmlDeltas, '<invoke name="test">');
  assert.ok(flushedXml.some((e) => e.type === "content_block_stop"));
  assert.ok(flushedXml.some((e) => e.type === "error"));
  assert.equal((xmlState.upstreamError as { code?: string })?.code, "stream_early_eof");

  // 3) doneMarkerSeen suppresses stream_early_eof and closes cleanly
  const doneState: Record<string, unknown> = { doneMarkerSeen: true };
  geminiToClaudeResponse(
    {
      responseId: "resp-done",
      modelVersion: "gemini-2.5-pro",
      candidates: [{ content: { parts: [{ text: "done `" }] } }],
    },
    doneState
  );
  const flushedDone = geminiToClaudeResponse(null, doneState);
  assert.ok(Array.isArray(flushedDone));
  assert.equal(doneState.upstreamError, undefined);
  assert.ok(flushedDone.some((e) => e.type === "content_block_delta" && e.delta.text === "`"));
  assert.ok(flushedDone.some((e) => e.type === "message_stop"));

  // 4) Already finished stream returns null on EOF
  const finishedState: Record<string, unknown> = {};
  geminiToClaudeResponse(
    {
      responseId: "resp-fin",
      candidates: [{ content: { parts: [{ text: "ok" }] }, finishReason: "STOP" }],
    },
    finishedState
  );
  assert.equal(geminiToClaudeResponse(null, finishedState), null);
  assert.equal(finishedState.upstreamError, undefined);
});

test("Gemini -> Claude createSSEStream: flushes buffered markdown and reports stream_early_eof on cut stream", async () => {
  const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
  const { FORMATS } = await import("../../open-sse/translator/formats.ts");
  const { initTranslators } = await import("../../open-sse/translator/index.ts");
  initTranslators();

  const failures: Array<{ status?: number; code?: string }> = [];
  const sseStream = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.GEMINI,
    sourceFormat: FORMATS.CLAUDE,
    clientResponseFormat: FORMATS.CLAUDE,
    provider: "gemini",
    model: "gemini-2.5-pro",
    pendingRequestId: false,
    body: { model: "gemini-2.5-pro", messages: [{ role: "user", content: "hi" }], stream: true },
    onFailure: (failure: { status?: number; code?: string }) => {
      failures.push(failure);
      return true;
    },
  });
  const encoder = new TextEncoder();
  const upstream = new Response(
    new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({
              responseId: "resp-cut-sse",
              modelVersion: "gemini-2.5-pro",
              candidates: [{ content: { parts: [{ text: "Hello `" }] } }],
            })}\n\n`
          )
        );
        controller.close();
      },
    }),
    { status: 200, headers: { "content-type": "text/event-stream" } }
  );
  const text = await new Response(upstream.body!.pipeThrough(sseStream)).text();
  assert.match(text, /"text":"Hello "/);
  assert.match(text, /"text":"`"/);
  assert.match(text, /event: error/);
  assert.doesNotMatch(text, /"stop_reason":"end_turn"/);
  assert.equal(failures.length, 1);
  assert.equal(failures[0].code, "stream_early_eof");
  assert.equal(failures[0].status, 502);
});
