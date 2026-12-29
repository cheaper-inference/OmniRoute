import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// createSSEStream reads a feature flag from the DB: give the file its own DATA_DIR
// and close the handle at the end.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-clova-stream-"));
process.env.DATA_DIR = TEST_DATA_DIR;
const core = await import("../../src/lib/db/core.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { initTranslators } = await import("../../open-sse/translator/index.ts");
const { createSSEStream } = await import("../../open-sse/utils/stream.ts");
const { createStreamController, pipeWithDisconnect } =
  await import("../../open-sse/utils/streamHandler.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

initTranslators();

const encoder = new TextEncoder();

// CLOVA Studio v3 names each frame on its own `event:` line; the JSON on the
// `data:` line does not repeat the event name.
const clovaFrame = (event: string, payload: unknown) =>
  `id: clova-req-1\nevent: ${event}\ndata: ${JSON.stringify(payload)}\n\n`;

const token = (content: string) =>
  clovaFrame("token", {
    message: { role: "assistant", content },
    finishReason: null,
    created: 1766188800,
    seed: 7,
    usage: null,
  });

const result = (content: string) =>
  clovaFrame("result", {
    message: { role: "assistant", content },
    finishReason: "stop",
    created: 1766188800,
    seed: 7,
    usage: { promptTokens: 9, completionTokens: 2, totalTokens: 11 },
  });

async function clientSees(
  frames: string[],
  onComplete?: (summary: { responseBody?: unknown }) => void
): Promise<string> {
  const upstream = new Response(
    new ReadableStream({
      start(controller) {
        for (const frame of frames) controller.enqueue(encoder.encode(frame));
        controller.close();
      },
    }),
    { status: 200, headers: { "content-type": "text/event-stream" } }
  );
  const body = { model: "HCX-005", messages: [{ role: "user", content: "hi" }], stream: true };
  const transform = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.CLOVA,
    sourceFormat: FORMATS.OPENAI,
    clientResponseFormat: FORMATS.OPENAI,
    provider: "clova-studio",
    model: "HCX-005",
    connectionId: "conn-clova-stream",
    body,
    onComplete,
  });
  const controller = createStreamController({
    provider: "clova-studio",
    model: "HCX-005",
    clientResponseFormat: FORMATS.OPENAI,
  });
  return new Response(pipeWithDisconnect(upstream, transform, controller)).text();
}

type CompletedBody = {
  choices?: Array<{
    message?: { content?: string | null; reasoning_content?: string };
    finish_reason?: string;
  }>;
};

function deltasIn(text: string): string {
  let out = "";
  for (const line of text.split("\n")) {
    if (!line.startsWith("data: ") || line === "data: [DONE]") continue;
    const chunk = JSON.parse(line.slice(6));
    out += chunk.choices?.[0]?.delta?.content ?? "";
  }
  return out;
}

function finishesCleanly(text: string) {
  assert.match(text, /"finish_reason":"stop"/, `client stream:\n${text}`);
  assert.match(text, /"total_tokens":11/, `client stream:\n${text}`);
  assert.match(text, /\[DONE\]/);
  assert.doesNotMatch(text, /"error"/, `client stream:\n${text}`);
}

test("clova stream: token frames reach an OpenAI client as text", async () => {
  const text = await clientSees([token("Hel"), token("lo"), result("Hello")]);
  assert.equal(deltasIn(text), "Hello", `client stream:\n${text}`);
});

test("clova stream: the result frame ends the stream with stop, usage and [DONE]", async () => {
  const text = await clientSees([token("Hel"), token("lo"), result("Hello")]);
  assert.match(text, /"finish_reason":"stop"/, `client stream:\n${text}`);
  assert.match(text, /"total_tokens":11/, `client stream:\n${text}`);
  assert.match(text, /\[DONE\]/);
  assert.doesNotMatch(text, /"error"/, `client stream:\n${text}`);
});

test("clova stream: a last frame without the closing blank line still ends with stop and usage", async () => {
  // The upstream closes right after the result frame's data line: the frame is still
  // held by the line normalizer when the stream ends and is replayed by the flush.
  const last = result("Hello").replace(/\n\n$/, "\n");
  const text = await clientSees([token("Hel"), token("lo"), last]);
  assert.equal(deltasIn(text), "Hello", `client stream:\n${text}`);
  finishesCleanly(text);
});

test("clova stream: a last data line with no newline at all still ends with stop and usage", async () => {
  const last = result("Hello").replace(/\n\n$/, "");
  const text = await clientSees([token("Hel"), token("lo"), last]);
  assert.equal(deltasIn(text), "Hello", `client stream:\n${text}`);
  finishesCleanly(text);
});

test("clova stream: a frame split between chunks keeps its event name", async () => {
  // Split after the event line, inside the event name, and inside the JSON.
  const first = token("Hel");
  const atDataLine = first.indexOf("data:");
  const second = token("lo");
  const insideName = second.indexOf("token") + 2;
  const third = result("Hello");
  const insideJson = third.indexOf('"finishReason"') + 5;
  const text = await clientSees([
    first.slice(0, atDataLine),
    first.slice(atDataLine),
    second.slice(0, insideName),
    second.slice(insideName),
    third.slice(0, insideJson),
    third.slice(insideJson),
  ]);
  assert.equal(deltasIn(text), "Hello", `client stream:\n${text}`);
  finishesCleanly(text);
});

test("clova stream: CRLF line endings keep the event names", async () => {
  const crlf = (frame: string) => frame.replace(/\n/g, "\r\n");
  const text = await clientSees([crlf(token("Hel")), crlf(token("lo")), crlf(result("Hello"))]);
  assert.equal(deltasIn(text), "Hello", `client stream:\n${text}`);
  finishesCleanly(text);
});

test("clova stream: of two event lines in one frame, the last one names it", async () => {
  const twice = token("Hel").replace("event: token\n", "event: result\nevent: token\n");
  const text = await clientSees([twice, token("lo"), result("Hello")]);
  assert.equal(deltasIn(text), "Hello", `client stream:\n${text}`);
  finishesCleanly(text);
});

test("clova stream: the completed body (call log, memory, semantic cache) carries the answer", async () => {
  // onComplete feeds the call log, memory extraction and the semantic cache write; with an
  // empty accumulator a successful CLOVA stream was summarised as content null.
  let summary: { responseBody?: CompletedBody } | undefined;
  await clientSees(
    [token("Hel"), token("lo"), result("Hello")],
    (s) => (summary = s as { responseBody?: CompletedBody })
  );
  assert.equal(summary?.responseBody?.choices?.[0]?.message?.content, "Hello");
  assert.equal(summary?.responseBody?.choices?.[0]?.finish_reason, "stop");
});

test("clova stream: thinking tokens go to reasoning, not to the answer, in the completed body", async () => {
  const thinking = clovaFrame("token", { message: { role: "assistant", thinkingContent: "hmm" } });
  let summary: { responseBody?: CompletedBody } | undefined;
  await clientSees(
    [thinking, token("Hello"), result("Hello")],
    (s) => (summary = s as { responseBody?: CompletedBody })
  );
  assert.equal(summary?.responseBody?.choices?.[0]?.message?.content, "Hello");
  assert.equal(summary?.responseBody?.choices?.[0]?.message?.reasoning_content, "hmm");
});
