// #21339: when a translated upstream closes immediately after its last JSON payload — with
// zero or one trailing newline instead of the usual blank line — the client receives that
// final delta, but the call-log completion snapshot omitted it. The flush path translated the
// held line without running the raw-chunk accumulation the main loop does, so the assembled
// `responseBody` stopped one delta early. These tests drive the three upstream formats named
// in the report (Claude, Gemini, Responses) and assert the snapshot carries the full visible
// answer exactly once, including the normal blank-line framing.
import test from "node:test";
import assert from "node:assert/strict";

const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

type ChatMessage = { content?: string | null; reasoning_content?: string };
type OnCompletePayload = {
  responseBody?: { choices?: Array<{ message?: ChatMessage }> };
  providerPayload?: { summary?: { content?: Array<{ text?: string }> } };
};

const encoder = new TextEncoder();
const sse = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;

async function runStream(
  chunks: string[],
  formats: { targetFormat: string; sourceFormat: string }
): Promise<{
  clientText: string;
  content: string | null | undefined;
  message: ChatMessage | undefined;
  providerText: string | undefined;
}> {
  let completed: OnCompletePayload | undefined;
  const source = new ReadableStream({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
      controller.close();
    },
  });
  const clientText = await new Response(
    source.pipeThrough(
      createSSEStream({
        mode: "translate",
        ...formats,
        provider: "test-provider",
        model: "test-model",
        body: { messages: [{ role: "user", content: "go" }] },
        onComplete: (payload: OnCompletePayload) => {
          completed = payload;
        },
      })
    )
  ).text();
  const message = completed?.responseBody?.choices?.[0]?.message;
  const providerText = completed?.providerPayload?.summary?.content?.[0]?.text;
  return { clientText, content: message?.content, message, providerText };
}

const claudeHead = [
  sse({
    type: "message_start",
    message: { id: "msg_1", role: "assistant", usage: { input_tokens: 9 } },
  }),
  sse({ type: "content_block_start", index: 0, content_block: { type: "text", text: "" } }),
  sse({ type: "content_block_delta", index: 0, delta: { type: "text_delta", text: "Hello " } }),
];
const claudeFinal = sse({
  type: "content_block_delta",
  index: 0,
  delta: { type: "text_delta", text: "world" },
});
// Every Claude stream in this file stops before `message_stop`, so it is a cut. For a Chat client the
// logged response body is then the error (tested below); a Gemini client still gets the answer there.
const claudeFormats = { targetFormat: FORMATS.CLAUDE, sourceFormat: FORMATS.GEMINI };

test("Claude upstream: a final delta with no trailing newline reaches the call log", async () => {
  const { clientText, content } = await runStream(
    [...claudeHead, claudeFinal.replace(/\n+$/, "")],
    claudeFormats
  );
  assert.ok(clientText.includes("world"), "the client receives the final delta");
  assert.equal(content, "Hello world");
});

test("Claude upstream: a final delta with one trailing newline reaches the call log", async () => {
  const { clientText, content } = await runStream(
    [...claudeHead, `${claudeFinal.replace(/\n+$/, "")}\n`],
    claudeFormats
  );
  assert.ok(clientText.includes("world"));
  assert.equal(content, "Hello world");
});

test("Claude upstream: the normal blank-line framing does not duplicate the delta", async () => {
  const { content } = await runStream([...claudeHead, claudeFinal], claudeFormats);
  assert.equal(content, "Hello world");
});

for (const [framing, ending] of [
  ["no trailing newline", ""],
  ["one trailing newline", "\n"],
  ["the normal blank line", "\n\n"],
]) {
  test(`Claude upstream, Chat client: a cut with ${framing} keeps the answer in the logged provider response`, async () => {
    const { clientText, providerText } = await runStream(
      [...claudeHead, claudeFinal.replace(/\n+$/, ending)],
      { targetFormat: FORMATS.CLAUDE, sourceFormat: FORMATS.OPENAI }
    );
    assert.ok(clientText.includes("world"), "the client receives the final delta");
    assert.equal(providerText, "Hello world");
  });
}

const geminiHead = [
  sse({ candidates: [{ content: { role: "model", parts: [{ text: "Hello " }] } }] }),
  sse({ candidates: [{ content: { role: "model", parts: [{ text: "there " }] } }] }),
];
// Gemini has no separate terminal event: the closing payload carries `finishReason` with
// the last text part, which is exactly the frame a stream can end on.
const geminiFinal = sse({
  candidates: [{ content: { role: "model", parts: [{ text: "world" }] }, finishReason: "STOP" }],
  usageMetadata: { promptTokenCount: 9, candidatesTokenCount: 3, totalTokenCount: 12 },
});
const geminiFormats = { targetFormat: FORMATS.GEMINI, sourceFormat: FORMATS.OPENAI };

test("Gemini upstream: a final part with no trailing newline reaches the call log", async () => {
  const { clientText, content } = await runStream(
    [...geminiHead, geminiFinal.replace(/\n+$/, "")],
    geminiFormats
  );
  assert.ok(clientText.includes("world"), "the client receives the final part");
  assert.equal(content, "Hello there world");
});

test("Gemini upstream: a final part with one trailing newline reaches the call log", async () => {
  const { content } = await runStream(
    [...geminiHead, `${geminiFinal.replace(/\n+$/, "")}\n`],
    geminiFormats
  );
  assert.equal(content, "Hello there world");
});

const responsesFormats = {
  targetFormat: FORMATS.OPENAI_RESPONSES,
  sourceFormat: FORMATS.OPENAI,
};
const responsesHead = [
  sse({ type: "response.created", response: { id: "resp_1", status: "in_progress" } }),
  sse({
    type: "response.output_item.added",
    output_index: 0,
    item: { type: "message", id: "msg_1", role: "assistant", content: [] },
  }),
  sse({ type: "response.output_text.delta", item_id: "msg_1", delta: "Hello " }),
];
// The delta and the terminal snapshot can share one unterminated event block when the
// upstream closes without writing the closing blank line.
const responseDelta = `data: ${JSON.stringify({
  type: "response.output_text.delta",
  item_id: "msg_1",
  delta: "world",
})}`;
const responsesCompleted = `data: ${JSON.stringify({
  type: "response.completed",
  response: {
    id: "resp_1",
    status: "completed",
    output: [],
    usage: { input_tokens: 9, output_tokens: 2, total_tokens: 11 },
  },
})}`;
const responsesFinal = `${responseDelta}\n${responsesCompleted}`;

test("Responses upstream: a final output_text delta with no trailing newline reaches the call log", async () => {
  const { clientText, content } = await runStream(
    [...responsesHead, responsesFinal],
    responsesFormats
  );
  assert.ok(clientText.includes("world"), "the client receives the final output_text delta");
  assert.equal(content, "Hello world");
});

test("Responses upstream: a final output_text delta with one trailing newline reaches the call log", async () => {
  const { content } = await runStream([...responsesHead, `${responsesFinal}\n`], responsesFormats);
  assert.equal(content, "Hello world");
});

// Review follow-ups: the flush paths fold the held delta into the call log without changing
// the payload the translator sees, without mixing Gemini thoughts into the visible answer, and
// without folding a replayed Responses sequence twice.
test("a thinking-only final delta is logged as reasoning without adding a client thinking block", async () => {
  const finalDelta = `data: ${JSON.stringify({
    choices: [{ delta: { content: "answer", thinking: "internal plan" }, finish_reason: "stop" }],
  })}`;
  const { clientText, content, message } = await runStream(
    [sse({ choices: [{ delta: { role: "assistant" } }] }), finalDelta],
    { targetFormat: FORMATS.OPENAI, sourceFormat: FORMATS.CLAUDE }
  );
  assert.equal(content, "answer");
  assert.equal(message?.reasoning_content, "internal plan", "the call log keeps the reasoning");
  assert.ok(
    !clientText.includes("thinking_delta"),
    "the base flush emitted no thinking block, so the flush must not add one"
  );
});

test("Gemini thought parts stay in reasoning and out of the visible call-log answer", async () => {
  const chunks = [
    sse({
      candidates: [{ content: { role: "model", parts: [{ thought: true, text: "plan " }] } }],
    }),
    `data: ${JSON.stringify({
      candidates: [
        { content: { role: "model", parts: [{ text: "world" }] }, finishReason: "STOP" },
      ],
    })}`,
  ];
  const { content, message } = await runStream(chunks, geminiFormats);
  assert.equal(content, "world");
  assert.equal(message?.reasoning_content, "plan");
});

test("a replayed Responses sequence_number is not accumulated twice on the partial flush", async () => {
  const delta = {
    type: "response.output_text.delta",
    item_id: "msg_1",
    delta: "Hello ",
    sequence_number: 2,
  };
  const head = [
    sse({ type: "response.created", response: { id: "resp_1", status: "in_progress" } }),
    sse({
      type: "response.output_item.added",
      output_index: 0,
      item: { type: "message", id: "msg_1", role: "assistant", content: [] },
    }),
    sse(delta),
  ];
  const completed = `data: ${JSON.stringify({
    type: "response.completed",
    response: {
      id: "resp_1",
      status: "completed",
      output: [],
      usage: { input_tokens: 9, output_tokens: 1, total_tokens: 10 },
    },
  })}`;
  const { content } = await runStream(
    [...head, `data: ${JSON.stringify(delta)}\n${completed}`],
    responsesFormats
  );
  assert.equal(content, "Hello", "the replayed delta was already folded by the loop");
});

test("Claude upstream: content only in the unterminated final frame is not an empty stream", async () => {
  // The base branch added a `collectClaudeDelta` length increment to the partial-buffer flush
  // so a stream whose only text is in the final unterminated line is still accounted as
  // non-empty. `accumulateProviderChunk` now owns that increment; this guards the merge.
  const chunks = [
    sse({
      type: "message_start",
      message: { id: "msg_only_tail", role: "assistant", usage: { input_tokens: 3 } },
    }),
    sse({ type: "content_block_start", index: 0, content_block: { type: "text", text: "" } }),
    `data: ${JSON.stringify({
      type: "content_block_delta",
      index: 0,
      delta: { type: "text_delta", text: "only tail" },
    })}`,
  ];

  const { clientText, content } = await runStream(chunks, claudeFormats);
  assert.ok(clientText.includes("only tail"), "the client receives the only content delta");
  assert.equal(content, "only tail", "the call log keeps the only content delta");
});
