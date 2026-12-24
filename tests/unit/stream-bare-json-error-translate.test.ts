// #23797: bare upstream error JSON (no `data:` prefix) while the stream is being translated to
// another client protocol. The same-protocol lane is covered by
// stream-bare-json-error-midstream.test.ts (#23768).
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-bare-error-translate-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const core = await import("../../src/lib/db/core.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const frame = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;
const chunk = (content: string, finish: string | null = null) =>
  frame({
    id: "chatcmpl-bare",
    object: "chat.completion.chunk",
    created: 1,
    model: "m",
    choices: [{ index: 0, delta: content ? { content } : {}, finish_reason: finish }],
  });
const DONE = "data: [DONE]\n\n";
const ERROR_LINES = [
  '  "error": {',
  '    "code": 503,',
  '    "message": "This model is currently experiencing high demand.",',
  '    "status": "UNAVAILABLE"',
  "  }",
].join("\n");
const ERROR_FRAME = `${ERROR_LINES}\n\n`;

const responsesDelta = (sequence: number, delta: string) =>
  frame({
    type: "response.output_text.delta",
    sequence_number: sequence,
    item_id: "msg_1",
    output_index: 0,
    content_index: 0,
    delta,
  });
const RESPONSES_CREATED = frame({
  type: "response.created",
  sequence_number: 0,
  response: { id: "resp_1", model: "m" },
});

type Usage = { prompt_tokens?: number; completion_tokens?: number };
type Outcome = { status: number; message?: string; usage?: Usage };

async function translate(upstream: string, client: string, parts: string[]) {
  const completes: Outcome[] = [];
  const failures: Outcome[] = [];
  const source = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const part of parts) controller.enqueue(new TextEncoder().encode(part));
      controller.close();
    },
  });
  const stream = createSSEStream({
    mode: "translate",
    targetFormat: upstream,
    sourceFormat: client,
    clientResponseFormat: client,
    provider: "openai-compatible-gateway",
    model: "m",
    body: { messages: [{ role: "user", content: "hi" }] },
    onComplete: (outcome: Outcome) => void completes.push(outcome),
    onFailure: (outcome: Outcome) => {
      failures.push(outcome);
      return false;
    },
  } as never);
  const reader = source.pipeThrough(stream).getReader();
  const decoder = new TextDecoder();
  let text = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      text += decoder.decode(value, { stream: true });
    }
  } catch {
    // The stream may end with an error once the failure frame was queued.
  }
  return { text, completes, failures };
}

type Result = Awaited<ReturnType<typeof translate>>;

function assertFailed(result: Result) {
  assert.match(result.text, /partial answer/, "text sent before the error stays delivered");
  assert.equal(result.failures.length, 1, `one failure, got:\n${result.text}`);
  assert.equal(result.failures[0].status, 503);
  assert.equal(result.completes.length, 1);
  assert.equal(result.completes[0].status, 503, "the call log must not record a success");
  assert.equal(result.text.match(/high demand/g)?.length, 1, `one error frame:\n${result.text}`);
}

function assertSucceeded(result: Result) {
  assert.equal(result.failures.length, 0, `no failure, got:\n${result.text}`);
  assert.equal(result.completes.length, 1);
  assert.equal(result.completes[0].status, 200);
  assert.doesNotMatch(result.text, /high demand/);
}

test("a Claude client gets an error, not message_stop, when a chat upstream fails mid-stream", async () => {
  const result = await translate(FORMATS.OPENAI, FORMATS.CLAUDE, [
    chunk("partial answer"),
    ERROR_FRAME,
    DONE,
  ]);
  assertFailed(result);
  assert.match(result.text, /event: error/);
  assert.doesNotMatch(result.text, /message_stop/);
});

test("a Responses client gets response.failed, not response.completed", async () => {
  const result = await translate(FORMATS.OPENAI, FORMATS.OPENAI_RESPONSES, [
    chunk("partial answer"),
    ERROR_FRAME,
    DONE,
  ]);
  assertFailed(result);
  assert.match(result.text, /response\.failed/);
  assert.doesNotMatch(result.text, /response\.completed/);
});

test("a chat client gets the error when a Responses upstream fails mid-stream", async () => {
  const result = await translate(FORMATS.OPENAI_RESPONSES, FORMATS.OPENAI, [
    RESPONSES_CREATED,
    responsesDelta(1, "partial answer"),
    ERROR_FRAME,
    DONE,
  ]);
  assertFailed(result);
  assert.doesNotMatch(result.text, /"finish_reason":"stop"/);
});

test("a finish chunk or a usage chunk after the error does not turn it into a success", async () => {
  const result = await translate(FORMATS.OPENAI, FORMATS.CLAUDE, [
    chunk("partial answer"),
    ERROR_FRAME,
    chunk("", "stop"),
    frame({
      id: "chatcmpl-bare",
      object: "chat.completion.chunk",
      created: 1,
      model: "m",
      choices: [],
      usage: { prompt_tokens: 5, completion_tokens: 2, total_tokens: 7 },
    }),
    DONE,
  ]);
  assertFailed(result);
  assert.doesNotMatch(result.text, /message_stop/);
});

test("an error left in the unterminated tail still fails the stream", async () => {
  const oneLine = JSON.stringify({ error: { code: 503, message: "Currently in high demand." } });
  for (const tail of [`\n${ERROR_LINES}`, `\n${ERROR_LINES}\n`, oneLine, `${oneLine}\n`]) {
    const result = await translate(FORMATS.OPENAI, FORMATS.CLAUDE, [chunk("partial answer"), tail]);
    assertFailed(result);
    assert.doesNotMatch(result.text, /message_stop/);
  }
});

test("a last line without its blank line follows the same rules", async () => {
  for (const ending of ["", "\n"]) {
    const last = (content: string) => chunk(content, "stop").trimEnd() + ending;
    const failed = await translate(FORMATS.OPENAI, FORMATS.CLAUDE, [
      chunk("partial answer"),
      ERROR_FRAME,
      last(""),
    ]);
    assertFailed(failed);
    assert.doesNotMatch(failed.text, /message_stop/);

    const carriedOn = await translate(FORMATS.OPENAI, FORMATS.CLAUDE, [
      chunk("partial answer"),
      ERROR_FRAME,
      last(" and the rest"),
    ]);
    assertSucceeded(carriedOn);
    assert.match(carriedOn.text, /and the rest/);
  }
});

test("[DONE] in the frame of the error does not hide it", async () => {
  const result = await translate(FORMATS.OPENAI, FORMATS.CLAUDE, [
    chunk("partial answer"),
    `${ERROR_LINES}\n${DONE}`,
  ]);
  assertFailed(result);
});

test("more answer text after the error means the gateway carried on", async () => {
  const result = await translate(FORMATS.OPENAI, FORMATS.CLAUDE, [
    chunk("partial answer"),
    ERROR_FRAME,
    chunk(" and the rest"),
    chunk("", "stop"),
    DONE,
  ]);
  assertSucceeded(result);
  assert.match(result.text, /and the rest/);
  assert.match(result.text, /message_stop/);
});

test("the same holds for a Gemini and an Antigravity upstream", async () => {
  const part = (text: string, finishReason?: string) => ({
    candidates: [{ content: { role: "model", parts: [{ text }] }, finishReason }],
  });
  const upstreams: Array<[string, (text: string, finishReason?: string) => unknown]> = [
    [FORMATS.GEMINI, part],
    [FORMATS.ANTIGRAVITY, (text, finishReason) => ({ response: part(text, finishReason) })],
  ];
  for (const [upstream, payload] of upstreams) {
    assertFailed(
      await translate(upstream, FORMATS.CLAUDE, [frame(payload("partial answer")), ERROR_FRAME])
    );
    assertSucceeded(
      await translate(upstream, FORMATS.CLAUDE, [
        frame(payload("partial answer")),
        ERROR_FRAME,
        frame(payload(" and the rest", "STOP")),
      ])
    );
    assertSucceeded(
      await translate(upstream, FORMATS.CLAUDE, [
        frame(payload("full answer", "STOP")),
        ERROR_FRAME,
      ])
    );
  }
});

test("a Claude upstream's stop reason counts as the end of its turn", async () => {
  const answer = (text: string) => [
    frame({
      type: "message_start",
      message: { id: "msg_1", type: "message", role: "assistant", model: "m", content: [] },
    }),
    frame({ type: "content_block_start", index: 0, content_block: { type: "text", text: "" } }),
    frame({ type: "content_block_delta", index: 0, delta: { type: "text_delta", text } }),
    frame({ type: "content_block_stop", index: 0 }),
  ];
  const stopReason = frame({ type: "message_delta", delta: { stop_reason: "end_turn" } });
  const stop = frame({ type: "message_stop" });

  const failed = await translate(FORMATS.CLAUDE, FORMATS.OPENAI, [
    ...answer("partial answer"),
    ERROR_FRAME,
    stopReason,
    stop,
  ]);
  assertFailed(failed);
  assert.doesNotMatch(failed.text, /"finish_reason":"stop"/);

  const finished = await translate(FORMATS.CLAUDE, FORMATS.OPENAI, [
    ...answer("full answer"),
    stopReason,
    ERROR_FRAME,
    stop,
  ]);
  assertSucceeded(finished);
  assert.match(finished.text, /"finish_reason":"stop"/);
});

test("an error with no answer before it fails with the upstream status", async () => {
  const result = await translate(FORMATS.OPENAI, FORMATS.CLAUDE, [ERROR_FRAME, DONE]);
  assert.equal(result.failures.length, 1);
  assert.equal(result.failures[0].status, 503);
  assert.doesNotMatch(result.text, /message_stop/);
});

test("an error after the finish chunk, or in its frame, is noise", async () => {
  const after = await translate(FORMATS.OPENAI, FORMATS.CLAUDE, [
    chunk("full answer"),
    chunk("", "stop"),
    ERROR_FRAME,
    DONE,
  ]);
  assertSucceeded(after);
  assert.match(after.text, /message_stop/);

  const same = await translate(FORMATS.OPENAI, FORMATS.CLAUDE, [
    chunk("full answer"),
    `${ERROR_LINES}\n${chunk("", "stop")}`,
    DONE,
  ]);
  assertSucceeded(same);
  assert.match(same.text, /message_stop/);
});

test("bare lines that are not an error change nothing", async () => {
  const result = await translate(FORMATS.OPENAI, FORMATS.CLAUDE, [
    chunk("full answer"),
    '{"error": null}\n\n',
    chunk("", "stop"),
    DONE,
  ]);
  assertSucceeded(result);
  assert.match(result.text, /message_stop/);
});

test("the error keeps the id and the order of a Responses answer", async () => {
  const result = await translate(FORMATS.OPENAI, FORMATS.OPENAI_RESPONSES, [
    chunk("partial answer"),
    ERROR_FRAME,
    DONE,
  ]);
  assertFailed(result);
  const events = result.text
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice("data: ".length)));
  const created = events.find((event) => event.type === "response.created");
  const failed = events.at(-1);
  assert.equal(failed.type, "response.failed");
  assert.equal(failed.response.id, created.response.id);
  events.reduce((last, event) => {
    assert.ok(event.sequence_number > last, `${event.type} repeats or goes back in the order`);
    return event.sequence_number;
  }, -1);
});

test("a keepalive block with an error body is not the error of the answer", async () => {
  const keepalive = `event: keepalive\n${JSON.stringify({ error: { code: 503, message: "high demand" } })}`;
  for (const parts of [
    [chunk("full answer"), `${keepalive}\n\n`, chunk("", "stop"), DONE],
    [chunk("full answer"), `${keepalive}\n\n`, chunk("", "stop").trimEnd()],
  ]) {
    const result = await translate(FORMATS.OPENAI, FORMATS.CLAUDE, parts);
    assertSucceeded(result);
    assert.match(result.text, /message_stop/);
  }
  // Left in the unterminated tail of a cut answer, it is still not the error of that answer.
  const cut = await translate(FORMATS.OPENAI, FORMATS.CLAUDE, [
    `${chunk("partial answer")}${keepalive}`,
  ]);
  assert.match(cut.text, /partial answer/);
  assert.doesNotMatch(cut.text, /high demand/);
  assert.ok(cut.failures.every((failure) => failure.status !== 503));
  const later = await translate(FORMATS.OPENAI, FORMATS.CLAUDE, [
    chunk("partial answer"),
    `${keepalive}\n\n`,
    ERROR_FRAME,
    DONE,
  ]);
  assertFailed(later);
});

test("a replayed Responses event after the error is not more answer", async () => {
  const replay = responsesDelta(1, "partial answer").trimEnd();
  for (const ending of [DONE, "", replay, `${replay}\n`]) {
    const result = await translate(FORMATS.OPENAI_RESPONSES, FORMATS.OPENAI, [
      RESPONSES_CREATED,
      responsesDelta(1, "partial answer"),
      ERROR_FRAME,
      responsesDelta(1, "partial answer"),
      ending,
    ]);
    assertFailed(result);
    assert.doesNotMatch(result.text, /"finish_reason":"stop"/);
  }
});

test("a CLOVA upstream follows the same rules", async () => {
  const named = (event: string, payload: unknown) =>
    `id: 1\nevent: ${event}\ndata: ${JSON.stringify(payload)}\n\n`;
  const token = (message: Record<string, unknown>) =>
    named("token", { message: { role: "assistant", ...message }, finishReason: null });
  const end = (content: string) =>
    named("result", { message: { role: "assistant", content }, finishReason: "stop" });

  const failed = await translate(FORMATS.CLOVA, FORMATS.CLAUDE, [
    token({ content: "partial answer" }),
    ERROR_FRAME,
    end("partial answer"),
  ]);
  assertFailed(failed);
  assert.doesNotMatch(failed.text, /message_stop/);

  const finished = [token({ content: "full answer" }), end("full answer"), ERROR_FRAME];
  assertSucceeded(await translate(FORMATS.CLOVA, FORMATS.CLAUDE, finished));

  const toolCalls = [{ id: "call_1", type: "function", function: { name: "f" } }];
  for (const more of [{ content: " and more" }, { thinkingContent: "more" }, { toolCalls }]) {
    const parts = [token({ content: "full answer" }), ERROR_FRAME, token(more), end("full answer")];
    assertSucceeded(await translate(FORMATS.CLOVA, FORMATS.CLAUDE, parts));
  }

  // Shapes that the CLOVA translator also accepts: a token without `message`, and a closing
  // envelope that no `event:` line names.
  for (const more of [{ content: " and more" }, { thinkingContent: "more" }]) {
    const parts = [
      token({ content: "full answer" }),
      ERROR_FRAME,
      named("token", more),
      end("full answer"),
    ];
    assertSucceeded(await translate(FORMATS.CLOVA, FORMATS.CLAUDE, parts));
  }
  const message = { role: "assistant", content: "full answer" };
  const envelope = frame({ result: { message, finishReason: "stop" } });
  assertSucceeded(
    await translate(FORMATS.CLOVA, FORMATS.CLAUDE, [
      token({ content: "full answer" }),
      envelope,
      ERROR_FRAME,
    ])
  );
});

test("the upstream's own failure event wins over a bare error after it", async () => {
  const result = await translate(FORMATS.CLOVA, FORMATS.OPENAI, [
    'event: token\ndata: {"message":{"role":"assistant","content":"partial answer"}}\n\n',
    'event: error\ndata: {"status":{"code":"42901","message":"Too many requests"}}\n\n',
    ERROR_FRAME,
  ]);
  assert.deepEqual(
    result.failures.map((failure) => failure.status),
    [429]
  );
});

test("a generated image after the error is more answer", async () => {
  const image = { inlineData: { mimeType: "image/png", data: "aW1hZ2U=" } };
  const gemini = (part: unknown, finishReason?: string) => ({
    candidates: [{ content: { role: "model", parts: [part] }, finishReason }],
  });
  for (const wrap of [
    (payload: unknown) => payload,
    (payload: unknown) => ({ response: payload }),
  ]) {
    const upstream = wrap(null) === null ? FORMATS.GEMINI : FORMATS.ANTIGRAVITY;
    const result = await translate(upstream, FORMATS.OPENAI, [
      frame(wrap(gemini({ text: "here is " }))),
      ERROR_FRAME,
      frame(wrap(gemini(image, "STOP"))),
    ]);
    assertSucceeded(result);
    assert.match(result.text, /aW1hZ2U=/);
  }
});

test("a blocked prompt ends the answer, and cannot end one that failed", async () => {
  const promptFeedback = { blockReason: "SAFETY" };
  const upstreams: Array<[string, (payload: unknown) => unknown]> = [
    [FORMATS.GEMINI, (payload) => payload],
    [FORMATS.ANTIGRAVITY, (payload) => ({ response: payload })],
  ];
  for (const [upstream, wrap] of upstreams) {
    for (const blocked of [{ promptFeedback }, { candidates: [], promptFeedback }]) {
      const failed = await translate(upstream, FORMATS.OPENAI, [
        frame(wrap({ candidates: [{ content: { parts: [{ text: "partial answer" }] } }] })),
        ERROR_FRAME,
        frame(wrap(blocked)),
      ]);
      assertFailed(failed);
      assert.doesNotMatch(failed.text, /content_filter/);

      const ended = await translate(upstream, FORMATS.OPENAI, [frame(wrap(blocked)), ERROR_FRAME]);
      assertSucceeded(ended);
      assert.match(ended.text, /content_filter/);
    }
  }
});

test("a data line behind terminal codes is not a bare error", async () => {
  // Some CLIs redraw the terminal before each line (#2273); here the last one has no newline.
  const call = { functionCall: { name: "report", args: { error: "none" } } };
  const last = JSON.stringify({
    candidates: [{ content: { role: "model", parts: [call] }, finishReason: "STOP" }],
  });
  for (const client of [FORMATS.OPENAI, FORMATS.CLAUDE]) {
    const result = await translate(FORMATS.GEMINI, client, [
      frame({ candidates: [{ content: { role: "model", parts: [{ text: "calling" }] } }] }),
      `\u001b[2K\u001b[1Adata: ${last}`,
    ]);
    assertSucceeded(result);
    assert.match(result.text, /"name":"report"/);
  }
});

test("a finish chunk with nothing to show after the error is held back in every position", async () => {
  const last = JSON.parse(chunk("", "stop").slice("data: ".length));
  last.choices[0].delta = { content: [{ type: "reference", title: "source" }] };
  const finalFrame = frame(last);
  for (const ending of [finalFrame + DONE, finalFrame.trimEnd() + "\n", finalFrame.trimEnd()]) {
    const result = await translate(FORMATS.OPENAI, FORMATS.CLAUDE, [
      chunk("partial answer"),
      ERROR_FRAME,
      ending,
    ]);
    assertFailed(result);
    assert.doesNotMatch(result.text, /message_stop/);
  }
});

test("the usage of a final chunk that is held back still reaches the call log", async () => {
  const usage = { prompt_tokens: 500, completion_tokens: 222, total_tokens: 722 };
  const last = JSON.parse(chunk("", "stop").slice("data: ".length));
  const finalFrame = frame({ ...last, usage });
  for (const ending of [finalFrame + DONE, finalFrame.trimEnd() + "\n", finalFrame.trimEnd()]) {
    const result = await translate(FORMATS.OPENAI, FORMATS.CLAUDE, [
      chunk("partial answer"),
      ERROR_FRAME,
      ending,
    ]);
    assertFailed(result);
    assert.doesNotMatch(result.text, /message_stop/);
    assert.equal(result.completes[0].usage?.prompt_tokens, 500);
    assert.equal(result.completes[0].usage?.completion_tokens, 222);
  }
});
