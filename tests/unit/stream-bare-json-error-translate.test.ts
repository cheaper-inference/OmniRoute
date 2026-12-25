/**
 * Regression test for #23797 (translate-mode follow-up to #23768).
 *
 * #23772 made passthrough streams fail when a gateway answers HTTP 200 and then injects an
 * upstream error as JSON lines without the `data:` prefix. Translate mode (a Claude- or
 * Responses-format client against an OpenAI-compatible gateway, or the reverse) parsed only
 * `data:` lines and silently dropped the bare ones, so the same injected error still ended
 * with a truncated reply, a synthetic clean finish and a success outcome in the call log.
 *
 * The translate path now feeds the same detector (`open-sse/utils/bareSseError.ts`) and
 * applies the same confirmation rules as passthrough: more answer content after the error,
 * or the final chunk of the same frame, makes the bare lines noise; a stream that ends with
 * the error still pending fails through the existing projection in the client's format.
 */

import test from "node:test";
import assert from "node:assert/strict";

import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { cleanup } = createTempDataDir("omniroute-bare-json-translate-");

const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const textEncoder = new TextEncoder();

type Completion = { status: number };
type Failure = { status: number; message?: string };

const chunk = (content: string, finish: string | null = null) =>
  `data: ${JSON.stringify({
    id: "chatcmpl-baretranslate",
    object: "chat.completion.chunk",
    created: 1,
    model: "m",
    choices: [{ index: 0, delta: content ? { content } : {}, finish_reason: finish }],
  })}\n\n`;

/** The pretty-printed error from #23768, with no `data:` prefix. */
const PRETTY_BARE_ERROR = [
  '  "error": {',
  '    "code": 503,',
  '    "message": "This model is currently experiencing high demand. Please try again later.",',
  '    "status": "UNAVAILABLE"',
  "  }",
];

const SINGLE_LINE_BARE_ERROR = JSON.stringify({
  error: {
    code: 503,
    message: "This model is currently experiencing high demand.",
    status: "UNAVAILABLE",
  },
});

/**
 * Pipe raw upstream SSE parts through a translate-mode `createSSEStream` and collect what the
 * client and the outcome callbacks saw.
 *
 * @param parts - raw upstream text chunks, enqueued in order
 * @param options - client (`sourceFormat`) and upstream (`targetFormat`) wire formats
 * @returns the client text, the completion/failure outcomes and per-format terminal markers
 */
async function run(
  parts: string[],
  options: { sourceFormat?: string; targetFormat?: string } = {}
) {
  const sourceFormat = options.sourceFormat ?? FORMATS.CLAUDE;
  const targetFormat = options.targetFormat ?? FORMATS.OPENAI;
  const completes: Completion[] = [];
  const failures: Failure[] = [];
  const source = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const part of parts) controller.enqueue(textEncoder.encode(part));
      controller.close();
    },
  });
  const stream = createSSEStream({
    mode: "translate",
    sourceFormat,
    targetFormat,
    provider: "openai-compatible-gateway",
    model: "m",
    body: { messages: [{ role: "user", content: "hi" }] },
    onComplete: (payload: Completion) => {
      completes.push(payload);
    },
    onFailure: (payload: Failure) => {
      failures.push(payload);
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
    // A failure before any content errors the readable side; the assertions use the outcome.
  }
  return {
    text,
    completes,
    failures,
    claudeError: (text.match(/^event: error$/gm) ?? []).length,
    claudeStop: /^event: message_stop$/m.test(text),
    responsesFailed: (text.match(/^event: response\.failed$/gm) ?? []).length,
    responsesCompleted: /^event: response\.completed$/m.test(text),
    openaiStop: /"finish_reason":"stop"/.test(text),
  };
}

test.after(cleanup);

test("#23797: a Claude client gets one error event for a pretty bare error from an OpenAI gateway", async () => {
  const r = await run([
    chunk("partial answer"),
    `${PRETTY_BARE_ERROR.join("\n")}\n\n`,
    "data: [DONE]\n\n",
  ]);

  assert.match(r.text, /partial answer/, "content before the error stays delivered");
  assert.equal(r.claudeError, 1, `one Anthropic error event, got:\n${r.text}`);
  assert.match(r.text, /high demand/);
  assert.equal(r.claudeStop, false, `no clean message_stop:\n${r.text}`);
  assert.equal(r.failures.length, 1, "the stream must report a failure outcome");
  assert.equal(r.failures[0].status, 503, "the upstream 503 status is preserved");
  assert.equal(r.completes.length, 1);
  assert.equal(r.completes[0].status, 503, "the call log must not record success");
});

test("#23797: a Responses client gets one response.failed for a bare error", async () => {
  const r = await run(
    [chunk("partial answer"), `${PRETTY_BARE_ERROR.join("\n")}\n\n`, "data: [DONE]\n\n"],
    { sourceFormat: FORMATS.OPENAI_RESPONSES }
  );

  assert.equal(r.responsesFailed, 1, `one response.failed, got:\n${r.text}`);
  assert.equal(r.responsesCompleted, false, `no response.completed:\n${r.text}`);
  assert.equal(r.failures.length, 1);
  assert.equal(r.completes[0].status, 503);
});

test("#23797: a single-line bare error is detected in translate mode", async () => {
  const r = await run([chunk("partial"), `${SINGLE_LINE_BARE_ERROR}\n\n`, "data: [DONE]\n\n"]);

  assert.equal(r.claudeError, 1, `one error event, got:\n${r.text}`);
  assert.equal(r.claudeStop, false);
  assert.equal(r.failures.length, 1);
  assert.equal(r.completes[0].status, 503);
});

test("#23797: a bare error left in the unterminated tail fails the stream at flush", async () => {
  const r = await run([chunk("partial"), `\n${PRETTY_BARE_ERROR.join("\n")}`]);

  assert.equal(r.claudeError, 1, `one error event, got:\n${r.text}`);
  assert.equal(r.claudeStop, false);
  assert.equal(r.failures.length, 1);
  assert.equal(r.completes[0].status, 503);
});

test("#23797: a content-free finish chunk in a later frame does not clear a bare error", async () => {
  const r = await run([
    chunk("partial"),
    `${PRETTY_BARE_ERROR.join("\n")}\n\n`,
    chunk("", "stop"),
    "data: [DONE]\n\n",
  ]);

  assert.equal(r.claudeError, 1, `one error event, got:\n${r.text}`);
  assert.equal(r.claudeStop, false, `the dropped finish must not publish message_stop:\n${r.text}`);
  assert.equal(r.failures.length, 1);
  assert.equal(r.completes[0].status, 503);
});

test("#23797: more content after a bare error clears it and the stream succeeds", async () => {
  const r = await run([
    chunk("partial"),
    `${PRETTY_BARE_ERROR.join("\n")}\n\n`,
    chunk(" and the rest", "stop"),
    "data: [DONE]\n\n",
  ]);

  assert.match(r.text, /and the rest/);
  assert.equal(r.claudeError, 0, `no error event:\n${r.text}`);
  assert.equal(r.claudeStop, true);
  assert.equal(r.failures.length, 0);
  assert.equal(r.completes[0].status, 200);
});

test("#23797: a bare error sharing the final chunk's frame keeps the complete answer", async () => {
  const r = await run([
    chunk("full answer"),
    `${SINGLE_LINE_BARE_ERROR}\n${chunk("", "stop")}`,
    "data: [DONE]\n\n",
  ]);

  assert.equal(r.claudeError, 0, `no error event:\n${r.text}`);
  assert.equal(r.claudeStop, true);
  assert.equal(r.failures.length, 0);
  assert.equal(r.completes[0].status, 200);
});

test("#23797: a bare error after the finish frame does not fail a finished answer", async () => {
  const r = await run([
    chunk("full answer"),
    chunk("", "stop"),
    `${PRETTY_BARE_ERROR.join("\n")}\n\n`,
    "data: [DONE]\n\n",
  ]);

  assert.equal(r.claudeError, 0, `no error event:\n${r.text}`);
  assert.equal(r.claudeStop, true);
  assert.equal(r.failures.length, 0);
  assert.equal(r.completes[0].status, 200);
});

test("#23797: an OpenAI client against a Claude upstream fails on a bare error too", async () => {
  const claude = (event: string, data: Record<string, unknown>) =>
    `event: ${event}\ndata: ${JSON.stringify({ type: event, ...data })}\n\n`;
  const r = await run(
    [
      claude("message_start", {
        message: { id: "msg_1", type: "message", role: "assistant", model: "m", content: [] },
      }),
      claude("content_block_start", { index: 0, content_block: { type: "text", text: "" } }),
      claude("content_block_delta", { index: 0, delta: { type: "text_delta", text: "partial" } }),
      `${PRETTY_BARE_ERROR.join("\n")}\n\n`,
    ],
    { sourceFormat: FORMATS.OPENAI, targetFormat: FORMATS.CLAUDE }
  );

  assert.match(r.text, /partial/);
  assert.equal(r.openaiStop, false, `no synthetic finish_reason "stop":\n${r.text}`);
  assert.equal(r.failures.length, 1, `the stream must fail, got:\n${r.text}`);
  assert.equal(r.completes[0].status, 503);
});

test("#23797: normal translated streams are unaffected", async () => {
  const r = await run([chunk("hello"), chunk(" world", "stop"), "data: [DONE]\n\n"]);

  assert.match(r.text, /world/);
  assert.equal(r.claudeError, 0);
  assert.equal(r.claudeStop, true);
  assert.equal(r.failures.length, 0);
  assert.equal(r.completes[0].status, 200);
});

test("#23797: a keepalive block whose body looks like an error is never inspected", async () => {
  const r = await run([
    chunk("full answer"),
    'event: keepalive\n{"error":{"code":503,"message":"previous probe failed"}}\n\n',
    chunk("", "stop"),
    "data: [DONE]\n\n",
  ]);

  assert.equal(r.claudeError, 0, `skipped keepalive bodies stay skipped:\n${r.text}`);
  assert.equal(r.claudeStop, true);
  assert.equal(r.failures.length, 0);
  assert.equal(r.completes[0].status, 200);
});

/** An Antigravity stream frame: the Gemini response wrapped in `response`. */
const antigravity = (text: string, finishReason?: string) =>
  `data: ${JSON.stringify({
    response: {
      candidates: [
        {
          content: { role: "model", parts: text ? [{ text }] : [] },
          ...(finishReason ? { finishReason } : {}),
        },
      ],
      modelVersion: "m",
      responseId: "resp-1",
    },
  })}\n\n`;

test("#23797: a bare error after a finished Antigravity (wrapped Gemini) answer is trailing noise", async () => {
  const r = await run([antigravity("full answer", "STOP"), `${PRETTY_BARE_ERROR.join("\n")}\n\n`], {
    sourceFormat: FORMATS.CLAUDE,
    targetFormat: FORMATS.ANTIGRAVITY,
  });

  assert.match(r.text, /full answer/);
  assert.equal(r.claudeError, 0, `no error after message_stop:\n${r.text}`);
  assert.equal(r.claudeStop, true);
  assert.equal(r.failures.length, 0);
  assert.equal(r.completes[0].status, 200);
});

test("#23797: a bare error mid-way through an Antigravity answer still fails", async () => {
  const r = await run(
    [antigravity("partial"), `${PRETTY_BARE_ERROR.join("\n")}\n\n`, antigravity("", "STOP")],
    { sourceFormat: FORMATS.CLAUDE, targetFormat: FORMATS.ANTIGRAVITY }
  );

  assert.equal(r.claudeError, 1, `one error event, got:\n${r.text}`);
  assert.equal(r.claudeStop, false);
  assert.equal(r.failures.length, 1);
  assert.equal(r.completes[0].status, 503);
});

/** A CLOVA v3 frame: the event name lives only on the `event:` line. */
const clova = (event: string, data: Record<string, unknown>) =>
  `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;

test("#23797: CLOVA token text after a bare error clears it", async () => {
  const r = await run(
    [
      clova("token", { message: { role: "assistant", content: "part" }, finishReason: null }),
      `${PRETTY_BARE_ERROR.join("\n")}\n\n`,
      clova("token", {
        message: { role: "assistant", content: " and the rest" },
        finishReason: null,
      }),
      clova("result", {
        message: { role: "assistant", content: "part and the rest" },
        finishReason: "stop",
        usage: { promptTokens: 3, completionTokens: 4, totalTokens: 7 },
      }),
    ],
    { sourceFormat: FORMATS.OPENAI, targetFormat: FORMATS.CLOVA }
  );

  assert.match(r.text, /and the rest/);
  assert.equal(r.openaiStop, true, `the answer finishes normally:\n${r.text}`);
  assert.equal(r.failures.length, 0, `no failure, got:\n${r.text}`);
  assert.equal(r.completes[0].status, 200);
});

test("#23797: a CLOVA result snapshot does not clear a bare error", async () => {
  const r = await run(
    [
      clova("token", { message: { role: "assistant", content: "part" }, finishReason: null }),
      `${PRETTY_BARE_ERROR.join("\n")}\n\n`,
      clova("result", { message: { role: "assistant", content: "part" }, finishReason: "stop" }),
    ],
    { sourceFormat: FORMATS.OPENAI, targetFormat: FORMATS.CLOVA }
  );

  assert.equal(r.openaiStop, false, `no clean finish:\n${r.text}`);
  assert.equal(r.failures.length, 1, `the stream must fail, got:\n${r.text}`);
  assert.equal(r.completes[0].status, 503);
});

test("#23797: a bare error after a CLOVA result is trailing noise", async () => {
  const r = await run(
    [
      clova("token", { message: { role: "assistant", content: "full" }, finishReason: null }),
      clova("result", { message: { role: "assistant", content: "full" }, finishReason: "stop" }),
      `${PRETTY_BARE_ERROR.join("\n")}\n\n`,
    ],
    { sourceFormat: FORMATS.OPENAI, targetFormat: FORMATS.CLOVA }
  );

  assert.equal(r.openaiStop, true);
  assert.equal(r.failures.length, 0, `no failure, got:\n${r.text}`);
  assert.equal(r.completes[0].status, 200);
});

test("#23797: a terminal dropped behind a bare error still reaches the failure record", async () => {
  const usage = { prompt_tokens: 7, completion_tokens: 42, total_tokens: 49 };
  const finalChunk = `data: ${JSON.stringify({
    id: "chatcmpl-baretranslate",
    object: "chat.completion.chunk",
    created: 1,
    model: "m",
    choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
    usage,
  })}\n\n`;
  const r = await run([chunk("partial"), `${PRETTY_BARE_ERROR.join("\n")}\n\n`, finalChunk]);

  assert.equal(r.claudeStop, false, `the dropped finish is not translated:\n${r.text}`);
  assert.equal(r.failures.length, 1);
  const record = r.completes[0] as Completion & { providerPayload?: unknown };
  assert.equal(record.status, 503);
  assert.match(
    JSON.stringify(record.providerPayload),
    /"completion_tokens":42/,
    "the dropped frame is observed like passthrough observes it"
  );
});

test("#23797: a replayed Responses delta in the unterminated tail does not clear a bare error", async () => {
  const delta = (sequence: number, text: string) =>
    `data: ${JSON.stringify({
      type: "response.output_text.delta",
      sequence_number: sequence,
      item_id: "msg_1",
      output_index: 0,
      content_index: 0,
      delta: text,
    })}`;
  const r = await run(
    [`${delta(1, "partial")}\n\n`, `${PRETTY_BARE_ERROR.join("\n")}\n\n`, delta(1, "partial")],
    { sourceFormat: FORMATS.OPENAI, targetFormat: FORMATS.OPENAI_RESPONSES }
  );

  assert.equal(r.failures.length, 1, `the replay must not clear the error, got:\n${r.text}`);
  assert.equal(r.completes[0].status, 503);
});

test("#23797: CLOVA answer text next to an empty thinkingContent still clears a bare error", async () => {
  const r = await run(
    [
      clova("token", { message: { role: "assistant", content: "part" }, finishReason: null }),
      `${PRETTY_BARE_ERROR.join("\n")}\n\n`,
      clova("token", {
        message: { role: "assistant", thinkingContent: "", content: " resumed" },
        finishReason: null,
      }),
      clova("result", {
        message: { role: "assistant", content: "part resumed" },
        finishReason: "stop",
      }),
    ],
    { sourceFormat: FORMATS.OPENAI, targetFormat: FORMATS.CLOVA }
  );

  assert.match(r.text, /resumed/);
  assert.equal(r.failures.length, 0, `no failure, got:\n${r.text}`);
  assert.equal(r.completes[0].status, 200);
});

/** One Gemini frame that carries a single part. */
const geminiPart = (part: Record<string, unknown>, finishReason?: string) =>
  `data: ${JSON.stringify({
    candidates: [{ content: { role: "model", parts: [part] }, finishReason }],
  })}\n\n`;

const FROM_GEMINI = { sourceFormat: FORMATS.OPENAI, targetFormat: FORMATS.GEMINI };

test("#23797: a generated image after a bare error clears it", async () => {
  const r = await run(
    [
      geminiPart({ text: "here is " }),
      `${PRETTY_BARE_ERROR.join("\n")}\n\n`,
      geminiPart({ inlineData: { mimeType: "image/png", data: "aW1hZ2U=" } }, "STOP"),
    ],
    FROM_GEMINI
  );

  assert.match(r.text, /aW1hZ2U=/, `the image reaches the client:\n${r.text}`);
  assert.equal(r.failures.length, 0);
  assert.equal(r.completes[0].status, 200);
});

test("#23797: a bare error after a blocked prompt is trailing noise", async () => {
  const r = await run(
    [
      `data: ${JSON.stringify({ promptFeedback: { blockReason: "SAFETY" } })}\n\n`,
      `${PRETTY_BARE_ERROR.join("\n")}\n\n`,
    ],
    FROM_GEMINI
  );

  assert.match(r.text, /"finish_reason":"content_filter"/);
  assert.equal(r.failures.length, 0);
  assert.equal(r.completes[0].status, 200);
});

test("#23797: an image without data does not clear a bare error", async () => {
  const r = await run(
    [
      geminiPart({ text: "here is " }),
      `${PRETTY_BARE_ERROR.join("\n")}\n\n`,
      geminiPart({ inlineData: { mimeType: "image/png", data: "" } }, "STOP"),
    ],
    FROM_GEMINI
  );

  assert.equal(r.failures.length, 1, `the error still ends the stream:\n${r.text}`);
  assert.equal(r.completes[0].status, 503);
});
