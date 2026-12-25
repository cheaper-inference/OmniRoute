import test from "node:test";
import assert from "node:assert/strict";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import type { StreamCompletePayload } from "../../open-sse/utils/streamCompletePayload.ts";

const body = { messages: [{ role: "user", content: "synthetic" }] };
const endings = ["", "\n", "\n\n"];

function frame(payload: object): string {
  return `data: ${JSON.stringify(payload)}`;
}

function geminiText(text: string, finished = false): string {
  return frame({
    candidates: [
      {
        index: 0,
        content: { role: "model", parts: [{ text }] },
        ...(finished ? { finishReason: "STOP" } : {}),
      },
    ],
  });
}

function responsesText(sequence_number: number, delta: string): string {
  return frame({
    type: "response.output_text.delta",
    item_id: "msg_synthetic",
    output_index: 0,
    content_index: 0,
    sequence_number,
    delta,
  });
}

const commentaryAdded = frame({
  type: "response.output_item.added",
  output_index: 1,
  sequence_number: 2,
  item: { id: "commentary_synthetic", type: "message", role: "assistant", phase: "commentary" },
});

function commentaryText(sequence_number: number): string {
  return frame({
    type: "response.output_text.delta",
    item_id: "commentary_synthetic",
    output_index: 1,
    content_index: 0,
    sequence_number,
    delta: "Internal commentary",
  });
}

async function translate(format: string, input: string, dropResponsesCommentary?: boolean) {
  const completions: StreamCompletePayload[] = [];
  const stream = createSSEStream({
    mode: "translate",
    targetFormat: format,
    sourceFormat: "openai",
    provider: format,
    body,
    dropResponsesCommentary,
    onComplete(value) {
      completions.push(value);
    },
  });
  const wire = await new Response(new Response(input).body!.pipeThrough(stream)).text();
  assert.equal(completions.length, 1);
  return { wire, completion: completions[0] };
}

function assertCallLogText(completion: StreamCompletePayload, expected: string) {
  assert.equal(completion.status, 200);
  const response = completion.callLogResponseBody as {
    choices: Array<{ message: { content: string } }>;
  };
  assert.equal(response.choices[0].message.content, expected);
}

for (const ending of endings) {
  test(`Claude translated tail accumulates once, ending=${JSON.stringify(ending)}`, async () => {
    const textFrame = (text: string) =>
      frame({ type: "content_block_delta", index: 0, delta: { type: "text_delta", text } });
    const text = `${textFrame("Hello ")}\n\n${textFrame("world")}`;
    const stop = frame({ type: "message_delta", delta: { stop_reason: "end_turn" } });
    const { wire, completion } = await translate("claude", `${text}\n\n${stop}${ending}`);
    assert.match(wire, /"content":"world"/);
    assertCallLogText(completion, "Hello world");

    const cut = await translate("claude", text + ending);
    assert.match(cut.wire, /"content":"world"/);
    assert.equal(cut.completion.status, 502);
    assert.equal(cut.completion.errorCode, "stream_early_eof");
    const provider = cut.completion.providerPayload as {
      summary: { content: Array<{ text: string }> };
    };
    assert.equal(provider.summary.content[0].text, "Hello world");
  });

  test(`Gemini terminal text accumulates once, ending=${JSON.stringify(ending)}`, async () => {
    const { wire, completion } = await translate(
      "gemini",
      `${geminiText("Hello ")}\n\n${geminiText("world", true)}${ending}`
    );
    assert.match(wire, /"content":"world"/);
    assertCallLogText(completion, "Hello world");
  });

  test(`Responses without a terminal preserve partial text and fail, ending=${JSON.stringify(ending)}`, async () => {
    const { wire, completion } = await translate(
      "openai-responses",
      `${responsesText(1, "Hello ")}\n\n${responsesText(2, "world")}${ending}`
    );
    assert.match(wire, /"content":"world"/);
    assert.equal(completion.status, 502);
    assert.equal(completion.errorCode, "stream_early_eof");
    const provider = completion.providerPayload as {
      summary: { output: Array<{ content: Array<{ text: string }> }> };
    };
    assert.equal(provider.summary.output[0].content[0].text, "Hello world");
  });

  test(`Responses drops commentary at truncated EOF, ending=${JSON.stringify(ending)}`, async () => {
    const input = [responsesText(1, "Visible answer"), commentaryAdded, commentaryText(3)].join(
      "\n\n"
    );
    const { wire, completion } = await translate("openai-responses", input + ending, true);
    assert.equal((wire.match(/"content":"Visible answer"/g) ?? []).length, 1);
    assert.doesNotMatch(wire, /Internal commentary/);
    assert.equal(completion.status, 502);
    assert.equal(completion.errorCode, "stream_early_eof");
    const snapshot = JSON.stringify(completion.providerPayload);
    assert.match(snapshot, /Visible answer/);
    assert.doesNotMatch(snapshot, /Internal commentary/);
  });
}

test("Responses retains commentary at bare EOF when filtering is disabled", async () => {
  const input = [responsesText(1, "Visible answer"), commentaryAdded, commentaryText(3)].join(
    "\n\n"
  );
  const { wire, completion } = await translate("openai-responses", input, false);
  assert.equal((wire.match(/"content":"Visible answer"/g) ?? []).length, 1);
  assert.match(wire, /"content":"Internal commentary"/);
  assert.equal(completion.status, 502);
  assert.equal(completion.errorCode, "stream_early_eof");
  assert.match(JSON.stringify(completion.providerPayload), /Internal commentary/);
});

test("Responses excludes bare commentary from the completed call log", async () => {
  const final = frame({
    type: "response.completed",
    sequence_number: 3,
    response: { id: "resp_synthetic", status: "completed", output: [] },
  });
  const input = [
    responsesText(1, "Visible answer"),
    commentaryAdded,
    final,
    commentaryText(4),
  ].join("\n\n");
  const { wire, completion } = await translate("openai-responses", input, true);
  assert.equal((wire.match(/"content":"Visible answer"/g) ?? []).length, 1);
  assert.doesNotMatch(wire, /Internal commentary/);
  assertCallLogText(completion, "Visible answer");
});

test("Gemini text without a finish reason remains a failed completion", async () => {
  const { wire, completion } = await translate("gemini", geminiText("Partial"));
  assert.match(wire, /"content":"Partial"/);
  assert.equal(completion.status, 502);
  assert.equal(completion.errorCode, "stream_early_eof");
});

test("a bare Responses replay cannot duplicate client or call-log text", async () => {
  const terminal = frame({
    type: "response.completed",
    sequence_number: 4,
    response: {
      id: "resp_synthetic",
      status: "completed",
      output: [
        {
          id: "msg_synthetic",
          type: "message",
          role: "assistant",
          content: [{ type: "output_text", text: "Hello worldworld" }],
        },
      ],
    },
  });
  const input = [
    responsesText(1, "Hello "),
    responsesText(2, "world"),
    responsesText(3, "world"),
    terminal,
    responsesText(3, "world"),
  ].join("\n\n");
  const { wire, completion } = await translate("openai-responses", input);
  assert.equal((wire.match(/"content":"world"/g) ?? []).length, 2);
  assertCallLogText(completion, "Hello worldworld");
  assert.equal((completion.providerPayload as { _eventCount: number })._eventCount, 4);
});
