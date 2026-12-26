import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-choiceless-error-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const core = await import("../../src/lib/db/core.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { extractSSEErrorFrame } = await import("../../open-sse/handlers/sseParser.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const encoder = new TextEncoder();
const frame = (payload: unknown) => `data: ${JSON.stringify(payload)}\n\n`;
const textChunk = (content: string) =>
  frame({
    id: "chatcmpl_x",
    object: "chat.completion.chunk",
    created: 1,
    model: "gpt-4.1-mini",
    choices: [{ index: 0, delta: { content }, finish_reason: null }],
  });

type Failure = { status: number; message: string; code?: string };

// Run an OpenAI upstream through the translate-mode stream for a Claude or OpenAI client.
async function run(chunks: string[], sourceFormat: string) {
  let failure: Failure | null = null;
  const source = new ReadableStream({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
      controller.close();
    },
  });
  const stream = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.OPENAI,
    sourceFormat,
    provider: "openai",
    model: "gpt-4.1-mini",
    body: { messages: [{ role: "user", content: "hello" }] },
    onFailure(payload: Failure) {
      failure = payload;
    },
  });
  let text = "";
  try {
    text = await new Response(source.pipeThrough(stream)).text();
  } catch {
    // a failure before any output rejects the stream; the failure callback carries the result
  }
  return { text, failure: failure as Failure | null };
}

const SHAPES: Array<{ name: string; frame: unknown; status: number; message: RegExp }> = [
  {
    name: "Azure APIM statusCode on HTTP 200",
    frame: { statusCode: 429, message: "upstream exploded" },
    status: 429,
    message: /upstream exploded/,
  },
  {
    name: "stringified status",
    frame: { status: "503", message: "upstream exploded" },
    status: 503,
    message: /upstream exploded/,
  },
  {
    name: "numeric code",
    frame: { code: 502, message: "upstream exploded" },
    status: 502,
    message: /upstream exploded/,
  },
  {
    name: "FastAPI detail string",
    frame: { detail: "upstream exploded" },
    status: 502,
    message: /upstream exploded/,
  },
  {
    name: "FastAPI detail list",
    frame: { detail: [{ loc: ["body"], msg: "upstream exploded", type: "value_error" }] },
    status: 502,
    message: /upstream exploded/,
  },
  {
    name: "non-string message",
    frame: { statusCode: 500, message: { text: "upstream exploded" } },
    status: 500,
    message: /upstream exploded/,
  },
  {
    name: "object:error",
    frame: { object: "error", message: "upstream exploded" },
    status: 502,
    message: /upstream exploded/,
  },
  {
    name: "type:error",
    frame: { type: "error", message: "upstream exploded" },
    status: 502,
    message: /upstream exploded/,
  },
  {
    name: "error key",
    frame: { error: { message: "upstream exploded" } },
    status: 502,
    message: /upstream exploded/,
  },
  {
    name: "status only, no text",
    frame: { statusCode: 503 },
    status: 503,
    message: /503/,
  },
];

for (const clientFormat of [
  FORMATS.OPENAI,
  FORMATS.CLAUDE,
  FORMATS.OPENAI_RESPONSES,
  FORMATS.GEMINI,
]) {
  for (const shape of SHAPES) {
    test(`${clientFormat} client: choice-less ${shape.name} frame fails the turn`, async () => {
      const result = await run([frame(shape.frame), "data: [DONE]\n\n"], clientFormat);
      assert.ok(result.failure, "the failure callback must fire");
      assert.equal(result.failure.status, shape.status);
      assert.match(result.failure.message, shape.message);
    });
  }
}

test("a choice-less error frame after streamed text still fails the turn with its status", async () => {
  const result = await run(
    [textChunk("partial"), frame({ statusCode: 429, message: "slow down" }), "data: [DONE]\n\n"],
    FORMATS.OPENAI
  );
  assert.equal(result.failure?.status, 429);
  assert.match(result.text, /partial/);
  assert.match(result.text, /slow down/);
});

test("a Claude client gets an Anthropic rate_limit_error frame after streamed text", async () => {
  const result = await run(
    [textChunk("partial"), frame({ statusCode: 429, message: "slow down" }), "data: [DONE]\n\n"],
    FORMATS.CLAUDE
  );
  assert.equal(result.failure?.status, 429);
  assert.match(result.text, /event: error/);
  assert.match(result.text, /"type":"rate_limit_error"/);
  assert.doesNotMatch(result.text, /message_stop/);
});

test("a choice-less error frame in the unterminated tail line fails the turn", async () => {
  const tail = `data: ${JSON.stringify({ statusCode: 429, message: "slow down" })}`;
  const result = await run([textChunk("partial"), tail], FORMATS.OPENAI);
  assert.equal(result.failure?.status, 429);
});

test("an informational choice-less frame is skipped and the turn completes", async () => {
  const result = await run(
    [
      frame({ message: "processing" }),
      frame({ hook_results: { guardrail: "ok" } }),
      textChunk("hello"),
      frame({
        id: "chatcmpl_x",
        object: "chat.completion.chunk",
        created: 1,
        model: "gpt-4.1-mini",
        choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
      }),
      "data: [DONE]\n\n",
    ],
    FORMATS.OPENAI
  );
  assert.equal(result.failure, null);
  assert.match(result.text, /hello/);
});

test("a usage-only chunk with an empty choices array is not an error frame", async () => {
  const result = await run(
    [
      textChunk("hello"),
      frame({
        id: "chatcmpl_x",
        object: "chat.completion.chunk",
        created: 1,
        model: "gpt-4.1-mini",
        choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
      }),
      frame({
        id: "chatcmpl_x",
        object: "chat.completion.chunk",
        created: 1,
        model: "gpt-4.1-mini",
        choices: [],
        status: 200,
        usage: { prompt_tokens: 7, completion_tokens: 3, total_tokens: 10 },
      }),
      "data: [DONE]\n\n",
    ],
    FORMATS.OPENAI
  );
  assert.equal(result.failure, null);
});

test("buffered SSE parsing keeps the status of a choice-less error frame", () => {
  for (const [payload, status, message] of [
    [{ statusCode: 429, message: "slow down" }, 429, /slow down/],
    [{ status: "503", detail: "gateway down" }, 503, /gateway down/],
    [{ detail: [{ msg: "bad field" }] }, undefined, /bad field/],
  ] as const) {
    const surfaced = extractSSEErrorFrame(`data: ${JSON.stringify(payload)}\n\ndata: [DONE]\n`);
    assert.ok(surfaced, JSON.stringify(payload));
    assert.equal(surfaced.status, status);
    assert.match(surfaced.message, message);
  }
  assert.equal(extractSSEErrorFrame(`data: ${JSON.stringify({ message: "processing" })}\n`), null);
});
