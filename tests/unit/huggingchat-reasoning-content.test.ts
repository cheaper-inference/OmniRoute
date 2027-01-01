// HuggingChat sends its thinking as `{ type: "reasoning", subtype: "stream", token }` JSONL events
// (documented in the executor header). They must reach the client as `reasoning_content`, in the
// stream and in the non-stream body, and must never leak into the answer text.
import assert from "node:assert/strict";
import test from "node:test";

import { HuggingChatExecutor } from "../../open-sse/executors/huggingchat.ts";
import {
  parseJsonlLine,
  readJsonlResponse,
  streamJsonlToOpenAi,
} from "../../open-sse/executors/huggingchat/jsonlStream.ts";

const jsonl = (events: object[]) => events.map((event) => JSON.stringify(event)).join("\n") + "\n";
const bodyOf = (text: string) =>
  new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(text));
      controller.close();
    },
  });

const EVENTS = [
  { type: "status", status: "started" },
  { type: "reasoning", subtype: "stream", token: "think-A" },
  { type: "reasoning", subtype: "stream", token: "think-B" },
  { type: "stream", token: "ans" },
  { type: "finalAnswer", text: "answer" },
];

test("parseJsonlLine reads a reasoning stream token and ignores a malformed one", () => {
  assert.deepEqual(parseJsonlLine(JSON.stringify(EVENTS[1])), { reasoning: "think-A" });
  for (const event of [
    { type: "reasoning", subtype: "stream" },
    { type: "reasoning", subtype: "stream", token: "" },
    { type: "reasoning", subtype: "stream", token: 7 },
    { type: "reasoning", subtype: "other", token: "x" },
  ]) {
    assert.deepEqual(parseJsonlLine(JSON.stringify(event)), {}, JSON.stringify(event));
  }
});

test("streamJsonlToOpenAi sends reasoning as reasoning_content deltas, apart from the answer", async () => {
  const chunks: Array<{ choices: Array<{ delta: Record<string, unknown> }> }> = [];
  for await (const frame of streamJsonlToOpenAi(bodyOf(jsonl(EVENTS)), "m", "id", 1)) {
    if (frame.startsWith("data: {")) chunks.push(JSON.parse(frame.slice(6)));
  }
  const deltas = chunks.map((chunk) => chunk.choices[0]?.delta ?? {});
  assert.equal(deltas[0].role, "assistant", "the role chunk comes first");
  assert.equal(deltas.filter((delta) => delta.role).length, 1, "one role chunk only");
  assert.equal(deltas.map((delta) => delta.reasoning_content ?? "").join(""), "think-Athink-B");
  assert.equal(deltas.map((delta) => delta.content ?? "").join(""), "answer");
});

test("readJsonlResponse hands reasoning to the caller and keeps it out of the text", async () => {
  const tokens: string[] = [];
  const text = await readJsonlResponse(bodyOf(jsonl(EVENTS)), undefined, undefined, (token) =>
    tokens.push(token)
  );
  assert.equal(text, "answer");
  assert.deepEqual(tokens, ["think-A", "think-B"]);
});

test("a stream without reasoning events is unchanged", async () => {
  const frames: string[] = [];
  const events = [EVENTS[0], EVENTS[3], EVENTS[4]];
  for await (const frame of streamJsonlToOpenAi(bodyOf(jsonl(events)), "m", "id", 1)) {
    frames.push(frame);
  }
  assert.equal(frames.join("").includes("reasoning_content"), false);
  assert.equal(await readJsonlResponse(bodyOf(jsonl(events))), "answer");
});

test("HuggingChatExecutor returns reasoning_content for stream and non-stream requests", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (url: unknown, init?: RequestInit) => {
    const method = (init?.method || "GET").toUpperCase();
    if (method === "POST" && String(url).endsWith("/chat/conversation")) {
      return new Response(JSON.stringify({ conversationId: "c1" }), { status: 200 });
    }
    if (method === "GET") {
      return new Response(JSON.stringify({ messages: [{ id: "root" }], rootMessageId: "root" }), {
        status: 200,
      });
    }
    return new Response(jsonl(EVENTS), { status: 200 });
  }) as typeof fetch;
  try {
    for (const stream of [true, false]) {
      const { response } = await new HuggingChatExecutor().execute({
        model: "meta-llama/Llama-4-Scout-17B-16E-Instruct",
        body: { messages: [{ role: "user", content: "hi" }] },
        stream,
        credentials: { apiKey: "hf-chat=x" },
        signal: null,
      } as never);
      const out = await response.text();
      assert.equal(response.status, 200, out);
      if (stream) {
        assert.match(out, /"reasoning_content":"think-A"/, `stream: ${out.slice(0, 400)}`);
      } else {
        const message = JSON.parse(out).choices[0].message;
        assert.equal(message.reasoning_content, "think-Athink-B", out);
        assert.equal(message.content, "answer", out);
      }
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});
