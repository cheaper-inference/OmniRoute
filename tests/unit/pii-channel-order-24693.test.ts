import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const savedEnv = {
  DATA_DIR: process.env.DATA_DIR,
  PII_RESPONSE_SANITIZATION: process.env.PII_RESPONSE_SANITIZATION,
  PII_RESPONSE_SANITIZATION_MODE: process.env.PII_RESPONSE_SANITIZATION_MODE,
  PII_TEST_BYPASS_MIN_WINDOW: process.env.PII_TEST_BYPASS_MIN_WINDOW,
};

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-test-pii-channel-order-24693-"));
process.env.DATA_DIR = tmpDir;
process.env.PII_RESPONSE_SANITIZATION = "true";
process.env.PII_RESPONSE_SANITIZATION_MODE = "redact";
process.env.PII_TEST_BYPASS_MIN_WINDOW = "true";

const { createPiiSseTransform } = await import("../../src/lib/streamingPiiTransform.ts");
const { assembleStreamingPipeline } =
  await import("../../open-sse/handlers/chatCore/streamingPipeline.ts");
const { createStreamController } = await import("../../open-sse/utils/streamHandler.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { setPiiSettings, clearPiiSettingsCache } = await import("../../src/lib/db/piiSettings.ts");

test.after(() => {
  for (const [key, value] of Object.entries(savedEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  clearPiiSettingsCache();
  resetDbInstance();
  fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test.beforeEach(() => {
  process.env.PII_RESPONSE_SANITIZATION = "true";
  process.env.PII_RESPONSE_SANITIZATION_MODE = "redact";
  setPiiSettings({ enabledTypes: null, customPatterns: [] });
});

interface ToolCallDelta {
  index?: number;
  id?: string;
  type?: string;
  function?: {
    name?: string;
    arguments?: string;
  };
}

interface ReasoningDetailDelta {
  type?: string;
  index?: number;
  summary?: string;
  content?: string;
  text?: string;
}

interface ChatDelta {
  role?: string;
  content?: string | null;
  reasoning?: string | null;
  reasoning_content?: string | null;
  reasoning_details?: ReasoningDetailDelta[];
  tool_calls?: ToolCallDelta[];
}

interface ChatChoice {
  index?: number;
  delta?: ChatDelta;
  finish_reason?: string | null;
}

interface ChatChunk {
  id?: string;
  object?: string;
  created?: number;
  model?: string;
  choices?: ChatChoice[];
}

function makeText(prefix: string, totalLength: number): string {
  const ending = " done.";
  const bodyLength = totalLength - ending.length;
  const parts: string[] = [];
  let len = 0;
  let n = 0;
  while (len < bodyLength) {
    const piece = `${prefix}${String(n).padStart(3, "0")} alpha beta gamma `;
    parts.push(piece);
    len += piece.length;
    n++;
  }
  return parts.join("").slice(0, bodyLength) + ending;
}

function splitFixed(text: string, size: number): string[] {
  const out: string[] = [];
  for (let i = 0; i < text.length; i += size) {
    out.push(text.slice(i, i + size));
  }
  return out;
}

function chatChunk(choices: ChatChoice[]): string {
  const payload: ChatChunk = {
    id: "chatcmpl-24693",
    object: "chat.completion.chunk",
    created: 1700000000,
    model: "test-model",
    choices,
  };
  return `data: ${JSON.stringify(payload)}\n\n`;
}

function singleChoiceChunk(delta: ChatDelta, finishReason?: string | null): string {
  const choice: ChatChoice = { index: 0, delta };
  if (finishReason !== undefined) choice.finish_reason = finishReason;
  return chatChunk([choice]);
}

function buildReasoningThenAnswerInputs(): {
  reasoningText: string;
  answerText: string;
  chunks: string[];
} {
  const reasoningText = makeText("R", 1381);
  const answerText = makeText("A", 1327);
  const chunks = [
    ...splitFixed(reasoningText, 41).map((part) => singleChoiceChunk({ reasoning_content: part })),
    ...splitFixed(answerText, 43).map((part) => singleChoiceChunk({ content: part })),
    singleChoiceChunk({}, "stop"),
    "data: [DONE]\n\n",
  ];
  return { reasoningText, answerText, chunks };
}

function buildAnswerThenToolCallInputs(): {
  answerText: string;
  toolArgs: string;
  chunks: string[];
} {
  const answerText = makeText("A", 1327);
  const toolArgs = JSON.stringify({
    query: "channel ordering check",
    limit: 5,
    filters: { category: "docs", active: true },
  });
  const chunks = [
    ...splitFixed(answerText, 43).map((part) => singleChoiceChunk({ content: part })),
    singleChoiceChunk({
      tool_calls: [
        {
          index: 0,
          id: "call_24693",
          type: "function",
          function: {
            name: "search_docs",
            arguments: toolArgs,
          },
        },
      ],
    }),
    singleChoiceChunk({}, "tool_calls"),
    "data: [DONE]\n\n",
  ];
  return { answerText, toolArgs, chunks };
}

async function runStandalonePii(
  chunks: string[],
  options?: Parameters<typeof createPiiSseTransform>[0]
): Promise<string> {
  const transform = createPiiSseTransform(options);
  const encoder = new TextEncoder();
  const source = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
      controller.close();
    },
  });
  return new Response(source.pipeThrough(transform)).text();
}

async function runProductionPipeline(
  chunks: string[],
  opts: { credentialRedactionEnabled: boolean }
): Promise<string> {
  const encoder = new TextEncoder();
  const upstream = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
      controller.close();
    },
  });
  const providerResponse = new Response(upstream, {
    status: 200,
    headers: { "content-type": "text/event-stream" },
  });
  const passthrough = new TransformStream<Uint8Array, Uint8Array>();
  const streamController = createStreamController({ clientResponseFormat: "openai" });
  const responseHeaders: Record<string, string> = {};

  const finalStream = assembleStreamingPipeline({
    providerResponse,
    transformStream: passthrough,
    streamController,
    createPiiTransform: undefined,
    clientRawRequestHeaders: null,
    clientResponseFormat: "openai",
    echoModel: null,
    responseHeaders,
    credentialRedactionEnabled: opts.credentialRedactionEnabled,
    credentialDisabledGuardrails: [],
    piiDisabledGuardrails: [],
  });

  return new Response(finalStream).text();
}

function parseChatChunks(sseText: string): ChatChunk[] {
  const frames: ChatChunk[] = [];
  for (const line of sseText.split("\n")) {
    if (!line.startsWith("data: ")) continue;
    const payload = line.slice(6).trim();
    if (!payload || payload === "[DONE]") continue;
    frames.push(JSON.parse(payload) as ChatChunk);
  }
  return frames;
}

function assertReasoningBeforeAnswer(
  sseText: string,
  expectedReasoning: string,
  expectedAnswer: string,
  label: string
): void {
  const frames = parseChatChunks(sseText);
  let seenAnswer = false;
  let reasoningAfterAnswer = 0;
  let actualReasoning = "";
  let actualAnswer = "";

  for (const frame of frames) {
    const choice = frame.choices?.find((c) => (c.index ?? 0) === 0);
    const delta = choice?.delta;
    if (!delta) continue;

    const hasReasoning =
      typeof delta.reasoning_content === "string" && delta.reasoning_content.length > 0;
    const hasContent = typeof delta.content === "string" && delta.content.length > 0;

    if (hasReasoning && hasContent) {
      assert.fail(`${label}: single frame mixed reasoning_content and content`);
    }
    if (hasContent) {
      seenAnswer = true;
      actualAnswer += delta.content;
    }
    if (hasReasoning) {
      actualReasoning += delta.reasoning_content;
      if (seenAnswer) reasoningAfterAnswer++;
    }
  }

  assert.equal(actualReasoning, expectedReasoning, `${label}: full reasoning_content preserved`);
  assert.equal(actualAnswer, expectedAnswer, `${label}: full answer content preserved`);
  assert.equal(
    reasoningAfterAnswer,
    0,
    `${label}: zero reasoning_content frames after answer starts`
  );
  assert.ok(sseText.includes("data: [DONE]"), `${label}: [DONE] sentinel present`);
}

function assertAnswerBeforeToolCalls(
  sseText: string,
  expectedAnswer: string,
  expectedToolArgs: string,
  label: string
): void {
  const frames = parseChatChunks(sseText);
  let seenToolCalls = false;
  let answerAfterToolCalls = 0;
  let actualAnswer = "";
  let actualArgs = "";

  for (const frame of frames) {
    const choice = frame.choices?.find((c) => (c.index ?? 0) === 0);
    const delta = choice?.delta;
    if (!delta) continue;

    const hasContent = typeof delta.content === "string" && delta.content.length > 0;
    const hasToolCalls =
      Array.isArray(delta.tool_calls) &&
      delta.tool_calls.some(
        (call) =>
          Boolean(call.id) || Boolean(call.function?.name) || Boolean(call.function?.arguments)
      );

    if (hasContent && hasToolCalls) {
      assert.fail(`${label}: single frame mixed content and tool_calls`);
    }
    if (hasToolCalls) {
      seenToolCalls = true;
      for (const call of delta.tool_calls ?? []) {
        if (typeof call.function?.arguments === "string") {
          actualArgs += call.function.arguments;
        }
      }
    }
    if (hasContent) {
      actualAnswer += delta.content;
      if (seenToolCalls) answerAfterToolCalls++;
    }
  }

  assert.equal(actualAnswer, expectedAnswer, `${label}: full answer content preserved`);
  assert.equal(
    answerAfterToolCalls,
    0,
    `${label}: zero answer content frames after tool_calls starts`
  );
  assert.equal(actualArgs, expectedToolArgs, `${label}: full tool_calls arguments preserved`);
  assert.deepEqual(
    JSON.parse(actualArgs),
    JSON.parse(expectedToolArgs),
    `${label}: tool_calls arguments parse as valid JSON`
  );
  assert.ok(sseText.includes("data: [DONE]"), `${label}: [DONE] sentinel present`);
}

// ── Scenario (a): 1,381 chars reasoning_content (41-char chunks) -> 1,327 chars content (43-char chunks) ──

test("standalone createPiiSseTransform: reasoning_content drains before answer content (#24693)", async () => {
  const { reasoningText, answerText, chunks } = buildReasoningThenAnswerInputs();
  const output = await runStandalonePii(chunks);
  assertReasoningBeforeAnswer(output, reasoningText, answerText, "standalone PII");
});

test("assembleStreamingPipeline (Response PII only): reasoning_content drains before answer content (#24693)", async () => {
  const { reasoningText, answerText, chunks } = buildReasoningThenAnswerInputs();
  const output = await runProductionPipeline(chunks, { credentialRedactionEnabled: false });
  assertReasoningBeforeAnswer(output, reasoningText, answerText, "pipeline PII only");
});

test("assembleStreamingPipeline (Credential Redaction + Response PII): reasoning_content drains before answer content (#24693)", async () => {
  const { reasoningText, answerText, chunks } = buildReasoningThenAnswerInputs();
  const output = await runProductionPipeline(chunks, { credentialRedactionEnabled: true });
  assertReasoningBeforeAnswer(output, reasoningText, answerText, "pipeline Credential + PII");
});

// ── Scenario (b): 1,327 chars content (43-char chunks) -> tool_calls delta ──

test("standalone createPiiSseTransform: answer content drains before tool_calls (#24693)", async () => {
  const { answerText, toolArgs, chunks } = buildAnswerThenToolCallInputs();
  const output = await runStandalonePii(chunks);
  assertAnswerBeforeToolCalls(output, answerText, toolArgs, "standalone PII");
});

test("assembleStreamingPipeline (Response PII only): answer content drains before tool_calls (#24693)", async () => {
  const { answerText, toolArgs, chunks } = buildAnswerThenToolCallInputs();
  const output = await runProductionPipeline(chunks, { credentialRedactionEnabled: false });
  assertAnswerBeforeToolCalls(output, answerText, toolArgs, "pipeline PII only");
});

test("assembleStreamingPipeline (Credential Redaction + Response PII): answer content drains before tool_calls (#24693)", async () => {
  const { answerText, toolArgs, chunks } = buildAnswerThenToolCallInputs();
  const output = await runProductionPipeline(chunks, { credentialRedactionEnabled: true });
  assertAnswerBeforeToolCalls(output, answerText, toolArgs, "pipeline Credential + PII");
});

// ── PII redaction in drained tail right before channel transitions ──

test("PII (email and SSN) in drained reasoning_content tail is redacted before answer starts (#24693)", async () => {
  const chunks = [
    singleChoiceChunk({ reasoning_content: "Checking contact alice@" }),
    singleChoiceChunk({ reasoning_content: "example.com and SSN 123-45-6789." }),
    singleChoiceChunk({ content: "Here is the final answer." }),
    singleChoiceChunk({}, "stop"),
    "data: [DONE]\n\n",
  ];

  const output = await runStandalonePii(chunks);
  assert.equal(output.includes("alice@example.com"), false, "raw email must not leak");
  assert.equal(output.includes("123-45-6789"), false, "raw SSN must not leak");
  assertReasoningBeforeAnswer(
    output,
    "Checking contact [EMAIL_REDACTED] and SSN [SSN_REDACTED].",
    "Here is the final answer.",
    "redacted reasoning tail"
  );
});

test("PII in drained content tail is redacted before tool_calls starts (#24693)", async () => {
  const toolArgs = JSON.stringify({ action: "lookup" });
  const chunks = [
    singleChoiceChunk({ content: "Calling lookup for bob@" }),
    singleChoiceChunk({ content: "corp.example (SSN 987-65-4321)." }),
    singleChoiceChunk({
      tool_calls: [
        {
          index: 0,
          id: "call_pii_1",
          type: "function",
          function: { name: "lookup", arguments: toolArgs },
        },
      ],
    }),
    singleChoiceChunk({}, "tool_calls"),
    "data: [DONE]\n\n",
  ];

  const output = await runStandalonePii(chunks);
  assert.equal(output.includes("bob@corp.example"), false, "raw email must not leak");
  assert.equal(output.includes("987-65-4321"), false, "raw SSN must not leak");
  assertAnswerBeforeToolCalls(
    output,
    "Calling lookup for [EMAIL_REDACTED] (SSN [SSN_REDACTED]).",
    toolArgs,
    "redacted content tail"
  );
});

// ── Block mode refusal on PII in drained tail ──

test("block mode refuses stream on PII in drained reasoning_content tail before content emits (#24693)", async () => {
  process.env.PII_RESPONSE_SANITIZATION_MODE = "block";
  const transform = createPiiSseTransform();
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const writer = transform.writable.getWriter();
  const reader = transform.readable.getReader();

  const receivedChunks: string[] = [];
  const readPromise = (async () => {
    for (;;) {
      const next = await reader.read();
      if (next.done) break;
      receivedChunks.push(decoder.decode(next.value));
    }
  })();

  const writePromise = (async () => {
    // Hold >200 chars in an open word so scanAt defers scanning the next short chunk until
    // the channel transition drains the inactive reasoning channel before content emits.
    await writer.write(
      encoder.encode(singleChoiceChunk({ reasoning_content: `prefix ${"x".repeat(220)}` }))
    );
    await writer.write(
      encoder.encode(singleChoiceChunk({ reasoning_content: " alice@example.com." }))
    );
    await writer.write(
      encoder.encode(singleChoiceChunk({ content: `Should never emit ${"a".repeat(300)}` }))
    );
    await writer.close();
  })();

  await assert.rejects(readPromise, /\[PII\] Blocked response/);
  await writePromise.catch(() => undefined);

  const emittedSoFar = receivedChunks.join("");
  assert.equal(emittedSoFar.includes("alice@example.com"), false, "raw PII must not emit");
  assert.equal(emittedSoFar.includes("Should never emit"), false, "answer must not emit on block");
});

test("block mode refuses stream on PII in drained content tail before tool_calls emits (#24693)", async () => {
  process.env.PII_RESPONSE_SANITIZATION_MODE = "block";
  const transform = createPiiSseTransform();
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const writer = transform.writable.getWriter();
  const reader = transform.readable.getReader();

  const receivedChunks: string[] = [];
  const readPromise = (async () => {
    for (;;) {
      const next = await reader.read();
      if (next.done) break;
      receivedChunks.push(decoder.decode(next.value));
    }
  })();

  // Hold >200 chars in an open word so scanAt defers scanning the closed SSN chunk until
  // the tool_calls transition drains the inactive content channel.
  const writePromise = (async () => {
    await writer.write(encoder.encode(singleChoiceChunk({ content: `prefix ${"x".repeat(220)}` })));
    await writer.write(encoder.encode(singleChoiceChunk({ content: " SSN 123-45-6789." })));
    await writer.write(
      encoder.encode(
        singleChoiceChunk({
          tool_calls: [
            {
              index: 0,
              id: "call_block_1",
              type: "function",
              function: { name: "notify", arguments: "{}" },
            },
          ],
        })
      )
    );
    await writer.close();
  })();

  await assert.rejects(readPromise, /\[PII\] Blocked response/);
  await writePromise.catch(() => undefined);

  const emittedSoFar = receivedChunks.join("");
  assert.equal(emittedSoFar.includes("123-45-6789"), false, "raw SSN must not emit");
  assert.equal(emittedSoFar.includes("call_block_1"), false, "tool_calls must not emit on block");
});

// ── reasoning alias & interleaved reasoning / reasoning_content ──

test("reasoning and reasoning_content share one channel and drain together before content (#24693)", async () => {
  const chunks = [
    singleChoiceChunk({ reasoning: "r-part alice@", reasoning_content: "rc-part bob@" }),
    singleChoiceChunk({ reasoning_content: "example.org end." }),
    singleChoiceChunk({ reasoning: "example.com end." }),
    singleChoiceChunk({ content: "Final answer." }),
    singleChoiceChunk({}, "stop"),
    "data: [DONE]\n\n",
  ];

  const output = await runStandalonePii(chunks);
  const frames = parseChatChunks(output);
  let seenContent = false;
  let reasoning = "";
  let reasoningContent = "";
  let content = "";

  for (const frame of frames) {
    const delta = frame.choices?.[0]?.delta;
    if (!delta) continue;
    if (delta.content) {
      seenContent = true;
      content += delta.content;
    }
    if (delta.reasoning) {
      assert.equal(seenContent, false, "reasoning must not arrive after content");
      reasoning += delta.reasoning;
    }
    if (delta.reasoning_content) {
      assert.equal(seenContent, false, "reasoning_content must not arrive after content");
      reasoningContent += delta.reasoning_content;
    }
  }

  assert.equal(reasoning, "r-part [EMAIL_REDACTED] end.");
  assert.equal(reasoningContent, "rc-part [EMAIL_REDACTED] end.");
  assert.equal(content, "Final answer.");
});

// ── Multi-choice isolation ──

test("multi-choice isolation: choice 0 transition does not drain choice 1 (#24693)", async () => {
  const chunks = [
    chatChunk([
      { index: 0, delta: { reasoning_content: "choice0 thinking." } },
      { index: 1, delta: { reasoning_content: "choice1 email carol@" } },
    ]),
    chatChunk([
      { index: 0, delta: { content: "choice0 answer." } },
      { index: 1, delta: { reasoning_content: "example.net still thinking." } },
    ]),
    chatChunk([
      { index: 0, delta: {}, finish_reason: "stop" },
      { index: 1, delta: { content: "choice1 answer." } },
    ]),
    chatChunk([{ index: 1, delta: {}, finish_reason: "stop" }]),
    "data: [DONE]\n\n",
  ];

  const output = await runStandalonePii(chunks);
  const frames = parseChatChunks(output);

  const byChoice = [
    { reasoning: "", content: "", seenContent: false },
    { reasoning: "", content: "", seenContent: false },
  ];

  for (const frame of frames) {
    for (const choice of frame.choices ?? []) {
      const idx = choice.index ?? 0;
      const state = byChoice[idx];
      const delta = choice.delta;
      if (!delta) continue;
      if (delta.reasoning_content && delta.content) {
        assert.fail(`choice ${idx} mixed reasoning_content and content in one frame`);
      }
      if (delta.reasoning_content) {
        assert.equal(
          state.seenContent,
          false,
          `choice ${idx} reasoning_content must arrive before its content`
        );
        state.reasoning += delta.reasoning_content;
      }
      if (delta.content) {
        state.seenContent = true;
        state.content += delta.content;
      }
    }
  }

  assert.equal(output.includes("carol@example.net"), false, "choice 1 split email must be masked");
  assert.deepEqual(
    byChoice.map(({ reasoning, content }) => ({ reasoning, content })),
    [
      { reasoning: "choice0 thinking.", content: "choice0 answer." },
      { reasoning: "choice1 email [EMAIL_REDACTED] still thinking.", content: "choice1 answer." },
    ]
  );
});

// ── reasoning_details draining before content + detail budget accounting ──

test("reasoning_details summary drains with PII redacted before content starts (#24693)", async () => {
  const chunks = [
    singleChoiceChunk({
      reasoning_details: [{ type: "reasoning.summary", index: 0, summary: "User dave@" }],
    }),
    singleChoiceChunk({
      reasoning_details: [{ type: "reasoning.summary", index: 0, summary: "example.com checked." }],
    }),
    singleChoiceChunk({ content: "Answer text." }),
    singleChoiceChunk({}, "stop"),
    "data: [DONE]\n\n",
  ];

  const output = await runStandalonePii(chunks);
  const frames = parseChatChunks(output);
  let seenContent = false;
  let summary = "";
  let content = "";

  for (const frame of frames) {
    const delta = frame.choices?.[0]?.delta;
    if (!delta) continue;
    const hasDetails =
      Array.isArray(delta.reasoning_details) &&
      delta.reasoning_details.some((detail) => Boolean(detail.summary));
    const hasContent = typeof delta.content === "string" && delta.content.length > 0;
    if (hasDetails && hasContent) {
      assert.fail("single frame must not mix reasoning_details and content");
    }
    if (hasDetails) {
      for (const detail of delta.reasoning_details ?? []) {
        if (detail.summary) {
          assert.equal(seenContent, false, "reasoning_details must drain before content");
          summary += detail.summary;
        }
      }
    }
    if (hasContent) {
      seenContent = true;
      content += delta.content;
    }
  }

  assert.equal(
    output.includes("dave@example.com"),
    false,
    "PII in detail summary must be redacted"
  );
  assert.equal(summary, "User [EMAIL_REDACTED] checked.");
  assert.equal(content, "Answer text.");
});

test("reasoning_details drain accounts detail character budget so later details succeed (#24693)", async () => {
  // Each summary holds a closed api_key_generic token of ~8,007 chars (under MAX_HELD_PII_VALUE=8192).
  // 25 lanes hold ~200,175 chars (under MAX_PII_DETAIL_CHARS=262,144).
  // Wave 2 uses 25 distinct detail lane indices (25..49), so total buffered detail chars across
  // both waves (~400,350 > 262,144) only stay within budget if drainInactiveChannels calls
  // budget.account(previousLength, buffers[field].length) when draining Wave 1 before content.
  const bodyRun = "a".repeat(8000);
  const makeDetails = (offset: number) =>
    Array.from({ length: 25 }, (_, i) => ({
      type: "reasoning.summary",
      index: offset + i,
      summary: `token_${bodyRun}.`,
    }));

  const chunks = [
    singleChoiceChunk({ reasoning_details: makeDetails(0) }),
    singleChoiceChunk({ content: "Intermediate answer." }),
    singleChoiceChunk({ reasoning_details: makeDetails(25) }),
    singleChoiceChunk({ content: " Final answer." }),
    singleChoiceChunk({}, "stop"),
    "data: [DONE]\n\n",
  ];

  const output = await runStandalonePii(chunks);
  assert.equal(output.includes(bodyRun), false, "API key tokens in details must be redacted");
  assert.ok(output.includes("[API_KEY_REDACTED]"), "redaction marker present");
  assert.ok(output.includes("Intermediate answer."), "first content emitted");
  assert.ok(output.includes(" Final answer."), "second content emitted");
});

// ── Split emoji and open PII prefixes across channel reopen ──

test("a surrogate pair split across a channel transition is not cut in half (#24693)", async () => {
  const [high, low] = ["\u{1F680}"[0], "\u{1F680}"[1]];
  const output = await runStandalonePii([
    singleChoiceChunk({ reasoning_content: `ready ${high}` }),
    singleChoiceChunk({ content: "answer" }),
    singleChoiceChunk({ reasoning_content: `${low} go` }),
    singleChoiceChunk({}, "stop"),
    "data: [DONE]\n\n",
  ]);
  const frames = parseChatChunks(output);
  const reasoningParts = frames
    .map((f) => f.choices?.[0]?.delta?.reasoning_content ?? "")
    .filter(Boolean);
  assert.equal(reasoningParts.join(""), "ready \u{1F680} go");
  for (const part of reasoningParts) {
    assert.ok(part.isWellFormed(), `unpaired surrogate emitted: ${JSON.stringify(part)}`);
  }
});

test("an open API key or email prefix split across a channel reopen stays redacted (#24693)", async () => {
  const apiKey = "sk-" + "A1b2".repeat(12);
  const apiOutput = await runStandalonePii([
    singleChoiceChunk({ reasoning_content: `key ${apiKey.slice(0, 10)}` }),
    singleChoiceChunk({ content: "answer" }),
    singleChoiceChunk({ reasoning_content: `${apiKey.slice(10)} done.` }),
    singleChoiceChunk({}, "stop"),
    "data: [DONE]\n\n",
  ]);
  assert.equal(apiOutput.includes(apiKey), false, "split API key must not leak");
  assert.equal(apiOutput.includes(apiKey.slice(0, 10)), false, "API key prefix must not leak");
  assert.ok(apiOutput.includes("[API_KEY_REDACTED]"), "API key redaction marker present");

  const emailOutput = await runStandalonePii([
    singleChoiceChunk({ reasoning_content: "contact alice@exam" }),
    singleChoiceChunk({ content: "answer" }),
    singleChoiceChunk({ reasoning_content: "ple.com done." }),
    singleChoiceChunk({}, "stop"),
    "data: [DONE]\n\n",
  ]);
  assert.equal(emailOutput.includes("alice@example.com"), false, "split email must not leak");
  assert.equal(emailOutput.includes("alice@exam"), false, "open email prefix must not leak");
  assert.ok(emailOutput.includes("[EMAIL_REDACTED]"), "email redaction marker present");
});

test("complete email ending a sentence drains before content and tool_calls while incomplete domain stays held (#24693)", async () => {
  const reasoningBeforeContent = await runStandalonePii([
    singleChoiceChunk({ reasoning_content: "Checking contact alice@example.com." }),
    singleChoiceChunk({ content: "Final answer." }),
    singleChoiceChunk({}, "stop"),
    "data: [DONE]\n\n",
  ]);
  assert.equal(reasoningBeforeContent.includes("alice@example.com"), false);
  assertReasoningBeforeAnswer(
    reasoningBeforeContent,
    "Checking contact [EMAIL_REDACTED].",
    "Final answer.",
    "complete email with trailing period before content"
  );

  const toolArgs = JSON.stringify({ action: "verify" });
  const contentBeforeTool = await runStandalonePii([
    singleChoiceChunk({ content: "Checking contact alice@example.com." }),
    singleChoiceChunk({
      tool_calls: [
        {
          index: 0,
          id: "call_email_dot",
          type: "function",
          function: { name: "verify", arguments: toolArgs },
        },
      ],
    }),
    singleChoiceChunk({}, "tool_calls"),
    "data: [DONE]\n\n",
  ]);
  assert.equal(contentBeforeTool.includes("alice@example.com"), false);
  assertAnswerBeforeToolCalls(
    contentBeforeTool,
    "Checking contact [EMAIL_REDACTED].",
    toolArgs,
    "complete email with trailing period before tool_calls"
  );

  const incompleteEmailDot = await runStandalonePii([
    singleChoiceChunk({ reasoning_content: "Checking contact alice@example." }),
    singleChoiceChunk({ content: "answer" }),
    singleChoiceChunk({ reasoning_content: "com done." }),
    singleChoiceChunk({}, "stop"),
    "data: [DONE]\n\n",
  ]);
  assert.equal(incompleteEmailDot.includes("alice@example.com"), false);
  assert.equal(incompleteEmailDot.includes("alice@example."), false);
  const incompleteReasoning = parseChatChunks(incompleteEmailDot)
    .map((f) => f.choices?.[0]?.delta?.reasoning_content ?? "")
    .join("");
  assert.equal(incompleteReasoning, "Checking contact [EMAIL_REDACTED] done.");
});

async function reopenReasoning(first: string, ...later: string[]): Promise<string> {
  const output = await runStandalonePii([
    singleChoiceChunk({ reasoning_content: first }),
    singleChoiceChunk({ content: "meanwhile " }),
    ...later.map((text) => singleChoiceChunk({ reasoning_content: text })),
    singleChoiceChunk({ content: "done" }),
    singleChoiceChunk({}, "stop"),
    "data: [DONE]\n\n",
  ]);
  return parseChatChunks(output)
    .map((f) => f.choices?.[0]?.delta?.reasoning_content ?? "")
    .join("");
}

test("an email right after a sentence released at a channel switch is masked (#24693)", async () => {
  const cases: Array<[string, string[], string]> = [
    ["I am done.", ["bob@example.com is next"], "I am done.[EMAIL_REDACTED] is next"],
    ["See alice@example.org.", ["bob@example.com"], "See [EMAIL_REDACTED].[EMAIL_REDACTED]"],
    ["contact alice.", ["smith@example.com"], "contact alice.[EMAIL_REDACTED]"],
    ["I am done.", ["bo", "b@exam", "ple.com is next"], "I am done.[EMAIL_REDACTED] is next"],
    ["I am done.", ["\u200B", "bob@example.com"], "I am done.\u200B[EMAIL_REDACTED]"],
  ];
  for (const [first, later, expected] of cases) {
    assert.equal(
      await reopenReasoning(first, ...later),
      expected,
      `${first} + ${later.join(" | ")}`
    );
  }
});

test("a rule that reads the text before a value still sees a released sentence (#24693)", async () => {
  setPiiSettings({ enabledTypes: ["za_vat"], customPatterns: [] });
  const value = "4123456789";
  assert.equal(
    await reopenReasoning("Look up the VAT.", ` ${value} ok`).then((t) => t.includes(value)),
    false
  );
  assert.equal(
    await reopenReasoning("Look up the row.", ` ${value} ok`),
    `Look up the row. ${value} ok`
  );
});

test("incomplete SSN split across a reopened reasoning channel stays masked (#24693)", async () => {
  const output = await runStandalonePii([
    singleChoiceChunk({ reasoning_content: "SSN 123-45-" }),
    singleChoiceChunk({ content: "answer" }),
    singleChoiceChunk({ reasoning_content: "6789." }),
    singleChoiceChunk({}, "stop"),
    "data: [DONE]\n\n",
  ]);
  assert.equal(output.includes("123-45-6789"), false, "full SSN must not leak");
  assert.equal(output.includes("123-45-"), false, "SSN prefix must not leak");
  const reasoning = parseChatChunks(output)
    .map((f) => f.choices?.[0]?.delta?.reasoning_content ?? "")
    .join("");
  assert.equal(reasoning, "SSN [SSN_REDACTED].");
});

test("reopened channel preserves masking strength at every split point across enabled built-in rules (#24693)", async () => {
  const samples: Array<[string, string]> = [
    ["ssn", "123-45-6789"],
    ["email", ["alice", "example.com"].join("@")],
    ["credit_card", ["4532", "0151", "1283", "0366"].join("-")],
    ["phone_us", "(415) 555-0199"],
    ["ip_address", "192.168.1.100"],
    ["ipv6_address", "2001:db8::1"],
    ["aws_key", "AK" + "IA" + "Q".repeat(16)],
    ["api_key_generic", "sk-" + "A1b2".repeat(8)],
    ["iban", "DE89" + "370400440532013000"],
    ["cpf", "529.982.247-25"],
    ["it_codice_fiscale", "RSSMRA85M01H501Q"],
  ];

  for (const [name, sample] of samples) {
    const text = `the value (${sample}) is all.`;
    const uninterrupted = await runStandalonePii([
      singleChoiceChunk({ reasoning_content: text }),
      singleChoiceChunk({}, "stop"),
      "data: [DONE]\n\n",
    ]);
    const expectedReasoning = parseChatChunks(uninterrupted)
      .map((f) => f.choices?.[0]?.delta?.reasoning_content ?? "")
      .join("");
    assert.equal(
      expectedReasoning.includes(sample),
      false,
      `${name}: baseline uninterrupted stream must redact sample`
    );

    for (let at = 1; at < text.length; at++) {
      const output = await runStandalonePii([
        singleChoiceChunk({ reasoning_content: text.slice(0, at) }),
        singleChoiceChunk({ content: "meanwhile " }),
        singleChoiceChunk({ reasoning_content: text.slice(at) }),
        singleChoiceChunk({ content: "done" }),
        singleChoiceChunk({}, "stop"),
        "data: [DONE]\n\n",
      ]);
      const frames = parseChatChunks(output);
      const reasoning = frames.map((f) => f.choices?.[0]?.delta?.reasoning_content ?? "").join("");
      const content = frames.map((f) => f.choices?.[0]?.delta?.content ?? "").join("");
      assert.equal(
        reasoning,
        expectedReasoning,
        `${name}: split after ${at} chars must match uninterrupted masking`
      );
      assert.equal(content, "meanwhile done");
    }
  }
});

test("reopened channel preserves masking strength for enabled custom regex and wildcard rules (#24693)", async () => {
  setPiiSettings({
    enabledTypes: null,
    customPatterns: [
      {
        id: "cust-id",
        name: "customer_id",
        type: "regex",
        pattern: "CUST-\\d{6}",
        flags: "g",
        enabled: true,
      },
      {
        id: "proj-wild",
        name: "project_code",
        type: "wildcard",
        pattern: "PROJ-*",
        enabled: true,
      },
      {
        id: "secret-phrase",
        name: "secret_phrase",
        type: "regex",
        pattern: "secret project alpha",
        flags: "gi",
        enabled: true,
      },
    ],
  });

  const cases: Array<[string, string]> = [
    ["custom regex", "the value (CUST-123456) is all."],
    ["custom wildcard", "the value PROJ-omega99 is all."],
    ["custom phrase", "Working on secret project alpha today."],
  ];

  for (const [label, text] of cases) {
    const uninterrupted = await runStandalonePii([
      singleChoiceChunk({ reasoning_content: text }),
      singleChoiceChunk({}, "stop"),
      "data: [DONE]\n\n",
    ]);
    const expectedReasoning = parseChatChunks(uninterrupted)
      .map((f) => f.choices?.[0]?.delta?.reasoning_content ?? "")
      .join("");
    assert.ok(
      expectedReasoning.includes("[CUSTOM_REDACTED]"),
      `${label}: baseline must redact with custom rule`
    );

    for (let at = 1; at < text.length; at++) {
      const output = await runStandalonePii([
        singleChoiceChunk({ reasoning_content: text.slice(0, at) }),
        singleChoiceChunk({ content: "meanwhile " }),
        singleChoiceChunk({ reasoning_content: text.slice(at) }),
        singleChoiceChunk({ content: "done" }),
        singleChoiceChunk({}, "stop"),
        "data: [DONE]\n\n",
      ]);
      const frames = parseChatChunks(output);
      const reasoning = frames.map((f) => f.choices?.[0]?.delta?.reasoning_content ?? "").join("");
      assert.equal(
        reasoning,
        expectedReasoning,
        `${label}: split after ${at} chars must match uninterrupted masking`
      );
    }
  }

  // Ordinary prose ending in a period still drains before content when custom rules are enabled.
  const { reasoningText, answerText, chunks } = buildReasoningThenAnswerInputs();
  const proseOutput = await runStandalonePii(chunks);
  assertReasoningBeforeAnswer(proseOutput, reasoningText, answerText, "prose with custom rules");
});

test("zero-width obfuscated SSN and unsupported custom regex syntax fail closed across channel reopen (#24693)", async () => {
  const zwOutput = await runStandalonePii([
    singleChoiceChunk({ reasoning_content: "SSN 123\u200B-45-" }),
    singleChoiceChunk({ content: "answer" }),
    singleChoiceChunk({ reasoning_content: "6789." }),
    singleChoiceChunk({}, "stop"),
    "data: [DONE]\n\n",
  ]);
  const zwReasoning = parseChatChunks(zwOutput)
    .map((f) => f.choices?.[0]?.delta?.reasoning_content ?? "")
    .join("");
  assert.equal(zwReasoning, "SSN [SSN_REDACTED].");

  // Unicode property escape (\p{Lu}) is not compiled into the NFA, so the drain must fail closed
  // and preserve the full streaming window across a channel reopen.
  setPiiSettings({
    enabledTypes: ["email"],
    customPatterns: [
      {
        id: "unicode-prop",
        name: "unicode_code",
        type: "regex",
        pattern: "\\p{Lu}{3}-\\d{4}",
        flags: "gu",
        enabled: true,
      },
    ],
  });
  const propOutput = await runStandalonePii([
    singleChoiceChunk({ reasoning_content: "Code ABC-" }),
    singleChoiceChunk({ content: "answer" }),
    singleChoiceChunk({ reasoning_content: "9876." }),
    singleChoiceChunk({}, "stop"),
    "data: [DONE]\n\n",
  ]);
  const propReasoning = parseChatChunks(propOutput)
    .map((f) => f.choices?.[0]?.delta?.reasoning_content ?? "")
    .join("");
  assert.equal(propReasoning, "Code [CUSTOM_REDACTED].");
});

// ── warn / off modes keep order without mutating ──

for (const mode of ["warn", "off"] as const) {
  test(`${mode} mode preserves channel order and text without mutating (#24693)`, async () => {
    process.env.PII_RESPONSE_SANITIZATION_MODE = mode;
    const { reasoningText, answerText, chunks } = buildReasoningThenAnswerInputs();
    const output = await runStandalonePii(chunks);
    assertReasoningBeforeAnswer(output, reasoningText, answerText, `mode=${mode}`);
  });
}
