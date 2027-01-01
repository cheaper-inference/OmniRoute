// A HuggingChat turn that ends without an error always closes with `finalAnswer` or
// `status: finished`. A body that stops before either one was cut by the connection, and the
// client must not receive the partial text as a complete answer.
import assert from "node:assert/strict";
import test from "node:test";

import { HuggingChatExecutor } from "../../open-sse/executors/huggingchat.ts";
import {
  HuggingChatStreamError,
  readJsonlResponse,
  streamJsonlToOpenAi,
} from "../../open-sse/executors/huggingchat/jsonlStream.ts";

const TOKEN = JSON.stringify({ type: "stream", token: "partial" });
const FINAL = JSON.stringify({ type: "finalAnswer", text: "partial answer", interrupted: false });
const FINISHED = JSON.stringify({ type: "status", status: "finished" });

/** Each entry is one network chunk, sent as written: the caller decides where the newlines go. */
function bodyOf(...chunks: string[]): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  return new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
      controller.close();
    },
  });
}

type Collected = { content: string; finish: string[]; done: boolean; error: unknown };

async function collect(body: ReadableStream<Uint8Array>): Promise<Collected> {
  const out: Collected = { content: "", finish: [], done: false, error: null };
  try {
    for await (const frame of streamJsonlToOpenAi(body, "m", "id", 1)) {
      if (frame.startsWith("data: [DONE]")) {
        out.done = true;
        continue;
      }
      const choice = JSON.parse(frame.slice(6)).choices[0];
      out.content += choice.delta.content ?? "";
      if (choice.finish_reason) out.finish.push(choice.finish_reason);
    }
  } catch (error) {
    out.error = error;
  }
  return out;
}

const CUTS: Array<[string, string[], string]> = [
  ["after a token", [`${TOKEN}\n`], "partial"],
  ["after a token without its newline", [TOKEN], "partial"],
  ["in the middle of the final answer", [`${TOKEN}\n`, FINAL.slice(0, 30)], "partial"],
  ["before any text", [`${JSON.stringify({ type: "status", status: "started" })}\n`], ""],
];

for (const [when, chunks, text] of CUTS) {
  test(`a stream cut ${when} fails instead of ending as a complete answer`, async () => {
    const out = await collect(bodyOf(...chunks));
    assert.equal(out.content, text);
    assert.deepEqual(out.finish, [], "no finish_reason may be sent");
    assert.equal(out.done, false, "no [DONE] may be sent");
    assert.ok(out.error instanceof HuggingChatStreamError, String(out.error));
  });

  test(`a non-stream body cut ${when} is refused`, async () => {
    await assert.rejects(readJsonlResponse(bodyOf(...chunks)), HuggingChatStreamError);
  });
}

const COMPLETE: Array<[string, string[], string]> = [
  ["finalAnswer", [`${TOKEN}\n${FINAL}\n`], "partial answer"],
  ["finalAnswer without its newline", [`${TOKEN}\n`, FINAL], "partial answer"],
  ["status finished", [`${TOKEN}\n${FINISHED}\n`], "partial"],
  ["status finished without its newline", [`${TOKEN}\n`, FINISHED], "partial"],
  [
    "a finalAnswer that carries no text",
    [`${TOKEN}\n${JSON.stringify({ type: "finalAnswer", text: "" })}\n`],
    "partial",
  ],
];

for (const [how, chunks, text] of COMPLETE) {
  test(`a turn that closes with ${how} is complete`, async () => {
    const out = await collect(bodyOf(...chunks));
    assert.deepEqual(out, { content: text, finish: ["stop"], done: true, error: null });
    assert.equal(await readJsonlResponse(bodyOf(...chunks)), text);
  });
}

async function execute(stream: boolean, answer: string): Promise<Response> {
  const originalFetch = globalThis.fetch;
  const replies = [
    () => Response.json({ conversationId: "c1" }),
    () => Response.json({ rootMessageId: "root" }),
    () => new Response(bodyOf(answer), { status: 200 }),
  ];
  globalThis.fetch = (async () => {
    const reply = replies.shift();
    assert.ok(reply, "the executor makes three requests");
    return reply();
  }) as typeof fetch;
  try {
    const { response } = await new HuggingChatExecutor().execute({
      model: "test/model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream,
      credentials: { apiKey: "hf-chat=x" },
      signal: null,
    });
    return response;
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("the executor answers 502 when a non-stream body is cut", async () => {
  const response = await execute(false, `${TOKEN}\n`);
  const payload = await response.json();
  assert.equal(response.status, 502, JSON.stringify(payload));
  assert.equal(payload.error.code, "huggingchat_generation_error");
  assert.match(payload.error.message, /ended before/);
});

test("the executor answers 502 when a stream is cut before any text", async () => {
  const response = await execute(true, "");
  assert.equal(response.status, 502, await response.text());
});

test("the executor breaks the client stream when it is cut after text", async () => {
  const response = await execute(true, `${TOKEN}\n`);
  assert.equal(response.status, 200, "the text already went out");
  await assert.rejects(response.text(), { message: "HuggingChat generation failed" });
});
